import { convert } from "@redocly/json-to-json-schema";

/**
 * Derives a JSON Schema from a JSON object.
 * @param json - The JSON object to derive a schema from.
 * @returns The derived JSON Schema.
 */
export function deriveSchemaFromJson(json: object): object {
	const schema = convert(json, {
		targetSchema: "draft-05-oas", // 'draft-05-oas' | 'draft-2020-12'
		includeExamples: false,
		disableAdditionalProperties: true,
		inferRequired: true,
	});

	return schema;
}
