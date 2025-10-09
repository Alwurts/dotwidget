import fs from "node:fs";
import path from "node:path";
import type { WidgetFile } from "@/types/widget-engine";

/**
 * Normalizes whitespace in strings for comparison.
 * Useful for template comparisons where whitespace differences are acceptable.
 */
export function normalizeWhitespace(str: string): string {
	return str.replace(/\s+/g, "");
}

/**
 * Creates a mock WidgetFile for testing error conditions.
 * Only use for negative test cases - for positive tests, use real widget files.
 */
export function createMockWidgetFile(
	overrides?: Partial<WidgetFile>,
): WidgetFile {
	return {
		version: "1.0",
		name: "test-widget",
		template: "{}",
		jsonSchema: {},
		outputJsonPreview: {},
		encodedWidget: btoa(
			JSON.stringify({
				id: "test",
				name: "test-widget",
				view: "<Card />",
				defaultState: {},
			}),
		),
		...overrides,
	};
}

/**
 * Loads all widget files directly from the filesystem.
 * This bypasses the import system issues with .widget files in Vitest.
 */
export function loadWidgetFilesFromDisk(): WidgetFile[] {
	const widgetsDir = path.join(__dirname, "../../../widgets");
	const widgetFiles: WidgetFile[] = [];

	// List of widget filenames (without .widget extension)
	const widgetNames = [
		"create-task",
		"draft-email",
		"enable-notification",
		"event-session",
		"flight-tracker",
		"player-card",
		"playlist",
		"purchase-complete",
		"purchase-items",
		"ride-status",
		"software-purchase",
		"weather-forecast",
	];

	for (const widgetName of widgetNames) {
		const filePath = path.join(widgetsDir, `${widgetName}.widget`);
		try {
			const fileContent = fs.readFileSync(filePath, "utf-8");
			const widgetFile: WidgetFile = JSON.parse(fileContent);
			widgetFiles.push(widgetFile);
		} catch (error) {
			console.warn(`Failed to load widget ${widgetName}:`, error);
		}
	}

	return widgetFiles;
}
