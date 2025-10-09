"use client";

import type { ReasoningUIPart } from "ai";
import { Brain } from "lucide-react";
import { useState } from "react";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { MarkdownContent } from "@/components/ui/markdown-content";
import { parseReasoningContent } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface ReasoningPartProps {
	part: ReasoningUIPart;
	messageId: string | number;
	isLastPart: boolean;
	isLastAssistantMessage?: boolean;
}

export function ReasoningPart({
	part,
	messageId,
	isLastPart,
}: ReasoningPartProps) {
	const [isOpen, setIsOpen] = useState(false);
	const parsedContent = parseReasoningContent(part.text);

	// Use parsed content if available, otherwise fall back to defaults
	const title = parsedContent?.title;
	const content = parsedContent?.content || part.text;

	const hasContent = content.trim() !== "";

	// Always show expanded if it's the last part or currently streaming
	if (isLastPart && part.state === "streaming") {
		return (
			<div
				className={cn(
					"flex flex-col items-start gap-4 my-2 ml-2 text-muted-foreground",
					part.state === "streaming" ? "animate-pulse" : "",
				)}
			>
				<div className="flex items-center gap-2 text-sm">
					<Brain className="size-4" />
					{title ?? "Thinking..."}
				</div>

				{content.trim() !== "" && (
					<div className="text-sm">
						<MarkdownContent id={`reasoning-${messageId}`} content={content} />
					</div>
				)}
			</div>
		);
	}

	return (
		<Collapsible open={isOpen} onOpenChange={setIsOpen}>
			<div className="my-3 ml-2">
				<CollapsibleTrigger
					className={cn(
						"flex items-center gap-2 text-sm hover:text-foreground transition-colors cursor-pointer",
						hasContent && "pointer-events-none",
					)}
				>
					<Brain className="size-4" />
					<span className="flex-1 break-all">
						{title ?? "Finished thinking"}
					</span>
					{hasContent && (
						<span className="text-xs opacity-70 ml-2 flex-shrink-0">
							{isOpen ? "collapse" : "expand"}
						</span>
					)}
				</CollapsibleTrigger>

				{content.trim() !== "" && (
					<CollapsibleContent>
						<div className="text-sm text-muted-foreground mt-4">
							<MarkdownContent
								id={`reasoning-${messageId}`}
								content={content}
							/>
						</div>
					</CollapsibleContent>
				)}
			</div>
		</Collapsible>
	);
}
