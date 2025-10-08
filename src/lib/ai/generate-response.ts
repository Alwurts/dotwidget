import { openai } from "@ai-sdk/openai";
import type { AIUIMessage } from "@/types/ai";
import {
	convertToModelMessages,
	createUIMessageStream,
	createUIMessageStreamResponse,
	stepCountIs,
	streamText,
} from "ai";
import { getAgentSystemPrompt } from "./prompts/agent-prompt";
import { getAgentTools } from "./tools";

export function generateResponse({
	messages,
}: {
	messages: AIUIMessage[];
}) {
	const stream = createUIMessageStream<AIUIMessage>({
		execute: ({ writer }) => {
			writer.write({
				type: "start",
				messageId: "test-message-id",
			});

			const result = streamText({
				model: openai("gpt-5-nano"),
				system: getAgentSystemPrompt(),
				messages: convertToModelMessages(messages),
				tools: getAgentTools(writer),
				stopWhen: stepCountIs(5),
			});

			result.consumeStream();

			writer.merge(result.toUIMessageStream({ sendStart: false }));
		},
		originalMessages: messages,
		onFinish: async ({ responseMessage }) => {
			console.log("onFinish responseMessage", responseMessage);
	
		},
	});

	return createUIMessageStreamResponse({ stream });
}
