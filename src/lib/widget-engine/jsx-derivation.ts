import * as babel from "@babel/parser";
import traverse, { type NodePath } from "@babel/traverse";
import * as t from "@babel/types";
import type { WidgetTemplate } from "@/types/widget-engine";

type JinjaValue = string;

interface IntermediateNode {
	type: string;
	children?: (IntermediateNode | JinjaValue)[];
	[key: string]: unknown;
}

export function deriveTemplateFromJsx(jsx: string): WidgetTemplate | null {
	try {
		const ast = babel.parse(jsx, {
			sourceType: "module",
			plugins: ["jsx", "typescript"],
		});

		let result: IntermediateNode | null = null;
		traverse(ast, {
			JSXElement(path: NodePath<t.JSXElement>) {
				if (!result) {
					result = processJsxElement(path.node);
					path.stop();
				}
			},
		});

		if (!result) {
			return null;
		}

		return serializeToTemplate(result);
	} catch (error) {
		console.error("Failed to derive template from JSX:", error);
		return null;
	}
}

function processJsxElement(node: t.JSXElement): IntermediateNode {
	const openingElement = node.openingElement;
	const elementName = getElementName(openingElement.name);

	const jsonNode: IntermediateNode = {
		type: elementName,
	};

	for (const attr of openingElement.attributes) {
		if (t.isJSXAttribute(attr)) {
			const attrName = getAttributeName(attr.name);
			const attrValue = getAttributeValue(attr.value);
			if (attrValue !== undefined) {
				jsonNode[attrName] = attrValue;
			}
		}
	}

	const children: (IntermediateNode | JinjaValue)[] = [];
	for (const child of node.children) {
		if (t.isJSXElement(child)) {
			children.push(processJsxElement(child));
		} else if (t.isJSXExpressionContainer(child)) {
			const processedExpr = processJsxExpressionInChildren(child.expression);
			if (processedExpr !== null) {
				if (typeof processedExpr === "string") {
					children.push(processedExpr);
				} else {
					children.push(...processedExpr);
				}
			}
		}
	}

	jsonNode.children = children;

	return jsonNode;
}

function processJsxExpressionInChildren(
	expr: t.Expression | t.JSXEmptyExpression,
): null | string | (IntermediateNode | JinjaValue)[] {
	if (t.isJSXEmptyExpression(expr)) {
		return null;
	}

	if (t.isCallExpression(expr)) {
		if (
			t.isMemberExpression(expr.callee) &&
			t.isIdentifier(expr.callee.property) &&
			expr.callee.property.name === "map"
		) {
			return processArrayMap(expr);
		}
	}

	return null;
}

function processArrayMap(
	callExpr: t.CallExpression,
): (IntermediateNode | JinjaValue)[] {
	const callee = callExpr.callee as t.MemberExpression;
	const arrayExpr = callee.object;
	const callback = callExpr.arguments[0];

	if (
		!t.isArrowFunctionExpression(callback) &&
		!t.isFunctionExpression(callback)
	) {
		return [];
	}

	const arrayName = getExpressionPath(arrayExpr);
	const itemParam = callback.params[0];
	const indexParam = callback.params[1];

	let itemName = "item";
	let indexName = "index";

	if (itemParam && t.isIdentifier(itemParam)) {
		itemName = itemParam.name;
	}
	if (indexParam && t.isIdentifier(indexParam)) {
		indexName = indexParam.name;
	}

	const bodyNode = t.isBlockStatement(callback.body)
		? callback.body.body[0]
		: callback.body;

	let elementNode: t.JSXElement | null = null;

	if (t.isReturnStatement(bodyNode) && t.isJSXElement(bodyNode.argument)) {
		elementNode = bodyNode.argument;
	} else if (t.isJSXElement(bodyNode)) {
		elementNode = bodyNode;
	}

	if (!elementNode) {
		return [];
	}

	const loopContext = { itemName, indexName };
	const processedElement = processJsxElementInLoop(elementNode, loopContext);

	const jinjaLoopStart = `{%- set _c -%}{%-for ${itemName} in ${arrayName} -%}`;
	const jinjaLoopEnd = `{%-endfor-%}{%- endset -%}{{- (_c[1:] if _c and _c[0] == ',' else _c) -}}`;

	return [
		jinjaLoopStart,
		{ prefix: ",", node: processedElement },
		jinjaLoopEnd,
	] as unknown as (IntermediateNode | JinjaValue)[];
}

function processJsxElementInLoop(
	node: t.JSXElement,
	loopContext: { itemName: string; indexName: string },
): IntermediateNode {
	const openingElement = node.openingElement;
	const elementName = getElementName(openingElement.name);

	const jsonNode: IntermediateNode = {
		type: elementName,
	};

	for (const attr of openingElement.attributes) {
		if (t.isJSXAttribute(attr)) {
			const attrName = getAttributeName(attr.name);
			const attrValue = getAttributeValueInLoop(attr.value, loopContext);
			if (attrValue !== undefined) {
				jsonNode[attrName] = attrValue;
			}
		}
	}

	const children: IntermediateNode[] = [];
	for (const child of node.children) {
		if (t.isJSXElement(child)) {
			children.push(processJsxElementInLoop(child, loopContext));
		}
	}

	jsonNode.children = children;

	return jsonNode;
}

