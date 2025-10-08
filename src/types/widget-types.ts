export interface Widget {
	version: string;
	name: string;
	template: string;
	jsonSchema: unknown;
	outputJsonPreview: unknown;
	encodedWidget: string;
}

export interface DecodedWidgetContent {
	id: string;
	name: string;
	view: string;
	defaultState?: Record<string, unknown>;
	states?: unknown[];
}

export interface DecodedWidget extends Widget {
	decodedWidget: DecodedWidgetContent;
}

// Content types for code sections that determine preview capabilities
export type ContentType =
	| "json" // Regular JSON data, not renderable
	| "json-parsed-adjacent" // JSON that can be rendered as a widget (output preview, parsed results)
	| "jsx" // JSX source code, renderable
	| "jinja2"; // Template syntax, not renderable
