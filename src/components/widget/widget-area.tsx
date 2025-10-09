import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function WidgetArea({
	children,
	className,
}: React.ComponentProps<"div">) {
	return <div className={cn("", className)}>{children}</div>;
}

export function WidgetAreaHeader({
	children,
	className,
}: React.ComponentProps<"div">) {
	return <div className={cn("space-y-2", className)}>{children}</div>;
}

export function WidgetAreaTitle({
	children,
	className,
}: React.ComponentProps<"h2">) {
	return (
		<h2 className={cn("text-3xl font-bold tracking-tight", className)}>
			{children}
		</h2>
	);
}

export function WidgetAreaDescription({
	children,
	className,
}: React.ComponentProps<"p">) {
	return <p className={cn("text-muted-foreground", className)}>{children}</p>;
}

export function WidgetAreaSeparator({
	className,
}: React.ComponentProps<"div">) {
	return <Separator className={className} />;
}

export function WidgetAreaGrid({
	children,
	className,
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
				className,
			)}
		>
			{children}
		</div>
	);
}
