// src/components/editor/code-panel.tsx
"use client";

import { useState } from "react";
import CodeSection from "@/components/code-section";
import type { EditableWidget } from "@/stores/widget-store";
import { useWidgetStore } from "@/stores/widget-store";

interface CodePanelProps {
	widget: EditableWidget;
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
			updateWidgetSource(widget.id, newJsx, newDefaultState);
		} catch (_error) {
			// Invalid JSON, don't save yet
		}
	};

	const handleJsonChange = (newJson: string) => {
		setJsonData(newJson);
		try {
			const newDefaultState = JSON.parse(newJson);
			updateWidgetSource(widget.id, jsxContent, newDefaultState);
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

			<div className="flex-1 overflow-y-auto p-4 space-y-4">
				<CodeSection
					title="Widget JSX (view)"
					propertyName="jsx"
					content={jsxContent}
					onChange={handleJsxChange}
					editable
					contentType="jsx"
				/>

				<CodeSection
					title="Default State (defaultState)"
					propertyName="jsonData"
					content={jsonData}
					onChange={handleJsonChange}
					editable
					contentType="json"
				/>
			</div>
		</div>
	);
}
