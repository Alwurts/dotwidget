import type { Widgets } from "@openai/chatkit-react";

function Spacer(props: Widgets.Spacer) {
	const minSizeStyle = props.minSize
		? { minHeight: props.minSize, minWidth: props.minSize }
		: {};

	return <div style={minSizeStyle} className="flex-1" />;
}

export { Spacer };
