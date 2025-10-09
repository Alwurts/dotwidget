// src/lib/widget-engine/rendering.ts

import nunjucks from "nunjucks";
import type { WidgetTemplate, WidgetUINode } from "@/types/widget-engine";

/**
 * Renders a Jinja2 template with provided data to produce a static UI Node.
 * @param template - The Jinja2 template string.
 * @param data - The data object to populate the template.
 * @returns A JSON-like object representing the final UI tree.
 */
export function renderTemplate(
	template: WidgetTemplate,
	data: Record<string, unknown>,
): WidgetUINode {
	try {
		// Configure Nunjucks environment
		const env = new nunjucks.Environment(null, { autoescape: false });

		// Add the 'tojson' filter required by the widget format
		env.addFilter("tojson", (value: unknown) => JSON.stringify(value));

		const renderedString = env.renderString(template, data);
		const result = JSON.parse(renderedString);

		// Post-process to remove empty children arrays for cleaner output
		return removeEmptyChildren(result);
	} catch (error) {
		console.error("Template rendering failed:", error);
		throw new Error(
			`Failed to render template: ${error instanceof Error ? error.message : "Unknown error"}`,
		);
	}
}

/**
 * Recursively removes empty children arrays from the UI node tree.
 * This produces cleaner output that matches the expected widget format.
 */
function removeEmptyChildren(node: WidgetUINode): WidgetUINode {
	if (typeof node !== "object" || node === null) {
		return node;
	}

	const result = { ...node };

	// Remove empty children arrays
	if (Array.isArray(result.children) && result.children.length === 0) {
		delete result.children;
	} else if (Array.isArray(result.children)) {
		// Recursively process children
		result.children = result.children.map(removeEmptyChildren);
	}

	// Process other object properties that might contain nested nodes
	for (const key in result) {
		if (
			key !== "children" &&
			typeof result[key] === "object" &&
			result[key] !== null
		) {
			if (Array.isArray(result[key])) {
				result[key] = result[key].map((item: unknown) =>
					typeof item === "object" && item !== null
						? removeEmptyChildren(item as WidgetUINode)
						: item,
				);
			} else {
				result[key] = removeEmptyChildren(result[key] as WidgetUINode);
			}
		}
	}

	return result;
}
