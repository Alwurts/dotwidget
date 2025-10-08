import type { UIMessageStreamWriter } from "ai";
import { webSearchTool } from "./web-search-tool";
import { createResponseTool } from "./response-tool";
import type { DecodedWidget } from "@/types/widget-types";

export const getAgentTools = (uiStreamWriter: UIMessageStreamWriter, props: {
	widget: DecodedWidget;
}) => {
	return {
		"web-search": webSearchTool(uiStreamWriter),
		"response": createResponseTool(uiStreamWriter, props),
	};
};

export type AgentToolSet = ReturnType<typeof getAgentTools>;
