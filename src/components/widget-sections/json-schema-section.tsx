import CodeEditor from "../code-editor";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";

interface JsonSchemaSectionProps {
	jsonSchema: unknown;
}

export default function JsonSchemaSection({
	jsonSchema,
}: JsonSchemaSectionProps) {
	const formatJSON = (obj: unknown): string => {
		return JSON.stringify(obj, null, 2);
	};

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-3">
					<span className="text-2xl">✓</span>
					JSON Schema Validation
				</CardTitle>
				<CardDescription>
					Standard JSON Schema that validates input data structure and types,
					ensuring data integrity before rendering
				</CardDescription>
			</CardHeader>
			<CardContent>
				<CodeEditor content={formatJSON(jsonSchema)} />
			</CardContent>
		</Card>
	);
}
