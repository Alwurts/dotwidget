// src/components/editor/ai-instruction-input.tsx

"use client";

import { experimental_useObject as useObject } from "@ai-sdk/react";
import { Loader2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useWidgetStore } from "@/stores/widget-store";
import { widgetGenerationSchema } from "@/types/widget-generation";

interface AIInstructionInputProps {
	widgetId: string;
}

export function AIInstructionInput({ widgetId }: AIInstructionInputProps) {
	const [inputValue, setInputValue] = useState("");
	const { widgets, updateWidgetSource } = useWidgetStore();
	const activeWidget = widgets[widgetId];

	const { object, submit, isLoading, error } = useObject({
		api: "/api/widget-generator",
		schema: widgetGenerationSchema,
		onFinish: ({ object }) => {
			console.log("onfinish object", object);
			if (object) {
				updateWidgetSource({
					id: widgetId,
					newView: object.jsx,
					newDefaultState: object.defaultState,
				});
			}
		},
	});

	useEffect(() => {
		console.log("object", object);
	}, [object]);

	// useEffect(() => {
	// 	if (object) {
	// 		updateWidgetSource({
	// 			id: widgetId,
	// 			newView: object.jsx,
	// 			newDefaultState: object.defaultState,
	// 		});
	// 		// Clear input for next instruction
	// 		setInputValue("");
	// 	}
	// }, [object, updateWidgetSource, widgetId]);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!inputValue.trim() || !activeWidget) {
			return;
		}

		submit({
			currentWidgetSource: activeWidget,
			userInstructions: inputValue,
		});
	};

	if (!activeWidget) {
		return null;
	}

	return (
		<div className="p-4 border-t bg-background">
			<form onSubmit={handleSubmit} className="space-y-3">
				<label
					htmlFor={`${widgetId}-ai-instructions`}
					className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
				>
					<Sparkles className="w-4 h-4 text-purple-500" />
					Describe your changes
				</label>
				<Textarea
					id={`${widgetId}-ai-instructions`}
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
					placeholder="e.g., 'Create a login form with a title, email input, and a submit button.'"
					rows={3}
					disabled={isLoading}
				/>
				{error && (
					<p className="text-sm text-red-500">
						An error occurred: {error.message}
					</p>
				)}
				<div className="flex justify-end">
					<Button type="submit" disabled={isLoading || !inputValue.trim()}>
						{isLoading ? (
							<>
								<Loader2 className="w-4 h-4 mr-2 animate-spin" />
								Generating...
							</>
						) : (
							"Generate"
						)}
					</Button>
				</div>
			</form>
		</div>
	);
}
