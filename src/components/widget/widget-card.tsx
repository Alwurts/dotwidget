"use client";

import { JSXWidgetRenderer } from "@/components/rendering/jsx-widget-renderer";
import { Card, CardContent } from "@/components/ui/card";
import type { WidgetSource } from "@/types/widget-engine";

interface WidgetCardProps {
	widgetSource: WidgetSource;
	onClick: () => void;
}

export default function WidgetCard({ widgetSource, onClick }: WidgetCardProps) {
	const jsxPreview = widgetSource.view;
	const hasJsxPreview = jsxPreview && jsxPreview.trim().length > 0;

	const displayData = widgetSource.defaultState;

	// Handler for widget interactions (prevent card click propagation)
	const handleWidgetInteraction = (widgetId: string, payload: string) => {
		console.log("Widget interaction in card:", { widgetId, payload });
		// Prevent the card click from firing
	};

	return (
		<Card
			className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 w-full min-w-[180px mx-auto`}
			onClick={onClick}
		>
			<CardContent className="p-4">
				{/* Widget Preview */}
				<div className="min-h-[180px] flex items-center justify-center mb-3 overflow-hidden">
					{hasJsxPreview ? (
						<div className="w-full h-full flex items-center justify-center">
							<JSXWidgetRenderer
								jsxString={jsxPreview}
								displayData={displayData}
								onWidgetInteraction={handleWidgetInteraction}
								state="read-only"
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
					<h3 className="font-semibold text-sm truncate">
						{widgetSource.name}
					</h3>
				</div>
			</CardContent>
		</Card>
	);
}
