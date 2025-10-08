/**
 * Helper to load all widgets from the widgets folder.
 *
 * Usage:
 * import { getAllWidgets } from '@/lib/load-all-widgets';
 * const widgets = getAllWidgets(); // Returns raw widgets without parsing
 *
 * import { getAllDecodedWidgets } from '@/lib/load-all-widgets';
 * const decodedWidgets = getAllDecodedWidgets(); // Returns widgets with JSX parsing
 */

import type { DecodedWidget, Widget } from "@/types/widget-types";
// Import all .widget files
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
import { parseWidget } from "./widget-utils";

const rawWidgets = [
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
 * Returns all widgets without parsing (raw widget data only).
 * Use this when you don't need the decoded JSX content.
 */
export const getAllWidgets = (): Widget[] => {
	return rawWidgets;
};

/**
 * Returns all widgets with JSX parsing applied.
 * Use this when you need the decoded JSX content (e.g., in widget detail pages).
 */
export const getAllDecodedWidgets = (): DecodedWidget[] => {
	return rawWidgets.map(parseWidget);
};

export const getWidgetByName = (name: string): Widget | undefined => {
	return getAllWidgets().find((widget) => widget.name === name);
};

export const getDecodedWidgetByName = (
	name: string,
): DecodedWidget | undefined => {
	return getAllDecodedWidgets().find((widget) => widget.name === name);
};
