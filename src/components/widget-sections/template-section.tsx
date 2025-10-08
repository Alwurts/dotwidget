import { formatTemplate } from "../../lib/widget-utils";
import CodeEditor from "../code-editor";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";

interface TemplateSectionProps {
	template: string;
}

export default function TemplateSection({ template }: TemplateSectionProps) {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-3">
					<span className="text-2xl">🎨</span>
					Template Structure
				</CardTitle>
				<CardDescription>
					The stringified JSON template with Jinja2-style {"{{ variable }}"}{" "}
					placeholders that get replaced with actual data at runtime
				</CardDescription>
			</CardHeader>
			<CardContent>
				<CodeEditor content={formatTemplate(template)} />
			</CardContent>
		</Card>
	);
}
