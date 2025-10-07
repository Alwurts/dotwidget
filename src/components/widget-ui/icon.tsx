import type { Widgets } from "@openai/chatkit-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import {
	Check,
	X,
	AlertCircle,
	Info,
	ChevronRight,
	ChevronLeft,
	ChevronUp,
	ChevronDown,
	Home,
	Settings,
	User,
	Mail,
	Phone,
	Calendar,
	Clock,
	MapPin,
	Star,
	Heart,
	Search,
	Menu,
	Plus,
	Minus,
	Edit,
	Trash,
	Download,
	Upload,
} from "lucide-react";

const iconVariants = cva("inline-flex items-center justify-center", {
	variants: {
		size: {
			xs: "w-3 h-3",
			sm: "w-4 h-4",
			md: "w-5 h-5",
			lg: "w-6 h-6",
			xl: "w-7 h-7",
			"2xl": "w-8 h-8",
			"3xl": "w-10 h-10",
		},
		color: {
			white: "text-white",
			black: "text-black",
			gray: "text-gray-500",
			primary: "text-blue-600",
			secondary: "text-gray-600",
			success: "text-green-600",
			danger: "text-red-600",
			warning: "text-orange-600",
			info: "text-cyan-600",
		},
	},
	defaultVariants: {
		size: "md",
		color: "gray",
	},
});

const iconMap = {
	check: Check,
	x: X,
	"alert-circle": AlertCircle,
	info: Info,
	"chevron-right": ChevronRight,
	"chevron-left": ChevronLeft,
	"chevron-up": ChevronUp,
	"chevron-down": ChevronDown,
	home: Home,
	settings: Settings,
	user: User,
	mail: Mail,
	phone: Phone,
	calendar: Calendar,
	clock: Clock,
	"map-pin": MapPin,
	star: Star,
	heart: Heart,
	search: Search,
	menu: Menu,
	plus: Plus,
	minus: Minus,
	edit: Edit,
	trash: Trash,
	download: Download,
	upload: Upload,
};

function Icon(props: Widgets.Icon) {
	const IconComponent = iconMap[props.name as keyof typeof iconMap] || Info;

	return (
		<span
			className={cn(
				iconVariants({
					size: props.size,
					color: props.color,
				}),
			)}
		>
			<IconComponent className="w-full h-full" />
		</span>
	);
}

export { Icon, iconVariants };

