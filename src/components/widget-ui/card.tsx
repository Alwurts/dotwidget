import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - ThemeColor: {dark: string; light: string} - theme-aware colors
// - Spacing: {top?, right?, bottom?, left?, x?, y?} - flexible spacing object
// - WidgetStatus: status indicator with text, icon, or favicon
// - CardAction: {label: string; action: ActionConfig} - card action buttons

const cardVariants = cva(
	// Base styles
	"rounded-2xl border bg-card text-card-foreground shadow-md",
	{
		variants: {
			size: {
				sm: "p-3",
				md: "p-6",
				lg: "p-8",
				full: "p-0 w-full h-full",
			},
			theme: {
				light: "bg-white border-gray-100 text-gray-900",
				dark: "bg-gray-900 border-gray-700 text-white",
			},
			collapsed: {
				true: "overflow-hidden",
				false: "",
			},
		},
		defaultVariants: {
			size: "md",
			theme: "light",
			collapsed: false,
		},
	},
);

function Card({
	type: _type, // 'Card'
	key, // string | undefined
	asForm, // boolean | undefined
	children, // WidgetComponent[]
	background, // string | ThemeColor | undefined
	size, // 'sm' | 'md' | 'lg' | 'full' | undefined
	padding, // number | string | Spacing | undefined
	status, // WidgetStatus | undefined
	collapsed, // boolean | undefined
	confirm: _confirm, // CardAction | undefined
	cancel: _cancel, // CardAction | undefined
	theme, // 'light' | 'dark' | undefined
	...restOfProps
}: Widgets.Card) {
	// Handle custom background
	const customBackground = background
		? typeof background === "string"
			? { background: background }
			: theme === "dark"
				? { background: background.dark }
				: { background: background.light }
		: {};

	// Handle custom padding override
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

	// Handle status indicator
	const statusElement = status ? (
		<div className="flex items-center gap-2 px-3 py-2 text-sm border-b border-border bg-muted/50">
			{"icon" in status && status.icon && (
				<span className="inline-flex items-center w-4 h-4">{status.icon}</span>
			)}
			{"favicon" in status && status.favicon && (
				// biome-ignore lint/performance/noImgElement: Prototype
				<img
					src={status.favicon}
					alt=""
					className="w-4 h-4"
					style={{ display: status.frame ? "inline-block" : "none" }}
				/>
			)}
			<span>{status.text}</span>
		</div>
	) : null;

	const cardContent = (
		<div
			{...restOfProps}
			className={cn(
				cardVariants({
					size: size,
					theme: theme,
					collapsed: collapsed,
				}),
			)}
			style={{
				...customBackground,
				...customPadding,
			}}
		>
			{statusElement}
			<div className={cn("flex flex-col gap-4", collapsed && "hidden")}>
				{children as ReactNode}
			</div>
		</div>
	);

	// Wrap in form if asForm is true
	return asForm ? (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				// Handle form submission - this would typically be handled by the widget renderer
				console.log("Form submitted");
			}}
		>
			{cardContent}
		</form>
	) : (
		cardContent
	);
}

export { Card, cardVariants };
