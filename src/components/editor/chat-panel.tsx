"use client";

import { useMemo } from "react";
import { Chat } from "@/components/chat/chat";
import { packageWidgetFile } from "@/lib/widget-engine/packaging";
import type { AIUIMessage } from "@/types/ai";
import type { WidgetSource } from "@/types/widget-engine";

interface ChatPanelProps {
	widgetSource: WidgetSource;
}

export function ChatPanel({ widgetSource }: ChatPanelProps) {
	const packagedWidget = useMemo(
		() => packageWidgetFile(widgetSource),
		[widgetSource],
	);
	const initialMessages: AIUIMessage[] = [];
	const chatId = `editor-chat-${widgetSource.id}`;

	// The Chat component contains its own standardized header
	return (
		<div className="h-full border-l">
			<Chat
				chatId={chatId}
				widgetSource={widgetSource}
				initialMessages={initialMessages}
				packagedWidget={packagedWidget}
			/>
		</div>
	);
}
