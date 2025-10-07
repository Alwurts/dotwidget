import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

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

function Text(props: Widgets.TextComponent) {
	// Handle custom color
	const customColor = props.color
		? typeof props.color === "string"
			? { color: props.color }
			: { color: props.color.light }
		: {};

	// Handle width
	const widthStyle = props.width ? { width: props.width } : {};

	// Handle minLines (approximating with line-height)
	const minLinesStyle = props.minLines
		? { minHeight: `${props.minLines * 1.5}em` }
		: {};

	// Handle maxLines
	const maxLinesStyle = props.maxLines
		? {
				display: "-webkit-box",
				WebkitLineClamp: props.maxLines,
				WebkitBoxOrient: "vertical" as const,
				overflow: "hidden",
			}
		: {};

	const baseClasses = cn(
		textVariants({
			size: props.size,
			weight: props.weight,
			textAlign: props.textAlign,
			italic: props.italic,
			lineThrough: props.lineThrough,
			truncate: props.truncate,
			streaming: props.streaming,
		}),
	);

	const baseStyles = {
		...customColor,
		...widthStyle,
		...minLinesStyle,
		...maxLinesStyle,
	};

	if (props.editable) {
		return (
			<textarea
				className={baseClasses}
				style={baseStyles}
				defaultValue={props.value}
				placeholder={props.editable.placeholder}
				required={props.editable.required}
				// biome-ignore lint/a11y/noAutofocus: Widget components may need autofocus for specific interactions
				autoFocus={props.editable.autoFocus}
				name={props.editable.name}
			/>
		);
	}

	return (
		<span className={baseClasses} style={baseStyles}>
			{props.value}
		</span>
	);
}

export { Text, textVariants };
