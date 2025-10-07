import type { Widgets } from "@openai/chatkit-react";

// ChatKit Shared Types Used:
// - WidgetIcon: union of all supported icon names - comprehensive icon set
// - ThemeColor: {dark: string; light: string} - theme-aware colors
// - IconSize: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' - icon sizing

import { cva } from "class-variance-authority";
import {
	// Additional icons for WidgetIcon type
	Atom,
	Award,
	BarChart3,
	Book,
	BookOpen,
	Box,
	Briefcase,
	Bug,
	Calendar,
	Check,
	CheckCircle,
	CheckCircle2,
	ChevronLeft,
	ChevronRight,
	Circle,
	Code2,
	Compass,
	Dot,
	Edit,
	Edit3,
	ExternalLink,
	File,
	FileText,
	Globe,
	HelpCircle,
	Image,
	Info,
	Key,
	Layers,
	LifeBuoy,
	Lightbulb,
	Mail,
	MapIcon,
	MapPin,
	Monitor,
	MoreHorizontal,
	MoreVertical,
	Notebook,
	NotebookPen,
	PartyPopper,
	Pen,
	Phone,
	PieChart,
	Play,
	Plus,
	RefreshCw,
	Search,
	Settings,
	Smartphone,
	Sparkles,
	Star,
	TestTube,
	Type,
	User,
	Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Infer WidgetIcon type from Widgets.Icon to ensure accuracy
type WidgetIcon = Widgets.Icon["name"];

// Type for named colors supported by the icon variants
type NamedIconColor =
	| "white"
	| "black"
	| "gray"
	| "primary"
	| "secondary"
	| "success"
	| "danger"
	| "warning"
	| "info";

// Type-safe mapping from WidgetIcon to Lucide React components
// biome-ignore lint/suspicious/noExplicitAny: We need to use any to handle the icon mapping
type IconMapping = Record<WidgetIcon, React.ComponentType<any>>;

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

const iconMap: IconMapping = {
	// WidgetIcon type mappings - all icons from the OpenAI ChatKit WidgetIcon type
	agent: User,
	analytics: BarChart3,
	atom: Atom,
	batch: Layers,
	bolt: Zap,
	"book-open": BookOpen,
	"book-closed": Book,
	"book-clock": BookOpen, // Using BookOpen as closest match for book-clock
	bug: Bug,
	calendar: Calendar,
	chart: PieChart,
	check: Check,
	"check-circle": CheckCircle,
	"check-circle-filled": CheckCircle2,
	"chevron-left": ChevronLeft,
	"chevron-right": ChevronRight,
	"circle-question": HelpCircle,
	compass: Compass,
	confetti: PartyPopper,
	cube: Box,
	desktop: Monitor,
	document: FileText,
	dot: Dot,
	"dots-horizontal": MoreHorizontal,
	"dots-vertical": MoreVertical,
	"empty-circle": Circle,
	"external-link": ExternalLink,
	globe: Globe,
	keys: Key,
	lab: TestTube,
	images: Image,
	info: Info,
	lifesaver: LifeBuoy,
	lightbulb: Lightbulb,
	mail: Mail,
	"map-pin": MapPin,
	maps: MapIcon,
	mobile: Smartphone,
	name: User,
	notebook: Notebook,
	"notebook-pencil": NotebookPen,
	"page-blank": File,
	phone: Phone,
	play: Play,
	plus: Plus,
	profile: User,
	"profile-card": User,
	reload: RefreshCw,
	star: Star,
	"star-filled": Star,
	search: Search,
	sparkle: Sparkles,
	"sparkle-double": Sparkles,
	"square-code": Code2,
	"square-image": Image,
	"square-text": Type,
	suitcase: Briefcase,
	"settings-slider": Settings,
	user: User,
	wreath: Award,
	write: Pen,
	"write-alt": Edit3,
	"write-alt2": Edit,
};

function Icon({
	type: _type, // 'Icon'
	name, // WidgetIcon - ChatKit shared type: union of all supported icon names
	color, // string | ThemeColor | undefined - ChatKit ThemeColor: {dark: string; light: string}
	size, // IconSize | undefined - ChatKit shared type: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
	...restOfProps
}: Widgets.Icon) {
	const IconComponent = iconMap[name as keyof typeof iconMap] || Info;

	// Handle color - only use variant for named colors, handle custom colors separately
	const isNamedColor =
		typeof color === "string" &&
		[
			"white",
			"black",
			"gray",
			"primary",
			"secondary",
			"success",
			"danger",
			"warning",
			"info",
		].includes(color);

	const customColorStyle =
		!isNamedColor && color
			? typeof color === "string"
				? { color: color }
				: { color: color.light } // Default to light theme
			: {};

	return (
		<span
			{...restOfProps}
			className={cn(
				iconVariants({
					size: size,
					color: isNamedColor ? (color as NamedIconColor) : undefined,
				}),
			)}
			style={customColorStyle}
		>
			<IconComponent className="w-full h-full" strokeWidth={2.5} />
		</span>
	);
}

export { Icon, iconVariants };
