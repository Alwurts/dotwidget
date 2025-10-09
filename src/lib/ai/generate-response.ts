import {
	convertToModelMessages,
	createUIMessageStream,
	createUIMessageStreamResponse,
	stepCountIs,
	streamText,
} from "ai";
import { openai } from "@/lib/ai/client";
import type { AIUIMessage } from "@/types/ai";
import type { WidgetSchema, WidgetSource } from "@/types/widget-engine";
import { getAgentSystemPrompt } from "./prompts/agent-prompt";
import { getAgentTools } from "./tools";

export function generateResponse({
	messages,
	instructions,
	widgetSource,
	widgetSchema,
}: {
	messages: AIUIMessage[];
	instructions: string;
	widgetSource: WidgetSource;
	widgetSchema: WidgetSchema;
}) {
	const stream = createUIMessageStream<AIUIMessage>({
		execute: ({ writer }) => {
			const result = streamText({
				model: openai("gpt-5-mini"),
				system: getAgentSystemPrompt({ widgetSource, instructions }),
				messages: convertToModelMessages(messages),
				tools: getAgentTools(writer, { widgetSource, widgetSchema }),
				stopWhen: stepCountIs(5),
				providerOptions: {
					openai: {
						reasoningEffort: "low", // minimal' | 'low' | 'medium' | 'high'
					},
				},
			});
			result.consumeStream();

			writer.merge(result.toUIMessageStream());
		},
		originalMessages: messages,
		onFinish: async ({ responseMessage }) => {
			console.log("onFinish responseMessage", responseMessage);
		},
	});

	return createUIMessageStreamResponse({ stream });
}
