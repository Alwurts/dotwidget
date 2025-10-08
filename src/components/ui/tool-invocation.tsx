import { AlertCircle, CheckCircleIcon } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { idToReadableText } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { AnimatedPyramidIcon } from "../icons/loading-pyramid";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "./collapsible";

export function ToolInvocation({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<Card className={cn("max-w-full overflow-hidden p-0 gap-0", className)}>
			{children}
		</Card>
	);
}

export function ToolInvocationHeader({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return <div className={cn("px-4 py-3 border-b", className)}>{children}</div>;
}

export function ToolInvocationName({
	name,
	capitalize = true,
	type,
	isError = false,
	className,
}: {
	name: string;
	capitalize?: boolean;
	type:
		| "input-streaming"
		| "input-available"
		| "output-available"
		| "output-error";
	isError?: boolean;
	className?: string;
}) {
	// Combine explicit error state with passed error flag
	const hasError = type === "output-error" || isError;

	return (
		<div className={cn("flex items-center gap-2 text-sm", className)}>
			{(type === "input-streaming" || type === "input-available") && (
				<AnimatedPyramidIcon
					className="size-4 text-muted-foreground"
					duration="2s"
				/>
			)}
			{type === "output-available" && !hasError && (
				<CheckCircleIcon className="size-4 text-muted-foreground" />
			)}
			{hasError && <AlertCircle className="size-4 text-red-500" />}
			<span className={cn("font-medium", hasError && "text-red-600")}>
				{idToReadableText(name, { capitalize })}
			</span>
		</div>
	);
}

export function ToolInvocationContent({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div>
			<div className="flex items-center justify-between">
				<span className="text-xs font-medium text-muted-foreground">
					Tool Details
				</span>
			</div>

			<div className={cn("px-4 py-3 space-y-4", className)}>{children}</div>
		</div>
	);
}

export function ToolInvocationContentCollapsible({
	children,
	className,
	defaultOpen = false,
	open: controlledOpen,
}: {
	children: React.ReactNode;
	className?: string;
	defaultOpen?: boolean;
	open?: boolean;
}) {
	const [internalOpen, setInternalOpen] = useState(defaultOpen);
	const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

	return (
		<Collapsible
			open={open}
			onOpenChange={controlledOpen !== undefined ? undefined : setInternalOpen}
		>
			<CollapsibleTrigger className="w-full px-4 py-2 text-left border-b bg-muted/30 hover:bg-muted/50 transition-colors">
				<div className="flex items-center justify-between">
					<span className="text-xs font-medium text-muted-foreground">
						Tool Details
					</span>
					<span className="text-xs text-muted-foreground">
						{open ? "collapse" : "expand"}
					</span>
				</div>
			</CollapsibleTrigger>

			<CollapsibleContent>
				<div className={cn("px-4 py-3 space-y-4", className)}>{children}</div>
			</CollapsibleContent>
		</Collapsible>
	);
}

export function ToolInvocationRawData({
	data,
	title = "Data",
}: {
	data: unknown;
	title?: string;
}) {
	return (
		<div className="space-y-2">
			<h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
				{title}
			</h4>
			<div className="max-h-48 overflow-auto">
				<pre className="whitespace-pre-wrap break-all font-mono text-xs bg-muted/50 p-3 rounded-md border">
					{JSON.stringify(data, null, 2)}
				</pre>
			</div>
		</div>
	);
}
