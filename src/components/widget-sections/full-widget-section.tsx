import WidgetSection from "../widget-section";

interface FullWidgetSectionProps {
	widget: {
		version: string;
		name: string;
		template: string;
		jsonSchema: unknown;
		outputJsonPreview: unknown;
		encodedWidget: string;
	};
}

export default function FullWidgetSection({ widget }: FullWidgetSectionProps) {
	const formatJSON = (obj: unknown): string => {
		return JSON.stringify(obj, null, 2);
	};

	return (
		<WidgetSection
			title="Complete Widget JSON"
			description="The full widget file contents with all fields: version, name, template, schema, preview, and encoded source"
			content={formatJSON(widget)}
			icon="📦"
			colorClass="blue"
		/>
	);
}
