import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - ThemeColor: {dark: string; light: string} - theme-aware colors
// - Spacing: {top?, right?, bottom?, left?, x?, y?} - flexible spacing object
// - Alignment: 'start' | 'center' | 'end' | 'baseline' | 'stretch' - flex alignment
// - Justification: flex justify-content values - flex justification
// - RadiusValue: border radius size variants - border radius values
// - BlockProps: common block-level properties (width, height, margin, etc.)
// - BoxBaseProps: extends BlockProps with layout properties

const boxVariants = cva("flex", {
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
		radius: {
			"2xs": "rounded-2xs",
			xs: "rounded-xs",
			sm: "rounded-sm",
			md: "rounded-md",
			lg: "rounded-lg",
			xl: "rounded-xl",
			"2xl": "rounded-2xl",
			"3xl": "rounded-3xl",
			"4xl": "rounded-4xl",
			full: "rounded-full",
			"100%": "rounded-100%",
			none: "rounded-none",
		},
	},
	defaultVariants: {
		direction: "col",
		align: "stretch",
		justify: "start",
		radius: "none",
	},
});

function Box({
	type: _type, // 'Box'
	children, // WidgetComponent[] | undefined - from BoxBaseProps
	align, // Alignment | undefined - ChatKit shared type: 'start' | 'center' | 'end' | 'baseline' | 'stretch'
	justify, // Justification | undefined - ChatKit shared type: flex justify options
	wrap, // 'nowrap' | 'wrap' | 'wrap-reverse' | undefined
	flex, // number | string | undefined
	gap, // number | string | undefined
	padding, // number | string | Spacing | undefined - ChatKit Spacing: {top?, right?, bottom?, left?, x?, y?}
	border, // number | Border | Borders | undefined - ChatKit border types
	background, // string | ThemeColor | undefined - ChatKit ThemeColor: {dark: string; light: string}
	height, // number | string | undefined - from BlockProps
	width, // number | string | undefined - from BlockProps
	size, // number | string | undefined - from BlockProps
	minHeight, // number | string | undefined - from BlockProps
	minWidth, // number | string | undefined - from BlockProps
	minSize, // number | string | undefined - from BlockProps
	maxHeight, // number | string | undefined - from BlockProps
	maxWidth, // number | string | undefined - from BlockProps
	maxSize, // number | string | undefined - from BlockProps
	aspectRatio, // number | string | undefined - from BlockProps
	radius, // RadiusValue | undefined - ChatKit shared type: border radius values
	margin, // number | string | Spacing | undefined - ChatKit Spacing
	direction, // 'row' | 'col' | undefined
	...restOfProps
}: Widgets.Box) {
	// Handle background color - support Tailwind classes like "green-400" or hex colors
	const getBackgroundClass = () => {
		if (!background) {
			return "";
		}
		if (typeof background === "string") {
			// If it looks like a Tailwind color class (e.g., "green-400")
			if (background.match(/^[a-z]+-\d+$/)) {
				return `bg-${background}`;
			}
			return "";
		}
		return "";
	};

	const getBackgroundStyle = (): React.CSSProperties => {
		if (!background) {
			return {};
		}
		if (typeof background === "string") {
			// Handle special alpha values (e.g., "alpha-15" = 15% white opacity)
			if (background.startsWith("alpha-")) {
				const alphaValue = background.replace("alpha-", "");
				const opacity = Number.parseInt(alphaValue, 10) / 100;
				return { backgroundColor: `rgba(255, 255, 255, ${opacity})` };
			}
			// Handle named colors
			if (background === "white") {
				return { backgroundColor: "white" };
			}
			if (background === "black") {
				return { backgroundColor: "black" };
			}
			// If it's a hex color or other CSS color value
			if (background.startsWith("#") || background.startsWith("rgb")) {
				return { backgroundColor: background };
			}
			// If it's a CSS background shorthand (includes url(), gradient, etc.)
			if (
				background.includes("url(") ||
				background.includes("gradient(") ||
				background.includes(" ")
			) {
				return { background: background };
			}
		} else {
			// Handle ThemeColor object from ChatKit: { dark: string; light: string }
			return { backgroundColor: background.light }; // Default to light theme
		}
		return {};
	};

	// Handle padding
	const paddingValue = padding
		? typeof padding === "number"
			? `${padding * 0.25}rem`
			: typeof padding === "string"
				? padding
				: {
						paddingTop: padding.top || padding.y,
						paddingRight: padding.right || padding.x,
						paddingBottom: padding.bottom || padding.y,
						paddingLeft: padding.left || padding.x,
					}
		: undefined;

	// Handle gap - convert number to rem, use string as-is, no default gap for Box
	const gapValue =
		gap !== undefined
			? typeof gap === "number"
				? `${gap * 0.25}rem`
				: gap
			: undefined;

	// Handle dimensions - width, height, size, min/max variants
	const dimensionStyles: React.CSSProperties = {};

	if (size !== undefined) {
		const sizeValue = typeof size === "number" ? `${size}px` : size;
		dimensionStyles.width = sizeValue;
		dimensionStyles.height = sizeValue;
	}

	if (width !== undefined) {
		dimensionStyles.width = typeof width === "number" ? `${width}px` : width;
	}

	if (height !== undefined) {
		dimensionStyles.height =
			typeof height === "number" ? `${height}px` : height;
	}

	if (minSize !== undefined) {
		const minSizeValue = typeof minSize === "number" ? `${minSize}px` : minSize;
		dimensionStyles.minWidth = minSizeValue;
		dimensionStyles.minHeight = minSizeValue;
	}

	if (minWidth !== undefined) {
		dimensionStyles.minWidth =
			typeof minWidth === "number" ? `${minWidth}px` : minWidth;
	}

	if (minHeight !== undefined) {
		dimensionStyles.minHeight =
			typeof minHeight === "number" ? `${minHeight}px` : minHeight;
	}

	if (maxSize !== undefined) {
		const maxSizeValue = typeof maxSize === "number" ? `${maxSize}px` : maxSize;
		dimensionStyles.maxWidth = maxSizeValue;
		dimensionStyles.maxHeight = maxSizeValue;
	}

	if (maxWidth !== undefined) {
		dimensionStyles.maxWidth =
			typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth;
	}

	if (maxHeight !== undefined) {
		dimensionStyles.maxHeight =
			typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight;
	}

	if (aspectRatio !== undefined) {
		dimensionStyles.aspectRatio =
			typeof aspectRatio === "number" ? `${aspectRatio}` : aspectRatio;
	}

	if (flex !== undefined) {
		dimensionStyles.flex = typeof flex === "number" ? flex : flex;
	}

	if (wrap !== undefined) {
		dimensionStyles.flexWrap = wrap;
	}

	return (
		<div
			{...restOfProps}
			className={cn(
				boxVariants({
					direction: direction,
					align: align,
					justify: justify,
					radius: radius,
				}),
				getBackgroundClass(),
			)}
			style={{
				...getBackgroundStyle(),
				...(typeof paddingValue === "object"
					? paddingValue
					: { padding: paddingValue }),
				gap: gapValue,
				...dimensionStyles,
			}}
		>
			{children as ReactNode}
		</div>
	);
}

export { Box, boxVariants };
