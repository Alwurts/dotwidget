// src/app/editor/[[...slug]]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { CodePanel } from "@/components/editor/code-panel";
import { EditorLayout } from "@/components/editor/editor-layout";
import { PreviewPanel } from "@/components/editor/preview-panel";
import { WidgetListPanel } from "@/components/editor/widget-list-panel";
import { useWidgetStore } from "@/stores/widget-store";

export default function EditorPage() {
	const params = useParams();
	const slug = params.slug?.[0];

	const { activeWidgetId, setActiveWidgetId, loadDefaults, widgets } =
		useWidgetStore();

	// Load default widgets on initial mount
	useEffect(() => {
		loadDefaults();
	}, [loadDefaults]);

	// Set active widget based on URL slug
	useEffect(() => {
		setActiveWidgetId(slug || null);
	}, [slug, setActiveWidgetId]);

	const activeWidget = activeWidgetId ? widgets[activeWidgetId] : null;

	if (!activeWidget) {
		return (
			<div className="flex h-screen">
				<div className="w-80 border-r">
					<WidgetListPanel />
				</div>
				<div className="flex-1 flex items-center justify-center text-muted-foreground">
					<p>Select a widget to start editing, or create a new one.</p>
				</div>
			</div>
		);
	}

	return (
		<EditorLayout
			listPanel={<WidgetListPanel />}
			codePanel={<CodePanel widget={activeWidget} />}
			previewPanel={<PreviewPanel widget={activeWidget} />}
		/>
	);
}
