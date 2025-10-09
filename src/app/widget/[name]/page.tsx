"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import CodeEditorAndPreview from "@/components/code-editor-and-preview";
import { Button } from "@/components/ui/button";
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from "@/components/ui/resizable";
import { getAllWidgetFiles } from "@/lib/load-widget-files";
import {
	deriveTemplateFromJsx,
	renderTemplate,
	unpackWidgetFile,
} from "@/lib/widget-engine";
import type { WidgetSource } from "@/types/widget-engine";

export default function WidgetPage() {
	const params = useParams();
	const widgetName = params.name as string;

	const allWidgets = getAllWidgetFiles();
	const widgetFile = allWidgets.find((w) => w.name === widgetName);
	const widget: WidgetSource | undefined = widgetFile
		? unpackWidgetFile(widgetFile)
		: undefined;

	// State for controlling which sections are visible
	const [visibleSections, setVisibleSections] = useState({
		jsonData: true,
		jsxSource: true,
		constructedTemplate: true,
		template: false,
		jsonSchema: false,
		outputJsonPreview: false,
		constructedParsedResult: true,
		parsedResult: false,
	});

	// State for editable JSX content
	const [jsxContent, setJsxContent] = useState("");

	// State for editable JSON data
	const [jsonData, setJsonData] = useState(() => {
		// Use defaultState from the widget source
		if (widget?.defaultState) {
			return JSON.stringify(widget.defaultState, null, 2);
		}
		return "{}";
	});

	// Initialize JSX content when widget loads
	useEffect(() => {
		if (widget?.view) {
			setJsxContent(widget.view);
		}
	}, [widget?.view]);

	// Initialize JSON data when widget loads
	useEffect(() => {
		// Use defaultState from the widget source
		if (widget?.defaultState) {
			setJsonData(JSON.stringify(widget.defaultState, null, 2));
		} else if (widget && jsonData === "{}") {
			// Keep existing data if widget doesn't have defaultState and we already have data
			setJsonData("{}");
		}
	}, [widget, jsonData]);

	const toggleSection = (section: keyof typeof visibleSections) => {
		setVisibleSections((prev) => ({
			...prev,
			[section]: !prev[section],
		}));
	};

	// Handler for widget interactions
	const handleWidgetInteraction = (widgetId: string, payload: string) => {
		console.log("Widget interaction:", { widgetId, payload });
	};

	// Generate constructed template from JSX (reactive to jsxContent changes)
	const constructedTemplateContent = useMemo(() => {
		if (!jsxContent) {
			return "";
		}
		try {
			return deriveTemplateFromJsx(jsxContent);
		} catch (error) {
			return `Error generating constructed template: ${error instanceof Error ? error.message : "Unknown error"}`;
		}
	}, [jsxContent]);

	// Generate parsed result from constructed template and JSON data
	const constructedParsedResultContent = useMemo(() => {
		if (!constructedTemplateContent || !jsonData) {
			return "";
		}
		try {
			const data = JSON.parse(jsonData);
			const rendered = renderTemplate(constructedTemplateContent, data);
			return JSON.stringify(rendered, null, 2);
		} catch (error) {
			return `Error parsing template: ${error instanceof Error ? error.message : "Unknown error"}`;
		}
	}, [constructedTemplateContent, jsonData]);

	// Generate parsed result from original template and JSON data
	const parsedResultContent = useMemo(() => {
		if (!widget?.view || !jsonData) {
			return "";
		}
		try {
			const data = JSON.parse(jsonData);
			const template = deriveTemplateFromJsx(widget.view);
			if (!template) {
				return "";
			}
			const rendered = renderTemplate(template, data);
			return JSON.stringify(rendered, null, 2);
		} catch (error) {
			return `Error parsing template: ${error instanceof Error ? error.message : "Unknown error"}`;
		}
	}, [widget?.view, jsonData]);

	if (!widget) {
		return (
			<div className="flex items-center justify-center h-64">
				<p className="text-muted-foreground">Widget not found</p>
			</div>
		);
	}

	// Get the raw template content - formatting will be handled by CodeEditorAndPreview
	const templateContent = widgetFile?.template;

	const jsonSchemaContent = widgetFile
		? JSON.stringify(widgetFile.jsonSchema, null, 2)
		: "";
	const outputContent = widgetFile
		? JSON.stringify(widgetFile.outputJsonPreview, null, 2)
		: "";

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

			{/* Main Column - Code Sections */}
			<ResizablePanel defaultSize={80} minSize={50}>
				<div className="h-full flex flex-col">
					{/* Fixed Section Selector at Top */}
					<div className="flex-shrink-0 p-4 border-b border-slate-200 dark:border-slate-700">
						<div className="flex flex-wrap gap-2 p-3 bg-muted/50 rounded-lg border">
							<span className="text-sm font-medium text-muted-foreground mr-2 self-center">
								Show sections:
							</span>
							<Button
								variant={visibleSections.jsonData ? "default" : "outline"}
								size="sm"
								onClick={() => toggleSection("jsonData")}
								className="h-7 text-xs"
							>
								JSON Data
							</Button>
							<Button
								variant={visibleSections.jsxSource ? "default" : "outline"}
								size="sm"
								onClick={() => toggleSection("jsxSource")}
								className="h-7 text-xs"
							>
								Decoded JSX Source
							</Button>
							<Button
								variant={
									visibleSections.constructedTemplate ? "default" : "outline"
								}
								size="sm"
								onClick={() => toggleSection("constructedTemplate")}
								className="h-7 text-xs"
							>
								Constructed Template
							</Button>
							<Button
								variant={
									visibleSections.constructedParsedResult
										? "default"
										: "outline"
								}
								size="sm"
								onClick={() => toggleSection("constructedParsedResult")}
								className="h-7 text-xs"
							>
								Constructed Parsed Result
							</Button>
							<Button
								variant={visibleSections.parsedResult ? "default" : "outline"}
								size="sm"
								onClick={() => toggleSection("parsedResult")}
								className="h-7 text-xs"
							>
								Parsed Result
							</Button>
							<Button
								variant={visibleSections.template ? "default" : "outline"}
								size="sm"
								onClick={() => toggleSection("template")}
								className="h-7 text-xs"
							>
								Template Structure
							</Button>
							<Button
								variant={visibleSections.jsonSchema ? "default" : "outline"}
								size="sm"
								onClick={() => toggleSection("jsonSchema")}
								className="h-7 text-xs"
							>
								JSON Schema
							</Button>
							<Button
								variant={
									visibleSections.outputJsonPreview ? "default" : "outline"
								}
								size="sm"
								onClick={() => toggleSection("outputJsonPreview")}
								className="h-7 text-xs"
							>
								Output Preview
							</Button>
						</div>
					</div>

					{/* Scrollable Code Sections */}
					<div className="flex-1 overflow-y-auto p-4 space-y-4">
						{visibleSections.jsonData && (
							<CodeEditorAndPreview
								title="JSON Data"
								propertyName="jsonData"
								content={jsonData}
								contentType="json"
								editable={true}
								onChange={setJsonData}
							/>
						)}

						{visibleSections.jsxSource && (
							<CodeEditorAndPreview
								title="Decoded JSX Source"
								propertyName="jsx"
								content={jsxContent || ""}
								contentType="jsx"
								editable={true}
								onChange={setJsxContent}
								onWidgetInteraction={handleWidgetInteraction}
								displayData={
									jsonData
										? (() => {
												try {
													return JSON.parse(jsonData);
												} catch {
													return undefined;
												}
											})()
										: undefined
								}
							/>
						)}

						{visibleSections.constructedTemplate &&
							constructedTemplateContent && (
								<CodeEditorAndPreview
									title="Constructed Template"
									propertyName="constructedTemplate"
									content={constructedTemplateContent}
									contentType="jinja2"
									editable={false}
								/>
							)}

						{visibleSections.constructedParsedResult && (
							<CodeEditorAndPreview
								title="Constructed Parsed Result"
								propertyName="constructedParsedResult"
								content={constructedParsedResultContent}
								contentType="json-parsed-adjacent"
								editable={false}
								onWidgetInteraction={handleWidgetInteraction}
							/>
						)}

						{visibleSections.parsedResult && (
							<CodeEditorAndPreview
								title="Parsed Result"
								propertyName="parsedResult"
								content={parsedResultContent}
								contentType="json-parsed-adjacent"
								editable={false}
								onWidgetInteraction={handleWidgetInteraction}
							/>
						)}

						{visibleSections.template && (
							<CodeEditorAndPreview
								title="Template Structure"
								propertyName="template"
								content={templateContent || ""}
								contentType="jinja2"
								editable={false}
							/>
						)}

						{visibleSections.jsonSchema && (
							<CodeEditorAndPreview
								title="JSON Schema"
								propertyName="jsonSchema"
								content={jsonSchemaContent}
								contentType="json"
								editable={false}
							/>
						)}

						{visibleSections.outputJsonPreview && (
							<CodeEditorAndPreview
								title="Output JSON Preview"
								propertyName="outputJsonPreview"
								content={outputContent}
								contentType="json-parsed-adjacent"
								editable={false}
								onWidgetInteraction={handleWidgetInteraction}
							/>
						)}
					</div>
				</div>
			</ResizablePanel>
		</ResizablePanelGroup>
	);
}