function getAttributeValueInLoop(
	value: t.JSXAttribute["value"],
	loopContext: { itemName: string; indexName: string },
): unknown {
	if (value === null) {
		return true;
	}

	if (t.isStringLiteral(value)) {
		return value.value;
	}

	if (t.isJSXExpressionContainer(value)) {
		const expr = value.expression;

		if (t.isNumericLiteral(expr) || t.isBooleanLiteral(expr)) {
			return expr.value;
		}

		if (t.isTemplateLiteral(expr)) {
			return convertTemplateLiteralToJinja(expr);
		}

		if (
			(t.isIdentifier(expr) || t.isMemberExpression(expr)) &&
			t.isExpression(expr)
		) {
			const path = getExpressionPath(expr);
			const parenCount = countRequiredParentheses(expr);
			const parens = "(".repeat(parenCount);
			const closingParens = ")".repeat(parenCount);
			return `{{ ${parens}${path}${closingParens} | tojson }}` as JinjaValue;
		}

		if (t.isObjectExpression(expr)) {
			return convertObjectExpressionToJson(expr, loopContext);
		}

		if (
			t.isBinaryExpression(expr) &&
			t.isExpression(expr.left) &&
			t.isExpression(expr.right)
		) {
			const left = getExpressionPath(expr.left);
			const right = getExpressionPath(expr.right);
			const fullExpr = `${left} ${expr.operator} ${right}`;
			return `{{ (${fullExpr}) | tojson }}` as JinjaValue;
		}
	}

	return undefined;
}

function getElementName(
	name: t.JSXIdentifier | t.JSXMemberExpression | t.JSXNamespacedName,
): string {
	if (t.isJSXIdentifier(name)) {
		return name.name;
	}
	return "Unknown";
}

function getAttributeName(name: t.JSXIdentifier | t.JSXNamespacedName): string {
	if (t.isJSXIdentifier(name)) {
		return name.name;
	}
	return "unknown";
}

function getAttributeValue(value: t.JSXAttribute["value"]): unknown {
	if (value === null) {
		return true;
	}

	if (t.isStringLiteral(value)) {
		return value.value;
	}

	if (t.isJSXExpressionContainer(value)) {
		const expr = value.expression;

		if (t.isNumericLiteral(expr) || t.isBooleanLiteral(expr)) {
			return expr.value;
		}

		if (t.isTemplateLiteral(expr)) {
			return convertTemplateLiteralToJinja(expr);
		}

		if (
			(t.isIdentifier(expr) || t.isMemberExpression(expr)) &&
			t.isExpression(expr)
		) {
			const path = getExpressionPath(expr);
			const parenCount = countRequiredParentheses(expr);
			const parens = "(".repeat(parenCount);
			const closingParens = ")".repeat(parenCount);
			return `{{ ${parens}${path}${closingParens} | tojson }}` as JinjaValue;
		}

		if (t.isObjectExpression(expr)) {
			return convertObjectExpressionToJson(expr);
		}

		if (
			t.isBinaryExpression(expr) &&
			t.isExpression(expr.left) &&
			t.isExpression(expr.right)
		) {
			const left = getExpressionPath(expr.left);
			const right = getExpressionPath(expr.right);
			const fullExpr = `${left} ${expr.operator} ${right}`;
			return `{{ (${fullExpr}) | tojson }}` as JinjaValue;
		}
	}

	return undefined;
}

function convertTemplateLiteralToJinja(node: t.TemplateLiteral): JinjaValue {
	const parts: string[] = [];

	for (let i = 0; i < node.quasis.length; i++) {
		const quasi = node.quasis[i];
		if (quasi.value.raw) {
			parts.push(`"${quasi.value.raw}"`);
		}

		if (i < node.expressions.length) {
			const expr = node.expressions[i];
			if (t.isExpression(expr)) {
				const exprPath = getExpressionPath(expr);
				if (t.isBinaryExpression(expr) || t.isCallExpression(expr)) {
					parts.push(`(${exprPath})`);
				} else {
					parts.push(exprPath);
				}
			}
		}
	}

	const concatenated = parts.join(" ~ ");
	return `{{ ((${concatenated})) | tojson }}` as JinjaValue;
}

