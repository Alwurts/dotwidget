import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const imageVariants = cva("", {
	variants: {
		fit: {
			cover: "object-cover",
			contain: "object-contain",
			fill: "object-fill",
			"scale-down": "object-scale-down",
			none: "object-none",
		},
		position: {
			"top left": "object-left-top",
			top: "object-top",
			"top right": "object-right-top",
			left: "object-left",
			center: "object-center",
			right: "object-right",
			"bottom left": "object-left-bottom",
			bottom: "object-bottom",
			"bottom right": "object-right-bottom",
		},
		frame: {
			true: "border border-border rounded-md",
			false: "",
		},
		flush: {
			true: "w-full h-full",
			false: "",
		},
	},
	defaultVariants: {
		fit: "cover",
		position: "center",
		frame: false,
		flush: false,
	},
});

function Image(props: Widgets.Image) {
	// Handle width and height from BlockProps
	const style: React.CSSProperties = {};

	if (props.width) {
		style.width =
			typeof props.width === "number" ? `${props.width}px` : props.width;
	}

	if (props.height) {
		style.height =
			typeof props.height === "number" ? `${props.height}px` : props.height;
	}

	return (
		// biome-ignore lint/performance/noImgElement: Using img for dynamic widget rendering
		<img
			src={props.src}
			alt={props.alt || ""}
			className={cn(
				imageVariants({
					fit: props.fit,
					position: props.position,
					frame: props.frame,
					flush: props.flush,
				}),
			)}
			style={style}
		/>
	);
}

export { Image, imageVariants };

