import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const formVariants = cva(
	// Base styles
	"flex",
	{
		variants: {
			direction: {
				row: "flex-row",
				col: "flex-col",
			},
			align: {
				start: "items-start",
				center: "items-center",
				end: "items-end",
				baseline: "items-baseline",
				stretch: "items-stretch",
			},
			justify: {
				start: "justify-start",
				center: "justify-center",
				end: "justify-end",
				between: "justify-between",
				around: "justify-around",
				evenly: "justify-evenly",
				stretch: "justify-stretch",
			},
			wrap: {
				nowrap: "flex-nowrap",
				wrap: "flex-wrap",
				"wrap-reverse": "flex-wrap-reverse",
			},
		},
		defaultVariants: {
			direction: "col",
			align: "stretch",
			justify: "start",
			wrap: "nowrap",
		},
	},
);

function Form(props: Widgets.Form) {
	// Handle custom background
	const customBackground = props.background
		? typeof props.background === "string"
			? { background: props.background }
			: { background: props.background.light }
		: {};

	// Handle custom padding
	const customPadding = props.padding
		? typeof props.padding === "number" || typeof props.padding === "string"
			? { padding: props.padding }
			: {
					paddingTop: props.padding.top || props.padding.y,
					paddingRight: props.padding.right || props.padding.x,
					paddingBottom: props.padding.bottom || props.padding.y,
					paddingLeft: props.padding.left || props.padding.x,
				}
		: {};

	// Handle custom margin
	const customMargin = props.margin
		? typeof props.margin === "number" || typeof props.margin === "string"
			? { margin: props.margin }
			: {
					marginTop: props.margin.top || props.margin.y,
					marginRight: props.margin.right || props.margin.x,
					marginBottom: props.margin.bottom || props.margin.y,
					marginLeft: props.margin.left || props.margin.x,
				}
		: {};

	// Handle dimensions
	const dimensions = {
		...(props.width && { width: props.width }),
		...(props.height && { height: props.height }),
		...(props.minWidth && { minWidth: props.minWidth }),
		...(props.minHeight && { minHeight: props.minHeight }),
		...(props.maxWidth && { maxWidth: props.maxWidth }),
		...(props.maxHeight && { maxHeight: props.maxHeight }),
		...(props.aspectRatio && { aspectRatio: props.aspectRatio }),
	};

	// Handle flex
	const flexStyle = props.flex ? { flex: props.flex } : {};

	// Handle gap
	const gapStyle = props.gap ? { gap: props.gap } : {};

	// Handle border radius
	const radiusStyle = props.radius ? { borderRadius: props.radius } : {};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		// Handle form submission - this would typically be handled by the widget renderer
		console.log("Form submitted:", props.onSubmitAction);
	};

	return (
		<form
			className={cn(
				formVariants({
					direction: props.direction,
					align: props.align,
					justify: props.justify,
					wrap: props.wrap,
				}),
			)}
			style={{
				...customBackground,
				...customPadding,
				...customMargin,
				...dimensions,
				...flexStyle,
				...gapStyle,
				...radiusStyle,
			}}
			onSubmit={handleSubmit}
		>
			{props.children as ReactNode}
		</form>
	);
}

export { Form, formVariants };
