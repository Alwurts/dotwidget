/**
 * Helper to load all widgets from the widgets folder.
 * 
 * Usage:
 * import { getAllWidgets } from '@/lib/loadAllWidgets';
 * const widgets = getAllWidgets();
 */

// Import all .widget files
import createTaskWidget from "@/widgets/Create Task.widget";
import draftEmailWidget from "@/widgets/draftEmail.widget";
import enableNotificationWidget from "@/widgets/Enable Notification.widget";
import eventSessionWidget from "@/widgets/Event Session.widget";
import flightTrackerWidget from "@/widgets/Flight Tracker.widget";
import playerCardWidget from "@/widgets/Player Card.widget";
import playlistWidget from "@/widgets/Playlist.widget";
import purchaseCompleteWidget from "@/widgets/Purchase Complete.widget";
import purchaseItemsWidget from "@/widgets/purchaseItems.widget";
import rideStatusWidget from "@/widgets/rideStatus.widget";
import softwarePurchaseWidget from "@/widgets/Software Purchase.widget";
import weatherForecastWidget from "@/widgets/weatherForecast.widget";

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

