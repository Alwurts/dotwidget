"use client";

import { useRouter } from "next/navigation";
import WidgetGrid from "@/components/widget-grid";
import { getAllWidgets } from "@/lib/load-all-widgets";
import type { ParsedWidget } from "@/types/widget-types";

export default function Home() {
	const router = useRouter();
	const allWidgets = getAllWidgets();

	const handleWidgetSelect = (widget: ParsedWidget) => {
		router.push(`/widget/${encodeURIComponent(widget.name)}`);
	};

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-8 text-center">
				<h1 className="text-4xl font-bold tracking-tight mb-4">
					ChatKit Widget Explorer
				</h1>
				<p className="text-xl text-muted-foreground max-w-2xl mx-auto">
					Explore and understand the structure of ChatKit widgets. Each widget
					is a self-contained JSON file with templates, schemas, and encoded
					source code.
				</p>
			</div>
			<WidgetGrid
				widgets={allWidgets}
				selectedWidget={null}
				onWidgetSelect={handleWidgetSelect}
			/>
		</div>
	);
}
