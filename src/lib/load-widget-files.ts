/**
 * New widget loading functions that work with the WidgetFile type system.
 * These complement the legacy functions in load-all-widgets.ts which work with the legacy Widget types.
 */

import type { WidgetFile } from "@/types/widget-engine";
// Import all .widget files as WidgetFile objects
import createTaskWidget from "@/widgets/create-task.widget";
import draftEmailWidget from "@/widgets/draft-email.widget";
import enableNotificationWidget from "@/widgets/enable-notification.widget";
import eventSessionWidget from "@/widgets/event-session.widget";
import flightTrackerWidget from "@/widgets/flight-tracker.widget";
import playerCardWidget from "@/widgets/player-card.widget";
import playlistWidget from "@/widgets/playlist.widget";
import purchaseCompleteWidget from "@/widgets/purchase-complete.widget";
import purchaseItemsWidget from "@/widgets/purchase-items.widget";
import rideStatusWidget from "@/widgets/ride-status.widget";
import softwarePurchaseWidget from "@/widgets/software-purchase.widget";
import weatherForecastWidget from "@/widgets/weather-forecast.widget";

const widgetFiles: WidgetFile[] = [
	createTaskWidget,
	draftEmailWidget,
	enableNotificationWidget,
	eventSessionWidget,
	flightTrackerWidget,
	playerCardWidget,
	playlistWidget,
	purchaseCompleteWidget,
	purchaseItemsWidget,
	rideStatusWidget,
	softwarePurchaseWidget,
	weatherForecastWidget,
];

/**
 * Returns all widget files using the new WidgetFile type system.
 * Use this for the editor and other places that work with WidgetFile objects.
 */
export const getAllWidgetFiles = (): WidgetFile[] => {
	return widgetFiles;
};

/**
 * Returns a widget file by name using the new WidgetFile type system.
 */
export const getWidgetFileByName = (name: string): WidgetFile | undefined => {
	return widgetFiles.find((widget) => widget.name === name);
};
