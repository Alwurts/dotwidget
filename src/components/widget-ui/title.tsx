import type { Widgets } from "@openai/chatkit-react";

// ChatKit Shared Types Used:
// - BaseTextProps: common text properties (value, color, weight, textAlign, truncate, maxLines)
// - TitleSize: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' - title sizing variants
// - TextAlign: 'start' | 'center' | 'end' - text alignment options
// - ThemeColor: {dark: string; light: string} - theme-aware colors

import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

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

const titleVariants = cva("font-semibold", {
	variants: {
		size: {
			sm: "text-sm",
			md: "text-base",
			lg: "text-lg",
			xl: "text-xl",
			"2xl": "text-2xl",
			"3xl": "text-3xl",
			"4xl": "text-4xl",
			"5xl": "text-5xl",
		},
		textAlign: {
			start: "text-start",
			center: "text-center",
			end: "text-end",
		},
		weight: {
			normal: "font-normal",
			medium: "font-medium",
			semibold: "font-semibold",
			bold: "font-bold",
		},
	},
	defaultVariants: {
		size: "md",
		textAlign: "start",
		weight: "medium",
	},
});

function Title({
	type: _type, // 'Title'
	size, // TitleSize | undefined - ChatKit shared type: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl'
	value, // string - from BaseTextProps
	color, // string | ThemeColor | undefined - ChatKit ThemeColor: {dark: string; light: string}
	weight, // 'normal' | 'medium' | 'semibold' | 'bold' | undefined - from BaseTextProps
	textAlign, // TextAlign | undefined - ChatKit shared type: 'start' | 'center' | 'end'
	truncate, // boolean | undefined - from BaseTextProps
	maxLines, // number | undefined - from BaseTextProps
	...restOfProps
}: Widgets.Title) {
	// Handle custom color - map semantic names to classes or use as CSS value
	let colorClass = "";
	let customColor: React.CSSProperties = {};

	if (color) {
		if (typeof color === "string") {
			// Handle special alpha values (e.g., "alpha-70" = 70% white opacity)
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

	// Handle maxLines
	const maxLinesStyle = maxLines
		? {
				display: "-webkit-box",
				WebkitLineClamp: maxLines,
				WebkitBoxOrient: "vertical" as const,
				overflow: "hidden",
			}
		: {};

	return (
		<h2
			{...restOfProps}
			className={cn(
				titleVariants({
					size: size,
					weight: weight,
					textAlign: textAlign,
				}),
				colorClass,
				truncate && "truncate",
			)}
			style={{
				...customColor,
				...maxLinesStyle,
			}}
		>
			{value}
		</h2>
	);
}

export { Title, titleVariants };
