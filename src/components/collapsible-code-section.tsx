"use client";

import { Check, Copy, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { ContentType } from "@/types/widget-types";
import CodeEditor from "./code-editor";
import { JsonWidgetRenderer } from "./json-widget-renderer";
import { Button } from "./ui/button";
import { WidgetRenderer } from "./widget-ui-renderer";

interface CodeSectionProps {
	title: string;
	propertyName: string;
	content: string;
	contentType?: ContentType;
	editable?: boolean;
	onChange?: (value: string) => void;
	onWidgetInteraction?: (widgetId: string, payload: string) => void;
	displayData?: Record<string, unknown>;
}

export default function CodeSection({
	title,
	propertyName,
	content,
	contentType,
	editable = false,
	onChange,
	onWidgetInteraction,
	displayData,
}: CodeSectionProps) {
	const [copied, setCopied] = useState(false);
	const [validation, setValidation] = useState<{
		isValid: boolean;
		error: string | null;
	}>({ isValid: true, error: null });
	const [showPreview, setShowPreview] = useState(false);

	// Determine if this content type supports preview
	const isPreviewable =
		contentType === "json-parsed-adjacent" || contentType === "jsx";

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
			<div className="h-64 overflow-hidden">
				{showPreview && isPreviewable ? (
					<div className="p-4 h-full overflow-auto">
						{contentType === "json-parsed-adjacent" ? (
							(() => {
								try {
									const jsonData = JSON.parse(content);
									const isRenderable =
										jsonData &&
										typeof jsonData === "object" &&
										"type" in jsonData;
									return isRenderable ? (
										<JsonWidgetRenderer
											jsonStructure={jsonData}
											onWidgetInteraction={onWidgetInteraction || (() => {})}
										/>
									) : (
										<div className="flex items-center justify-center h-full text-muted-foreground">
											<p>This JSON structure is not renderable as a widget.</p>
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
							<WidgetRenderer
								jsxString={content}
								displayData={displayData}
								onWidgetInteraction={onWidgetInteraction || (() => {})}
							/>
						) : null}
					</div>
				) : (
					<CodeEditor
						content={content}
						contentType={contentType}
						editable={editable}
						height="256px"
						onChange={onChange}
						onValidationChange={setValidation}
					/>
				)}
			</div>
		</div>
	);
}
