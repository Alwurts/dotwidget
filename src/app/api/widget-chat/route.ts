import { generateResponse } from "@/lib/ai/generate-response";
import { unpackWidgetFile } from "@/lib/widget-engine";
import type { AIUIMessage } from "@/types/ai";
import type { WidgetFile } from "@/types/widget-engine";

export async function POST(req: Request) {
	const {
		messages,
		packagedWidget,
	}: {
		messages: AIUIMessage[];
		packagedWidget: WidgetFile | null;
	} = await req.json();

	console.log("Messages:", messages);
	console.log("Selected widget:", packagedWidget);

	if (!packagedWidget) {
		return new Response("No widget selected", { status: 400 });
	}

	try {
		const widgetSource = unpackWidgetFile(packagedWidget);
		const widgetSchema = packagedWidget.jsonSchema;
		const instructions =
			widgetSource.instructions || "No instructions provided";

		console.log("Selected widget:", packagedWidget.name);
		console.log("Unpacked widget source:", widgetSource);
		console.log("Instructions:", instructions);

		return generateResponse({
			messages,
			widgetSource,
			widgetSchema,
			instructions,
		});
	} catch (error) {
		console.error("Failed to unpack widget:", error);
		return new Response("Failed to unpack widget", { status: 500 });
	}
}
