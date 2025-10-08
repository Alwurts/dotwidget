import type { UIMessageStreamWriter } from "ai";
import { webSearchTool } from "./web-search-tool";

export const getAgentTools = (uiStreamWriter: UIMessageStreamWriter) => {
	return {
		"web-search": webSearchTool(uiStreamWriter),
	};
};

export type AgentToolSet = ReturnType<typeof getAgentTools>;
