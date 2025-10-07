import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ChatKit Shared Types Used:
// - ActionConfig: {type: string; payload?: Record<string, unknown>} - action configuration
// - ControlVariant: 'solid' | 'soft' | 'outline' | 'ghost' - control styling variants
// - ControlSize: size variant unions - control sizing options

const selectVariants = cva(
	"inline-flex items-center justify-between border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-background",
	{
		variants: {
			variant: {
				solid: "border-gray-300",
				soft: "bg-muted border-muted",
				outline: "border-2 border-gray-600",
				ghost: "border-0",
			},
			size: {
				"3xs": "text-xs px-2 py-0.5 h-6",
				"2xs": "text-xs px-2.5 py-1 h-7",
				xs: "text-sm px-3 py-1.5 h-8",
				sm: "text-sm px-3.5 py-2 h-9",
				md: "text-base px-4 py-2.5 h-10",
				lg: "text-base px-5 py-3 h-11",
				xl: "text-lg px-6 py-3.5 h-12",
				"2xl": "text-lg px-7 py-4 h-14",
				"3xl": "text-xl px-8 py-5 h-16",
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

function Select({
	type: _type, // 'Select'
	name, // string
	options, // { value: string; label: string }[]
	onChangeAction: _onChangeAction, // ActionConfig | undefined
	placeholder, // string | undefined
	defaultValue, // string | undefined
	variant, // ControlVariant | undefined
	size, // ControlSize | undefined
	pill, // boolean | undefined
	block, // boolean | undefined
	clearable, // boolean | undefined
	disabled, // boolean | undefined
	...restOfProps
}: Widgets.Select) {
	const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		if (_onChangeAction) {
			console.log("Select changed:", e.target.value, _onChangeAction);
		}
	};

	return (
		<select
			{...restOfProps}
			name={name}
			defaultValue={defaultValue}
			disabled={disabled}
			onChange={handleChange}
			className={cn(
				selectVariants({
					variant: variant,
					size: size,
					pill: pill,
					block: block,
				}),
			)}
		>
			{placeholder && (
				<option value="" disabled>
					{placeholder}
				</option>
			)}
			{options.map((option) => (
				<option key={option.value} value={option.value}>
					{option.label}
				</option>
			))}
		</select>
	);
}

export { Select, selectVariants };
