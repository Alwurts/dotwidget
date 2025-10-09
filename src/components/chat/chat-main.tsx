"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useState } from "react";
import {
	ChatMessage,
	ChatMessagesSkeleton,
} from "@/components/chat/chat-message";
import {
	ChatInput,
	ChatInputSubmit,
	ChatInputTextArea,
} from "@/components/ui/chat-input";
import { ChatMessageArea } from "@/components/ui/chat-message-area";
import type { AIUIMessage } from "@/types/ai";
import type { BaseWidget } from "@/types/widget-engine";

export function ChatMain({
	initialMessages,
	chatId,
	packagedWidget,
}: {
	initialMessages: AIUIMessage[];
	chatId: string;
	packagedWidget: BaseWidget | null;
}) {
	const { messages, sendMessage, status, stop } = useChat<AIUIMessage>({
		id: chatId,
		messages: initialMessages,
		transport: new DefaultChatTransport({
			api: "/api/widget-chat",
		}),
	});
	const [input, setInput] = useState("");

	useEffect(() => {
		console.log("messages", messages);
	}, [messages]);

	const isLoading = false;

	const isAIStreaming = status === "streaming" || status === "submitted";

	const handleSendMessage = async () => {
		await sendMessage(
			{ text: input },
			{
				body: {
					packagedWidget,
				},
			},
		);

		setInput("");
	};

	return (
		<div className="flex-1 flex flex-col overflow-y-auto">
			<ChatMessageArea
				scrollButtonAlignment="center"
				className="overflow-y-auto flex-1"
			>
				<div className="max-w-2xl mx-auto w-full px-8 py-8 space-y-4">
					{isLoading ? (
						<ChatMessagesSkeleton />
					) : messages.length > 0 ? (
						messages.map((message) => {
							return <ChatMessage key={message.id} message={message} />;
						})
					) : (
						<div className="flex flex-1 flex-col items-center justify-center">
							<div className="text-center text-xl font-bold text-muted-foreground">
								{packagedWidget ? "Test Chat" : "Please check your widget code"}
							</div>
						</div>
					)}
				</div>
			</ChatMessageArea>
			<div className="p-4 max-w-2xl mx-auto w-full">
				<ChatInput
					value={input}
					onChange={(e) => setInput(e.target.value)}
					onSubmit={handleSendMessage}
					loading={isAIStreaming}
					onStop={packagedWidget ? () => stop() : undefined}
				>
					<ChatInputTextArea
						disabled={isAIStreaming || !packagedWidget}
						placeholder="Type a message..."
					/>
					<ChatInputSubmit />
				</ChatInput>
			</div>
		</div>
	);
}
