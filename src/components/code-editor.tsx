"use client";

import { json } from "@codemirror/lang-json";
import { EditorState } from "@codemirror/state";
import { basicSetup, EditorView } from "codemirror";
import { useEffect, useRef } from "react";

interface CodeEditorProps {
	content: string;
	language?: "json" | "jsx";
	editable?: boolean;
	height?: string;
	fontSize?: string;
}

export default function CodeEditor({
	content,
	language = "json",
	editable = false,
	height = "400px",
	fontSize = "13px",
}: CodeEditorProps) {
	const editorRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (editorRef.current && !editorRef.current.querySelector(".cm-editor")) {
			const startState = EditorState.create({
				doc: content,
				extensions: [
					basicSetup,
					language === "json" ? json() : [],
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
	}, [content, language, editable, height, fontSize]);

	return (
		<div
			ref={editorRef}
			className="border border-slate-200 dark:border-slate-600 rounded-lg"
			style={{ height, overflow: "hidden" }}
		/>
	);
}
