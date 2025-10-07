import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - ActionConfig: {type: string; payload?: Record<string, unknown>} - action configuration
// - BoxBaseProps: extends BlockProps with layout properties (alignment, justification, etc.)
// - BlockProps: common block-level properties (width, height, margin, etc.)
// - ThemeColor: {dark: string; light: string} - theme-aware colors
// - Spacing: {top?, right?, bottom?, left?, x?, y?} - flexible spacing object
// - Alignment: 'start' | 'center' | 'end' | 'baseline' | 'stretch' - flex alignment
// - Justification: flex justify-content values - flex justification
// - RadiusValue: border radius size variants - border radius values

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

function Form({
	type: _type, // 'Form'
	onSubmitAction: _onSubmitAction, // ActionConfig | undefined
	direction, // 'row' | 'col' | undefined
	children, // WidgetComponent[] | undefined
	align, // Alignment | undefined
	justify, // Justification | undefined
	wrap, // 'nowrap' | 'wrap' | 'wrap-reverse' | undefined
	flex, // number | string | undefined
	gap, // number | string | undefined
	padding, // number | string | Spacing | undefined
	border, // number | Border | Borders | undefined
	background, // string | ThemeColor | undefined
	height, // number | string | undefined
	width, // number | string | undefined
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
}: Widgets.Form) {
	// Handle custom background
	const customBackground = background
		? typeof background === "string"
			? { background: background }
			: { background: background.light }
		: {};

	// Handle custom padding
	const customPadding = padding
		? typeof padding === "number" || typeof padding === "string"
			? { padding: padding }
			: {
					paddingTop: padding.top || padding.y,
					paddingRight: padding.right || padding.x,
					paddingBottom: padding.bottom || padding.y,
					paddingLeft: padding.left || padding.x,
				}
		: {};

	// Handle custom margin
	const customMargin = margin
		? typeof margin === "number" || typeof margin === "string"
			? { margin: margin }
			: {
					marginTop: margin.top || margin.y,
					marginRight: margin.right || margin.x,
					marginBottom: margin.bottom || margin.y,
					marginLeft: margin.left || margin.x,
				}
		: {};

	// Handle dimensions
	const dimensions = {
		...(width && { width: width }),
		...(height && { height: height }),
		...(minWidth && { minWidth: minWidth }),
		...(minHeight && { minHeight: minHeight }),
		...(maxWidth && { maxWidth: maxWidth }),
		...(maxHeight && { maxHeight: maxHeight }),
		...(aspectRatio && { aspectRatio: aspectRatio }),
	};

	// Handle flex
	const flexStyle = flex ? { flex: flex } : {};

	// Handle gap
	const gapStyle = gap ? { gap: gap } : {};

	// Handle border radius
	const radiusStyle = radius ? { borderRadius: radius } : {};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		// Handle form submission - this would typically be handled by the widget renderer
		console.log("Form submitted:", _onSubmitAction);
	};

	return (
		<form
			{...restOfProps}
			className={cn(
				formVariants({
					direction: direction,
					align: align,
					justify: justify,
					wrap: wrap,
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
			{children as ReactNode}
		</form>
	);
}

export { Form, formVariants };
