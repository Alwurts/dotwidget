// src/stores/widget-store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getAllWidgets } from "@/lib/load-all-widgets";
import { unpackWidgetFile } from "@/lib/widget-engine";
import type { WidgetFile, WidgetSource } from "@/types/widget-engine";

// This is the shape of a widget being actively edited by the user.
export interface EditableWidget extends WidgetSource {
	isModified: boolean; // Flag to show if it's different from the default
	isDefault: boolean; // Is this a read-only default widget?
}

interface WidgetState {
	widgets: Record<string, EditableWidget>; // A map of id -> EditableWidget
	activeWidgetId: string | null;
	loadDefaults: () => void;
	createWidgetFromDefault: (baseWidgetFile: WidgetFile) => EditableWidget;
	updateWidgetSource: (
		id: string,
		newView: string,
		newDefaultState?: unknown,
	) => void;
	deleteWidget: (id: string) => void;
	setActiveWidgetId: (id: string | null) => void;
}

export const useWidgetStore = create<WidgetState>()(
	persist(
		(set, _get) => ({
			widgets: {},
			activeWidgetId: null,

			loadDefaults: () => {
				const defaultFiles = getAllWidgets();
				const defaultWidgets: Record<string, EditableWidget> = {};

				for (const file of defaultFiles) {
					try {
						const source = unpackWidgetFile(file);
						defaultWidgets[source.id] = {
							...source,
							isModified: false,
							isDefault: true,
						};
					} catch (error) {
						console.error(`Failed to load default widget ${file.name}:`, error);
					}
				}

				set((state) => ({
					widgets: { ...defaultWidgets, ...state.widgets },
				}));
			},

			createWidgetFromDefault: (baseWidgetFile: WidgetFile) => {
				const source = unpackWidgetFile(baseWidgetFile);
				const newWidget: EditableWidget = {
					...source,
					id: `user_${crypto.randomUUID()}`, // Create a new unique ID for the copy
					name: `${source.name} (Copy)`,
					isModified: false,
					isDefault: false,
				};

				set((state) => ({
					widgets: { ...state.widgets, [newWidget.id]: newWidget },
				}));

				return newWidget;
			},

			updateWidgetSource: (
				id: string,
				newView: string,
				newDefaultState?: unknown,
			) => {
				set((state) => {
					const widgetToUpdate = state.widgets[id];
					if (!widgetToUpdate || widgetToUpdate.isDefault) {
						return state; // Cannot edit defaults
					}

					return {
						...state,
						widgets: {
							...state.widgets,
							[id]: {
								...widgetToUpdate,
								view: newView,
								defaultState:
									(newDefaultState as Record<string, unknown>) ||
									widgetToUpdate.defaultState,
								isModified: true,
							},
						},
					};
				});
			},

			deleteWidget: (id: string) => {
				set((state) => {
					const widgetToDelete = state.widgets[id];
					if (!widgetToDelete || widgetToDelete.isDefault) {
						return state; // Cannot delete defaults
					}

					const newWidgets = { ...state.widgets };
					delete newWidgets[id];

					return {
						widgets: newWidgets,
						// If the deleted widget was active, deactivate it
						activeWidgetId:
							state.activeWidgetId === id ? null : state.activeWidgetId,
					};
				});
			},

			setActiveWidgetId: (id: string | null) => set({ activeWidgetId: id }),
		}),
		{
			name: "widget-editor-storage", // name for local storage
		},
	),
);
