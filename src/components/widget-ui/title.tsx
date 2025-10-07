import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const titleVariants = cva("font-semibold", {
	variants: {
		size: {
			xs: "text-xs",
			sm: "text-sm",
			md: "text-base",
			lg: "text-lg",
			xl: "text-xl",
			"2xl": "text-2xl",
			"3xl": "text-3xl",
		},
		color: {
			primary: "text-gray-900",
			secondary: "text-gray-600",
			success: "text-green-600",
			danger: "text-red-600",
			warning: "text-orange-600",
			info: "text-cyan-600",
		},
		align: {
			left: "text-left",
			center: "text-center",
			right: "text-right",
		},
	},
	defaultVariants: {
		size: "lg",
		color: "primary",
		align: "left",
	},
});

function Title(props: Widgets.Title) {
	return (
		<h2
			className={cn(
				titleVariants({
					size: props.size,
					color: props.color,
					align: props.align,
				}),
			)}
		>
			{props.value}
		</h2>
	);
}

export { Title, titleVariants };

