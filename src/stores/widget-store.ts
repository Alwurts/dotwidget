// src/stores/widget-store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createId } from "@/lib/utils";
import { unpackWidgetFile } from "@/lib/widget-engine/packaging";
import type { WidgetFile, WidgetSource } from "@/types/widget-engine";

interface WidgetState {
	widgets: Record<string, WidgetSource>; // A map of id -> EditableWidget
	activeWidgetId: string | null;
	isWidgetManagerOpen: boolean;
	createWidgetFromDefault: (baseWidgetFile: WidgetSource) => string;
	createEmptyWidget: () => string;
	importWidget: (widgetFile: WidgetFile) => string;
	updateWidgetSource: ({
		id,
		newView,
		newDefaultState,
		newInstructions,
	}: {
		id: string;
		newView?: string;
		newDefaultState?: unknown;
		newInstructions?: string;
	}) => void;
	updateWidgetName: (id: string, newName: string) => void;
	deleteWidget: (id: string) => void;
	setActiveWidgetId: (id: string | null) => void;
	setWidgetManagerOpen: (open: boolean) => void;
}

export const useWidgetStore = create<WidgetState>()(
	persist(
		(set, _get) => ({
			widgets: {},
			activeWidgetId: null,
			isWidgetManagerOpen: false,

			createWidgetFromDefault: (baseWidgetFile) => {
				const source = baseWidgetFile;
				const newId = createId();
				const newWidget: WidgetSource = {
					...source,
					id: newId, // Use the new unique ID
					name: `${source.name} (Copy)`,
				};

				set((state) => ({
					widgets: { ...state.widgets, [newId]: newWidget },
				}));

				return newId;
			},

			createEmptyWidget: () => {
				const newId = createId();
				const newWidget: WidgetSource = {
					id: newId,
					name: "New Widget",
					view: "",
					defaultState: {},
					instructions: "",
				};

				set((state) => ({
					widgets: { ...state.widgets, [newId]: newWidget },
				}));

				return newId;
			},

			importWidget: (widgetFile) => {
				const widgetSource = unpackWidgetFile(widgetFile);
				const newId = createId();
				const newWidget: WidgetSource = {
					...widgetSource,
					id: newId,
					name: widgetSource.name,
				};

				set((state) => ({
					widgets: { ...state.widgets, [newId]: newWidget },
				}));

				return newId;
			},

			updateWidgetSource: ({
				id,
				newView,
				newDefaultState,
				newInstructions,
			}) => {
				set((state) => {
					const widgetToUpdate = state.widgets[id];
					if (!widgetToUpdate) {
						return state; // Cannot edit defaults
					}

					return {
						...state,
						widgets: {
							...state.widgets,
							[id]: {
								...widgetToUpdate,
								view: newView || widgetToUpdate.view,
								defaultState:
									(newDefaultState as Record<string, unknown>) ||
									widgetToUpdate.defaultState,
								instructions:
									newInstructions !== undefined
										? newInstructions
										: widgetToUpdate.instructions,
							},
						},
					};
				});
			},

			updateWidgetName: (id: string, newName: string) => {
				set((state) => {
					const widgetToUpdate = state.widgets[id];
					if (!widgetToUpdate) {
						return state; // Cannot edit defaults
					}

					return {
						...state,
						widgets: {
							...state.widgets,
							[id]: {
								...widgetToUpdate,
								name: newName,
							},
						},
					};
				});
			},

			deleteWidget: (id: string) => {
				set((state) => {
					const widgetToDelete = state.widgets[id];
					if (!widgetToDelete) {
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
			setWidgetManagerOpen: (open: boolean) =>
				set({ isWidgetManagerOpen: open }),
		}),
		{
			name: "widget-editor-storage", // name for local storage
			partialize: (state) => ({
				widgets: state.widgets,
				// Don't persist activeWidgetId or isWidgetManagerOpen
			}),
		},
	),
);
