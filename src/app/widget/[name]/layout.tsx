"use client";

export default function WidgetLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="h-screen bg-background">
			<main className="h-full">{children}</main>
		</div>
	);
}
