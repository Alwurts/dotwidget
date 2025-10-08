// src/app/editor/[slug]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { CodePanel } from "@/components/editor/code-panel";
import { EditorLayout } from "@/components/editor/editor-layout";
import { PreviewPanel } from "@/components/editor/preview-panel";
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
		<EditorLayout
			codePanel={<CodePanel widget={activeWidget} />}
			previewPanel={<PreviewPanel widget={activeWidget} />}
		/>
	);
}
