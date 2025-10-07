import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - ActionConfig: {type: string; payload?: Record<string, unknown>} - action configuration
// - ControlVariant: 'solid' | 'soft' | 'outline' | 'ghost' - control styling variants
// - ControlSize: size variant unions - control sizing options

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

function DatePicker({
	type: _type, // 'DatePicker'
	name, // string
	onChangeAction: _onChangeAction, // ActionConfig | undefined
	placeholder, // string | undefined
	defaultValue, // string | undefined
	min, // string | undefined
	max, // string | undefined
	variant, // ControlVariant | undefined
	size, // ControlSize | undefined
	side, // 'top' | 'bottom' | 'left' | 'right' | undefined
	align, // 'start' | 'center' | 'end' | undefined
	pill, // boolean | undefined
	block, // boolean | undefined
	clearable, // boolean | undefined
	disabled, // boolean | undefined
	...restOfProps
}: Widgets.DatePicker) {
	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		// Handle change action - this would typically be handled by the widget renderer
		console.log("Date changed:", e.target.value, _onChangeAction);
	};

	return (
		<input
			{...restOfProps}
			type="date"
			name={name}
			placeholder={placeholder}
			defaultValue={defaultValue}
			min={min}
			max={max}
			disabled={disabled}
			required={!clearable}
			className={cn(
				datePickerVariants({
					variant: variant,
					size: size,
					pill: pill,
					block: block,
				}),
			)}
			onChange={handleChange}
		/>
	);
}

export { DatePicker, datePickerVariants };
