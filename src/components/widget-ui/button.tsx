import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - WidgetIcon: union of all supported icon names - comprehensive icon set
// - ActionConfig: {type: string; payload?: Record<string, unknown>} - action configuration
// - ControlVariant: 'solid' | 'soft' | 'outline' | 'ghost' - control styling variants
// - ControlSize: size variant unions - control sizing options

const buttonVariants = cva(
	// Base styles
	"inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
	{
		variants: {
			variant: {
				solid: "",
				soft: "",
				outline: "border-2",
				ghost: "border-0",
			},
			color: {
				primary: "",
				secondary: "",
				info: "",
				discovery: "",
				success: "",
				caution: "",
				warning: "",
				danger: "",
			},
			size: {
				"3xs": "text-xs px-2 py-0.5",
				"2xs": "text-xs px-2.5 py-1",
				xs: "text-sm px-3 py-1.5",
				sm: "text-sm px-3.5 py-2",
				md: "text-base px-4 py-2.5",
				lg: "text-base px-5 py-3",
				xl: "text-lg px-6 py-3.5",
				"2xl": "text-lg px-7 py-4",
				"3xl": "text-xl px-8 py-5",
			},
			pill: {
				true: "rounded-full",
				false: "rounded-md",
			},
			uniform: {
				true: "px-3 py-3",
				false: "",
			},
			block: {
				true: "w-full",
				false: "",
			},
		},
		compoundVariants: [
			// Solid variants
			{
				variant: "solid",
				color: "primary",
				className:
					"bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500",
			},
			{
				variant: "solid",
				color: "secondary",
				className:
					"bg-gray-600 text-white hover:bg-gray-700 focus-visible:ring-gray-500",
			},
			{
				variant: "solid",
				color: "info",
				className:
					"bg-cyan-600 text-white hover:bg-cyan-700 focus-visible:ring-cyan-500",
			},
			{
				variant: "solid",
				color: "discovery",
				className:
					"bg-purple-600 text-white hover:bg-purple-700 focus-visible:ring-purple-500",
			},
			{
				variant: "solid",
				color: "success",
				className:
					"bg-green-600 text-white hover:bg-green-700 focus-visible:ring-green-500",
			},
			{
				variant: "solid",
				color: "caution",
				className:
					"bg-yellow-500 text-white hover:bg-yellow-600 focus-visible:ring-yellow-500",
			},
			{
				variant: "solid",
				color: "warning",
				className:
					"bg-orange-600 text-white hover:bg-orange-700 focus-visible:ring-orange-500",
			},
			{
				variant: "solid",
				color: "danger",
				className:
					"bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500",
			},
			// Soft variants
			{
				variant: "soft",
				color: "primary",
				className:
					"bg-blue-100 text-blue-900 hover:bg-blue-200 focus-visible:ring-blue-500",
			},
			{
				variant: "soft",
				color: "secondary",
				className:
					"bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-500",
			},
			{
				variant: "soft",
				color: "info",
				className:
					"bg-cyan-100 text-cyan-900 hover:bg-cyan-200 focus-visible:ring-cyan-500",
			},
			{
				variant: "soft",
				color: "discovery",
				className:
					"bg-purple-100 text-purple-900 hover:bg-purple-200 focus-visible:ring-purple-500",
			},
			{
				variant: "soft",
				color: "success",
				className:
					"bg-green-100 text-green-900 hover:bg-green-200 focus-visible:ring-green-500",
			},
			{
				variant: "soft",
				color: "caution",
				className:
					"bg-yellow-100 text-yellow-900 hover:bg-yellow-200 focus-visible:ring-yellow-500",
			},
			{
				variant: "soft",
				color: "warning",
				className:
					"bg-orange-100 text-orange-900 hover:bg-orange-200 focus-visible:ring-orange-500",
			},
			{
				variant: "soft",
				color: "danger",
				className:
					"bg-red-100 text-red-900 hover:bg-red-200 focus-visible:ring-red-500",
			},
			// Outline variants
			{
				variant: "outline",
				color: "primary",
				className:
					"border-blue-600 text-blue-600 hover:bg-blue-50 focus-visible:ring-blue-500",
			},
			{
				variant: "outline",
				color: "secondary",
				className:
					"border-gray-600 text-gray-600 hover:bg-gray-50 focus-visible:ring-gray-500",
			},
			{
				variant: "outline",
				color: "info",
				className:
					"border-cyan-600 text-cyan-600 hover:bg-cyan-50 focus-visible:ring-cyan-500",
			},
			{
				variant: "outline",
				color: "discovery",
				className:
					"border-purple-600 text-purple-600 hover:bg-purple-50 focus-visible:ring-purple-500",
			},
			{
				variant: "outline",
				color: "success",
				className:
					"border-green-600 text-green-600 hover:bg-green-50 focus-visible:ring-green-500",
			},
			{
				variant: "outline",
				color: "caution",
				className:
					"border-yellow-500 text-yellow-700 hover:bg-yellow-50 focus-visible:ring-yellow-500",
			},
			{
				variant: "outline",
				color: "warning",
				className:
					"border-orange-600 text-orange-600 hover:bg-orange-50 focus-visible:ring-orange-500",
			},
			{
				variant: "outline",
				color: "danger",
				className:
					"border-red-600 text-red-600 hover:bg-red-50 focus-visible:ring-red-500",
			},
			// Ghost variants
			{
				variant: "ghost",
				color: "primary",
				className: "text-blue-600 hover:bg-blue-50 focus-visible:ring-blue-500",
			},
			{
				variant: "ghost",
				color: "secondary",
				className: "text-gray-600 hover:bg-gray-50 focus-visible:ring-gray-500",
			},
			{
				variant: "ghost",
				color: "info",
				className: "text-cyan-600 hover:bg-cyan-50 focus-visible:ring-cyan-500",
			},
			{
				variant: "ghost",
				color: "discovery",
				className:
					"text-purple-600 hover:bg-purple-50 focus-visible:ring-purple-500",
			},
			{
				variant: "ghost",
				color: "success",
				className:
					"text-green-600 hover:bg-green-50 focus-visible:ring-green-500",
			},
			{
				variant: "ghost",
				color: "caution",
				className:
					"text-yellow-700 hover:bg-yellow-50 focus-visible:ring-yellow-500",
			},
			{
				variant: "ghost",
				color: "warning",
				className:
					"text-orange-600 hover:bg-orange-50 focus-visible:ring-orange-500",
			},
			{
				variant: "ghost",
				color: "danger",
				className: "text-red-600 hover:bg-red-50 focus-visible:ring-red-500",
			},
		],
		defaultVariants: {
			variant: "solid",
			color: "primary",
			size: "md",
			pill: false,
			uniform: false,
			block: false,
		},
	},
);

