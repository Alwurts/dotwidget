"use client";

import { useRouter } from "next/navigation";
import WidgetGrid from "@/components/widget-grid";
import { getAllWidgetFiles } from "@/lib/load-widget-files";
import { useWidgetStore } from "@/stores/widget-store";
import type { WidgetFile } from "@/types/widget-engine";

export default function EditorSelectionPage() {
	const router = useRouter();
	const createAndActivateWidgetFromDefault = useWidgetStore(
		(state) => state.createAndActivateWidgetFromDefault,
	);
	const allWidgets = getAllWidgetFiles();

	const handleWidgetSelect = (widget: WidgetFile) => {
		// Create a new instance of the widget with a unique ID and set it as active
		const newWidgetId = createAndActivateWidgetFromDefault(widget);
		// Navigate to the editor with the new widget's ID
		router.push(`/editor/${newWidgetId}`);
	};

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-8 text-center">
				<h1 className="text-4xl font-bold tracking-tight mb-4">
					Widget Editor
				</h1>
				<p className="text-xl text-muted-foreground max-w-2xl mx-auto">
					Select a widget template to start editing. Each selection creates a
					new editable instance of the widget.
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
