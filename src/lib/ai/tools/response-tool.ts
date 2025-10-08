import { jsonSchema, tool, type UIMessageStreamWriter } from "ai";
import { z } from "zod";
import type { WidgetSchema, WidgetSource } from "@/types/widget-engine";

const responseToolOutputSchema = z
	.object({
		success: z.literal(true),
		jsx: z.string(),
		input: z.unknown(),
	})
	.or(
		z.object({
			success: z.literal(false),
			error: z.string(),
		}),
	);

export type ResponseToolOutput = z.infer<typeof responseToolOutputSchema>;

/**
 * Creates a response tool that the AI can use to signal completion of a task.
 * This tool allows the AI to respond to the user when it has finished processing.
 */
export const createResponseTool = (
	_dataStream: UIMessageStreamWriter,
	{
		widgetSource,
		widgetSchema,
	}: {
		widgetSource: WidgetSource;
		widgetSchema: WidgetSchema;
	},
) => {
	return tool({
		description:
			"Use this tool to respond to the user when you have finished the task that they asked for. Call this tool to signal completion and provide your final response.",
		inputSchema: jsonSchema(widgetSchema),
		outputSchema: responseToolOutputSchema,
		execute: async (input): Promise<ResponseToolOutput> => {
			try {
				const jsx = widgetSource.view;

				return {
					success: true,
					jsx,
					input,
				};
			} catch (error) {
				const errorMessage =
					error instanceof Error ? error.message : String(error);

				return { success: false, error: errorMessage };
			}
		},
	});
};
