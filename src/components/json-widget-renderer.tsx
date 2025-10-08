"use client";

import { memo, type ReactNode } from "react";
import { WidgetComponents } from "./widget-ui";

// Define the JSON node type
export interface JsonWidgetNode {
	type: string;
	children?: JsonWidgetNode[];
	[key: string]: unknown;
}

// Component map - maps JSON type strings to React components
const componentMap = WidgetComponents;

// Void elements that cannot have children
const voidElements = new Set(["Divider", "Image", "DatePicker", "Spacer"]);

/**
 * Recursively renders a JSON widget structure into React components
 */
function renderJsonNode(
	node: JsonWidgetNode,
	index: number,
	onWidgetInteraction?: (widgetId: string, payload: string) => void,
): ReactNode {
	if (!node || typeof node !== "object") {
		return null;
	}

	const { type, children, ...props } = node;

	// Get the component from the map
	const Component = componentMap[type as keyof typeof componentMap];

	if (!Component) {
		console.warn(`Unknown component type: ${type}`);
		return (
			<div
				key={index}
				className="p-2 border border-red-200 bg-red-50 text-red-800 rounded text-sm"
			>
				Unknown component: {type}
			</div>
		);
	}

	// Handle button click actions
	const enhancedProps = { ...props };
	if (type === "Button" && props.onClickAction && onWidgetInteraction) {
		enhancedProps.onClick = () => {
			onWidgetInteraction(
				"button-click",
				JSON.stringify(props.onClickAction, null, 2),
			);
		};
	}

	// Void elements cannot have children
	if (voidElements.has(type)) {
		return (
			// @ts-expect-error - Void elements don't accept children
			<Component key={index} {...enhancedProps} />
		);
	}

	// Recursively render children for non-void elements
	const renderedChildren = children?.map((child, idx) =>
		renderJsonNode(child, idx, onWidgetInteraction),
	);

	// Render the component with its props and children
	return (
		// @ts-expect-error - We need to use the Component to render the children
		<Component key={index} {...enhancedProps}>
			{renderedChildren}
		</Component>
	);
}

/**
 * Main JSON Widget Renderer component
 */
export const JsonWidgetRenderer = memo(function JsonWidgetRenderer({
	jsonStructure,
	onWidgetInteraction,
}: {
	jsonStructure: JsonWidgetNode | JsonWidgetNode[];
	onWidgetInteraction?: (widgetId: string, payload: string) => void;
}) {
	// Handle both single node and array of nodes
	if (Array.isArray(jsonStructure)) {
		return (
			<>
				{jsonStructure.map((node, idx) =>
					renderJsonNode(node, idx, onWidgetInteraction),
				)}
			</>
		);
	}

	return <>{renderJsonNode(jsonStructure, 0, onWidgetInteraction)}</>;
});
