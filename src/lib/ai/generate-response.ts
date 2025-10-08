import { openai } from "@ai-sdk/openai";
import {
	convertToModelMessages,
	createUIMessageStream,
	createUIMessageStreamResponse,
	stepCountIs,
	streamText,
} from "ai";
import type { AIUIMessage } from "@/types/ai";
import type { WidgetSchema, WidgetSource } from "@/types/widget-engine";
import { getAgentSystemPrompt } from "./prompts/agent-prompt";
import { getAgentTools } from "./tools";

export function generateResponse({
	messages,
	widgetSource,
	widgetSchema,
}: {
	messages: AIUIMessage[];
	widgetSource: WidgetSource;
	widgetSchema: WidgetSchema;
}) {
	const stream = createUIMessageStream<AIUIMessage>({
		execute: ({ writer }) => {
			const result = streamText({
				model: openai("gpt-5-nano"),
				system: getAgentSystemPrompt(),
				messages: convertToModelMessages(messages),
				tools: getAgentTools(writer, { widgetSource, widgetSchema }),
				stopWhen: stepCountIs(5),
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
