import * as babel from "@babel/parser";
import traverse, { type NodePath } from "@babel/traverse";
import * as t from "@babel/types";

interface JsonNode {
	type: string;
	children?: JsonNode[];
	__jinja_loop?: {
		array: string;
		item: string;
		template: JsonNode;
	};
	[key: string]: unknown;
}

function transformJsxToJson(jsxString: string): string {
	// Parse JSX string to AST
	const ast = babel.parse(jsxString, {
		sourceType: "module",
		plugins: ["jsx", "typescript"],
	});

	let result: JsonNode | null = null;

	// Traverse and transform
	traverse(ast, {
		JSXElement(path: NodePath<t.JSXElement>) {
			if (!result) {
				result = processJsxElement(path.node);
			}
		},
	});

	if (!result) {
		throw new Error("No JSX found in input");
	}

	// Convert to JSON string with Jinja2 templating
	return jsonToString(result);
}

function processJsxElement(node: t.JSXElement): JsonNode {
	const openingElement = node.openingElement;
	const elementName = getElementName(openingElement.name);

	const jsonNode: JsonNode = {
		type: elementName,
	};

	// Process attributes first
	for (const attr of openingElement.attributes) {
		if (t.isJSXAttribute(attr)) {
			const attrName = getAttributeName(attr.name);
			const attrValue = getAttributeValue(attr.value);
			jsonNode[attrName] = attrValue;
		} else if (t.isJSXSpreadAttribute(attr)) {
			// Handle spread attributes if needed
		}
	}

	// Process children and add them last
	const children: JsonNode[] = [];
	for (const child of node.children) {
		if (t.isJSXElement(child)) {
			children.push(processJsxElement(child));
		} else if (t.isJSXExpressionContainer(child)) {
			// Handle expressions like {forecast.map(...)}
			if (!t.isJSXEmptyExpression(child.expression)) {
				const processed = processExpression(child.expression);
				if (processed) {
					children.push(processed);
				}
			}
		}
	}

	// Add children last to ensure proper ordering (only if there are children)
	if (children.length > 0) {
		jsonNode.children = children;
	}

	return jsonNode;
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

		if (t.isJSXEmptyExpression(expr)) {
			return null;
		}

		if (t.isNumericLiteral(expr)) {
			return expr.value;
		}

		if (t.isIdentifier(expr)) {
			// Dynamic value - return Jinja2 template
			return { __jinja: expr.name };
		}

		if (t.isMemberExpression(expr)) {
			// e.g., day.conditionImage
			return { __jinja: getExpressionString(expr) };
		}

		if (t.isObjectExpression(expr)) {
			// Handle object literals like { type: "task.create" }
			const obj: Record<string, unknown> = {};
			for (const prop of expr.properties) {
				if (t.isObjectProperty(prop) && t.isIdentifier(prop.key)) {
					const key = prop.key.name;
					const value = prop.value;
					if (t.isStringLiteral(value)) {
						obj[key] = value.value;
					} else if (t.isNumericLiteral(value)) {
						obj[key] = value.value;
					} else if (t.isBooleanLiteral(value)) {
						obj[key] = value.value;
					} else if (t.isIdentifier(value)) {
						obj[key] = { __jinja: value.name };
					} else if (t.isExpression(value)) {
						// For complex expressions, try to get string representation
						obj[key] = { __jinja: getExpressionString(value) };
					} else {
						// For other types, set to null
						obj[key] = null;
					}
				}
			}
			return obj;
		}

		// Handle other expression types
		return null;
	}

	return value;
}

function processExpression(expr: t.Expression): JsonNode | null {
	if (t.isCallExpression(expr)) {
		// Handle .map() calls
		if (
			t.isMemberExpression(expr.callee) &&
			t.isIdentifier(expr.callee.property) &&
			expr.callee.property.name === "map"
		) {
			const arrayName = getExpressionString(expr.callee.object);
			const callback = expr.arguments[0];

			if (
				t.isArrowFunctionExpression(callback) ||
				t.isFunctionExpression(callback)
			) {
				const param = callback.params[0];
				const paramName = t.isIdentifier(param) ? param.name : "item";

				// Get the body of the map function
				let body = callback.body;
				if (
					t.isBlockStatement(body) &&
					body.body.length > 0 &&
					t.isReturnStatement(body.body[0]) &&
					body.body[0].argument
				) {
					body = body.body[0].argument;
				}

				if (body && t.isJSXElement(body)) {
					const template = processJsxElement(body);
					return {
						type: "__loop_placeholder",
						children: [],
						__jinja_loop: {
							array: arrayName,
							item: paramName,
							template,
						},
					};
				}
			}
		}
	}

	return null;
}

function getExpressionString(expr: t.Expression): string {
	if (t.isIdentifier(expr)) {
		return expr.name;
	}
	if (t.isMemberExpression(expr)) {
		const obj = getExpressionString(expr.object);
		const prop = t.isIdentifier(expr.property) ? expr.property.name : "";
		return `${obj}.${prop}`;
	}
	return "";
}

function jsonToString(node: JsonNode, indent: number = 0): string {
	if (node.__jinja_loop) {
		// Handle Jinja2 loop
		const { array, item, template } = node.__jinja_loop;
		const templateStr = jsonToString(template, indent);
		return `{%- set _c -%}{%-for ${item} in ${array} -%},${templateStr}{%-endfor-%}{%- endset -%}{{- (_c[1:] if _c and _c[0] == ',' else _c) -}}`;
	}

	const parts: string[] = [];
	parts.push("{");

	const propertyStrings: string[] = [];
	const entries = Object.entries(node);

	for (const [key, value] of entries) {
		if (key === "children") {
			const childrenParts: string[] = [];
			childrenParts.push(`"children":[`);
			if (Array.isArray(value)) {
				for (let j = 0; j < value.length; j++) {
					childrenParts.push(jsonToString(value[j], indent));
					if (j < value.length - 1) {
						childrenParts.push(",");
					}
				}
			}
			childrenParts.push("]");
			propertyStrings.push(childrenParts.join(""));
		} else if (key === "__jinja_loop") {
			// Skip __jinja_loop as it's handled at the top level
		} else if (
			typeof value === "object" &&
			value !== null &&
			!Array.isArray(value) &&
			"__jinja" in value
		) {
			// Dynamic value with Jinja2
			propertyStrings.push(
				`"${key}":{{ (${(value as { __jinja: string }).__jinja}) | tojson }}`,
			);
		} else if (value === null) {
			propertyStrings.push(`"${key}":null`);
		} else if (typeof value === "string") {
			propertyStrings.push(`"${key}":"${value}"`);
		} else if (typeof value === "number" || typeof value === "boolean") {
			propertyStrings.push(`"${key}":${value}`);
		} else if (typeof value === "object" && !Array.isArray(value)) {
			propertyStrings.push(
				`"${key}":${jsonToString(value as JsonNode, indent)}`,
			);
		}
	}

	parts.push(propertyStrings.join(","));
	parts.push("}");
	return parts.join("");
}

export { transformJsxToJson };
