"use client";

import { useState } from "react";
import WidgetExplorer from "@/components/widget-explorer";
import WidgetGrid from "@/components/widget-grid";
import { getAllWidgets } from "@/lib/load-all-widgets";

interface Widget {
	version: string;
	name: string;
	template: string;
	jsonSchema: unknown;
	outputJsonPreview: unknown;
	encodedWidget: string;
}

export default function Home() {
	const [selectedWidget, setSelectedWidget] = useState<Widget | null>(null);
	const allWidgets = getAllWidgets();
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
			{/* Header */}
			<header className="border-b bg-white/80 backdrop-blur-sm dark:bg-slate-900/80">
				<div className="container mx-auto px-4 py-6">
					<div className="flex items-center justify-between">
						<div>
							<h1 className="text-3xl font-bold text-slate-900 dark:text-white">
								ChatKit Widget Exploration
							</h1>
							<p className="text-slate-600 dark:text-slate-300 mt-2">
								Deep dive into OpenAI's revolutionary widget ecosystem
							</p>
						</div>
						<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200">
							Research Analysis
						</span>
					</div>
				</div>
			</header>

			<main className="container mx-auto px-4 py-8">
				{/* Introduction Section */}
				<section className="mb-16">
					<div className="max-w-4xl mx-auto text-center">
						<h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
							ChatKit Widget Explorer
						</h1>
						<p className="text-xl text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
							Explore OpenAI's ChatKit widgets - interactive UI components for
							conversational interfaces. Select any widget below to see its
							structure, schema, and implementation details.
						</p>
						<div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
							<p className="text-blue-800 dark:text-blue-200 mb-4">
								💡 <strong>What are .widget files?</strong> They are JSON-based
								configuration files that define interactive UI components
								rendered server-side by ChatKit. Each widget contains templates,
								schemas, and pre-rendered previews.
							</p>
							<a
								href="https://platform.openai.com/docs/guides/chatkit-widgets"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors font-medium"
							>
								Learn more about ChatKit →
							</a>
						</div>
					</div>
				</section>

				{/* Widget Grid */}
				<section className="mb-16">
					<WidgetGrid
						widgets={allWidgets}
						selectedWidget={selectedWidget}
						onWidgetSelect={setSelectedWidget}
					/>
				</section>

				{/* Widget Explorer - shown when a widget is selected */}
				{selectedWidget && (
					<section className="mb-16">
						<WidgetExplorer widget={selectedWidget} />
					</section>
				)}
			</main>
		</div>
	);
}
