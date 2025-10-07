import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const captionVariants = cva("text-muted-foreground", {
	variants: {
		size: {
			sm: "text-xs",
			md: "text-sm",
			lg: "text-base",
		},
		weight: {
			normal: "font-normal",
			medium: "font-medium",
			semibold: "font-semibold",
			bold: "font-bold",
		},
		textAlign: {
			left: "text-left",
			center: "text-center",
			right: "text-right",
		},
		truncate: {
			true: "truncate",
			false: "",
		},
	},
	defaultVariants: {
		size: "md",
		weight: "normal",
		textAlign: "left",
		truncate: false,
	},
});

function Caption(props: Widgets.Caption) {
	const customColor = props.color
		? typeof props.color === "string"
			? { color: props.color }
			: {}
		: {};

	const style: React.CSSProperties = {
		...customColor,
	};

	// Handle maxLines with line-clamp
	if (props.maxLines && props.maxLines > 0) {
		style.display = "-webkit-box";
		style.WebkitLineClamp = props.maxLines;
		style.WebkitBoxOrient = "vertical";
		style.overflow = "hidden";
	}

	return (
		<p
			className={cn(
				captionVariants({
					size: props.size,
					weight: props.weight,
					textAlign: props.textAlign,
					truncate: props.truncate,
				}),
			)}
			style={style}
		>
			{props.value}
		</p>
	);
}

export { Caption, captionVariants };

