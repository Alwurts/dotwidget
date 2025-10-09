// src/components/widget-renderer.tsx
"use client";

import React, { memo, type ReactNode } from "react";
import type { WidgetUINode } from "@/types/widget-engine";
import { WidgetComponents } from "../widget-ui";
import { RendererErrorBoundary } from "./renderer-error-boundary";

interface WidgetRendererProps {
	uiNode: WidgetUINode;
	onInteraction?: (widgetId: string, payload: string) => void;
}

function renderNode(
	node: WidgetUINode,
	index: number,
	onInteraction?: (widgetId: string, payload: string) => void,
): ReactNode {
	if (!node || typeof node !== "object" || !node.type) {
		return null;
	}

	const { type, children, ...props } = node;
	const Component = WidgetComponents[type as keyof typeof WidgetComponents];

	if (!Component) {
		console.warn(`Unknown component type in UI Node: ${type}`);
		return (
			<div
				key={index}
				className="p-2 border border-red-200 bg-red-50 text-red-800 rounded text-sm"
			>
				Unknown component: {type}
			</div>
		);
	}

	const enhancedProps = { ...props };
	if (type === "Button" && props.onClickAction && onInteraction) {
		enhancedProps.onClick = () => {
			onInteraction(
				"button-click",
				JSON.stringify(props.onClickAction, null, 2),
			);
		};
	}

	// Recursively render children if they exist and the component is not a void element.
	// React handles void elements gracefully, so we don't need a hardcoded list.
	const renderedChildren =
		Array.isArray(children) && children.length > 0
			? children.map((child, idx) => renderNode(child, idx, onInteraction))
			: [];

	// Use React.createElement to avoid TypeScript issues with dynamic components
	return React.createElement(
		Component as React.ElementType,
		{ key: index, ...enhancedProps },
		...renderedChildren,
	);
}

export const NodeWidgetRenderer = memo(function NodeWidgetRenderer({
	uiNode,
	onInteraction,
}: WidgetRendererProps) {
	const fallbackUI = (
		<div className="p-4 border border-red-200 rounded-lg bg-red-50 text-red-800">
			<h3 className="font-semibold mb-2">Widget Error</h3>
			<p className="text-sm">
				Something went wrong while rendering this widget's UI Node.
			</p>
		</div>
	);

	return (
		<RendererErrorBoundary fallback={fallbackUI}>
			{renderNode(uiNode, 0, onInteraction)}
		</RendererErrorBoundary>
	);
});
