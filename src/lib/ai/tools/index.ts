import type { UIMessageStreamWriter } from "ai";
import type { WidgetSchema, WidgetSource } from "@/types/widget-engine";
import { createResponseTool } from "./response-tool";
import { webSearchTool } from "./web-search-tool";

export const getAgentTools = (
	uiStreamWriter: UIMessageStreamWriter,
	props: {
		widgetSource: WidgetSource;
		widgetSchema: WidgetSchema;
	},
) => {
	return {
		"web-search": webSearchTool(uiStreamWriter),
		response: createResponseTool(uiStreamWriter, props),
	};
};

export type AgentToolSet = ReturnType<typeof getAgentTools>;
