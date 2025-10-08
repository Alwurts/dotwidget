"use client";

import { ChevronRight } from "lucide-react";
import CodeEditor from "./code-editor";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "./ui/collapsible";

interface CollapsibleCodeSectionProps {
	title: string;
	propertyName: string;
	content: string;
	language?: "json" | "jsx";
	editable?: boolean;
	defaultExpanded?: boolean;
}

export default function CollapsibleCodeSection({
	title,
	propertyName,
	content,
	language = "json",
	editable = false,
	defaultExpanded = false,
}: CollapsibleCodeSectionProps) {
	return (
		<div className="flex flex-col border border-slate-200 dark:border-slate-600 rounded-lg overflow-hidden">
			<Collapsible defaultOpen={defaultExpanded}>
				{/* Header */}
				<CollapsibleTrigger asChild>
					<button
						type="button"
						className="w-full px-3 py-2 bg-muted/20 border-b border-slate-200 dark:border-slate-600 hover:bg-muted/30 transition-colors flex items-center justify-between text-left"
						aria-label={`${title} section`}
					>
						<div className="flex items-center gap-2">
							<ChevronRight className="w-4 h-4 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-90" />
							<h3 className="text-sm font-medium text-muted-foreground">
								{title} (widget.{propertyName})
							</h3>
						</div>
						<div className="flex items-center gap-2">
							<span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">
								{editable ? "Editable" : "Read Only"}
							</span>
						</div>
					</button>
				</CollapsibleTrigger>

				{/* Content */}
				<CollapsibleContent className="overflow-hidden">
					<div className="pb-0">
						<CodeEditor
							content={content}
							language={language}
							editable={editable}
							height="200px"
						/>
					</div>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
}
