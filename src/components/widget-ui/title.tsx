import type { Widgets } from "@openai/chatkit-react";

// ChatKit Shared Types Used:
// - BaseTextProps: common text properties (value, color, weight, textAlign, truncate, maxLines)
// - TitleSize: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' - title sizing variants
// - TextAlign: 'start' | 'center' | 'end' - text alignment options
// - ThemeColor: {dark: string; light: string} - theme-aware colors

// Type for named colors supported by the title variants
type NamedTitleColor =
	| "primary"
	| "secondary"
	| "success"
	| "danger"
	| "warning"
	| "info";

import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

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
		color: {
			primary: "text-gray-900",
			secondary: "text-gray-600",
			success: "text-green-600",
			danger: "text-red-600",
			warning: "text-orange-600",
			info: "text-cyan-600",
		},
		textAlign: {
			start: "text-start",
			center: "text-center",
			end: "text-end",
		},
	},
	defaultVariants: {
		size: "lg",
		color: "primary",
		textAlign: "start",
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
	// Handle color - only use variant for named colors, handle custom colors separately
	const isNamedColor =
		typeof color === "string" &&
		["primary", "secondary", "success", "danger", "warning", "info"].includes(
			color,
		);

	const customColorStyle =
		!isNamedColor && color
			? typeof color === "string"
				? { color: color }
				: { color: color.light } // Default to light theme
			: {};

	return (
		<h2
			{...restOfProps}
			className={cn(
				titleVariants({
					size: size,
					color: isNamedColor ? (color as NamedTitleColor) : undefined,
					textAlign: textAlign,
				}),
			)}
			style={customColorStyle}
		>
			{value}
		</h2>
	);
}

export { Title, titleVariants };
