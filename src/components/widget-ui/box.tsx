import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const boxVariants = cva("flex", {
	variants: {
		direction: {
			row: "flex-row",
			col: "flex-col",
		},
		align: {
			start: "items-start",
			center: "items-center",
			end: "items-end",
			stretch: "items-stretch",
		},
		justify: {
			start: "justify-start",
			center: "justify-center",
			end: "justify-end",
			between: "justify-between",
			around: "justify-around",
			evenly: "justify-evenly",
		},
		radius: {
			none: "rounded-none",
			sm: "rounded-sm",
			md: "rounded-md",
			lg: "rounded-lg",
			xl: "rounded-xl",
			"2xl": "rounded-2xl",
			"3xl": "rounded-3xl",
			full: "rounded-full",
		},
	},
	defaultVariants: {
		direction: "col",
		align: "stretch",
		justify: "start",
		radius: "none",
	},
});

function Box(props: Widgets.Box) {
	// Handle background color - support Tailwind classes like "green-400" or hex colors
	const getBackgroundClass = () => {
		if (!props.background) {
			return "";
		}
		if (typeof props.background === "string") {
			// If it looks like a Tailwind color class (e.g., "green-400")
			if (props.background.match(/^[a-z]+-\d+$/)) {
				return `bg-${props.background}`;
			}
			return "";
		}
		return "";
	};

	const getBackgroundStyle = () => {
		if (!props.background) {
			return {};
		}
		if (typeof props.background === "string") {
			// If it's a hex color or other CSS color value
			if (
				props.background.startsWith("#") ||
				props.background.startsWith("rgb")
			) {
				return { backgroundColor: props.background };
			}
		}
		return {};
	};

	// Handle padding
	const paddingValue = props.padding
		? typeof props.padding === "number"
			? `${props.padding * 0.25}rem`
			: props.padding
		: undefined;

	// Handle gap
	const gapValue = props.gap
		? typeof props.gap === "number"
			? `${props.gap * 0.25}rem`
			: props.gap
		: undefined;

	return (
		<div
			className={cn(
				boxVariants({
					direction: props.direction,
					align: props.align,
					justify: props.justify,
					radius: props.radius,
				}),
				getBackgroundClass(),
			)}
			style={{
				...getBackgroundStyle(),
				padding: paddingValue,
				gap: gapValue,
			}}
		>
			{props.children as ReactNode}
		</div>
	);
}

export { Box, boxVariants };

