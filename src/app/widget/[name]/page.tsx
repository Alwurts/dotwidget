"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import CodeEditor from "@/components/code-editor";
import {
	type JsonWidgetNode,
	JsonWidgetRenderer,
} from "@/components/json-widget-renderer";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/components/ui/resizable";
import { getAllWidgets } from "@/lib/load-all-widgets";
import { decodeBase64, parseDecodedContent } from "@/lib/widget-utils";

export default function WidgetPage() {
	const params = useParams();
	const widgetName = params.name as string;

	const allWidgets = getAllWidgets();
	const widget = allWidgets.find((w) => w.name === widgetName);

	// Handler for widget interactions
	const handleWidgetInteraction = (widgetId: string, payload: string) => {
		console.log("Widget interaction:", { widgetId, payload });
	};

	if (!widget) {
		return (
			<div className="flex items-center justify-center h-64">
				<p className="text-muted-foreground">Widget not found</p>
			</div>
		);
	}

	// Prepare content for JSX source
	const decodedString = decodeBase64(widget.encodedWidget);
	const { view: jsxContent, isJSON: jsxIsJSON } = parseDecodedContent(
		decodedString,
		widget.encodedWidget,
	);

	// Prepare content for output preview
	const outputContent = JSON.stringify(widget.outputJsonPreview, null, 2);

	// Check if the output is a valid JSON structure for rendering
	const isRenderableJson =
		widget.outputJsonPreview &&
		typeof widget.outputJsonPreview === "object" &&
		"type" in widget.outputJsonPreview;

	return (
		<ResizablePanelGroup direction="horizontal" className="h-full">
			{/* Left Column - Widget Selection */}
			<ResizablePanel defaultSize={20} minSize={12} maxSize={30}>
				<div className="h-full overflow-y-auto">
					<div className="p-4 space-y-1">
						{allWidgets.map((w) => (
							<Link
								key={w.name}
								href={`/widget/${w.name}`}
								className={`
									block w-full text-left p-2 rounded-md transition-colors text-sm
									${
										widget?.name === w.name
											? "bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700"
											: "hover:bg-slate-100 dark:hover:bg-slate-800"
									}
								`}
							>
								<div className="font-medium truncate">{w.name}</div>
							</Link>
						))}
					</div>
				</div>
			</ResizablePanel>

			<ResizableHandle />

			{/* Middle Column - Vertically Split Code Editors */}
			<ResizablePanel defaultSize={55} minSize={35}>
				<ResizablePanelGroup direction="vertical" className="h-full">
					{/* JSX Source Section */}
					<ResizablePanel defaultSize={50} minSize={20}>
						<CodeEditor
							content={jsxContent || ""}
							isJSON={jsxIsJSON}
							height="100%"
						/>
					</ResizablePanel>

					<ResizableHandle />

					{/* Output Preview Section */}
					<ResizablePanel defaultSize={50} minSize={20}>
						<CodeEditor content={outputContent} isJSON={true} height="100%" />
					</ResizablePanel>
				</ResizablePanelGroup>
			</ResizablePanel>

			<ResizableHandle />

			{/* Right Column - Widget Preview */}
			<ResizablePanel defaultSize={25} minSize={15} maxSize={35}>
				<div className="h-full overflow-y-auto">
					<div className="p-4">
						<div className="border rounded-lg bg-muted/20 overflow-hidden">
							{isRenderableJson ? (
								<div className="p-4 overflow-auto max-h-[calc(100vh-8rem)]">
									<JsonWidgetRenderer
										jsonStructure={widget.outputJsonPreview as JsonWidgetNode}
										onWidgetInteraction={handleWidgetInteraction}
									/>
								</div>
							) : (
								<div className="flex items-center justify-center h-32 text-muted-foreground">
									<p>This JSON structure is not renderable as a widget.</p>
								</div>
							)}
						</div>
					</div>
				</div>
			</ResizablePanel>
		</ResizablePanelGroup>
	);
}
