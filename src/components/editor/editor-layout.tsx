// src/components/editor/editor-layout.tsx
import type { ReactNode } from "react";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/components/ui/resizable";

interface EditorLayoutProps {
	codePanel: ReactNode;
	previewPanel: ReactNode;
}

export function EditorLayout({ codePanel, previewPanel }: EditorLayoutProps) {
	return (
		<div className="h-screen">
			<ResizablePanelGroup direction="horizontal">
				{/* Code Panel */}
				<ResizablePanel defaultSize={50} minSize={30}>
					{codePanel}
				</ResizablePanel>

				<ResizableHandle />

				{/* Preview Panel */}
				<ResizablePanel defaultSize={50} minSize={30}>
					{previewPanel}
				</ResizablePanel>
			</ResizablePanelGroup>
		</div>
	);
}
