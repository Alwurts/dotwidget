/**
 * Helper to load all widgets from the widgets folder.
 *
 * Usage:
 * import { getAllWidgets } from '@/lib/loadAllWidgets';
 * const widgets = getAllWidgets();
 */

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

export const getAllWidgets = () => {
	return [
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
};

export const getWidgetByName = (name: string) => {
	return getAllWidgets().find((widget) => widget.name === name);
};
