/**
 * Utility functions for processing widget data
 */

/**
 * Formats a widget template string by handling Jinja2 syntax for display.
 * Replaces template expressions temporarily to allow JSON parsing and formatting.
 */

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
