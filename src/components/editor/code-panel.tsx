"use client";

import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import CodeMirror from "@uiw/react-codemirror";
import { basicSetup } from "codemirror";
import { Code } from "lucide-react";
import {
	AppHeader,
	AppHeaderIcon,
	AppHeaderTitle,
} from "@/components/layout/app-header";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useWidgetStore } from "@/stores/widget-store";
import type { WidgetSource } from "@/types/widget-engine";

interface CodePanelProps {
	widgetSource: WidgetSource;
}

export function CodePanel({ widgetSource }: CodePanelProps) {
	const updateWidgetSource = useWidgetStore(
		(state) => state.updateWidgetSource,
	);

	const jsxContent = widgetSource.view;
	const jsonData = widgetSource.defaultState
		? JSON.stringify(widgetSource.defaultState, null, 2)
		: "{}";

	const handleJsonChange = (value: string) => {
		try {
			// We only update the store if the JSON is valid to prevent crashes.
			const parsed = JSON.parse(value);
			updateWidgetSource({
				id: widgetSource.id,
				newDefaultState: parsed,
			});
		} catch (error) {
			// Don't update store if JSON is invalid
			console.warn("Invalid JSON, not updating store:", error);
		}
	};

	return (
		<div className="flex flex-col h-full">
			<AppHeader>
				<AppHeaderIcon>
					<Code />
				</AppHeaderIcon>
				<AppHeaderTitle>Editor</AppHeaderTitle>
			</AppHeader>
			<ResizablePanelGroup direction="vertical" className="flex-1">
				<ResizablePanel defaultSize={60} minSize={20}>
					<div className="flex flex-col h-full">
						<div className="px-4 py-2 border-b">
							<h3 className="text-sm font-medium text-muted-foreground">
								JSX Template
							</h3>
						</div>
						<div className="flex-1 overflow-auto">
							<CodeMirror
								value={jsxContent}
								extensions={[basicSetup, javascript({ jsx: true })]}
								editable
								onChange={(value) =>
									updateWidgetSource({ id: widgetSource.id, newView: value })
								}
								className="h-full"
								height="100%"
								theme="light"
							/>
						</div>
					</div>
				</ResizablePanel>
				<ResizableHandle />
				<ResizablePanel defaultSize={40} minSize={20}>
					<div className="flex flex-col h-full">
						<div className="px-4 py-2 border-b">
							<h3 className="text-sm font-medium text-muted-foreground">
								Default State (JSON)
							</h3>
						</div>
						<div className="flex-1 overflow-auto">
							<CodeMirror
								value={jsonData}
								extensions={[basicSetup, json()]}
								editable
								onChange={handleJsonChange}
								className="h-full"
								height="100%"
								theme="light"
							/>
						</div>
					</div>
				</ResizablePanel>
			</ResizablePanelGroup>
		</div>
	);
}
