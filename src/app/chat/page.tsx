"use client";

import { useState } from "react";
//import { Chat } from "@/components/chat/chat";
import { getAllWidgetFiles } from "@/lib/load-widget-files";
//import type { AIUIMessage } from "@/types/ai";
import type { BaseWidget } from "@/types/widget-engine";

export default function ChatPage() {
	const [selectedWidget, setSelectedWidget] = useState<BaseWidget | null>(null);
	const allWidgets = getAllWidgetFiles();
	//const initialMessages: AIUIMessage[] = [];

	return (
		<div className="flex h-screen">
			{/* Left Panel - Widget Selector */}
			<div className="w-80 border-r bg-muted/30">
				<div className="p-4 border-b">
					<h2 className="text-lg font-semibold">Select Widget</h2>
					<p className="text-sm text-muted-foreground">
						Choose a widget to chat about
					</p>
				</div>
				<div className="p-4 space-y-2 max-h-full overflow-y-auto">
					{allWidgets.map((widget) => (
						<button
							key={widget.name}
							type="button"
							onClick={() => setSelectedWidget(widget)}
							className={`w-full text-left p-3 rounded-lg border transition-colors hover:bg-muted ${
								selectedWidget?.name === widget.name
									? "bg-primary/10 border-primary"
									: "border-border"
							}`}
						>
							<div className="font-medium">{widget.name}</div>
							<div className="text-sm text-muted-foreground mt-1">
								Version {widget.version}
							</div>
						</button>
					))}
				</div>
			</div>

			{/* Right Panel - Chat */}
			<div className="flex-1">
				{/* <Chat
					chatId="widget-chat"
					initialMessages={initialMessages}
					selectedWidget={selectedWidget}
				/> */}
			</div>
		</div>
	);
}
