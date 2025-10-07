import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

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

function Divider(props: Widgets.Divider) {
	// Handle custom color
	const customColor = props.color
		? typeof props.color === "string"
			? { borderColor: props.color }
			: { borderColor: props.color.light }
		: {};

	// Handle size (border width)
	const sizeStyle = props.size ? { borderWidth: props.size } : {};

	// Handle spacing (margin)
	const spacingStyle = props.spacing
		? typeof props.spacing === "number"
			? { marginTop: props.spacing, marginBottom: props.spacing }
			: { margin: props.spacing }
		: {};

	return (
		<hr
			className={cn(
				dividerVariants({
					flush: props.flush,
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
