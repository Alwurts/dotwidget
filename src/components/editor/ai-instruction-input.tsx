// src/components/editor/ai-instruction-input.tsx

"use client";

import { experimental_useObject as useObject } from "@ai-sdk/react";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import {
	ChatInput,
	ChatInputSubmit,
	ChatInputTextArea,
} from "@/components/ui/chat-input";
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
			setInputValue("");
		},
	});

	useEffect(() => {
		if (object && isLoading) {
			updateWidgetSource({
				id: widgetId,
				newView: object.jsx,
				newDefaultState: object.defaultState,
			});
		}
	}, [object, updateWidgetSource, widgetId, isLoading]);

	const handleSubmit = () => {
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
			<div className="space-y-3">
				<div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
					<Sparkles className="w-4 h-4 text-purple-500" />
					Describe your changes
				</div>
				<ChatInput
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
					onSubmit={handleSubmit}
					loading={isLoading}
				>
					<ChatInputTextArea
						placeholder="e.g., 'Create a login form with a title, email input, and a submit button.'"
						disabled={isLoading}
					/>
					<ChatInputSubmit />
				</ChatInput>
				{error && (
					<p className="text-sm text-red-500">
						An error occurred: {error.message}
					</p>
				)}
			</div>
		</div>
	);
}
