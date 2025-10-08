import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - BaseTextProps: common text properties (value, color, weight, textAlign, truncate, maxLines)
// - TextSize: 'xs' | 'sm' | 'md' | 'lg' | 'xl' - text sizing variants
// - TextAlign: 'start' | 'center' | 'end' - text alignment options
// - ThemeColor: {dark: string; light: string} - theme-aware colors

const textVariants = cva(
	// Base styles
	"",
	{
		variants: {
			size: {
				xs: "text-xs",
				sm: "text-sm",
				md: "text-base",
				lg: "text-lg",
				xl: "text-xl",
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
			italic: {
				true: "italic",
				false: "",
			},
			lineThrough: {
				true: "line-through",
				false: "",
			},
			truncate: {
				true: "truncate",
				false: "",
			},
			streaming: {
				true: "animate-pulse",
				false: "",
			},
		},
		defaultVariants: {
			size: "md",
			weight: "normal",
			textAlign: "start",
			italic: false,
			lineThrough: false,
			truncate: false,
			streaming: false,
		},
	},
);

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

function Text({
	type: _type, // 'Text'
	value, // string - from BaseTextProps
	streaming, // boolean | undefined
	italic, // boolean | undefined
	lineThrough, // boolean | undefined
	width, // number | string | undefined
	size, // TextSize | undefined - ChatKit shared type: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
	minLines, // number | undefined
	editable, // false | { name: string; autoFocus?: boolean; autoSelect?: boolean; autoComplete?: string; pattern?: string; placeholder?: string; required?: boolean; } | undefined
	color, // string | ThemeColor | undefined - ChatKit ThemeColor: {dark: string; light: string}
	weight, // 'normal' | 'medium' | 'semibold' | 'bold' | undefined - from BaseTextProps
	textAlign, // TextAlign | undefined - ChatKit shared type: 'start' | 'center' | 'end'
	truncate, // boolean | undefined - from BaseTextProps
	maxLines, // number | undefined - from BaseTextProps
	...restOfProps
}: Widgets.TextComponent) {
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

	// Handle width
	const widthStyle = width ? { width: width } : {};

	// Handle minLines (approximating with line-height)
	const minLinesStyle = minLines ? { minHeight: `${minLines * 1.5}em` } : {};

	// Handle maxLines
	const maxLinesStyle = maxLines
		? {
				display: "-webkit-box",
				WebkitLineClamp: maxLines,
				WebkitBoxOrient: "vertical" as const,
				overflow: "hidden",
			}
		: {};

	const baseClasses = cn(
		textVariants({
			size: size,
			weight: weight,
			textAlign: textAlign,
			italic: italic,
			lineThrough: lineThrough,
			truncate: truncate,
			streaming: streaming,
		}),
		colorClass,
	);

	const baseStyles = {
		...customColor,
		...widthStyle,
		...minLinesStyle,
		...maxLinesStyle,
	};

	if (editable) {
		return (
			<textarea
				{...restOfProps}
				className={baseClasses}
				style={baseStyles}
				defaultValue={value}
				placeholder={editable.placeholder}
				required={editable.required}
				// biome-ignore lint/a11y/noAutofocus: Widget components may need autofocus for specific interactions
				autoFocus={editable.autoFocus}
				name={editable.name}
			/>
		);
	}

	return (
		<span {...restOfProps} className={baseClasses} style={baseStyles}>
			{value}
		</span>
	);
}

export { Text, textVariants };
