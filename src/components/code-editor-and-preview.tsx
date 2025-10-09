"use client";

import { Check, Copy, Eye, EyeOff, Monitor, Smartphone } from "lucide-react";
import { useMemo, useState } from "react";
import type { ContentType } from "@/types/widget-engine";
import CodeEditor from "./code-editor";
import { JSXWidgetRenderer } from "./rendering/jsx-widget-renderer";
import { NodeWidgetRenderer } from "./rendering/node-widget-renderer";
import { Button } from "./ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./ui/select";

interface CodeEditorAndPreviewProps {
	title: string;
	propertyName: string;
	content: string;
	contentType?: ContentType;
	editable?: boolean;
	onChange?: (value: string) => void;
	onWidgetInteraction?: (widgetId: string, payload: string) => void;
	displayData?: Record<string, unknown>;
}

export default function CodeEditorAndPreview({
	title,
	propertyName,
	content,
	contentType,
	editable = false,
	onChange,
	onWidgetInteraction,
	displayData,
}: CodeEditorAndPreviewProps) {
	const [copied, setCopied] = useState(false);
	const [showPreview, setShowPreview] = useState(false);
	const [previewWidth, setPreviewWidth] = useState("max-w-md");
	const [previewHeight, setPreviewHeight] = useState("h-auto");

	// Determine if this content type supports preview
	const isPreviewable =
		contentType === "json-parsed-adjacent" || contentType === "jsx";

	// Map contentType to language for CodeEditor
	const language: "json" | "jsx" = contentType
		? contentType === "json-parsed-adjacent" || contentType === "json"
			? "json"
			: contentType === "jsx"
				? "jsx"
				: "json" // default
		: "json";

	// Validate content
	const validation = useMemo(() => {
		if (language === "json") {
			try {
				JSON.parse(content);
				return { isValid: true, error: null };
			} catch (error) {
				return {
					isValid: false,
					error: error instanceof Error ? error.message : "Invalid JSON",
				};
			}
		}
		return { isValid: true, error: null };
	}, [content, language]);

	const copyToClipboard = async () => {
		try {
			await navigator.clipboard.writeText(content);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error("Failed to copy text: ", err);
		}
	};

	return (
		<div className="border border-slate-200 dark:border-slate-600 rounded-lg overflow-hidden">
			{/* Header */}
			<div
				className={`px-3 border-b border-slate-200 dark:border-slate-600 flex items-center justify-between ${
					!validation.isValid
						? "bg-red-50 dark:bg-red-950/20 py-3"
						: "bg-muted/20 py-2"
				}`}
			>
				<div className="flex flex-col gap-1 flex-1 min-w-0">
					<h3
						className={`text-sm font-medium truncate ${!validation.isValid ? "text-red-600 dark:text-red-400" : "text-muted-foreground"}`}
					>
						{title} (widget.{propertyName})
						{!validation.isValid && (
							<span className="ml-1 text-xs">
								❌ Invalid {(contentType || "json").toUpperCase()}
							</span>
						)}
					</h3>
					{!validation.isValid && validation.error && (
						<div className="text-xs text-red-600 dark:text-red-400 font-mono bg-red-50 dark:bg-red-950/30 px-2 py-1 rounded border border-red-200 dark:border-red-800 max-w-full overflow-hidden">
							{validation.error}
						</div>
					)}
				</div>
				<div className="flex items-center gap-2">
					{showPreview && (
						<>
							<Select value={previewWidth} onValueChange={setPreviewWidth}>
								<SelectTrigger className="h-7 w-16 text-xs">
									<SelectValue placeholder="W" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="max-w-xs">
										<div className="flex items-center gap-2">
											<Smartphone className="w-3 h-3" />
											320px
										</div>
									</SelectItem>
									<SelectItem value="max-w-sm">
										<div className="flex items-center gap-2">
											<Smartphone className="w-3 h-3" />
											384px
										</div>
									</SelectItem>
									<SelectItem value="max-w-md">
										<div className="flex items-center gap-2">
											<Monitor className="w-3 h-3" />
											448px
										</div>
									</SelectItem>
									<SelectItem value="max-w-lg">
										<div className="flex items-center gap-2">
											<Monitor className="w-3 h-3" />
											512px
										</div>
									</SelectItem>
									<SelectItem value="max-w-xl">
										<div className="flex items-center gap-2">
											<Monitor className="w-3 h-3" />
											576px
										</div>
									</SelectItem>
								</SelectContent>
							</Select>
							<Select value={previewHeight} onValueChange={setPreviewHeight}>
								<SelectTrigger className="h-7 w-16 text-xs">
									<SelectValue placeholder="H" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="h-auto">Auto</SelectItem>
									<SelectItem value="h-32">128px</SelectItem>
									<SelectItem value="h-48">192px</SelectItem>
									<SelectItem value="h-64">256px</SelectItem>
									<SelectItem value="h-80">320px</SelectItem>
									<SelectItem value="h-96">384px</SelectItem>
								</SelectContent>
							</Select>
						</>
					)}
					{isPreviewable && (
						<Button
							variant="ghost"
							size="sm"
							onClick={() => setShowPreview(!showPreview)}
							className="h-6 w-6 p-0"
							title={showPreview ? "Show code" : "Show preview"}
						>
							{showPreview ? (
								<EyeOff className="w-3 h-3" />
							) : (
								<Eye className="w-3 h-3" />
							)}
						</Button>
					)}
					<Button
						variant="ghost"
						size="sm"
						onClick={copyToClipboard}
						className="h-6 w-6 p-0"
						title="Copy to clipboard"
					>
						{copied ? (
							<Check className="w-3 h-3 text-green-600" />
						) : (
							<Copy className="w-3 h-3" />
						)}
					</Button>
					<span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">
						{showPreview ? "Preview" : editable ? "Editable" : "Read Only"}
					</span>
				</div>
			</div>

			{/* Content */}
			<div
				className={`overflow-hidden ${previewHeight === "h-auto" ? "h-96" : previewHeight}`}
			>
				{showPreview && isPreviewable ? (
					<div className="p-4 h-full overflow-auto flex justify-center">
						<div className={`${previewWidth} w-full`}>
							{contentType === "json-parsed-adjacent" ? (
								(() => {
									try {
										const jsonData = JSON.parse(content);
										const isRenderable =
											jsonData &&
											typeof jsonData === "object" &&
											"type" in jsonData;
										return isRenderable ? (
											<NodeWidgetRenderer
												uiNode={jsonData}
												onInteraction={onWidgetInteraction || (() => {})}
											/>
										) : (
											<div className="flex items-center justify-center h-full text-muted-foreground">
												<p>
													This JSON structure is not renderable as a widget.
												</p>
											</div>
										);
									} catch {
										return (
											<div className="flex items-center justify-center h-full text-red-500">
												<p>Invalid JSON content</p>
											</div>
										);
									}
								})()
							) : contentType === "jsx" ? (
								<JSXWidgetRenderer
									jsxString={content}
									displayData={displayData}
									onWidgetInteraction={onWidgetInteraction || (() => {})}
								/>
							) : null}
						</div>
					</div>
				) : (
					<div className="p-4 h-full overflow-auto">
						<CodeEditor
							content={content}
							language={language}
							editable={editable}
							height="auto"
							onChange={onChange}
						/>
					</div>
				)}
			</div>
		</div>
	);
}
