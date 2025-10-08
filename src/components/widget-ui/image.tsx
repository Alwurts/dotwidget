import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - BlockProps: common block-level properties (width, height, margin, etc.)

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

function Image({
	type: _type, // 'Image'
	src, // string
	alt, // string | undefined
	frame, // boolean | undefined
	fit, // 'cover' | 'contain' | 'fill' | 'scale-down' | 'none' | undefined
	position, // 'top left' | 'top' | 'top right' | 'left' | 'center' | 'right' | 'bottom left' | 'bottom' | 'bottom right' | undefined
	flush, // boolean | undefined
	width, // number | string | undefined
	height, // number | string | undefined
	size, // number | string | undefined
	minHeight, // number | string | undefined
	minWidth, // number | string | undefined
	minSize, // number | string | undefined
	maxHeight, // number | string | undefined
	maxWidth, // number | string | undefined
	maxSize, // number | string | undefined
	aspectRatio, // number | string | undefined
	radius, // RadiusValue | undefined
	margin, // number | string | Spacing | undefined
	...restOfProps
}: Widgets.Image) {
	// Handle width and height from BlockProps
	const style: React.CSSProperties = {};

	// Handle size prop - sets both width and height
	if (size) {
		const sizeValue = typeof size === "number" ? `${size}px` : size;
		style.width = sizeValue;
		style.height = sizeValue;
	}

	if (width) {
		style.width = typeof width === "number" ? `${width}px` : width;
	}

	if (height) {
		style.height = typeof height === "number" ? `${height}px` : height;
	}

	return (
		// biome-ignore lint/performance/noImgElement: Using img for dynamic widget rendering
		<img
			{...restOfProps}
			src={src}
			alt={alt || ""}
			className={cn(
				imageVariants({
					fit: fit,
					position: position,
					frame: frame,
					flush: flush,
				}),
			)}
			style={style}
		/>
	);
}

export { Image, imageVariants };
