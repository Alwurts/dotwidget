"use client";

import { json } from "@codemirror/lang-json";
import { EditorState } from "@codemirror/state";
import { basicSetup, EditorView } from "codemirror";
import { useEffect, useRef } from "react";

interface JsonViewerProps {
	data: Record<string, unknown>;
	className?: string;
}

export default function JsonViewer({ data, className }: JsonViewerProps) {
	const editorRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (editorRef.current && !editorRef.current.querySelector(".cm-editor")) {
			const startState = EditorState.create({
				doc: JSON.stringify(data, null, 2),
				extensions: [
					basicSetup,
					json(),
					EditorView.editable.of(false), // Read-only
					EditorView.theme({
						"&": {
							height: "600px",
							fontSize: "14px",
						},
						".cm-scroller": {
							fontFamily:
								'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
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
	}, [data]);

	return (
		<div
			ref={editorRef}
			className={`border border-slate-200 dark:border-slate-600 rounded-lg overflow-hidden bg-white dark:bg-slate-800 ${className}`}
		/>
	);
}
