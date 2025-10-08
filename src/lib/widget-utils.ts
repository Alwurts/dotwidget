import type { ParsedWidget, Widget } from "@/types/widget-types";

/**
 * Utility functions for processing widget data
 */

export function decodeBase64(str: string): string {
	try {
		// Calculate how many padding characters we need
		const paddingNeeded = (4 - (str.length % 4)) % 4;
		const paddedStr = str + "=".repeat(paddingNeeded);
		return atob(paddedStr);
	} catch (error) {
		try {
			// Try URL-safe Base64 (replace - with + and _ with /)
			const urlSafe = str.replace(/-/g, "+").replace(/_/g, "/");
			const paddingNeeded = (4 - (urlSafe.length % 4)) % 4;
			const paddedUrlSafe = urlSafe + "=".repeat(paddingNeeded);
			return atob(paddedUrlSafe);
		} catch (urlError) {
			console.error(
				"Both standard and URL-safe Base64 decode failed:",
				urlError,
			);
			return `Failed to decode Base64 string. Original error: ${error}`;
		}
	}
}

export function parseDecodedContent(
	decodedString: string,
	originalString: string,
): { view?: string; isJSON: boolean } {
	// First, check if the original string looks like JSX/HTML (contains angle brackets)
	if (originalString.includes("<") && originalString.includes(">")) {
		return { view: originalString, isJSON: false };
	}

	try {
		// Try to parse as JSON first
		const parsed = JSON.parse(decodedString);
		if (parsed && typeof parsed === "object" && "view" in parsed) {
			// Check if the view content contains JSX tags
			const viewContent = parsed.view;
			const hasJSX =
				typeof viewContent === "string" &&
				viewContent.includes("<") &&
				viewContent.includes(">");
			return { view: viewContent, isJSON: !hasJSX };
		}
		// If it's valid JSON but doesn't have view, return the JSON string
		return {
			view: JSON.stringify(parsed, null, 2),
			isJSON: true,
		};
	} catch {
		// If not JSON, treat as plain text (likely JSX)
		return { view: decodedString, isJSON: false };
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
 * Parses a widget by decoding its encodedWidget field to extract the JSX content.
 * Returns a ParsedWidget with all original properties plus the decoded jsx field.
 */
export function parseWidget(widget: Widget): ParsedWidget {
	const decodedString = decodeBase64(widget.encodedWidget);
	const { view: jsxContent } = parseDecodedContent(
		decodedString,
		widget.encodedWidget,
	);

	if (!jsxContent) {
		throw new Error(`Failed to parse JSX content from widget: ${widget.name}`);
	}

	return {
		...widget,
		jsx: jsxContent,
	};
}
