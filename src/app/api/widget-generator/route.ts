import { streamObject } from "ai";
import { openai } from "@/lib/ai/client";
import {
	getWidgetGeneratorContextPrompt,
	getWidgetGeneratorSystemPrompt,
} from "@/lib/ai/prompts/widget-generator-prompt";
import type { WidgetSource } from "@/types/widget-engine";
import { widgetGenerationSchema } from "@/types/widget-generation";

export const maxDuration = 60;

export async function POST(req: Request) {
	const {
		currentWidgetSource,
		userInstructions,
	}: { currentWidgetSource: WidgetSource; userInstructions: string } =
		await req.json();

	// Validate input
	if (typeof userInstructions !== "string" || !userInstructions) {
		return new Response("Invalid input: userInstructions is required.", {
			status: 400,
		});
	}

	const result = streamObject({
		model: openai("gpt-5-mini"),
		schema: widgetGenerationSchema,
		system: getWidgetGeneratorSystemPrompt(),
		prompt: getWidgetGeneratorContextPrompt({
			currentWidgetSource,
			userInstructions,
		}),
		providerOptions: {
			openai: {
				reasoningEffort: "low", // minimal' | 'low' | 'medium' | 'high'
			},
		},
	});

	// Return the generated object as JSON
	return result.toTextStreamResponse();
}
