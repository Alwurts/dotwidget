import {
	ChatMessageAvatar,
	ChatMessageContent,
	ChatMessageContentArea,
	ChatMessageMetadata,
	ChatMessage as ChatMessageUI,
} from "@/components/ui/chat-message";
import { Skeleton } from "@/components/ui/skeleton";
import type { AIToolUIPart, AIUIMessage } from "@/types/ai";
import { JSXWidgetRenderer } from "../rendering/jsx-widget-renderer";
import { ReasoningPart } from "../ui/reasoning-part";
import {
	ToolInvocation,
	ToolInvocationContentCollapsible,
	ToolInvocationHeader,
	ToolInvocationName,
	ToolInvocationRawData,
} from "../ui/tool-invocation";

function ToolInvocationDisplay({ part }: { part: AIToolUIPart }) {
	const hasInput = "input" in part && part.input != null;
	const hasOutput = "output" in part && part.output != null;

	const isError = part.state === "output-error";

	const toolName = "toolName" in part ? part.toolName : part.type.slice(5);

	return (
		<ToolInvocation key={part.toolCallId} className="w-full">
			<ToolInvocationHeader>
				<ToolInvocationName
					name={`Used ${toolName}`}
					type={part.state}
					isError={isError}
				/>
			</ToolInvocationHeader>
			{(hasInput || hasOutput) && (
				<ToolInvocationContentCollapsible>
					{hasInput && (
						<ToolInvocationRawData data={part.input} title="Arguments" />
					)}
					{hasOutput && (
						<ToolInvocationRawData data={part.output} title="Result" />
					)}
				</ToolInvocationContentCollapsible>
			)}
		</ToolInvocation>
	);
}

export function ChatMessage({
	message,
	actionArea,
}: {
	message: AIUIMessage;
	actionArea?: React.ReactNode;
}) {
	return (
		<ChatMessageUI key={String(message.id)} id={String(message.id)}>
			{actionArea}
			<ChatMessageAvatar />
			<ChatMessageContentArea>
				<ChatMessageMetadata
					username={message.role === "user" ? "You" : "AI"}
					createdAt={Date.now()}
				/>
				{message.parts.map((part, index) => {
					switch (part.type) {
						case "text": {
							return (
								<ChatMessageContent
									key={`text-${message.id}-${index}`}
									content={part.text}
								/>
							);
						}
						case "reasoning": {
							return (
								<ReasoningPart
									key={`reasoning-${message.id}-${index}`}
									part={part}
									messageId={message.id}
									isLastPart={index === message.parts.length - 1}
								/>
							);
						}
						case "tool-response": {
							if (!part.output || part.output.success === false) {
								return (
									<ChatMessageContent
										key={`tool-response-${message.id}-${index}`}
										content={part.output?.error ?? "Unknown error"}
									/>
								);
							}
							return (
								<div
									key={`tool-response-${message.id}-${index}`}
									className="space-y-4 w-full"
								>
									<ToolInvocationDisplay part={part} />
									<JSXWidgetRenderer
										jsxString={part.output.jsx}
										displayData={part.input as Record<string, unknown>}
										onWidgetInteraction={() => {}}
									/>
								</div>
							);
						}
					}

					if (
						(part.type.startsWith("tool-") || part.type === "dynamic-tool") &&
						"toolCallId" in part
					) {
						return (
							<ToolInvocationDisplay
								key={part.toolCallId}
								part={part as AIToolUIPart}
							/>
						);
					}
					return null;
				})}
			</ChatMessageContentArea>
		</ChatMessageUI>
	);
}

export function ChatMessagesSkeleton({ items = 3 }: { items?: number }) {
	return (
		<>
			{[...Array(items)].map((_, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton items
				<ChatMessageSkeleton key={i} />
			))}
		</>
	);
}

export function ChatMessageSkeleton() {
	return (
		<div className="flex gap-4 w-full">
			<Skeleton className="h-8 w-8 rounded-full shrink-0" />
			<div className="flex-1 flex flex-col gap-4">
				<div className="flex gap-2">
					<Skeleton className="h-4 w-[100px]" />
					<Skeleton className="h-4 w-[60px]" />
				</div>
				<div className="space-y-2 flex-1">
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-10/12" />
				</div>
			</div>
		</div>
	);
}
