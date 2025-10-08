// src/components/editor/widget-list-panel.tsx
"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getAllWidgets } from "@/lib/load-all-widgets";
import { useWidgetStore } from "@/stores/widget-store";
import type { WidgetFile } from "@/types/widget-engine";

export function WidgetListPanel() {
	const { widgets, createWidgetFromDefault } = useWidgetStore();

	const defaultWidgets = getAllWidgets();

	const handleCreateFromDefault = (widgetFile: WidgetFile) => {
		createWidgetFromDefault(widgetFile);
	};

	return (
		<div className="h-full flex flex-col">
			<div className="p-4 border-b">
				<h2 className="text-lg font-semibold">Widget Editor</h2>
				<p className="text-sm text-muted-foreground">
					Select or create widgets
				</p>
			</div>

			<ScrollArea className="flex-1">
				<div className="p-4 space-y-4">
					{/* Default Widgets Section */}
					<div>
						<h3 className="text-sm font-medium text-muted-foreground mb-2">
							Default Widgets
						</h3>
						<div className="space-y-1">
							{defaultWidgets.map((widgetFile) => (
								<div key={widgetFile.name} className="flex items-center gap-2">
									<Link
										href={`/editor/${widgetFile.name}`}
										className="flex-1 block text-left p-2 rounded-md transition-colors text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
									>
										{widgetFile.name}
									</Link>
									<Button
										variant="ghost"
										size="sm"
										onClick={() => handleCreateFromDefault(widgetFile)}
										className="h-6 w-6 p-0"
									>
										<Plus className="h-3 w-3" />
									</Button>
								</div>
							))}
						</div>
					</div>

					{/* User Widgets Section */}
					{Object.keys(widgets).length > 0 && (
						<div>
							<h3 className="text-sm font-medium text-muted-foreground mb-2">
								Your Widgets
							</h3>
							<div className="space-y-1">
								{Object.values(widgets)
									.filter((widget) => !widget.isDefault)
									.map((widget) => (
										<Link
											key={widget.id}
											href={`/editor/${widget.id}`}
											className="block text-left p-2 rounded-md transition-colors text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
										>
											{widget.name}
											{widget.isModified && (
												<span className="ml-2 text-xs text-orange-600">•</span>
											)}
										</Link>
									))}
							</div>
						</div>
					)}
				</div>
			</ScrollArea>
		</div>
	);
}
