import type { WidgetFile, WidgetSource } from "@/types/widget-engine";
import { deriveTemplateFromJsx } from "./jsx-derivation";
import { renderTemplate } from "./rendering";
import { deriveSchemaFromJson } from "./schema-derivation";

/**
 * Packages a WidgetSource into a complete, distributable WidgetFile.
 * @param source - The editable source content of the widget.
 * @returns A complete WidgetFile object.
 */
export function packageWidgetFile(source: WidgetSource): WidgetFile | null {
	const template = deriveTemplateFromJsx(source.view);
	const jsonSchema = source.defaultState
		? deriveSchemaFromJson(source.defaultState)
		: {};

	if (!template) {
		return null;
	}

	let outputJsonPreview: object | null = null;

	try {
		outputJsonPreview = renderTemplate(template, source.defaultState || {});
	} catch (error) {
		console.error("Failed to render template:", error);
	}

	let encodedWidget: string | null = null;
	try {
		encodedWidget = btoa(
			encodeURIComponent(JSON.stringify(source)).replace(
				/%([0-9A-F]{2})/g,
				(_match, p1) => String.fromCharCode(parseInt(p1, 16)),
			),
		);
	} catch (error) {
		console.error("Failed to encode widget:", error);
		return null;
	}

	return {
		version: "1.0", // or manage this version somehow
		name: source.name,
		template,
		jsonSchema,
		outputJsonPreview: outputJsonPreview || {},
		encodedWidget,
	};
}

/**
 * Unpacks a WidgetFile to retrieve its editable WidgetSource.
 * @param file - The complete WidgetFile object.
 * @returns The decoded WidgetSource.
 */
export function unpackWidgetFile(file: WidgetFile): WidgetSource {
	try {
		const encodedWidget = file.encodedWidget;
		const standardBase64EncodedWidget = encodedWidget
			.replace(/-/g, "+")
			.replace(/_/g, "/");
		const paddingNeeded = (4 - (standardBase64EncodedWidget.length % 4)) % 4;
		const paddedBase64EncodedWidget =
			standardBase64EncodedWidget + "=".repeat(paddingNeeded);
		const decodedString = atob(paddedBase64EncodedWidget);

		const widgetSource: WidgetSource = JSON.parse(
			decodeURIComponent(
				decodedString.replace(
					/(.)/g,
					(c) => `%${("00" + c.charCodeAt(0).toString(16)).slice(-2)}`,
				),
			),
		);
		return widgetSource;
	} catch (error) {
		console.error(`Failed to unpack widget "${file.name}":`, error);
		throw new Error("Invalid encoded widget content.");
	}
}
