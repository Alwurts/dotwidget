import WidgetSection from "../widget-section";

interface JsonSchemaSectionProps {
	jsonSchema: unknown;
}

export default function JsonSchemaSection({ jsonSchema }: JsonSchemaSectionProps) {
	const formatJSON = (obj: unknown): string => {
		return JSON.stringify(obj, null, 2);
	};

	return (
		<WidgetSection
			title="JSON Schema Validation"
			description="Standard JSON Schema that validates input data structure and types, ensuring data integrity before rendering"
			content={formatJSON(jsonSchema)}
			icon="✓"
			colorClass="green"
		/>
	);
}
