"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import CollapsibleCodeSection from "@/components/collapsible-code-section";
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
import { formatTemplate } from "@/lib/widget-utils";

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

	// Prepare content for different sections
	const jsxContent = widget.jsx;
	// Format the template to handle Jinja2 syntax and make it readable JSON
	const templateContent = formatTemplate(widget.template);
	const jsonSchemaContent = JSON.stringify(widget.jsonSchema, null, 2);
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

			{/* Middle Column - Code Sections */}
			<ResizablePanel defaultSize={55} minSize={35}>
				<div className="h-full overflow-y-auto p-4 space-y-4">
					<CollapsibleCodeSection
						title="Decoded JSX Source"
						propertyName="jsx"
						content={jsxContent || ""}
						language="jsx"
						editable={false}
						defaultExpanded={true}
					/>

					<CollapsibleCodeSection
						title="Template Structure"
						propertyName="template"
						content={templateContent}
						language="json"
						editable={false}
						defaultExpanded={false}
					/>

					<CollapsibleCodeSection
						title="JSON Schema"
						propertyName="jsonSchema"
						content={jsonSchemaContent}
						language="json"
						editable={false}
						defaultExpanded={false}
					/>

					<CollapsibleCodeSection
						title="Output JSON Preview"
						propertyName="outputJsonPreview"
						content={outputContent}
						language="json"
						editable={false}
						defaultExpanded={false}
					/>
				</div>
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
