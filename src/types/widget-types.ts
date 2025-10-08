export interface Widget {
	version: string;
	name: string;
	template: string;
	jsonSchema: unknown;
	outputJsonPreview: unknown;
	encodedWidget: string;
	defaultState?: unknown;
}

export interface ParsedWidget extends Widget {
	jsx: string;
}

// Content types for code sections that determine preview capabilities
export type ContentType =
	| "json" // Regular JSON data, not renderable
	| "json-parsed-adjacent" // JSON that can be rendered as a widget (output preview, parsed results)
	| "jsx" // JSX source code, renderable
	| "jinja2"; // Template syntax, not renderable
