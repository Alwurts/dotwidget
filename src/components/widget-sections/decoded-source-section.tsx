"use client";

import CodeEditor from "../code-editor";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";

interface DecodedSourceSectionProps {
	encodedWidget: string;
}

function decodeBase64(str: string): string {
	try {
		// Calculate how many padding characters we need
		const paddingNeeded = (4 - (str.length % 4)) % 4;
		const paddedStr = str + "=".repeat(paddingNeeded);
		return atob(paddedStr);
	} catch (error) {
		console.warn(
			"Standard Base64 decode failed, trying URL-safe Base64:",
			error,
		);
		try {
			// Try URL-safe Base64 (replace - with + and _ with /)
			const urlSafe = str.replace(/-/g, "+").replace(/_/g, "/");
			const paddingNeeded = (4 - (urlSafe.length % 4)) % 4;
			const paddedUrlSafe = urlSafe + "=".repeat(paddingNeeded);
			return atob(paddedUrlSafe);
		} catch (urlError) {
			console.error(
				"Both standard and URL-safe Base64 decode failed:",
				urlError,
			);
			console.log("Original string (first 100 chars):", str.substring(0, 100));
			console.log("String length:", str.length);
			console.log("String ends with:", str.slice(-10));
			return `Failed to decode Base64 string. Original error: ${error}`;
		}
	}
}

function parseDecodedContent(
	decodedString: string,
	originalString: string,
): { view?: string; isJSON: boolean } {
	// First, check if the original string looks like JSX/HTML (contains angle brackets)
	if (originalString.includes("<") && originalString.includes(">")) {
		console.log("Detected JSX/HTML in original string, displaying directly");
		return { view: originalString, isJSON: false };
	}

	try {
		// Try to parse as JSON first
		const parsed = JSON.parse(decodedString);
		if (parsed && typeof parsed === "object" && "view" in parsed) {
			return { view: parsed.view, isJSON: true };
		}
		// If it's valid JSON but doesn't have view, return the JSON string
		return { view: JSON.stringify(parsed, null, 2), isJSON: true };
	} catch {
		// If not JSON, treat as plain text (likely JSX)
		return { view: decodedString, isJSON: false };
	}
}

export default function DecodedSourceSection({
	encodedWidget,
}: DecodedSourceSectionProps) {
	const decodedString = decodeBase64(encodedWidget);
	const { view: content, isJSON } = parseDecodedContent(
		decodedString,
		encodedWidget,
	);

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-3">
					<span className="text-2xl">⚛️</span>
					Decoded JSX Source Code
				</CardTitle>
				<CardDescription>
					The human-readable JSX-like syntax that developers write - feels
					familiar to React devs but renders server-side
				</CardDescription>
			</CardHeader>
			<CardContent>
				<CodeEditor content={content || ""} isJSON={isJSON} />
			</CardContent>
		</Card>
	);
}
