// src/components/editor/preview-panel.tsx
"use client";

import { useMemo } from "react";
import { WidgetRenderer } from "@/components/widget-renderer";
import * as WidgetEngine from "@/lib/widget-engine";
import type { WidgetSource } from "@/types/widget-engine";

interface PreviewPanelProps {
	widget: WidgetSource;
}

export function PreviewPanel({ widget }: PreviewPanelProps) {
	const renderedUINode = useMemo(() => {
		try {
			const template = WidgetEngine.deriveTemplateFromJsx(widget.view);
			console.log("template", template);
			console.log("widget.defaultState", widget.defaultState);
			const renderedUINode = WidgetEngine.renderTemplate(
				template,
				widget.defaultState || {},
			);
			console.log("renderedUINode", renderedUINode);
			return renderedUINode;
		} catch (error) {
			console.error("Preview rendering error:", error);
			return null;
		}
	}, [widget.view, widget.defaultState]);

	return (
		<div className="h-full flex flex-col">
			<div className="p-4 border-b">
				<h2 className="text-lg font-semibold">Live Preview</h2>
				<p className="text-sm text-muted-foreground">
					See your widget in action
				</p>
			</div>

			<div className="flex-1 overflow-y-auto p-4">
				<div className="border rounded-lg p-4 bg-white dark:bg-slate-900 min-h-full">
					{renderedUINode ? (
						<WidgetRenderer uiNode={renderedUINode} />
					) : (
						<div className="flex items-center justify-center h-32 text-muted-foreground">
							<p>Unable to render preview. Check your JSX syntax.</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
