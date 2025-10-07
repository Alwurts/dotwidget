import WidgetSection from "../widget-section";

interface OutputPreviewSectionProps {
	outputJsonPreview: unknown;
}

export default function OutputPreviewSection({ outputJsonPreview }: OutputPreviewSectionProps) {
	const formatJSON = (obj: unknown): string => {
		return JSON.stringify(obj, null, 2);
	};

	return (
		<WidgetSection
			title="Rendered Output Preview"
			description="The final JSON structure after template processing - shows exactly what ChatKit renders on the server-side"
			content={formatJSON(outputJsonPreview)}
			icon="👁️"
			colorClass="teal"
		/>
	);
}