function getExpressionPath(expr: t.Expression): string {
	if (t.isIdentifier(expr)) {
		return expr.name;
	}

	if (t.isMemberExpression(expr)) {
		const object = t.isExpression(expr.object)
			? getExpressionPath(expr.object)
			: "unknown";
		if (t.isIdentifier(expr.property)) {
			return `${object}.${expr.property.name}`;
		}
		if (t.isStringLiteral(expr.property)) {
			return `${object}.${expr.property.value}`;
		}
	}

	if (t.isNumericLiteral(expr)) {
		return String(expr.value);
	}

	if (t.isStringLiteral(expr)) {
		return `"${expr.value}"`;
	}

	if (t.isBinaryExpression(expr)) {
		if (!t.isExpression(expr.left) || !t.isExpression(expr.right)) {
			return "unknown";
		}
		const left = getExpressionPath(expr.left);
		const right = getExpressionPath(expr.right);
		return `${left} ${expr.operator} ${right}`;
	}

	return "unknown";
}

function countRequiredParentheses(expr: t.Expression): number {
	if (t.isIdentifier(expr)) {
		return 1;
	}

	if (t.isMemberExpression(expr)) {
		return 1;
	}

	if (t.isBinaryExpression(expr)) {
		if (!t.isExpression(expr.left)) {
			return 1;
		}
		return 1 + countRequiredParentheses(expr.left);
	}

	return 0;
}

function convertObjectExpressionToJson(
	expr: t.ObjectExpression,
	loopContext?: { itemName: string; indexName: string },
): Record<string, unknown> {
	const result: Record<string, unknown> = {};

	for (const prop of expr.properties) {
		if (t.isObjectProperty(prop)) {
			let key: string;
			if (t.isIdentifier(prop.key)) {
				key = prop.key.name;
			} else if (t.isStringLiteral(prop.key)) {
				key = prop.key.value;
			} else {
				continue;
			}

			if (t.isStringLiteral(prop.value)) {
				result[key] = prop.value.value;
			} else if (t.isNumericLiteral(prop.value)) {
				result[key] = prop.value.value;
			} else if (t.isBooleanLiteral(prop.value)) {
				result[key] = prop.value.value;
			} else if (
				t.isIdentifier(prop.value) ||
				t.isMemberExpression(prop.value)
			) {
				if (loopContext) {
					const path = getExpressionPath(prop.value);
					const parenCount = countRequiredParentheses(prop.value);
					const parens = "(".repeat(parenCount);
					const closingParens = ")".repeat(parenCount);
					result[key] =
						`{{ ${parens}${path}${closingParens} | tojson }}` as JinjaValue;
				} else {
					const path = getExpressionPath(prop.value);
					const parenCount = countRequiredParentheses(prop.value);
					const parens = "(".repeat(parenCount);
					const closingParens = ")".repeat(parenCount);
					result[key] =
						`{{ ${parens}${path}${closingParens} | tojson }}` as JinjaValue;
				}
			} else if (t.isObjectExpression(prop.value)) {
				result[key] = convertObjectExpressionToJson(prop.value, loopContext);
			}
		}
	}

	return result;
}

function serializeToTemplate(node: IntermediateNode): WidgetTemplate {
	return serializeValue(node);
}

function serializeValue(value: unknown): string {
	if (typeof value === "string" && value.startsWith("{{")) {
		return value;
	}

	if (typeof value === "string" && value.startsWith("{%-")) {
		return value;
	}

	if (typeof value === "string" && value.startsWith("{{-")) {
		return value;
	}

	if (typeof value === "string") {
		return JSON.stringify(value);
	}

	if (typeof value === "number" || typeof value === "boolean") {
		return JSON.stringify(value);
	}

	if (value === null || value === undefined) {
		return "null";
	}

	if (Array.isArray(value)) {
		if (value.length === 0) {
			return "[]";
		}

		let hasJinjaLoop = false;
		for (const item of value) {
			if (typeof item === "string" && item.includes("{%-for")) {
				hasJinjaLoop = true;
				break;
			}
		}

		if (hasJinjaLoop) {
			const parts: string[] = [];
			for (const item of value) {
				if (typeof item === "string" && item.startsWith("{%-")) {
					parts.push(item);
				} else if (
					typeof item === "object" &&
					item !== null &&
					"prefix" in item
				) {
					const prefixed = item as { prefix: string; node: IntermediateNode };
					parts.push(prefixed.prefix + serializeValue(prefixed.node));
				} else {
					parts.push(serializeValue(item));
				}
			}
			return `[${parts.join("")}]`;
		}

		const serialized = value.map((item) => serializeValue(item)).join(",");
		return `[${serialized}]`;
	}

	if (typeof value === "object" && value !== null) {
		const obj = value as Record<string, unknown>;
		const entries = Object.entries(obj);

		if (entries.length === 0) {
			return "{}";
		}

		const serialized = entries
			.map(([key, val]) => {
				const serializedKey = JSON.stringify(key);
				const serializedValue = serializeValue(val);
				return `${serializedKey}:${serializedValue}`;
			})
			.join(",");

		return `{${serialized}}`;
	}

	return "null";
}
