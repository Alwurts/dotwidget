import { openai } from "@ai-sdk/openai";
import {
	convertToModelMessages,
	createUIMessageStream,
	createUIMessageStreamResponse,
	stepCountIs,
	streamText,
} from "ai";
import type { AIUIMessage } from "@/types/ai";
import { getAgentSystemPrompt } from "./prompts/agent-prompt";
import { getAgentTools } from "./tools";
import type { DecodedWidget } from "@/types/widget-types";

export function generateResponse({
	messages,
	widget,
}: {
	messages: AIUIMessage[];
	widget: DecodedWidget;
}) {
	const stream = createUIMessageStream<AIUIMessage>({
		execute: ({ writer }) => {
			const result = streamText({
				model: openai("gpt-5-nano"),
				system: getAgentSystemPrompt(),
				messages: convertToModelMessages(messages),
				tools: getAgentTools(writer, { widget }),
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
