"use client";

import { useRouter } from "next/navigation";
import WidgetGrid from "@/components/widget-grid";
import { getAllWidgetFiles } from "@/lib/load-widget-files";
import type { WidgetFile } from "@/types/widget-engine";

export default function Home() {
	const router = useRouter();
	const allWidgets = getAllWidgetFiles();

	const handleWidgetSelect = (widget: WidgetFile) => {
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
				widgets={allWidgets as WidgetFile[]}
				selectedWidget={null}
				onWidgetSelect={handleWidgetSelect}
			/>
		</div>
	);
}
