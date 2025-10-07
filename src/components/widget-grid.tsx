import WidgetCard from "./widget-card";

interface Widget {
	version: string;
	name: string;
	template: string;
	jsonSchema: unknown;
	outputJsonPreview: unknown;
	encodedWidget: string;
}

interface WidgetGridProps {
	widgets: Widget[];
	selectedWidget: Widget | null;
	onWidgetSelect: (widget: Widget) => void;
}

export default function WidgetGrid({
	widgets,
	selectedWidget,
	onWidgetSelect,
}: WidgetGridProps) {
	return (
		<div className="mb-12">
			<div className="mb-8">
				<h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
					Available Widgets
				</h2>
				<p className="text-slate-600 dark:text-slate-300">
					Click on any widget to explore its structure, schema, and
					implementation details
				</p>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
				{widgets.map((widget) => (
					<WidgetCard
						key={widget.name}
						name={widget.name}
						version={widget.version}
						onClick={() => onWidgetSelect(widget)}
						isSelected={selectedWidget?.name === widget.name}
					/>
				))}
			</div>
		</div>
	);
}

