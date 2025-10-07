"use client";

import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import WidgetExplorer from "@/components/widget-explorer";
import WidgetGrid from "@/components/widget-grid";
import { getAllWidgets } from "@/lib/load-all-widgets";

export default function Home() {
	const allWidgets = getAllWidgets();
	const [selectedWidget, setSelectedWidget] = useState<
		(typeof allWidgets)[0] | null
	>(null);

	if (selectedWidget) {
		return (
			<div className="container mx-auto px-4 py-8">
				<div className="mb-6">
					<Button
						variant="ghost"
						onClick={() => setSelectedWidget(null)}
						className="mb-4"
					>
						<ArrowLeft className="mr-2 h-4 w-4" />
						Back to Widgets
					</Button>
				</div>
				<WidgetExplorer widget={selectedWidget} />
			</div>
		);
	}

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
				selectedWidget={selectedWidget}
				onWidgetSelect={setSelectedWidget}
			/>
		</div>
	);
}
