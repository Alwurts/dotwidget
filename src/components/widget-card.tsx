"use client";

import type { WidgetUINode } from "@/types/widget-engine";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { WidgetRenderer } from "./widget-renderer";

interface WidgetCardProps {
	name: string;
	version: string;
	outputJsonPreview?: unknown;
	onClick: () => void;
	isSelected?: boolean;
}

export default function WidgetCard({
	name,
	version,
	outputJsonPreview,
	onClick,
	isSelected = false,
}: WidgetCardProps) {
	// Check if we can render a preview
	const isRenderable =
		outputJsonPreview &&
		typeof outputJsonPreview === "object" &&
		"type" in outputJsonPreview;

	// Handler for widget interactions (prevent card click propagation)
	const handleWidgetInteraction = (widgetId: string, payload: string) => {
		console.log("Widget interaction in card:", { widgetId, payload });
		// Prevent the card click from firing
	};

	return (
		<Card
			className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 ${
				isSelected ? "ring-2 ring-blue-500 shadow-lg" : ""
			}`}
			onClick={onClick}
		>
			<CardContent className="p-4">
				{/* Widget Preview */}
				<div className="min-h-[100px] flex items-center justify-center mb-3">
					{isRenderable ? (
						<div className="w-full">
							<WidgetRenderer
								uiNode={outputJsonPreview as WidgetUINode}
								onInteraction={handleWidgetInteraction}
							/>
						</div>
					) : (
						<div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
							<svg
								className="w-6 h-6"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								aria-label="Widget icon"
							>
								<title>Widget icon</title>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z"
								/>
							</svg>
						</div>
					)}
				</div>

				{/* Widget Name and Version */}
				<div className="text-center space-y-2">
					<h3 className="font-semibold text-sm truncate">{name}</h3>
					<Badge variant="secondary" className="text-xs">
						v{version}
					</Badge>
				</div>

				{/* Selected Indicator */}
				{isSelected && (
					<Badge variant="default" className="absolute top-2 right-2">
						Selected
					</Badge>
				)}
			</CardContent>
		</Card>
	);
}
