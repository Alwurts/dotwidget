import { ChatHeader } from "@/components/chat/chat-header";
import { ChatMain } from "@/components/chat/chat-main";
import { WidgetInstructionsInput } from "@/components/chat/widget-instructions-input";
import type { AIUIMessage } from "@/types/ai";
import type { BaseWidget, WidgetSource } from "@/types/widget-engine";

export function Chat({
	chatId,
	widgetSource,
	initialMessages,
	selectedWidget,
}: {
	chatId: string;
	widgetSource: WidgetSource;
	initialMessages: AIUIMessage[];
	selectedWidget: BaseWidget;
}) {
	// const widgets = useWidgetStore((state) => state.widgets);
	// const widget = widgetId ? widgets[widgetId] : null;
	// const [instructions, setInstructions] = useState(widget?.instructions || "");

	return (
		<div className="flex-1 flex flex-col h-full">
			<ChatHeader />
			<WidgetInstructionsInput widgetSource={widgetSource} />
			{selectedWidget ? (
				<ChatMain
					initialMessages={initialMessages}
					chatId={chatId}
					selectedWidget={selectedWidget}
				/>
			) : (
				<div className="flex-1 flex items-center justify-center">
					<div className="text-center space-y-4">
						<h3 className="text-xl font-semibold text-muted-foreground">
							Select a Widget
						</h3>
						<p className="text-muted-foreground max-w-sm">
							Choose a widget from the left panel to start chatting about its
							structure and functionality.
						</p>
					</div>
				</div>
			)}
		</div>
	);
}
