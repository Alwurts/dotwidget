import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - ThemeColor: {dark: string; light: string} - theme-aware colors

const dividerVariants = cva(
	// Base styles
	"border-t border-gray-200",
	{
		variants: {
			flush: {
				true: "m-0",
				false: "my-4",
			},
		},
		defaultVariants: {
			flush: false,
		},
	},
);

function Divider({
	type: _type, // 'Divider'
	color, // string | ThemeColor | undefined
	size, // number | string | undefined
	spacing, // number | string | undefined
	flush, // boolean | undefined
	...restOfProps
}: Widgets.Divider) {
	// Handle custom color
	const customColor = color
		? typeof color === "string"
			? { borderColor: color }
			: { borderColor: color.light }
		: {};

	// Handle size (border width)
	const sizeStyle = size ? { borderWidth: size } : {};

	// Handle spacing (margin)
	const spacingStyle = spacing
		? typeof spacing === "number"
			? { marginTop: spacing, marginBottom: spacing }
			: { margin: spacing }
		: {};

	return (
		<hr
			{...restOfProps}
			className={cn(
				dividerVariants({
					flush: flush,
				}),
			)}
			style={{
				...customColor,
				...sizeStyle,
				...spacingStyle,
			}}
		/>
	);
}

export { Divider, dividerVariants };
