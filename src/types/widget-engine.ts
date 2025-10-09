// src/types/widget-engine.ts

/**
 * The editable source content of a widget.
 * This is what's stored in the `encodedWidget` field and what the user edits in the app.
 */
export interface WidgetSource {
	id: string;
	name: string;
	view: string; // The raw JSX string for the widget's UI
	defaultState?: Record<string, unknown>; // The default data to render the widget with
	states?: Record<string, unknown>[]; // The states to render the widget with
	instructions?: string; // Extra instructions for the AI when chatting about this widget
}

/**
 * Base interface for widget file formats (both legacy and new).
 */
export interface BaseWidget {
	version: string;
	name: string;
	template: string;
	jsonSchema: unknown;
	outputJsonPreview: unknown;
	encodedWidget: string;
}

/**
 * The distributable .widget file format.
 * This is the complete, self-contained object that is imported/exported.
 */
export interface WidgetFile extends BaseWidget {
	jsonSchema: object; // JSON Schema object, derived from WidgetSource.view
	outputJsonPreview: object; // A pre-rendered UI Node for quick previews
}

// --- Type Aliases for Clarity ---

/** A Jinja2 template string. */
export type WidgetTemplate = string;

/** A JSON Schema object. */
export type WidgetSchema = object;

/** A static JSON-like object representing a rendered UI tree, ready to be mounted. */
export type WidgetUINode = {
	type: string;
	children?: WidgetUINode[];
	[key: string]: unknown;
};

// Content types for code sections that determine preview capabilities
export type ContentType =
	| "json" // Regular JSON data, not renderable
	| "json-parsed-adjacent" // JSON that can be rendered as a widget (output preview, parsed results)
	| "jsx" // JSX source code, renderable
	| "jinja2"; // Template syntax, not renderable
