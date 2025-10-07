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
	const formatTemplate = (templateStr: string): string => {
		try {
			// The template contains Jinja2 syntax like {{ variable }} which makes it invalid JSON
			// We need to temporarily replace these with placeholders, format the JSON, then restore

			// Find all template expressions
			const templateRegex = /\{\{[^}]+\}\}/g;
			const placeholders: string[] = [];
			let placeholderIndex = 0;

			// Replace template expressions with placeholders
			const sanitizedStr = templateStr.replace(templateRegex, (match) => {
				const placeholder = `__TEMPLATE_PLACEHOLDER_${placeholderIndex}__`;
				placeholders.push(match);
				placeholderIndex++;
				return `"${placeholder}"`;
			});

			// Now try to parse and format the JSON
			const parsed = JSON.parse(sanitizedStr);
			let formatted = JSON.stringify(parsed, null, 2);

			// Restore the template expressions
			placeholders.forEach((templateExpr, index) => {
				const placeholder = `__TEMPLATE_PLACEHOLDER_${index}__`;
				formatted = formatted.replace(`"${placeholder}"`, templateExpr);
			});

			return formatted;
		} catch {
			// If all formatting fails, return the original string
			return templateStr;
		}
	};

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
