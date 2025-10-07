"use client";

export default function WidgetLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
			<main className="h-full">{children}</main>
		</div>
	);
}
