import type { Widgets } from "@openai/chatkit-react";

function Text(props: Widgets.Caption) {
	return <span>{props.value}</span>;
}

export { Text };
