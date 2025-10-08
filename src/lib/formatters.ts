export function formatNumber(num: number): string {
	return new Intl.NumberFormat().format(num);
}

/**
 * Formatting utilities for dates, numbers, text, and file sizes
 * Consolidated from various components to ensure consistency across the app
 */

// Date/Time Formatting
type DateFormatOption = "short" | "long" | "time-only" | "relative";

/**
 * Format a date string or Date object with various format options
 */
export function formatDate(
	date: string | Date,
	format: DateFormatOption = "short",
): string {
	const dateObj = typeof date === "string" ? new Date(date) : date;

	switch (format) {
		case "short":
			return dateObj.toLocaleString(undefined, {
				month: "short",
				day: "numeric",
				hour: "numeric",
				minute: "numeric",
			});

		case "long":
			return dateObj.toLocaleString(undefined, {
				month: "short",
				day: "numeric",
				year: "numeric",
				hour: "numeric",
				minute: "numeric",
				second: "numeric",
			});

		case "time-only":
			return dateObj.toLocaleString(undefined, {
				hour: "numeric",
				minute: "numeric",
			});

		case "relative":
			return formatRelativeDate(dateObj);

		default:
			return dateObj.toLocaleDateString("en-US", {
				year: "numeric",
				month: "short",
				day: "numeric",
				hour: "2-digit",
				minute: "2-digit",
			});
	}
}

/**
 * Format a relative date (e.g., "2 hours ago", "yesterday")
 */
function formatRelativeDate(date: string | Date): string {
	const dateObj = typeof date === "string" ? new Date(date) : date;
	const now = new Date();
	const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

	if (diffInSeconds < 60) {
		return "just now";
	}

	if (diffInSeconds < 3600) {
		const minutes = Math.floor(diffInSeconds / 60);
		return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
	}

	if (diffInSeconds < 86400) {
		const hours = Math.floor(diffInSeconds / 3600);
		return `${hours} hour${hours > 1 ? "s" : ""} ago`;
	}

	if (diffInSeconds < 604800) {
		const days = Math.floor(diffInSeconds / 86400);
		return `${days} day${days > 1 ? "s" : ""} ago`;
	}

	// For older dates, fall back to standard formatting
	return formatDate(dateObj, "short");
}

// File Size Formatting

/**
 * Format file size in bytes to human-readable string
 */
export function formatFileSize(bytes: number): string {
	if (bytes === 0) {
		return "0 B";
	}

	const k = 1024;
	const sizes = ["B", "KB", "MB", "GB", "TB"];
	const i = Math.floor(Math.log(bytes) / Math.log(k));

	return `${Math.round((bytes / k ** i) * 100) / 100} ${sizes[i]}`;
}

// Text Formatting

/**
 * Convert various ID formats to human-readable text with only the first letter capitalized
 * Handles: kebab-case, snake_case, PascalCase, camelCase, and all caps
 */
export function idToReadableText(
	idToConvert: string,
	options: { capitalize?: boolean } = {},
): string {
	// Split into words based on various separators and casing
	const words = idToConvert
		.replace(/[_-]/g, " ") // Replace underscores and hyphens with spaces
		.split(/(?=[A-Z][a-z])/) // Split before capital letters followed by lowercase (for camel/pascal case)
		.join(" ")
		.toLowerCase()
		.split(/\s+/)
		.filter((word) => word.length > 0);

	// Join words with spaces and capitalize only the first letter of the entire string
	return words
		.join(" ")
		.replace(/^./, (firstChar) =>
			options.capitalize ? firstChar.toUpperCase() : firstChar,
		);
}

// Value Formatting

/**
 * Format any value for display in UI components
 * Handles null/undefined, booleans, numbers, strings, arrays, and objects
 */
export function formatValue(value: unknown): string {
	if (value === null || value === undefined) {
		return "N/A";
	}
	if (typeof value === "boolean") {
		return value ? "Yes" : "No";
	}
	if (typeof value === "number") {
		return value.toLocaleString();
	}
	if (typeof value === "string") {
		return value;
	}
	if (Array.isArray(value)) {
		return `${value.length} items`;
	}
	if (typeof value === "object") {
		return "Object";
	}
	return String(value);
}

// Reasoning Text Formatting

export interface ReasoningContent {
	title: string;
	content: string;
}

/**
 * Parse reasoning text to extract title and remaining content separately
 * Returns null if no meaningful title pattern is found
 */
export function parseReasoningContent(text: string): ReasoningContent | null {
	if (!text.trim()) {
		return null;
	}

	const lines = text.trim().split("\n");

	// Pattern 1: **Bold text** at the beginning
	const boldMatch = lines[0].match(/^\*\*(.*?)\*\*(.*)$/);
	if (boldMatch) {
		const title = boldMatch[1].trim();
		const remainingFirstLine = boldMatch[2].trim();
		const remainingLines = remainingFirstLine
			? [remainingFirstLine, ...lines.slice(1)]
			: lines.slice(1);
		const content = remainingLines.join("\n").trim();

		return {
			title,
			content,
		};
	}

	// Pattern 2: # Markdown heading
	const headingMatch = lines[0].match(/^#{1,6}\s+(.+)$/);
	if (headingMatch) {
		const title = headingMatch[1].trim();
		const content = lines.slice(1).join("\n").trim();

		return {
			title,
			content,
		};
	}

	// Pattern 3: First sentence (up to first period, but max 80 chars)
	const firstLine = lines[0].trim();
	if (firstLine) {
		const periodIndex = firstLine.indexOf(".");
		if (periodIndex !== -1 && periodIndex < 80) {
			const title = firstLine.substring(0, periodIndex);
			const remainingFirstLine = firstLine.substring(periodIndex + 1).trim();
			const remainingLines = remainingFirstLine
				? [remainingFirstLine, ...lines.slice(1)]
				: lines.slice(1);
			const content = remainingLines.join("\n").trim();

			return {
				title,
				content,
			};
		}

		// If too long or no period, use entire first line as title
		if (firstLine.length <= 80) {
			return {
				title: firstLine,
				content: lines.slice(1).join("\n").trim(),
			};
		}

		// Truncate long first line
		return {
			title: `${firstLine.substring(0, 77)}...`,
			content:
				`${firstLine.substring(77)}${lines.slice(1).length > 0 ? `\n${lines.slice(1).join("\n")}` : ""}`.trim(),
		};
	}

	// No meaningful pattern found
	return null;
}
