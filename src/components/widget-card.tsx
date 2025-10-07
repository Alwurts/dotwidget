import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

interface WidgetCardProps {
	name: string;
	version: string;
	onClick: () => void;
	isSelected?: boolean;
}

export default function WidgetCard({
	name,
	version,
	onClick,
	isSelected = false,
}: WidgetCardProps) {
	return (
		<Card
			className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 ${
				isSelected ? "ring-2 ring-blue-500 shadow-lg" : ""
			}`}
			onClick={onClick}
		>
			<CardContent className="flex flex-col items-center justify-center min-h-[120px] gap-3 p-6">
				{/* Icon */}
				<div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
					<svg
						className="w-6 h-6"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-label="Widget icon"
					>
						<title>Widget icon</title>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z"
						/>
					</svg>
				</div>

				{/* Widget Name */}
				<div className="text-center">
					<h3 className="font-semibold text-lg mb-1">{name}</h3>
					<Badge variant="secondary" className="text-xs">
						v{version}
					</Badge>
				</div>

				{/* Selected Indicator */}
				{isSelected && (
					<Badge variant="default" className="absolute top-2 right-2">
						Selected
					</Badge>
				)}
			</CardContent>
		</Card>
	);
}
