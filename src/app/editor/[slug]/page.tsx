"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { ChatPanel } from "@/components/editor/chat-panel";
import { CodePanel } from "@/components/editor/code-panel";
import { PreviewPanel } from "@/components/editor/preview-panel";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useWidgetStore } from "@/stores/widget-store";

export default function EditorPage() {
	const params = useParams();
	const slug = params.slug as string;

	const { setActiveWidgetId, widgets } = useWidgetStore();

	// Set active widget based on URL slug
	useEffect(() => {
		setActiveWidgetId(slug);
	}, [slug, setActiveWidgetId]);

	const activeWidget = widgets[slug];

	if (!activeWidget) {
		return (
			<div className="flex h-screen items-center justify-center text-muted-foreground">
				<p>Loading widget...</p>
			</div>
		);
	}

	return (
		<main className="h-screen overflow-hidden">
			<ResizablePanelGroup direction="horizontal">
				<ResizablePanel defaultSize={30} minSize={20}>
					<CodePanel widgetSource={activeWidget} />
				</ResizablePanel>
				<ResizableHandle />
				<ResizablePanel defaultSize={45} minSize={30}>
					<PreviewPanel widget={activeWidget} />
				</ResizablePanel>
				<ResizableHandle />
				<ResizablePanel defaultSize={25} minSize={20}>
					<ChatPanel widgetSource={activeWidget} />
				</ResizablePanel>
			</ResizablePanelGroup>
		</main>
	);
}
