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
		return JSON.parse(renderedString);
	} catch (error) {
		console.error("Template rendering failed:", error);
		throw new Error(
			`Failed to render template: ${error instanceof Error ? error.message : "Unknown error"}`,
		);
	}
}
