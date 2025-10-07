import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const cardVariants = cva(
	// Base styles
	"rounded-lg border bg-card text-card-foreground shadow-sm",
	{
		variants: {
			size: {
				sm: "p-3",
				md: "p-6",
				lg: "p-8",
				full: "p-0 w-full h-full",
			},
			theme: {
				light: "bg-white border-gray-200 text-gray-900",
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

function Card(props: Widgets.Card) {
	// Handle custom background
	const customBackground = props.background
		? typeof props.background === "string"
			? { background: props.background }
			: props.theme === "dark"
				? { background: props.background.dark }
				: { background: props.background.light }
		: {};

	// Handle custom padding override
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

	// Handle status indicator
	const statusElement = props.status ? (
		<div className="flex items-center gap-2 px-3 py-2 text-sm border-b border-border bg-muted/50">
			{"icon" in props.status && props.status.icon && (
				<span className="inline-flex items-center w-4 h-4">
					{props.status.icon}
				</span>
			)}
			{"favicon" in props.status && props.status.favicon && (
				// biome-ignore lint/performance/noImgElement: Prototype
				<img
					src={props.status.favicon}
					alt=""
					className="w-4 h-4"
					style={{ display: props.status.frame ? "inline-block" : "none" }}
				/>
			)}
			<span>{props.status.text}</span>
		</div>
	) : null;

	// Handle action buttons
	const actionButtons =
		props.confirm || props.cancel ? (
			<div className="flex items-center justify-end gap-2 px-3 py-2 border-t border-border bg-muted/50">
				{props.cancel && (
					<button
						type="button"
						className="px-3 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
						onClick={() => {
							// Handle cancel action - this would typically be handled by the widget renderer
							console.log("Cancel action:", props.cancel?.action);
						}}
					>
						{props.cancel.label}
					</button>
				)}
				{props.confirm && (
					<button
						type="button"
						className="px-3 py-1 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded-md transition-colors"
						onClick={() => {
							// Handle confirm action - this would typically be handled by the widget renderer
							console.log("Confirm action:", props.confirm?.action);
						}}
					>
						{props.confirm.label}
					</button>
				)}
			</div>
		) : null;

	const cardContent = (
		<div
			className={cn(
				cardVariants({
					size: props.size,
					theme: props.theme,
					collapsed: props.collapsed,
				}),
			)}
			style={{
				...customBackground,
				...customPadding,
			}}
		>
			{statusElement}
			<div className={cn("flex flex-col gap-4", props.collapsed && "hidden")}>
				{props.children as ReactNode}
			</div>
			{actionButtons}
		</div>
	);

	// Wrap in form if asForm is true
	return props.asForm ? (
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
