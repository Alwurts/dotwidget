"use client";

import CodeEditor from "../code-editor";
import {
	type JsonWidgetNode,
	JsonWidgetRenderer,
} from "../json-widget-renderer";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface OutputPreviewSectionProps {
	outputJsonPreview: unknown;
}

export default function OutputPreviewSection({
	outputJsonPreview,
}: OutputPreviewSectionProps) {
	const formatJSON = (obj: unknown): string => {
		return JSON.stringify(obj, null, 2);
	};

	// Handler for widget interactions
	const handleWidgetInteraction = (widgetId: string, payload: string) => {
		console.log("Widget interaction:", { widgetId, payload });
		// You can extend this to handle specific widget interactions as needed
	};

	// Check if the output is a valid JSON structure for rendering
	const isRenderableJson =
		outputJsonPreview &&
		typeof outputJsonPreview === "object" &&
		"type" in outputJsonPreview;

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-3">
					<span className="text-2xl">👁️</span>
					Rendered Output Preview
				</CardTitle>
				<CardDescription>
					The final JSON structure after template processing - shows exactly
					what ChatKit renders on the server-side
				</CardDescription>
			</CardHeader>
			<CardContent>
				<Tabs defaultValue="code" className="w-full">
					<TabsList className="grid w-full grid-cols-2">
						<TabsTrigger value="code">JSON Code</TabsTrigger>
						<TabsTrigger value="preview">Visual Preview</TabsTrigger>
					</TabsList>
					<TabsContent value="code" className="mt-4">
						<CodeEditor content={formatJSON(outputJsonPreview)} />
					</TabsContent>
					<TabsContent value="preview" className="mt-4">
						{isRenderableJson ? (
							<div className="border rounded-lg p-4 bg-muted/20">
								<JsonWidgetRenderer
									jsonStructure={outputJsonPreview as JsonWidgetNode}
									onWidgetInteraction={handleWidgetInteraction}
								/>
							</div>
						) : (
							<div className="flex items-center justify-center h-32 text-muted-foreground">
								<p>This JSON structure is not renderable as a widget.</p>
							</div>
						)}
					</TabsContent>
				</Tabs>
			</CardContent>
		</Card>
	);
}
