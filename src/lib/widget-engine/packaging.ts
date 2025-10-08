// src/lib/widget-engine/packaging.ts
import type { WidgetFile, WidgetSource } from "@/types/widget-engine";
import { deriveSchemaFromJsx } from "./derivation";
import { deriveTemplateFromJsx } from "./jsx-derivation";
import { renderTemplate } from "./rendering";

/**
 * Packages a WidgetSource into a complete, distributable WidgetFile.
 * @param source - The editable source content of the widget.
 * @returns A complete WidgetFile object.
 */
export function packageWidgetFile(source: WidgetSource): WidgetFile {
	const template = deriveTemplateFromJsx(source.view);
	const jsonSchema = deriveSchemaFromJsx(source.view);

	const outputJsonPreview = renderTemplate(template, source.defaultState || {});

	const encodedWidget = btoa(JSON.stringify(source)); // Standard Base64

	return {
		version: "1.0", // or manage this version somehow
		name: source.name,
		template,
		jsonSchema,
		outputJsonPreview,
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

		const widgetSource: WidgetSource = JSON.parse(decodedString);
		return widgetSource;
	} catch (error) {
		console.error(`Failed to unpack widget "${file.name}":`, error);
		throw new Error("Invalid encoded widget content.");
	}
}
