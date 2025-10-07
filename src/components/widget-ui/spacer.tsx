import type { Widgets } from "@openai/chatkit-react";

// ChatKit Shared Types Used:
// - None (simple spacer component)

function Spacer({
	type: _type, // 'Spacer'
	minSize, // number | string | undefined
	...restOfProps
}: Widgets.Spacer) {
	const minSizeStyle = minSize ? { minHeight: minSize, minWidth: minSize } : {};

	return <div {...restOfProps} style={minSizeStyle} className="flex-1" />;
}

export { Spacer };
