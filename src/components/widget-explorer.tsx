"use client";

import FullWidgetSection from "./widget-sections/full-widget-section";
import TemplateSection from "./widget-sections/template-section";
import JsonSchemaSection from "./widget-sections/json-schema-section";
import OutputPreviewSection from "./widget-sections/output-preview-section";
import DecodedSourceSection from "./widget-sections/decoded-source-section";
import EncodedWidgetSection from "./widget-sections/encoded-widget-section";

interface Widget {
	version: string;
	name: string;
	template: string;
	jsonSchema: unknown;
	outputJsonPreview: unknown;
	encodedWidget: string;
}

interface WidgetExplorerProps {
	widget: Widget;
}

export default function WidgetExplorer({ widget }: WidgetExplorerProps) {

	return (
		<div className="space-y-8">
			{/* Header */}
			<div className="bg-gradient-to-r from-blue-500 to-purple-600 p-8 rounded-lg text-white">
				<h2 className="text-3xl font-bold mb-2">{widget.name}</h2>
				<p className="text-blue-100">
					Version {widget.version} • ChatKit Widget Deep Dive
				</p>
			</div>

			{/* Overview Section */}
			<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
				<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
					📊 Widget Overview
				</h3>
				<p className="text-slate-600 dark:text-slate-300 text-sm mb-4">
					Each ChatKit widget is a self-contained JSON file with multiple layers: templates for rendering, schemas for validation, and encoded source code. Below you'll find the complete breakdown of this widget's structure.
				</p>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					<InfoCard
						label="Widget Name"
						value={widget.name}
						icon="🏷️"
					/>
					<InfoCard
						label="Schema Version"
						value={widget.version}
						icon="🔖"
					/>
					<InfoCard
						label="Data Type"
						value={
							typeof widget.jsonSchema === "object" &&
							widget.jsonSchema !== null &&
							"type" in widget.jsonSchema
								? String(widget.jsonSchema.type)
								: "object"
						}
						icon="📐"
					/>
				</div>
			</div>

			{/* Complete Widget JSON */}
			<FullWidgetSection widget={widget} />

			{/* Encoded Widget (Base64 Source) */}
			<EncodedWidgetSection encodedWidget={widget.encodedWidget} />

			{/* Decoded Widget (JSX Source Code) */}
			<DecodedSourceSection encodedWidget={widget.encodedWidget} />

			{/* Template Section (Server-Side Blueprint) */}
			<TemplateSection template={widget.template} />

			{/* Output Preview Section (Final Client-Side JSON) */}
			<OutputPreviewSection outputJsonPreview={widget.outputJsonPreview} />

			{/* JSON Schema Section (Data Validation) */}
			<JsonSchemaSection jsonSchema={widget.jsonSchema} />
		</div>
	);
}

function InfoCard({
	label,
	value,
	icon,
}: { label: string; value: string; icon: string }) {
	return (
		<div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg border border-slate-200 dark:border-slate-600">
			<div className="flex items-center gap-2 mb-2">
				<span className="text-lg">{icon}</span>
				<span className="text-sm font-medium text-slate-600 dark:text-slate-400">
					{label}
				</span>
			</div>
			<p className="text-lg font-semibold text-slate-900 dark:text-white">
				{value}
			</p>
		</div>
	);
}

