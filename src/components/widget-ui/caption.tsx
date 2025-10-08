import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - BaseTextProps: common text properties (value, color, weight, textAlign, truncate, maxLines)
// - CaptionSize: 'sm' | 'md' | 'lg' - caption sizing variants
// - TextAlign: 'start' | 'center' | 'end' - text alignment options
// - ThemeColor: {dark: string; light: string} - theme-aware colors

// Semantic color name mapping to Tailwind classes
const colorClassMap: Record<string, string> = {
	prose: "text-gray-900",
	primary: "text-gray-900",
	emphasis: "text-white", // For dark themes, emphasis should be white
	secondary: "text-gray-500",
	tertiary: "text-gray-400",
	success: "text-green-600",
	warning: "text-orange-600",
	danger: "text-red-600",
	white: "text-white",
	default: "text-white", // Default color for dark themes
};

const captionVariants = cva("", {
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
	// Handle custom color - map semantic names to classes or use as CSS value
	let colorClass = "";
	let customColor: React.CSSProperties = {};

	if (color) {
		if (typeof color === "string") {
			// Handle special alpha values (e.g., "alpha-50" = 50% white opacity)
			if (color.startsWith("alpha-")) {
				const alphaValue = color.replace("alpha-", "");
				const opacity = Number.parseInt(alphaValue, 10) / 100;
				customColor = { color: `rgba(255, 255, 255, ${opacity})` };
			} else if (colorClassMap[color]) {
				// Check if it's a semantic color name
				colorClass = colorClassMap[color];
			} else {
				// Otherwise treat as CSS color value
				customColor = { color: color };
			}
		} else {
			// ThemeColor object - use light theme for now
			customColor = { color: color.light };
		}
	}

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
				colorClass,
			)}
			style={style}
		>
			{value}
		</p>
	);
}

export { Caption, captionVariants };
