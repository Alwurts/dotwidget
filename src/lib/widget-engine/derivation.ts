// src/lib/widget-engine/derivation.ts
import * as babel from "@babel/parser";
import traverse from "@babel/traverse";
import * as t from "@babel/types";
import type { WidgetSchema } from "@/types/widget-engine";

/**
 * Derives a JSON Schema from the dynamic variables found in a JSX string.
 * @param jsx - The source JSX string.
 * @returns An object representing the JSON Schema.
 */
export function deriveSchemaFromJsx(jsx: string): WidgetSchema {
	const ast = babel.parse(jsx, {
		sourceType: "module",
		plugins: ["jsx", "typescript"],
	});

	const properties: Record<string, { type: string }> = {};

	const getExpressionPath = (expr: t.Expression): string | null => {
		if (t.isIdentifier(expr)) {
			return expr.name;
		}
		if (t.isMemberExpression(expr)) {
			const objectPath = getExpressionPath(expr.object);
			if (objectPath && t.isIdentifier(expr.property)) {
				return `${objectPath}.${expr.property.name}`;
			}
		}
		return null;
	};

	traverse(ast, {
		JSXExpressionContainer(path) {
			if (t.isJSXEmptyExpression(path.node.expression)) {
				return;
			}
			const expressionPath = getExpressionPath(path.node.expression);
			if (expressionPath) {
				// Simple heuristic: if it contains a dot, it's likely part of an object/array.
				// A more robust implementation could build a nested schema.
				const topLevelProperty = expressionPath.split(".")[0];
				// For now, we'll just assume everything is a string or object/array
				properties[topLevelProperty] = {
					type: expressionPath.includes(".") ? "object" : "string",
				};
			}
		},
	});

	return {
		$schema: "https://json-schema.org/draft/2020-12/schema",
		$id: "widget",
		type: "object",
		properties: properties,
		required: Object.keys(properties),
		additionalProperties: false,
	};
}
