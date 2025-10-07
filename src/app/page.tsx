"use client";

import JsonViewer from "@/components/json-viewer";
import { Button } from "@/components/ui/button";

const purchaseCompleteWidget = {
	version: "1.0",
	name: "Purchase Complete",
	template:
		'{"type":"Card","size":"sm","children":[{"type":"Col","gap":3,"children":[{"type":"Row","align":"center","gap":2,"children":[{"type":"Icon","name":"check-circle-filled","color":"success","children":[]},{"type":"Text","size":"sm","value":"Purchase complete","color":"success","children":[]}]},{"type":"Divider","color":"subtle","flush":true,"children":[]},{"type":"Row","gap":3,"children":[{"type":"Image","src":{{ (product.image) | tojson }},"alt":"Blue folding chair","size":80,"frame":true,"children":[]},{"type":"Col","gap":1,"children":[{"type":"Title","value":{{ (product.name) | tojson }},"maxLines":2,"children":[]},{"type":"Text","value":"Free delivery • 14-day returns","size":"sm","color":"secondary","children":[]}]}]}]},{"type":"Col","gap":2,"padding":{"y":2},"children":[{"type":"Row","children":[{"type":"Text","value":"Estimated delivery","size":"sm","color":"secondary","children":[]},{"type":"Spacer","children":[]},{"type":"Text","value":"Thursday, Oct 8","size":"sm","children":[]}]},{"type":"Row","children":[{"type":"Text","value":"Sold by","size":"sm","color":"secondary","children":[]},{"type":"Spacer","children":[]},{"type":"Text","value":"OpenAI","size":"sm","children":[]}]},{"type":"Row","children":[{"type":"Text","value":"Paid","size":"sm","color":"secondary","children":[]},{"type":"Spacer","children":[]},{"type":"Text","value":"$20.00","size":"sm","children":[]}]}]},{"type":"Button","label":"View details","onClickAction":{"type":"order.view_details"},"variant":"outline","pill":true,"block":true,"children":[]}]}',
	jsonSchema: {
		$schema: "https://json-schema.org/draft/2020-12/schema",
		$id: "widget",
		type: "object",
		properties: {
			product: {
				type: "object",
				properties: {
					name: {
						type: "string",
					},
					image: {
						type: "string",
					},
				},
				required: ["name", "image"],
				additionalProperties: false,
			},
		},
		required: ["product"],
		additionalProperties: false,
	},
	outputJsonPreview: {
		type: "Card",
		size: "sm",
		children: [
			{
				type: "Col",
				gap: 3,
				children: [
					{
						type: "Row",
						align: "center",
						gap: 2,
						children: [
							{
								type: "Icon",
								name: "check-circle-filled",
								color: "success",
							},
							{
								type: "Text",
								size: "sm",
								value: "Purchase complete",
								color: "success",
							},
						],
					},
					{
						type: "Divider",
						color: "subtle",
						flush: true,
					},
					{
						type: "Row",
						gap: 3,
						children: [
							{
								type: "Image",
								src: "/blue-chair.png",
								alt: "Blue folding chair",
								size: 80,
								frame: true,
							},
							{
								type: "Col",
								gap: 1,
								children: [
									{
										type: "Title",
										value: "Blue folding chair",
										maxLines: 2,
									},
									{
										type: "Text",
										value: "Free delivery • 14-day returns",
										size: "sm",
										color: "secondary",
									},
								],
							},
						],
					},
				],
			},
			{
				type: "Col",
				gap: 2,
				padding: {
					y: 2,
				},
				children: [
					{
						type: "Row",
						children: [
							{
								type: "Text",
								value: "Estimated delivery",
								size: "sm",
								color: "secondary",
							},
							{
								type: "Spacer",
							},
							{
								type: "Text",
								value: "Thursday, Oct 8",
								size: "sm",
							},
						],
					},
					{
						type: "Row",
						children: [
							{
								type: "Text",
								value: "Sold by",
								size: "sm",
								color: "secondary",
							},
							{
								type: "Spacer",
							},
							{
								type: "Text",
								value: "OpenAI",
								size: "sm",
							},
						],
					},
					{
						type: "Row",
						children: [
							{
								type: "Text",
								value: "Paid",
								size: "sm",
								color: "secondary",
							},
							{
								type: "Spacer",
							},
							{
								type: "Text",
								value: "$20.00",
								size: "sm",
							},
						],
					},
				],
			},
			{
				type: "Button",
				label: "View details",
				onClickAction: {
					type: "order.view_details",
				},
				variant: "outline",
				pill: true,
				block: true,
			},
		],
	},
	encodedWidget:
		"eyJpZCI6IndpZ19zdnM3aXY4aiIsIm5hbWUiOiJQdXJjaGFzZSBDb21wbGV0ZSIsInZpZXciOiI8Q2FyZCBzaXplPVwic21cIj5cbiAgICA8Q29sIGdhcD17M30-XG4gICAgICA8Um93IGFsaWduPVwiY2VudGVyXCIgZ2FwPXsyfT5cbiAgICAgICAgPEljb24gbmFtZT1cImNoZWNrLWNpcmNsZS1maWxsZWRcIiBjb2xvcj1cInN1Y2Nlc3NcIiAvPlxuICAgICAgPFRleHQgc2l6ZT1cInNtXCIgdmFsdWU9XCJQdXJjaGFzZSBjb21wbGV0ZVwiIGNvbG9yPVwic3VjY2Vzc1wiICAvPlxuICAgIDwvUm93PlxuICAgICAgPERpdmlkZXIgY29sb3I9XCJzdWJ0bGVcIiBmbHVzaC8-XG5cbiAgICAgIDxSb3cgZ2FwPXszfT5cbiAgICAgICAgPEltYWdlXG4gICAgICAgICAgc3JjPXtwcm9kdWN0LmltYWdlfVxuICAgICAgICAgIGFsdD1cIkJsdWUgZm9sZGluZyBjaGFpclwiXG4gICAgICAgIHNpemU9ezgwfVxuICAgICAgICAgIGZyYW1lXG4gICAgICAgIC8-XG4gICAgICAgIDxDb2wgZ2FwPXsxfT5cbiAgICAgICAgICA8VGl0bGUgdmFsdWU9e3Byb2R1Y3QubmFtZX0gbWF4TGluZXM9ezJ9IC8-XG4gICAgICAgICAgPFRleHQgdmFsdWU9XCJGcmVlIGRlbGl2ZXJ5IOKAoiAxNC1kYXkgcmV0dXJuc1wiIHNpemU9XCJzbVwiIGNvbG9yPVwic2Vjb25kYXJ5XCIgLz5cbiAgICAgICAgPC9Db2w-XG4gICAgICA8L1Jvdz5cbiAgICA8L0NvbD5cbiAgICA8Q29sIGdhcD17Mn0gcGFkZGluZz17e3k6Mn19PlxuICAgICAgPFJvdz5cbiAgICAgICAgPFRleHQgdmFsdWU9XCJFc3RpbWF0ZWQgZGVsaXZlcnldIiBzaXplPVwic21cIiBjb2xvcj1cInNlY29uZGFyeVwiIC8-XG4gICAgICAgIDxTcGFjZXIgLz5cbiAgICAgICAgPFRleHQgdmFsdWU9XCJUaHVyc2RheSwgT2N0IDhcIiBzaXplPVwic21cIiAvPlxuICAgICAgPC9Sb3c-XG4gICAgICA8Um93PlxuICAgICAgICA8VGV4dCB2YWx1ZT1cIlNvbGQgYnlcIiBzaXplPVwic21cIiBjb2xvcj1cInNlY29uZGFyeVwiIC8-XG4gICAgICAgIDxTcGFjZXIgLz5cbiAgICAgICAgPFRleHQgdmFsdWU9XCJPcGVuQUlcIiBzaXplPVwic21cIiAvPlxuICAgICAgPC9Sb3c-XG4gICAgICA8Um93PlxuICAgICAgICA8VGV4dCB2YWx1ZT1cIlBhaWRcIiBzaXplPVwic21cIiBjb2xvcj1cInNlY29uZGFyeVwiIC8-XG4gICAgICAgIDxTcGFjZXIgLz5cbiAgICAgICAgPFRleHQgdmFsdWU9XCIkMjAuMDBcIiBzaXplPVwic21cIiAvPlxuICAgICAgPC9Sb3c-XG4gICAgPC9Db2w-XG5cbiAgICA8QnV0dG9uXG4gICAgICBsYWJlbD1cIlZpZXcgZGV0YWlsc1wiXG4gICAgICBvbkNsaWNrQWN0aW9uPXt7IHR5cGU6IFwib3JkZXIudmlld19kZXRhaWxzXCIgfX1cbiAgICAgIHZhcmlhbnQ9XCJvdXRsaW5lXCJcbiAgICAgIHBpbGxcbiAgICAgIGJsb2NrXG4gICAgLz5cbiAgPC9DYXJkPiIsImRlZmF1bHRTdGF0ZSI6eyJwcm9kdWN0Ijp7Im5hbWUiOiJCbHVlIGZvbGRpbmcgY2hhaXIiLCJpbWFnZSI6Ii9ibHVlLWNoYWlyLnBuZyJ9fSwic3RhdGVzIjpbXX0",
};

