import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";

interface EncodedWidgetSectionProps {
	encodedWidget: string;
}

export default function EncodedWidgetSection({
	encodedWidget,
}: EncodedWidgetSectionProps) {
	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-3">
					<span className="text-2xl">🔐</span>
					Encoded Widget Source (Base64)
				</CardTitle>
				<CardDescription>
					The JSX source code encoded in Base64 for secure storage and
					transmission. Decodes to the human-readable syntax above.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-700 overflow-x-auto">
					<code className="text-xs text-slate-600 dark:text-slate-300 break-all font-mono">
						{encodedWidget}
					</code>
				</div>
			</CardContent>
		</Card>
	);
}
