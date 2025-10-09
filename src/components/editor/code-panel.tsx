// src/components/editor/code-panel.tsx
"use client";

import { useState } from "react";
import CodeEditor from "@/components/code-editor";
import { useWidgetStore } from "@/stores/widget-store";
import type { WidgetSource } from "@/types/widget-engine";

interface CodePanelProps {
	widget: WidgetSource;
}

export function CodePanel({ widget }: CodePanelProps) {
	const { updateWidgetSource } = useWidgetStore();

	const [jsxContent, setJsxContent] = useState(widget.view);
	const [jsonData, setJsonData] = useState(
		JSON.stringify(widget.defaultState || {}, null, 2),
	);

	// Auto-save changes
	const handleJsxChange = (newJsx: string) => {
		setJsxContent(newJsx);
		try {
			const newDefaultState = JSON.parse(jsonData);
			updateWidgetSource({
				id: widget.id,
				newView: newJsx,
				newDefaultState: newDefaultState,
			});
		} catch (_error) {
			// Invalid JSON, don't save yet
		}
	};

	const handleJsonChange = (newJson: string) => {
		setJsonData(newJson);
		try {
			const newDefaultState = JSON.parse(newJson);
			updateWidgetSource({
				id: widget.id,
				newView: jsxContent,
				newDefaultState: newDefaultState,
			});
		} catch (_error) {
			// Invalid JSON, don't save yet
		}
	};

	return (
		<div className="h-full flex flex-col">
			<div className="p-4 border-b">
				<h2 className="text-lg font-semibold">{widget.name}</h2>
				<p className="text-sm text-muted-foreground">
					Edit your widget's JSX and default data
				</p>
			</div>

			<div className="flex-1 p-4 space-y-4">
				<div className="flex-2 space-y-2">
					<h3 className="text-sm font-medium">Widget JSX (view)</h3>
					<CodeEditor
						content={jsxContent}
						language="jsx"
						editable
						height="100%"
						onChange={handleJsxChange}
					/>
				</div>

				<div className="flex-1 space-y-2">
					<h3 className="text-sm font-medium">Default State (defaultState)</h3>
					<CodeEditor
						content={jsonData}
						language="json"
						editable
						height="100%"
						onChange={handleJsonChange}
					/>
				</div>
			</div>
		</div>
	);
}
