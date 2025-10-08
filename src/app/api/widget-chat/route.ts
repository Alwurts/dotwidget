import { generateResponse } from "@/lib/ai/generate-response";
import { unpackWidgetFile } from "@/lib/widget-engine";
import type { AIUIMessage } from "@/types/ai";
import type { WidgetFile, WidgetSource } from "@/types/widget-engine";

export async function POST(req: Request) {
	const {
		messages,
		selectedWidget,
	}: { messages: AIUIMessage[]; selectedWidget: WidgetFile | null } =
		await req.json();

	if (!selectedWidget) {
		return new Response("No widget selected", { status: 400 });
	}

	try {
		// Use the new engine to get the source
		const widgetSource: WidgetSource = unpackWidgetFile(selectedWidget);
		const widgetSchema = selectedWidget.jsonSchema; // Use the pre-derived schema from the file

		console.log("Selected widget:", selectedWidget.name);
		console.log("Unpacked widget source:", widgetSource);

		return generateResponse({ messages, widgetSource, widgetSchema });
	} catch (error) {
		console.error("Failed to unpack widget:", error);
		return new Response("Failed to unpack widget", { status: 500 });
	}
}
