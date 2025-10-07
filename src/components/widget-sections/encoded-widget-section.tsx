interface EncodedWidgetSectionProps {
	encodedWidget: string;
}

export default function EncodedWidgetSection({ encodedWidget }: EncodedWidgetSectionProps) {
	return (
		<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
			<div className="flex items-start gap-4 mb-4">
				<div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-pink-500">
					<span className="text-2xl">🔐</span>
				</div>
				<div className="flex-1">
					<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
						Encoded Widget Source (Base64)
					</h3>
					<p className="text-slate-600 dark:text-slate-300 text-sm mb-3">
						The JSX source code encoded in Base64 for secure storage and transmission. Decodes to the human-readable syntax above.
					</p>
				</div>
			</div>
			<div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-700 overflow-x-auto">
				<code className="text-xs text-slate-600 dark:text-slate-300 break-all font-mono">
					{encodedWidget}
				</code>
			</div>
		</div>
	);
}
