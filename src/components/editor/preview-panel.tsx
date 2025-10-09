"use client";

import { Eye } from "lucide-react";
import { useState } from "react";
import {
	AppHeader,
	AppHeaderIcon,
	AppHeaderTitle,
} from "@/components/layout/app-header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { WidgetSourcePreview } from "@/components/widget/widget-source-preview";
import { cn } from "@/lib/utils";
import type { WidgetSource } from "@/types/widget-engine";
import { AIInstructionInput } from "./ai-instruction-input"; // <-- Import the new component

interface PreviewPanelProps {
	widget: WidgetSource;
}

type ViewportSize = "sm" | "md" | "lg";

const viewportWidths: Record<ViewportSize, string> = {
	sm: "w-[270px]",
	md: "w-[320px]",
	lg: "w-[448px]",
};

export function PreviewPanel({ widget }: PreviewPanelProps) {
	const [viewportSize, setViewportSize] = useState<ViewportSize>("md");

	return (
		<div className="flex flex-col h-full">
			<AppHeader>
				<AppHeaderIcon>
					<Eye />
				</AppHeaderIcon>
				<AppHeaderTitle>Preview</AppHeaderTitle>
				<div className="flex-1" />
				<ToggleGroup
					type="single"
					size="sm"
					variant="outline"
					value={viewportSize}
					onValueChange={(value: ViewportSize) => {
						if (value) {
							setViewportSize(value);
						}
					}}
					aria-label="Viewport size"
				>
					<ToggleGroupItem value="sm" aria-label="Small size">
						S
					</ToggleGroupItem>
					<ToggleGroupItem value="md" aria-label="Medium size">
						M
					</ToggleGroupItem>
					<ToggleGroupItem value="lg" aria-label="Large size">
						L
					</ToggleGroupItem>
				</ToggleGroup>
			</AppHeader>

			{/* Main content area */}
			<div className="flex-1 flex flex-col bg-muted overflow-hidden">
				{/* Scrollable preview area */}
				<ScrollArea className="flex-1 p-4">
					<div className="flex justify-center items-start p-4 min-h-full">
						<div
							className={cn(
								"transition-all duration-300 ease-in-out",
								viewportWidths[viewportSize],
							)}
						>
							<WidgetSourcePreview widgetSource={widget} renderType="jsx" />
						</div>
					</div>
				</ScrollArea>

				{/* AI Instruction Input at the bottom */}
				<AIInstructionInput widgetId={widget.id} />
			</div>
		</div>
	);
}