const iconSizeMap = {
	sm: "w-4 h-4",
	md: "w-5 h-5",
	lg: "w-6 h-6",
	xl: "w-7 h-7",
	"2xl": "w-8 h-8",
};

function Button({
	type: _type, // 'Button'
	submit, // boolean | undefined
	label, // string | undefined
	onClickAction: _onClickAction, // ActionConfig | undefined - ChatKit shared type: {type: string; payload?: Record<string, unknown>}
	iconStart, // WidgetIcon | undefined - ChatKit shared type: union of all supported icon names
	iconEnd, // WidgetIcon | undefined - ChatKit shared type: union of all supported icon names
	style, // 'primary' | 'secondary' | undefined
	iconSize, // 'sm' | 'md' | 'lg' | 'xl' | '2xl' | undefined
	color, // 'primary' | 'secondary' | 'info' | 'discovery' | 'success' | 'caution' | 'warning' | 'danger' | undefined
	variant, // ControlVariant | undefined - ChatKit shared type: 'solid' | 'soft' | 'outline' | 'ghost'
	size, // ControlSize | undefined - ChatKit shared type: size variants
	pill, // boolean | undefined
	uniform, // boolean | undefined
	block, // boolean | undefined
	disabled, // boolean | undefined
	...restOfProps
}: Widgets.Button) {
	const iconSizeClass = iconSizeMap[iconSize || "md"];

	return (
		<button
			{...restOfProps}
			type={submit ? "submit" : "button"}
			disabled={disabled}
			className={cn(
				buttonVariants({
					variant: variant,
					color: color,
					size: size,
					pill: pill,
					uniform: uniform,
					block: block,
				}),
			)}
		>
			{iconStart && (
				<span className={cn("inline-flex items-center", iconSizeClass)}>
					{iconStart}
				</span>
			)}
			{label}
			{iconEnd && (
				<span className={cn("inline-flex items-center", iconSizeClass)}>
					{iconEnd}
				</span>
			)}
		</button>
	);
}

export { Button, buttonVariants };
