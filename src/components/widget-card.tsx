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
		<button
			type="button"
			onClick={onClick}
			className={`
				group relative p-6 rounded-lg border-2 transition-all duration-200
				hover:shadow-lg hover:scale-105 active:scale-95
				${
					isSelected
						? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg"
						: "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-300 dark:hover:border-blue-600"
				}
			`}
		>
			<div className="flex flex-col items-center justify-center min-h-[120px] gap-3">
				{/* Icon */}
				<div
					className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
						isSelected
							? "bg-blue-500 text-white"
							: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-blue-100 dark:group-hover:bg-blue-800"
					}`}
				>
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
					<h3
						className={`font-semibold text-lg mb-1 ${
							isSelected
								? "text-blue-900 dark:text-blue-100"
								: "text-slate-900 dark:text-white"
						}`}
					>
						{name}
					</h3>
					<p className="text-xs text-slate-500 dark:text-slate-400">
						v{version}
					</p>
				</div>

				{/* Selected Indicator */}
				{isSelected && (
					<div className="absolute top-2 right-2">
						<div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
					</div>
				)}
			</div>
		</button>
	);
}

