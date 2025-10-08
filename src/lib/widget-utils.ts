import type { DecodedWidget, Widget } from "@/types/widget-types";

/**
 * Utility functions for processing widget data
 */

import type { DecodedWidgetContent } from "@/types/widget-types";

/**
 * Decodes widget content from URL-safe Base64 encoding and parses the JSON structure.
 */
export function decodeWidgetContent(
	encodedString: string,
): DecodedWidgetContent | null {
	try {
		// Convert URL-safe Base64 to standard Base64 and decode
		const standardBase64 = encodedString.replace(/-/g, "+").replace(/_/g, "/");
		// Add padding if needed
		const paddingNeeded = (4 - (standardBase64.length % 4)) % 4;
		const paddedBase64 = standardBase64 + "=".repeat(paddingNeeded);
		const decodedString = atob(paddedBase64);

		// Parse the JSON structure
		const widgetContent: DecodedWidgetContent = JSON.parse(decodedString);
		return widgetContent;
	} catch (error) {
		console.error("Failed to decode and parse widget content:", error);
		return null;
	}
}

/**
 * Formats a widget template string by handling Jinja2 syntax for display.
 * Replaces template expressions temporarily to allow JSON parsing and formatting.
 */
/**
 * Renders a Jinja2 template with provided data using Nunjucks
 */
export function renderTemplateWithData(
	templateStr: string,
	data: Record<string, unknown>,
): string {
	try {
		const nunjucks = require("nunjucks");

		// Configure Nunjucks environment with autoescape disabled to prevent HTML entities
		const env = new nunjucks.Environment(null, { autoescape: false });

		// Add the tojson filter that converts values to JSON strings
		env.addFilter("tojson", (value: unknown) => JSON.stringify(value));

		return env.renderString(templateStr, data);
	} catch (error) {
		return `Error rendering template: ${error instanceof Error ? error.message : "Unknown error"}`;
	}
}

export function formatTemplate(templateStr: string): string {
	try {
		// Preserve Jinja2 expressions during formatting
		const jinjaPlaceholders: string[] = [];
		let placeholderIndex = 0;

		// Temporarily replace Jinja2 expressions with placeholders
		const processedStr = templateStr
			.replace(/\{\{[^}]+\}\}/g, (match) => {
				const placeholder = `__JINJA_${placeholderIndex}__`;
				jinjaPlaceholders.push(match);
				placeholderIndex++;
				return placeholder;
			})
			.replace(/\{%-[^-]*-%\}/g, (match) => {
				const placeholder = `__JINJA_${placeholderIndex}__`;
				jinjaPlaceholders.push(match);
				placeholderIndex++;
				return placeholder;
			})
			.replace(/\{\{-[^-]*-\}\}/g, (match) => {
				const placeholder = `__JINJA_${placeholderIndex}__`;
				jinjaPlaceholders.push(match);
				placeholderIndex++;
				return placeholder;
			});

		// Apply formatting to the processed string
		let formatted = processedStr;

		// Add basic indentation and line breaks for common patterns
		formatted = formatted
			.replace(/,("children":\[)/g, ",\n  $1") // Indent children arrays
			.replace(/,("type":)/g, ",\n    $1") // Indent type properties
			.replace(/,("[^"]*":)/g, ",\n    $1") // Indent other properties
			.replace(/(\{)(?![{\s])/g, "$1\n  ") // Add line break after opening brace
			.replace(/(\[)/g, "$1\n    ") // Add line break after opening bracket
			.replace(/(["\]}])([,\]}])/g, "$1$2") // Remove extra spaces before commas/brackets
			.replace(/(\n\s*)(\n\s*)/g, "$1"); // Clean up double line breaks

		// Add proper closing braces
		formatted = formatted.replace(/(\])(?=,?)(?=[}\]])/g, "$1\n  ");
		formatted = formatted.replace(/(\})(?=,?)(?=[}\]])/g, "$1\n");

		// Restore Jinja2 expressions
		jinjaPlaceholders.forEach((jinjaExpr, index) => {
			formatted = formatted.replace(`__JINJA_${index}__`, jinjaExpr);
		});

		return formatted;
	} catch (error) {
		console.warn("Template formatting failed:", error);
		// If all formatting fails, return the original string
		return templateStr;
	}
}

/**
 * Parses a widget by decoding its encodedWidget field to extract the JSX content and full widget data.
 * Returns a DecodedWidget with all original properties plus the decoded jsx field and decodedWidget object.
 */
export function parseWidget(widget: Widget): DecodedWidget {
	const widgetContent = decodeWidgetContent(widget.encodedWidget);

	if (!widgetContent) {
		throw new Error(
			`Failed to parse widget content from widget: ${widget.name}`,
		);
	}

	return {
		...widget,
		decodedWidget: widgetContent,
	};
}
