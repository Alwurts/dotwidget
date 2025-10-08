"use client";

import { json } from "@codemirror/lang-json";
import { EditorState } from "@codemirror/state";
import { EditorView as EditorViewType } from "@codemirror/view";
import { basicSetup, EditorView } from "codemirror";
import { useEffect, useMemo, useRef } from "react";
import { formatTemplate } from "@/lib/widget-utils";
import type { ContentType } from "@/types/widget-engine";

interface CodeEditorProps {
	content: string;
	contentType?: ContentType;
	editable?: boolean;
	height?: string;
	fontSize?: string;
	onChange?: (value: string) => void;
	onValidationChange?: (validation: {
		isValid: boolean;
		error: string | null;
	}) => void;
}

export default function CodeEditor({
	content,
	contentType,
	editable = false,
	height = "400px",
	fontSize = "13px",
	onChange,
	onValidationChange,
}: CodeEditorProps) {
	const editorRef = useRef<HTMLDivElement>(null);

	// Determine the actual language from contentType
	const actualLanguage: "json" | "jsx" | "jinja2" = contentType
		? contentType === "json-parsed-adjacent"
			? "json"
			: contentType === "json"
				? "json"
				: (contentType as "json" | "jsx" | "jinja2")
		: "json";

	// Format content based on language
	const formattedContent = useMemo(() => {
		if (editable) {
			// Don't format editable content
			return content;
		}

		switch (actualLanguage) {
			case "json": {
				// Try to parse and format JSON, but return raw content if invalid
				try {
					const parsed = JSON.parse(content);
					return JSON.stringify(parsed, null, 2);
				} catch {
					// Return raw content for invalid JSON - errors will be shown in header
					return content;
				}
			}
			case "jinja2":
				// Use the existing formatTemplate function for Jinja2 templates
				return formatTemplate(content);
			default:
				// Keep JSX and other content as-is
				return content;
		}
	}, [content, actualLanguage, editable]);

	// Check if content is valid for the given language and get error details
	const validationResult = useMemo(() => {
		switch (actualLanguage) {
			case "json": {
				try {
					JSON.parse(content);
					return { isValid: true, error: null };
				} catch (error) {
					return {
						isValid: false,
						error:
							error instanceof Error
								? error.message
								: "Unknown JSON parsing error",
					};
				}
			}
			default:
				return { isValid: true, error: null }; // Other languages are considered valid
		}
	}, [content, actualLanguage]);

	// Notify parent component of validation state changes
	useEffect(() => {
		onValidationChange?.(validationResult);
	}, [validationResult, onValidationChange]);

	useEffect(() => {
		if (editorRef.current && !editorRef.current.querySelector(".cm-editor")) {
			const startState = EditorState.create({
				doc: formattedContent,
				extensions: [
					basicSetup,
					actualLanguage === "json" ? json() : [],
					EditorView.editable.of(editable),
					EditorView.theme({
						"&": {
							height,
							fontSize,
							overflow: "hidden",
						},
						".cm-scroller": {
							fontFamily:
								'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
							overflow: "auto",
						},
					}),
					...(onChange
						? [
								EditorViewType.updateListener.of((update) => {
									if (update.docChanged) {
										onChange(update.state.doc.toString());
									}
								}),
							]
						: []),
				],
			});

			const view = new EditorView({
				state: startState,
				parent: editorRef.current,
			});

			return () => {
				view.destroy();
			};
		}
	}, [formattedContent, actualLanguage, editable, height, fontSize, onChange]);

	return (
		<div
			ref={editorRef}
			className="border border-slate-200 dark:border-slate-600 rounded-lg"
			style={{ height, overflow: "hidden" }}
		/>
	);
}
