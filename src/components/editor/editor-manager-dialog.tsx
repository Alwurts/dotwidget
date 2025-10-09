"use client";

import { FolderOpen, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
	WidgetArea,
	WidgetAreaDescription,
	WidgetAreaGrid,
	WidgetAreaHeader,
	WidgetAreaTitle,
} from "@/components/widget/widget-area";
import WidgetCard from "@/components/widget/widget-card";
import { getAllWidgetFiles } from "@/lib/load-widget-files";
import { createId } from "@/lib/utils";
import { unpackWidgetFile } from "@/lib/widget-engine/packaging";
import { useWidgetStore } from "@/stores/widget-store";
import type { WidgetFile, WidgetSource } from "@/types/widget-engine";

interface EditorManagerDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

export function EditorManagerDialog({
	open,
	onOpenChange,
}: EditorManagerDialogProps) {
	const router = useRouter();
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [importing, setImporting] = useState(false);

	const { widgets, createWidgetFromDefault, setActiveWidgetId } =
		useWidgetStore();

	const defaultWidgets = getAllWidgetFiles();

	const handleSelectDefaultWidget = (widgetFile: WidgetSource) => {
		const newId = createWidgetFromDefault(widgetFile);
		router.push(`/?widget=${newId}`);
		onOpenChange(false);
	};

	const handleSelectUserWidget = (widgetId: string) => {
		setActiveWidgetId(widgetId);
		router.push(`/?widget=${widgetId}`);
		onOpenChange(false);
	};

	const handleImportWidget = () => {
		fileInputRef.current?.click();
	};

	const handleFileChange = async (
		event: React.ChangeEvent<HTMLInputElement>,
	) => {
		const file = event.target.files?.[0];
		if (!file) {
			return;
		}

		setImporting(true);
		try {
			const text = await file.text();
			const widgetFile: WidgetFile = JSON.parse(text);

			// Validate the widget file structure
			if (!widgetFile.name || !widgetFile.encodedWidget) {
				throw new Error("Invalid widget file format");
			}

			const widgetSource = unpackWidgetFile(widgetFile);
			const newId = `user_${createId()}`;
			const newWidget: WidgetSource = {
				...widgetSource,
				id: newId,
				name: `${widgetSource.name} (Imported)`,
			};

			// Add to store and activate
			const { updateWidgetSource } = useWidgetStore.getState();
			updateWidgetSource({
				id: newId,
				newView: newWidget.view,
				newDefaultState: newWidget.defaultState,
				newInstructions: newWidget.instructions,
			});

			setActiveWidgetId(newId);
			router.push(`/?widget=${newId}`);
			onOpenChange(false);
		} catch (error) {
			console.error("Failed to import widget:", error);
			alert("Failed to import widget. Please check the file format.");
		} finally {
			setImporting(false);
			// Reset file input
			if (fileInputRef.current) {
				fileInputRef.current.value = "";
			}
		}
	};

	const defaultWidgetSources = defaultWidgets.map((widget) =>
		unpackWidgetFile(widget),
	);

	const userWidgets = Object.values(widgets);

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="!max-w-6xl h-[85vh] flex flex-col">
				<DialogHeader className="flex flex-row items-center justify-between">
					<div>
						<DialogTitle>Widget Manager</DialogTitle>
						<DialogDescription>
							Select a widget to edit or create from a template.
						</DialogDescription>
					</div>
					<Button onClick={handleImportWidget} disabled={importing} size="sm">
						<Upload className="w-4 h-4 mr-2" />
						{importing ? "Importing..." : "Import"}
					</Button>
				</DialogHeader>

				<input
					ref={fileInputRef}
					type="file"
					accept=".widget"
					onChange={handleFileChange}
					className="hidden"
				/>

				<Tabs
					defaultValue="your-widgets"
					className="flex-1 flex flex-col min-h-0"
				>
					<TabsList className="grid w-full grid-cols-2">
						<TabsTrigger value="your-widgets">
							Your Widgets
							<Badge variant="secondary" className="ml-2">
								{userWidgets.length}
							</Badge>
						</TabsTrigger>
						<TabsTrigger value="templates">
							Templates
							<Badge variant="secondary" className="ml-2">
								{defaultWidgets.length}
							</Badge>
						</TabsTrigger>
					</TabsList>

					<TabsContent
						value="templates"
						className="flex-1 overflow-y-auto mt-4"
					>
						<WidgetArea>
							<WidgetAreaHeader>
								<WidgetAreaTitle>Widget Templates</WidgetAreaTitle>
								<WidgetAreaDescription>
									Choose a template to create a new widget instance.
								</WidgetAreaDescription>
							</WidgetAreaHeader>
							<WidgetAreaGrid>
								{defaultWidgetSources.map((widget) => (
									<WidgetCard
										key={widget.name}
										widgetSource={widget}
										onClick={() => handleSelectDefaultWidget(widget)}
									/>
								))}
							</WidgetAreaGrid>
						</WidgetArea>
					</TabsContent>

					<TabsContent
						value="your-widgets"
						className="flex-1 overflow-y-auto mt-4"
					>
						{userWidgets.length > 0 ? (
							<WidgetArea>
								<WidgetAreaHeader>
									<WidgetAreaTitle>Your Saved Widgets</WidgetAreaTitle>
									<WidgetAreaDescription>
										Choose from your saved widgets
									</WidgetAreaDescription>
								</WidgetAreaHeader>
								<WidgetAreaGrid>
									{userWidgets.map((widget) => (
										<WidgetCard
											key={widget.id}
											widgetSource={widget}
											onClick={() => handleSelectUserWidget(widget.id)}
										/>
									))}
								</WidgetAreaGrid>
							</WidgetArea>
						) : (
							<div className="flex flex-col items-center justify-center h-64 text-center">
								<FolderOpen className="w-12 h-12 text-muted-foreground mb-4" />
								<h3 className="text-lg font-semibold mb-2">No widgets yet</h3>
								<p className="text-muted-foreground mb-4">
									Create your first widget from a template or import one.
								</p>
							</div>
						)}
					</TabsContent>
				</Tabs>
			</DialogContent>
		</Dialog>
	);
}
