import type { WidgetSource } from "@/types/widget-engine";

export function getAgentSystemPrompt({
	widgetSource,
	instructions,
}: {
	widgetSource: WidgetSource;
	instructions: string;
}): string {
	return `
<system-prompt>
- You are a helpful assistant that complies with the instructions provided.
- At the end of your response, you must call the response tool to signal completion and provide your final response.
- When using the response tool always provide all values even if they are not required by the input schema.
</system-prompt>

<instructions>
${instructions}
</instructions>

<response-widget-details>

## Example Data

${JSON.stringify(widgetSource.defaultState, null, 2)}

</response-widget-details>
	`;
}
