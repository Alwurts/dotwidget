"use client";

import { json } from "@codemirror/lang-json";
import { EditorState } from "@codemirror/state";
import { basicSetup, EditorView } from "codemirror";
import { useEffect, useRef } from "react";

interface WidgetSectionProps {
	title: string;
	description: string;
	content: string;
	icon?: string;
	colorClass?: string;
}

export default function WidgetSection({
	title,
	description,
	content,
	icon = "📄",
	colorClass = "blue",
}: WidgetSectionProps) {
	const editorRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (editorRef.current && !editorRef.current.querySelector(".cm-editor")) {
			const startState = EditorState.create({
				doc: content,
				extensions: [
					basicSetup,
					json(),
					EditorView.editable.of(false),
					EditorView.theme({
						"&": {
							height: "400px",
							fontSize: "13px",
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
	}, [content]);

	const colorClasses = {
		blue: "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 border-blue-500",
		purple:
			"bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 border-purple-500",
		green:
			"bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 border-green-500",
		orange:
			"bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 border-orange-500",
		pink: "bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400 border-pink-500",
		teal: "bg-teal-100 dark:bg-teal-900 text-teal-600 dark:text-teal-400 border-teal-500",
	};

	const selectedColorClass =
		colorClasses[colorClass as keyof typeof colorClasses] ||
		colorClasses.blue;

	return (
		<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
			<div className="flex items-start gap-4 mb-4">
				<div
					className={`w-12 h-12 ${selectedColorClass} rounded-lg flex items-center justify-center flex-shrink-0 border-2`}
				>
					<span className="text-2xl">{icon}</span>
				</div>
				<div className="flex-1">
					<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
						{title}
					</h3>
					<p className="text-slate-600 dark:text-slate-300 text-sm">
						{description}
					</p>
				</div>
			</div>

			<div
				ref={editorRef}
				className="border border-slate-200 dark:border-slate-600 rounded-lg overflow-hidden"
			/>
		</div>
	);
}

