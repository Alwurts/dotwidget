import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const datePickerVariants = cva(
	// Base styles
	"flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
	{
		variants: {
			variant: {
				solid: "bg-white border-gray-300",
				soft: "bg-gray-50 border-gray-200",
				outline: "border-gray-300 bg-transparent",
				ghost: "border-transparent bg-transparent",
			},
			size: {
				"3xs": "h-6 px-2 py-1 text-xs",
				"2xs": "h-7 px-2 py-1 text-xs",
				xs: "h-8 px-2.5 py-1.5 text-sm",
				sm: "h-9 px-3 py-2 text-sm",
				md: "h-10 px-3 py-2 text-sm",
				lg: "h-11 px-3.5 py-2.5 text-base",
				xl: "h-12 px-4 py-3 text-base",
				"2xl": "h-14 px-4 py-3 text-lg",
				"3xl": "h-16 px-5 py-4 text-xl",
			},
			pill: {
				true: "rounded-full",
				false: "rounded-md",
			},
			block: {
				true: "w-full",
				false: "",
			},
		},
		defaultVariants: {
			variant: "solid",
			size: "md",
			pill: false,
			block: false,
		},
	},
);

function DatePicker(props: Widgets.DatePicker) {
	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		// Handle change action - this would typically be handled by the widget renderer
		console.log("Date changed:", e.target.value, props.onChangeAction);
	};

	return (
		<input
			type="date"
			name={props.name}
			placeholder={props.placeholder}
			defaultValue={props.defaultValue}
			min={props.min}
			max={props.max}
			disabled={props.disabled}
			required={!props.clearable}
			className={cn(
				datePickerVariants({
					variant: props.variant,
					size: props.size,
					pill: props.pill,
					block: props.block,
				}),
			)}
			onChange={handleChange}
		/>
	);
}

export { DatePicker, datePickerVariants };
