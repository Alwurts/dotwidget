import { generateResponse } from "@/lib/ai/generate-response";
import { parseWidget } from "@/lib/widget-utils";
import type { AIUIMessage } from "@/types/ai";
import type { Widget } from "@/types/widget-types";

export async function POST(req: Request) {
	const {
		messages,
		selectedWidget,
	}: { messages: AIUIMessage[]; selectedWidget: Widget | null } =
		await req.json();

	if (!selectedWidget) {
		return new Response("No widget selected", { status: 400 });
	}

	try {
		const decodedWidget = parseWidget(selectedWidget);

		console.log("Selected widget:", selectedWidget.name);
		console.log("Parsed widget content:", decodedWidget);
		return generateResponse({ messages, widget: decodedWidget });
	} catch (error) {
		console.error("Failed to parse widget:", error);
		return new Response("Failed to parse widget", { status: 500 });
	}
}
