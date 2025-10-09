"use client";

import { Textarea } from "@/components/ui/textarea";
import { useWidgetStore } from "@/stores/widget-store";
import type { WidgetSource } from "@/types/widget-engine";

interface WidgetInstructionsInputProps {
	widgetSource: WidgetSource;
}

export function WidgetInstructionsInput({
	widgetSource,
}: WidgetInstructionsInputProps) {
	const widgetId = widgetSource.id;
	const instructions = widgetSource.instructions;

	const updateWidgetSource = useWidgetStore(
		(state) => state.updateWidgetSource,
	);

	return (
		<div className="p-4 border-b bg-muted/50">
			<label
				htmlFor={`${widgetId}-instructions`}
				className="block text-sm font-medium text-muted-foreground mb-2"
			>
				Extra Instructions
			</label>
			<Textarea
				id={`${widgetId}-instructions`}
				value={instructions}
				onChange={(e) =>
					updateWidgetSource({ id: widgetId, newInstructions: e.target.value })
				}
				rows={3}
				placeholder="Add any extra instructions for the AI..."
			/>
		</div>
	);
}
