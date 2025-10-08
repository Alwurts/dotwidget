"use client";

import { json } from "@codemirror/lang-json";
import CodeMirror from "@uiw/react-codemirror";
import { basicSetup } from "codemirror";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { WidgetSourcePreview } from "@/components/widget/widget-source-preview";
import { useWidgetStore } from "@/stores/widget-store";
import type { WidgetSource } from "@/types/widget-engine";

function PreviewColumn({ widgetSource }: { widgetSource: WidgetSource }) {
	return (
		<div className="w-1/2 bg-muted flex flex-col">
			<div className="p-4 border">
				<h2 className="text-lg font-semibold">Live Preview</h2>
				<p className="text-sm text-muted-foreground">
					See your widget in action
				</p>
			</div>

			<div className="flex flex-col h-full p-4">
				<WidgetSourcePreview widgetSource={widgetSource} renderType="jsx" />˝
			</div>
			<div className="flex flex-col h-full p-4">
				<WidgetSourcePreview
					widgetSource={widgetSource}
					renderType="template"
				/>
				˝
			</div>
		</div>
	);
}

function CodeColumn({ widgetSource }: { widgetSource: WidgetSource }) {
	const jsxContent = widgetSource.view;
	const jsonData = widgetSource.defaultState
		? JSON.stringify(widgetSource.defaultState)
		: "{}";

	const updateWidgetSource = useWidgetStore(
		(state) => state.updateWidgetSource,
	);
	return (
		<div className="w-1/2 flex flex-col">
			{/* JSX Editor - 50% height */}
			<div className="flex flex-col h-1/2 border-b">
				<div className="px-4 py-2 bg-muted border-b">
					<h2 className="text-sm font-semibold">JSX Template</h2>
				</div>
				<div className="flex-1 overflow-auto">
					<CodeMirror
						value={jsxContent}
						extensions={[basicSetup]}
						editable
						onChange={(value) =>
							updateWidgetSource({ id: widgetSource.id, newView: value })
						}
						className="h-full"
					/>
				</div>
			</div>

			{/* JSON Editor - 50% height */}
			<div className="flex flex-col h-1/2">
				<div className="px-4 py-2 bg-muted border-b">
					<h2 className="text-sm font-semibold">Default State (JSON)</h2>
				</div>
				<div className="flex-1 overflow-auto">
					<CodeMirror
						value={jsonData}
						extensions={[basicSetup, json()]}
						editable
						onChange={(value) =>
							updateWidgetSource({
								id: widgetSource.id,
								newDefaultState: JSON.parse(value),
							})
						}
						className="h-full"
					/>
				</div>
			</div>
		</div>
	);
}

function EditorLayout({ widgetSource }: { widgetSource: WidgetSource }) {
	return (
		<div className="flex h-screen">
			<CodeColumn widgetSource={widgetSource} />
			<PreviewColumn widgetSource={widgetSource} />
		</div>
	);
}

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

	return <EditorLayout widgetSource={activeWidget} />;
}
