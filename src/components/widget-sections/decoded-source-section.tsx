"use client";

import CodeEditor from "../code-editor";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { WidgetRenderer } from "../widget-ui-renderer";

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
): { view?: string; isJSON: boolean; isJSX: boolean } {
	// First, check if the original string looks like JSX/HTML (contains angle brackets)
	if (originalString.includes("<") && originalString.includes(">")) {
		console.log("Detected JSX/HTML in original string, displaying directly");
		return { view: originalString, isJSON: false, isJSX: true };
	}

	try {
		// Try to parse as JSON first
		const parsed = JSON.parse(decodedString);
		if (parsed && typeof parsed === "object" && "view" in parsed) {
			// Check if the view content contains JSX tags
			const viewContent = parsed.view;
			const hasJSX =
				typeof viewContent === "string" &&
				viewContent.includes("<") &&
				viewContent.includes(">");
			return { view: viewContent, isJSON: true, isJSX: hasJSX };
		}
		// If it's valid JSON but doesn't have view, return the JSON string
		return {
			view: JSON.stringify(parsed, null, 2),
			isJSON: true,
			isJSX: false,
		};
	} catch {
		// If not JSON, treat as plain text (likely JSX)
		const hasJSX = decodedString.includes("<") && decodedString.includes(">");
		return { view: decodedString, isJSON: false, isJSX: hasJSX };
	}
}

export default function DecodedSourceSection({
	encodedWidget,
}: DecodedSourceSectionProps) {
	const decodedString = decodeBase64(encodedWidget);
	const { view: content, isJSX } = parseDecodedContent(
		decodedString,
		encodedWidget,
	);

	// Handler for widget interactions
	const handleWidgetInteraction = (widgetId: string, payload: string) => {
		console.log("Widget interaction:", { widgetId, payload });
		// You can extend this to handle specific widget interactions as needed
	};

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
				<Tabs defaultValue="code" className="w-full">
					<TabsList className="grid w-full grid-cols-2">
						<TabsTrigger value="code">Code</TabsTrigger>
						<TabsTrigger value="preview">Preview</TabsTrigger>
					</TabsList>
					<TabsContent value="code" className="mt-4">
						<CodeEditor
							content={content || ""}
							contentType={isJSX ? "jsx" : "json"}
						/>
					</TabsContent>
					<TabsContent value="preview" className="mt-4">
						{content && isJSX ? (
							<div className="border rounded-lg p-4 bg-muted/20">
								<WidgetRenderer
									jsxString={content}
									onWidgetInteraction={handleWidgetInteraction}
								/>
							</div>
						) : (
							<div className="flex items-center justify-center h-32 text-muted-foreground">
								<p>This is not a valid JSX or HTML content.</p>
							</div>
						)}
					</TabsContent>
				</Tabs>
			</CardContent>
		</Card>
	);
}
