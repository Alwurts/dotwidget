import { beforeEach, describe, expect, test } from "vitest";
import {
	deriveTemplateFromJsx,
	renderTemplate,
	unpackWidgetFile,
} from "@/lib/widget-engine";
//import { renderTemplate } from "@/lib/widget-engine/rendering";
import type { WidgetSource } from "@/types/widget-engine";
import { deriveSchemaFromJson } from "../schema-derivation";
import { loadWidgetFilesFromDisk, normalizeWhitespace } from "./test-utils";

const allWidgets = loadWidgetFilesFromDisk();

describe.each(allWidgets)("Derivation: $name", (widgetFile) => {
	let source: WidgetSource;

	beforeEach(() => {
		source = unpackWidgetFile(widgetFile);
	});

	test("should derive template matching golden file", () => {
		const generatedTemplate = deriveTemplateFromJsx(source.view);

		// The widget's template field is our source of truth
		expect(generatedTemplate).toBe(widgetFile.template);
	});

	test("should derive template (whitespace normalized)", () => {
		const generatedTemplate = deriveTemplateFromJsx(source.view);

		expect(generatedTemplate).not.toBeNull();
		// Alternative: compare normalized versions (useful for debugging)
		expect(normalizeWhitespace(generatedTemplate as string)).toBe(
			normalizeWhitespace(widgetFile.template),
		);
	});

	test("should derive schema matching golden file", () => {
		const generatedSchema = source.defaultState
			? deriveSchemaFromJson(source.defaultState)
			: {};

		expect(generatedSchema).toEqual(widgetFile.jsonSchema);
	});

	test("should render template with default data matching output preview", () => {
		const renderedOutput = renderTemplate(
			widgetFile.template,
			source.defaultState || {},
		);

		// The rendered output should match the pre-computed outputJsonPreview
		expect(renderedOutput).toEqual(widgetFile.outputJsonPreview);
	});
});

describe("Derivation Error Handling", () => {
	test("should throw error for malformed JSX", () => {
		const invalidJsx = "<Div></div>"; // Mismatched tags
		expect(() => deriveTemplateFromJsx(invalidJsx)).toThrow();
	});

	test("should throw error for empty JSX", () => {
		expect(() => deriveTemplateFromJsx("")).toThrow(
			"No valid JSX element found",
		);
	});
});
