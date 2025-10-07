"use client";

import { json } from "@codemirror/lang-json";
import { EditorState } from "@codemirror/state";
import { basicSetup, EditorView } from "codemirror";
import { useEffect, useRef } from "react";

interface DecodedSourceSectionProps {
	encodedWidget: string;
}

function decodeBase64(str: string): string {
	try {
		// Calculate how many padding characters we need
		const paddingNeeded = (4 - (str.length % 4)) % 4;
		const paddedStr = str + '='.repeat(paddingNeeded);
		return atob(paddedStr);
	} catch (error) {
		console.warn('Standard Base64 decode failed, trying URL-safe Base64:', error);
		try {
			// Try URL-safe Base64 (replace - with + and _ with /)
			const urlSafe = str.replace(/-/g, '+').replace(/_/g, '/');
			const paddingNeeded = (4 - (urlSafe.length % 4)) % 4;
			const paddedUrlSafe = urlSafe + '='.repeat(paddingNeeded);
			return atob(paddedUrlSafe);
		} catch (urlError) {
			console.error('Both standard and URL-safe Base64 decode failed:', urlError);
			console.log('Original string (first 100 chars):', str.substring(0, 100));
			console.log('String length:', str.length);
			console.log('String ends with:', str.slice(-10));
			return `Failed to decode Base64 string. Original error: ${error}`;
		}
	}
}

function parseDecodedContent(decodedString: string, originalString: string): { view?: string; isJSON: boolean } {
	// First, check if the original string looks like JSX/HTML (contains angle brackets)
	if (originalString.includes('<') && originalString.includes('>')) {
		console.log('Detected JSX/HTML in original string, displaying directly');
		return { view: originalString, isJSON: false };
	}

	try {
		// Try to parse as JSON first
		const parsed = JSON.parse(decodedString);
		if (parsed && typeof parsed === 'object' && 'view' in parsed) {
			return { view: parsed.view, isJSON: true };
		}
		// If it's valid JSON but doesn't have view, return the JSON string
		return { view: JSON.stringify(parsed, null, 2), isJSON: true };
	} catch {
		// If not JSON, treat as plain text (likely JSX)
		return { view: decodedString, isJSON: false };
	}
}

export default function DecodedSourceSection({ encodedWidget }: DecodedSourceSectionProps) {
	const editorRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (editorRef.current && !editorRef.current.querySelector(".cm-editor")) {
			const decodedString = decodeBase64(encodedWidget);
			const { view: content, isJSON } = parseDecodedContent(decodedString, encodedWidget);

			const startState = EditorState.create({
				doc: content,
				extensions: [
					basicSetup,
					isJSON ? json() : [], // Only use JSON language support if it's JSON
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
	}, [encodedWidget]);

	return (
		<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
			<div className="flex items-start gap-4 mb-4">
				<div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-orange-500">
					<span className="text-2xl">⚛️</span>
				</div>
				<div className="flex-1">
					<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
						Decoded JSX Source Code
					</h3>
					<p className="text-slate-600 dark:text-slate-300 text-sm">
						The human-readable JSX-like syntax that developers write - feels familiar to React devs but renders server-side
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
