import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMain } from "@/components/chat/chat-main";
import { WidgetInstructionsInput } from "@/components/chat/widget-instructions-input";
import type { AIUIMessage } from "@/types/ai";
import type { BaseWidget, WidgetSource } from "@/types/widget-engine";

export function Chat({
	chatId,
	widgetSource,
	initialMessages,
	packagedWidget,
}: {
	chatId: string;
	widgetSource: WidgetSource;
	initialMessages: AIUIMessage[];
	packagedWidget: BaseWidget | null;
}) {
	// const widgets = useWidgetStore((state) => state.widgets);
	// const widget = widgetId ? widgets[widgetId] : null;
	// const [instructions, setInstructions] = useState(widget?.instructions || "");

	return (
		<div className="flex-1 flex flex-col h-full">
			<ChatHeader />
			<WidgetInstructionsInput
				widgetSource={widgetSource}
				disabled={!packagedWidget}
			/>
			<ChatMain
				initialMessages={initialMessages}
				chatId={chatId}
				packagedWidget={packagedWidget}
			/>
		</div>
	);
}
