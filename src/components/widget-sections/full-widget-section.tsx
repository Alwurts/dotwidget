import CodeEditor from "../code-editor";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";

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
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-3">
					<span className="text-2xl">📦</span>
					Complete Widget JSON
				</CardTitle>
				<CardDescription>
					The full widget file contents with all fields: version, name,
					template, schema, preview, and encoded source
				</CardDescription>
			</CardHeader>
			<CardContent>
				<CodeEditor content={formatJSON(widget)} />
			</CardContent>
		</Card>
	);
}
