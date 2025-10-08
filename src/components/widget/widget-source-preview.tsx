import type { WidgetSource } from "@/types/widget-engine";
import { JSXWidgetRenderer } from "../jsx-widget-renderer";
import { useMemo } from "react";
import * as WidgetEngine from "@/lib/widget-engine";
import { WidgetRenderer } from "../widget-renderer";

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
		return <WidgetRenderer uiNode={renderedUINode} />;
	}

	return (
		<div className="flex items-center justify-center h-full text-muted-foreground">
			Unable to render preview
		</div>
	);
}
