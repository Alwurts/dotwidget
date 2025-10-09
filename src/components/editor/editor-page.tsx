"use client";

import { useEffect } from "react";
import { ChatPanel } from "@/components/editor/chat-panel";
import { CodePanel } from "@/components/editor/code-panel";
import { EditorManagerDialog } from "@/components/editor/editor-manager-dialog";
import { EditorSkeleton } from "@/components/editor/editor-skeleton";
import { PreviewPanel } from "@/components/editor/preview-panel";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useWidgetStore } from "@/stores/widget-store";

interface EditorPageProps {
	widgetId: string;
}

export function EditorPage({ widgetId }: EditorPageProps) {
	const {
		widgets,
		isWidgetManagerOpen,
		setWidgetManagerOpen,
		setActiveWidgetId,
	} = useWidgetStore();

	const activeWidget = widgets[widgetId];

	// Set active widget when component mounts
	useEffect(() => {
		if (activeWidget) {
			setActiveWidgetId(widgetId);
			setWidgetManagerOpen(false);
		} else {
			// Widget not found - show dialog
			setWidgetManagerOpen(true);
		}
	}, [widgetId, activeWidget, setActiveWidgetId, setWidgetManagerOpen]);

	if (!activeWidget) {
		return (
			<>
				<EditorSkeleton animated />
				<EditorManagerDialog
					open={isWidgetManagerOpen}
					onOpenChange={setWidgetManagerOpen}
				/>
			</>
		);
	}

	return (
		<>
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
			<EditorManagerDialog
				open={isWidgetManagerOpen}
				onOpenChange={setWidgetManagerOpen}
			/>
		</>
	);
}

export function EditorManagerPage() {
	const { isWidgetManagerOpen, setWidgetManagerOpen } = useWidgetStore();

	// Show dialog on mount
	useEffect(() => {
		setWidgetManagerOpen(true);
	}, [setWidgetManagerOpen]);

	return (
		<>
			<EditorSkeleton animated={false} />
			<EditorManagerDialog
				open={isWidgetManagerOpen}
				onOpenChange={setWidgetManagerOpen}
			/>
		</>
	);
}
