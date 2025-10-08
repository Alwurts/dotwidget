import { ChatMain } from "@/components/chat/chat-main";
import { ChatHeader } from "@/components/chat/chat-header";
import type { AIUIMessage } from "@/types/ai";

export function Chat({
	chatId,
	initialMessages,
}: {
	chatId: string;
	initialMessages: AIUIMessage[];
}) {
	return (
		<div className="flex-1 flex flex-col h-full">
			<ChatHeader />
			<ChatMain initialMessages={initialMessages} chatId={chatId} />
		</div>
	);
}
