import { useMemo } from "react";
import { JSXWidgetRenderer } from "@/components/rendering/jsx-widget-renderer";
import { NodeWidgetRenderer } from "@/components/rendering/node-widget-renderer";
import * as WidgetEngine from "@/lib/widget-engine";
import type { WidgetSource } from "@/types/widget-engine";

export function WidgetSourcePreview({
	widgetSource,
	renderType,
}: {
	widgetSource: WidgetSource;
	renderType: "jsx" | "template";
}) {
	const jsxContent = widgetSource.view;
	const jsonData = widgetSource.defaultState
		? JSON.stringify(widgetSource.defaultState)
		: "{}";

	if (renderType === "jsx") {
		return (
			<JSXWidgetRenderer
				jsxString={jsxContent}
				onWidgetInteraction={() => {}}
				displayData={JSON.parse(jsonData)}
			/>
		);
	}

	return <TemplateDeriveAndRender widgetSource={widgetSource} />;
}

function TemplateDeriveAndRender({
	widgetSource,
}: {
	widgetSource: WidgetSource;
}) {
	const jsxContent = widgetSource.view;
	const jsonData = widgetSource.defaultState
		? JSON.stringify(widgetSource.defaultState)
		: "{}";

	const renderedUINode = useMemo(() => {
		try {
			const template = WidgetEngine.deriveTemplateFromJsx(jsxContent);
			if (!template) {
				return null;
			}
			const defaultState = JSON.parse(jsonData);
			const renderedUINode = WidgetEngine.renderTemplate(
				template,
				defaultState,
			);
			return renderedUINode;
		} catch (error) {
			console.error("Preview rendering error:", error);
			return null;
		}
	}, [jsxContent, jsonData]);

	if (renderedUINode) {
		return <NodeWidgetRenderer uiNode={renderedUINode} />;
	}

	return (
		<div className="flex items-center justify-center h-full text-muted-foreground">
			Unable to render preview
		</div>
	);
}
