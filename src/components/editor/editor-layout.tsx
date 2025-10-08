// src/components/editor/editor-layout.tsx
import type { ReactNode } from "react";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/components/ui/resizable";

interface EditorLayoutProps {
	listPanel: ReactNode;
	codePanel: ReactNode;
	previewPanel: ReactNode;
}

export function EditorLayout({
	listPanel,
	codePanel,
	previewPanel,
}: EditorLayoutProps) {
	return (
		<div className="h-screen">
			<ResizablePanelGroup direction="horizontal">
				{/* Widget List Panel */}
				<ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
					{listPanel}
				</ResizablePanel>

				<ResizableHandle />

				{/* Code Panel */}
				<ResizablePanel defaultSize={40} minSize={30}>
					{codePanel}
				</ResizablePanel>

				<ResizableHandle />

				{/* Preview Panel */}
				<ResizablePanel defaultSize={40} minSize={30}>
					{previewPanel}
				</ResizablePanel>
			</ResizablePanelGroup>
		</div>
	);
}
