"use client";

import { json } from "@codemirror/lang-json";
import CodeMirror from "@uiw/react-codemirror";
import { basicSetup } from "codemirror";
import { useMemo } from "react";

interface CodeEditorProps {
	content: string;
	language?: "jsx" | "json";
	editable?: boolean;
	height?: string;
	fontSize?: string;
	onChange?: (value: string) => void;
}

export default function CodeEditor({
	content,
	language = "json",
	editable = false,
	height = "400px",
	fontSize = "13px",
	onChange,
}: CodeEditorProps) {
	const extensions = useMemo(
		() => [basicSetup, language === "json" ? json() : []],
		[language],
	);

	return (
		<CodeMirror
			value={content}
			onChange={onChange}
			extensions={extensions}
			editable={editable}
			theme="dark"
			height={height}
			//className="border border-slate-200 dark:border-slate-600 rounded-lg overflow-hidden"
			style={{
				fontSize,
				fontFamily:
					'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
			}}
		/>
	);
}
