import CodeEditor from "../code-editor";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";

interface OutputPreviewSectionProps {
	outputJsonPreview: unknown;
}

export default function OutputPreviewSection({
	outputJsonPreview,
}: OutputPreviewSectionProps) {
	const formatJSON = (obj: unknown): string => {
		return JSON.stringify(obj, null, 2);
	};

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-3">
					<span className="text-2xl">👁️</span>
					Rendered Output Preview
				</CardTitle>
				<CardDescription>
					The final JSON structure after template processing - shows exactly
					what ChatKit renders on the server-side
				</CardDescription>
			</CardHeader>
			<CardContent>
				<CodeEditor content={formatJSON(outputJsonPreview)} />
			</CardContent>
		</Card>
	);
}
