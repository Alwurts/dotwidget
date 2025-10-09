// src/stores/widget-store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { unpackWidgetFile } from "@/lib/widget-engine";
import type { WidgetFile, WidgetSource } from "@/types/widget-engine";

interface WidgetState {
	widgets: Record<string, WidgetSource>; // A map of id -> EditableWidget
	activeWidgetId: string | null;
	createAndActivateWidgetFromDefault: (baseWidgetFile: WidgetFile) => string;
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
	deleteWidget: (id: string) => void;
	setActiveWidgetId: (id: string | null) => void;
}

export const useWidgetStore = create<WidgetState>()(
	persist(
		(set, _get) => ({
			widgets: {},
			activeWidgetId: null,

			createAndActivateWidgetFromDefault: (baseWidgetFile: WidgetFile) => {
				const source = unpackWidgetFile(baseWidgetFile);
				const newId = `user_${crypto.randomUUID()}`;
				const newWidget: WidgetSource = {
					...source,
					id: newId, // Use the new unique ID
					name: `${source.name} (Copy)`,
				};

				set((state) => ({
					widgets: { ...state.widgets, [newId]: newWidget },
					activeWidgetId: newId, // Set as active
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
		}),
		{
			name: "widget-editor-storage", // name for local storage
		},
	),
);
