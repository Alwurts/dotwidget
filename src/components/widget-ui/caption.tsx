import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - BaseTextProps: common text properties (value, color, weight, textAlign, truncate, maxLines)
// - CaptionSize: 'sm' | 'md' | 'lg' - caption sizing variants
// - TextAlign: 'start' | 'center' | 'end' - text alignment options
// - ThemeColor: {dark: string; light: string} - theme-aware colors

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
			start: "text-start",
			center: "text-center",
			end: "text-end",
		},
		truncate: {
			true: "truncate",
			false: "",
		},
	},
	defaultVariants: {
		size: "md",
		weight: "normal",
		textAlign: "start",
		truncate: false,
	},
});

function Caption({
	type: _type, // 'Caption'
	size, // CaptionSize | undefined
	value, // string
	color, // string | ThemeColor | undefined
	weight, // 'normal' | 'medium' | 'semibold' | 'bold' | undefined
	textAlign, // TextAlign | undefined
	truncate, // boolean | undefined
	maxLines, // number | undefined
	...restOfProps
}: Widgets.Caption) {
	const customColor = color
		? typeof color === "string"
			? { color: color }
			: {}
		: {};

	const style: React.CSSProperties = {
		...customColor,
	};

	// Handle maxLines with line-clamp
	if (maxLines && maxLines > 0) {
		style.display = "-webkit-box";
		style.WebkitLineClamp = maxLines;
		style.WebkitBoxOrient = "vertical";
		style.overflow = "hidden";
	}

	return (
		<p
			{...restOfProps}
			className={cn(
				captionVariants({
					size: size,
					weight: weight,
					textAlign: textAlign,
					truncate: truncate,
				}),
			)}
			style={style}
		>
			{value}
		</p>
	);
}

export { Caption, captionVariants };
