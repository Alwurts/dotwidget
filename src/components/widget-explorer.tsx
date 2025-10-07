"use client";

import { Badge } from "./ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "./ui/card";
import DecodedSourceSection from "./widget-sections/decoded-source-section";
import EncodedWidgetSection from "./widget-sections/encoded-widget-section";
import FullWidgetSection from "./widget-sections/full-widget-section";
import JsonSchemaSection from "./widget-sections/json-schema-section";
import OutputPreviewSection from "./widget-sections/output-preview-section";
import TemplateSection from "./widget-sections/template-section";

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
			<Card>
				<CardHeader>
					<CardTitle className="text-3xl">{widget.name}</CardTitle>
					<CardDescription className="flex items-center gap-2">
						<Badge variant="secondary">Version {widget.version}</Badge>
						<span>•</span>
						<span>ChatKit Widget Deep Dive</span>
					</CardDescription>
				</CardHeader>
			</Card>

			{/* Overview Section */}
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<span className="text-2xl">📊</span>
						Widget Overview
					</CardTitle>
					<CardDescription>
						Each ChatKit widget is a self-contained JSON file with multiple
						layers: templates for rendering, schemas for validation, and encoded
						source code. Below you'll find the complete breakdown of this
						widget's structure.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<InfoCard label="Widget Name" value={widget.name} icon="🏷️" />
						<InfoCard label="Schema Version" value={widget.version} icon="🔖" />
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
				</CardContent>
			</Card>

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
}: {
	label: string;
	value: string;
	icon: string;
}) {
	return (
		<Card>
			<CardContent className="p-4">
				<div className="flex items-center gap-2 mb-2">
					<span className="text-lg">{icon}</span>
					<span className="text-sm font-medium text-muted-foreground">
						{label}
					</span>
				</div>
				<p className="text-lg font-semibold">{value}</p>
			</CardContent>
		</Card>
	);
}