export default function Home() {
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
				{/* Section 1: What is this and where it comes from */}
				<section className="mb-16">
					<div className="max-w-4xl mx-auto">
						<h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
							Understanding ChatKit Widgets
						</h2>
						<div className="prose prose-lg dark:prose-invert max-w-none">
							<p className="text-xl text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
								OpenAI's ChatKit framework introduces a revolutionary approach
								to building interactive UI components within conversational
								interfaces. The{" "}
								<code className="bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded text-sm">
									.widget
								</code>{" "}
								file format is the cornerstone of this system, representing a
								complete departure from traditional client-side rendering
								approaches.
							</p>

							<div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-6 rounded-r-lg mb-6">
								<h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
									🤖 Origin & Purpose
								</h3>
								<p className="text-green-700 dark:text-green-300 mb-4">
									ChatKit widgets originated from OpenAI's need to create rich,
									interactive experiences within ChatGPT conversations. Unlike
									traditional web development where UI is built client-side with
									frameworks like React, ChatKit takes a fundamentally different
									approach.
								</p>
								<Button asChild>
									<a
										href="https://platform.openai.com/docs/guides/chatkit-widgets"
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center"
									>
										Explore Official ChatKit Documentation →
									</a>
								</Button>
							</div>

							<p className="text-slate-700 dark:text-slate-300 leading-relaxed">
								The key innovation is that{" "}
								<strong>widgets are not rendered client-side</strong>. Instead,
								they're defined using a proprietary JSX-like syntax, compiled
								into structured JSON templates, and then rendered server-side
								before being sent to the client as pure JSON data. This creates
								a secure, server-driven UI architecture that maintains all
								business logic on the server while delivering rich interactive
								experiences.
							</p>
						</div>
					</div>
				</section>

				{/* Section 2: Schema Explanation with Complete Example */}
				<section className="mb-16">
					<div className="max-w-6xl mx-auto">
						<h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
							The .widget Schema Structure
						</h2>

						<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border mb-8">
							<p className="text-slate-600 dark:text-slate-300 mb-6">
								A{" "}
								<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
									.widget
								</code>{" "}
								file is a self-contained JSON manifest that defines everything
								needed for a widget to be understood, validated, and rendered.
								Below is a complete example using the "Purchase Complete" widget
								from our research.
							</p>

							<div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg mb-4">
								<h4 className="font-semibold mb-2 text-slate-900 dark:text-white flex items-center">
									📄 Complete Schema Example
									<span className="ml-2 text-sm font-normal text-slate-500">
										(Read-only CodeMirror viewer)
									</span>
								</h4>
							</div>

							<JsonViewer data={purchaseCompleteWidget} />
						</div>
					</div>
				</section>

				{/* Section 3: Schema Parts Explanation */}
				<section className="mb-16">
					<div className="max-w-6xl mx-auto">
						<h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
							Breaking Down the Schema Components
						</h2>

						<div className="grid gap-8">
							{/* Version */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-blue-600 dark:text-blue-400 font-bold">
											1
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												version
											</code>{" "}
											- Schema Version
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											Specifies the version of the widget file schema. Currently
											set to{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												"1.0"
											</code>
											, this ensures compatibility and allows for future
											evolution of the format.
										</p>
										<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
											<pre className="text-sm text-slate-600 dark:text-slate-300">
												{`"version": "1.0"`}
											</pre>
										</div>
									</div>
								</div>
							</div>

							{/* Name */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-green-600 dark:text-green-400 font-bold">
											2
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												name
											</code>{" "}
											- Widget Name
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											A human-readable identifier for the widget. In this
											example,{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												"Purchase Complete"
											</code>
											clearly describes the widget's purpose - showing a
											purchase confirmation interface.
										</p>
										<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
											<pre className="text-sm text-slate-600 dark:text-slate-300">
												{`"name": "Purchase Complete"`}
											</pre>
										</div>
									</div>
								</div>
							</div>

							{/* Template */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-purple-600 dark:text-purple-400 font-bold">
											3
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												template
											</code>{" "}
											- Structural Blueprint
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											The most complex part of the schema, containing the
											widget's structural definition. It's a{" "}
											<strong>stringified JSON object</strong> that serves as a
											blueprint for the UI. Notice the template placeholders
											like{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">{`{{ (product.image) | tojson }}`}</code>{" "}
											which will be replaced with actual data at runtime.
										</p>
										<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
											<pre className="text-sm text-slate-600 dark:text-slate-300 overflow-x-auto">
												{`"template": "{"type":"Card","size":"sm","children":[{"type":"Col","gap":3,"children":[...]}"`}
											</pre>
										</div>
										<p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
											Note: The template uses Jinja2-style syntax for
											server-side rendering
										</p>
									</div>
								</div>
							</div>

							{/* JSON Schema */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-orange-600 dark:text-orange-400 font-bold">
											4
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												jsonSchema
											</code>{" "}
											- Validation Schema
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											A standard JSON Schema object that defines the structure
											and data types required by the template. This ensures data
											integrity and provides validation. The schema specifies
											that the widget expects a{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												product
											</code>{" "}
											object with{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												name
											</code>{" "}
											and{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												image
											</code>{" "}
											properties.
										</p>
										<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
											<pre className="text-sm text-slate-600 dark:text-slate-300 overflow-x-auto">
												{`"jsonSchema": {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "product": {
      "type": "object",
      "properties": {
        "name": { "type": "string" },
        "image": { "type": "string" }
      },
      "required": ["name", "image"]
    }
  }
}`}
											</pre>
										</div>
									</div>
								</div>
							</div>

							{/* Output JSON Preview */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-teal-600 dark:text-teal-400 font-bold">
											5
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												outputJsonPreview
											</code>{" "}
											- Rendered Preview
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											A static, pre-rendered example showing exactly what the
											widget will look like after the server processes the
											template with sample data. This preview has no template
											placeholders - all{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">{`{{ ... }}`}</code>{" "}
											expressions have been replaced with actual values like{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												"/blue-chair.png"
											</code>
											.
										</p>
										<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
											<pre className="text-sm text-slate-600 dark:text-slate-300 overflow-x-auto">
												{`"outputJsonPreview": {
  "type": "Card",
  "size": "sm",
  "children": [{
    "type": "Image",
    "src": "/blue-chair.png",
    "alt": "Blue folding chair"
  }]
}`}
											</pre>
										</div>
									</div>
								</div>
							</div>

							{/* Encoded Widget */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-red-600 dark:text-red-400 font-bold">
											6
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												encodedWidget
											</code>{" "}
											- Source Code
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											A Base64-encoded JSON string containing the original
											developer-friendly source code of the widget. When
											decoded, this reveals the JSX-like syntax that developers
											write, which is then compiled into the template format.
											This field preserves the human-readable source for
											development tools and debugging.
										</p>
										<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
											<pre className="text-sm text-slate-600 dark:text-slate-300 overflow-x-auto break-all">
												{`"encodedWidget": "eyJpZCI6IndpZ19zdnM3aXY4aiIsIm5hbWUiOiJQdXJjaGFzZSBDb21wbGV0ZSIs..."}`}
											</pre>
										</div>
										<p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
											When decoded, this reveals the original JSX-like syntax
											used to create the widget
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Section 4: JSX Representation and Minimalistic Approach */}
				<section className="mb-16">
					<div className="max-w-6xl mx-auto">
						<h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
							JSX Representation & Minimalistic Design Philosophy
						</h2>

						<div className="grid gap-8">
							{/* JSX-like Syntax Introduction */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-indigo-600 dark:text-indigo-400 font-bold">
											⚛️
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											JSX-like Syntax: Developer-Friendly Authoring
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											While the final widget format is JSON, developers author
											widgets using a <strong>JSX-like syntax</strong> that
											feels familiar to React developers. This syntax is stored
											in the{" "}
											<code className="bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-sm">
												encodedWidget
											</code>{" "}
											field as Base64-encoded data.
										</p>

										<div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg mb-4">
											<h4 className="font-semibold mb-3 text-slate-900 dark:text-white">
												Original JSX-like Source (from encodedWidget):
											</h4>
											<pre className="text-sm text-slate-600 dark:text-slate-300 overflow-x-auto">
												{`<Card size="sm">
  <Col gap={3}>
    <Row align="center" gap={2}>
      <Icon name="check-circle-filled" color="success" />
      <Text size="sm" value="Purchase complete" color="success" />
    </Row>
    <Divider color="subtle" flush />
    <Row gap={3}>
          <Image
        src={product.image}
        alt="Blue folding chair"
        size={80}
        frame
      />
      <Col gap={1}>
        <Title value={product.name} maxLines={2} />
        <Text value="Free delivery • 14-day returns" size="sm" color="secondary" />
      </Col>
    </Row>
  </Col>
  <Col gap={2} padding={{y: 2}}>
    <Row>
      <Text value="Estimated delivery" size="sm" color="secondary" />
      <Spacer />
      <Text value="Thursday, Oct 8" size="sm" />
    </Row>
    <Row>
      <Text value="Sold by" size="sm" color="secondary" />
      <Spacer />
      <Text value="OpenAI" size="sm" />
    </Row>
    <Row>
      <Text value="Paid" size="sm" color="secondary" />
      <Spacer />
      <Text value="$20.00" size="sm" />
    </Row>
  </Col>
  <Button
    label="View details"
    onClickAction={{ type: "order.view_details" }}
    variant="outline"
    pill
    block
  />
</Card>`}
											</pre>
										</div>

										<p className="text-slate-600 dark:text-slate-300">
											This JSX-like syntax provides a familiar, declarative way
											to define UI structure while maintaining the minimalistic
											design philosophy that makes ChatKit widgets so powerful.
										</p>
									</div>
								</div>
							</div>

							{/* Minimalistic Design Philosophy */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-pink-600 dark:text-pink-400 font-bold">
											🎯
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											Minimalistic Design Philosophy
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											ChatKit's component system embraces{" "}
											<strong>minimalism</strong> by design. Unlike traditional
											React component libraries that often include extensive
											prop APIs and complex styling options, ChatKit components
											focus on essential functionality with sensible defaults.
										</p>

										<div className="grid md:grid-cols-2 gap-6">
											<div>
												<h4 className="font-semibold mb-3 text-slate-900 dark:text-white">
													✨ Key Principles
												</h4>
												<ul className="space-y-2 text-slate-600 dark:text-slate-300">
													<li>
														<strong>Composability:</strong> Simple components
														that work together
													</li>
													<li>
														<strong>Consistency:</strong> Predictable behavior
														across all components
													</li>
													<li>
														<strong>Server-First:</strong> Designed for
														server-side rendering
													</li>
													<li>
														<strong>Type Safety:</strong> Built-in validation
														through JSON Schema
													</li>
												</ul>
											</div>
											<div>
												<h4 className="font-semibold mb-3 text-slate-900 dark:text-white">
													🚀 Benefits
												</h4>
												<ul className="space-y-2 text-slate-600 dark:text-slate-300">
													<li>
														<strong>Fast Development:</strong> Less boilerplate,
														more focus on content
													</li>
													<li>
														<strong>Consistent UX:</strong> Unified design
														language across widgets
													</li>
													<li>
														<strong>Easy Maintenance:</strong> Fewer
														configuration options to manage
													</li>
													<li>
														<strong>Performance:</strong> Optimized for
														server-side rendering
													</li>
												</ul>
											</div>
										</div>
									</div>
								</div>
							</div>

							{/* Component Categories */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-cyan-600 dark:text-cyan-400 font-bold">
											🧩
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											Component Categories & Ecosystem
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											The ChatKit component system is organized into logical
											categories, each serving a specific purpose in the widget
											ecosystem.
										</p>

										<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
											<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
												<h5 className="font-medium text-slate-900 dark:text-white mb-2">
													🏗️ Layout & Structure
												</h5>
												<div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Card
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Row
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Col
														</code>
													</div>
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Box
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															ListView
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Divider
														</code>
													</div>
												</div>
											</div>

											<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
												<h5 className="font-medium text-slate-900 dark:text-white mb-2">
													📝 Typography
												</h5>
												<div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Title
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Text
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Caption
														</code>
													</div>
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Markdown
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Badge
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Label
														</code>
													</div>
												</div>
											</div>

											<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
												<h5 className="font-medium text-slate-900 dark:text-white mb-2">
													🎛️ Interactive
												</h5>
												<div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Button
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Input
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Select
														</code>
													</div>
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Checkbox
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															DatePicker
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Form
														</code>
													</div>
												</div>
											</div>

											<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
												<h5 className="font-medium text-slate-900 dark:text-white mb-2">
													🖼️ Media & Icons
												</h5>
												<div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Icon
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Image
														</code>
													</div>
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Chart
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Transition
														</code>
													</div>
												</div>
											</div>

											<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
												<h5 className="font-medium text-slate-900 dark:text-white mb-2">
													📊 Data Display
												</h5>
												<div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Chart
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															ListViewItem
														</code>
													</div>
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Spacer
														</code>
													</div>
												</div>
											</div>

											<div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
												<h5 className="font-medium text-slate-900 dark:text-white mb-2">
													🔧 Utilities
												</h5>
												<div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
													<div>
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Form
														</code>
														,{" "}
														<code className="bg-slate-200 dark:bg-slate-600 px-1 rounded">
															Transition
														</code>
													</div>
													<div>Animation & state management</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>

							{/* Comparison with React */}
							<div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border">
								<div className="flex items-start gap-4">
									<div className="w-12 h-12 bg-amber-100 dark:bg-amber-900 rounded-lg flex items-center justify-center flex-shrink-0">
										<span className="text-amber-600 dark:text-amber-400 font-bold">
											⚖️
										</span>
									</div>
									<div className="flex-1">
										<h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
											Comparison with Traditional React Development
										</h3>
										<p className="text-slate-600 dark:text-slate-300 mb-4">
											While ChatKit's JSX-like syntax feels familiar to React
											developers, it represents a fundamentally different
											paradigm.
										</p>

										<div className="grid md:grid-cols-2 gap-6">
											<div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
												<h5 className="font-semibold text-red-800 dark:text-red-200 mb-2">
													❌ Traditional React Approach
												</h5>
												<ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
													<li>Client-side rendering</li>
													<li>Complex state management</li>
													<li>Extensive prop APIs</li>
													<li>CSS-in-JS or styled-components</li>
													<li>Bundle size concerns</li>
												</ul>
											</div>

											<div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
												<h5 className="font-semibold text-green-800 dark:text-green-200 mb-2">
													✅ ChatKit Approach
												</h5>
												<ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
													<li>Server-side rendering</li>
													<li>Declarative structure only</li>
													<li>Minimal, focused props</li>
													<li>Server-side styling</li>
													<li>Optimized for chat interfaces</li>
												</ul>
											</div>
										</div>

										<p className="text-slate-600 dark:text-slate-300 mt-4">
											The key insight is that ChatKit widgets are{" "}
											<strong>structure-first, style-second</strong>. They
											prioritize content and layout over complex styling
											options, making them perfect for conversational interfaces
											where clarity and consistency matter most.
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Footer */}
				<footer className="border-t bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm mt-16">
					<div className="container mx-auto px-4 py-8">
						<div className="text-center text-slate-600 dark:text-slate-400">
							<p>
								Research and analysis of OpenAI's ChatKit widget ecosystem.
								<br />
								<a
									href="https://platform.openai.com/docs/guides/chatkit-widgets"
									className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
									target="_blank"
									rel="noopener noreferrer"
								>
									Learn more about ChatKit Widgets →
								</a>
							</p>
						</div>
					</div>
				</footer>
			</main>
		</div>
	);
}
