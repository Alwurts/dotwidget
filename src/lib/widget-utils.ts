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
export function formatTemplate(templateStr: string): string {
	try {
		// The template contains Jinja2 syntax like {{ variable }} which makes it invalid JSON
		// We need to temporarily replace these with placeholders, format the JSON, then restore

		// Find all template expressions
		const templateRegex = /\{\{[^}]+\}\}/g;
		const placeholders: string[] = [];
		let placeholderIndex = 0;

		// Replace template expressions with placeholders
		const sanitizedStr = templateStr.replace(templateRegex, (match) => {
			const placeholder = `__TEMPLATE_PLACEHOLDER_${placeholderIndex}__`;
			placeholders.push(match);
			placeholderIndex++;
			return `"${placeholder}"`;
		});

		// Now try to parse and format the JSON
		const parsed = JSON.parse(sanitizedStr);
		let formatted = JSON.stringify(parsed, null, 2);

		// Restore the template expressions
		placeholders.forEach((templateExpr, index) => {
			const placeholder = `__TEMPLATE_PLACEHOLDER_${index}__`;
			formatted = formatted.replace(`"${placeholder}"`, templateExpr);
		});

		return formatted;
	} catch {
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
