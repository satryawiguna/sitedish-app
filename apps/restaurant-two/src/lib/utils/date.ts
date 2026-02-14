/**
 * Date utility functions
 */

import type { DateFilterOption } from "@sitedish/shared-types";

/**
 * Format date for API with timezone offset (e.g., 2019-02-05T10:54:03+01:00)
 */
export function formatDateForAPI(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  // Get timezone offset in format +01:00
  const offset = -date.getTimezoneOffset();
  const offsetHours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, "0");
  const offsetMinutes = String(Math.abs(offset) % 60).padStart(2, "0");
  const offsetSign = offset >= 0 ? "+" : "-";

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offsetSign}${offsetHours}:${offsetMinutes}`;
}

/**
 * Format date for display (MM-DD)
 * Preserves the original date/time without timezone conversion
 */
export function formatDate(dateString: string): string {
  // Extract date components directly from the ISO string to avoid timezone conversion
  const match = dateString.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const [, , month, day] = match;
    return `${month}-${day}`;
  }
  // Fallback to Date parsing if string format is unexpected
  const date = new Date(dateString);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${month}-${day}`;
}

/**
 * Format time for display (HH:MM)
 * Preserves the original time without timezone conversion
 */
export function formatTime(dateString: string): string {
  // Extract time components directly from the ISO string to avoid timezone conversion
  const match = dateString.match(/T(\d{2}):(\d{2})/);
  if (match) {
    const [, hours, minutes] = match;
    return `${hours}:${minutes}`;
  }
  // Fallback to Date parsing if string format is unexpected
  const date = new Date(dateString);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

/**
 * Format date for full display (e.g., October 24, 2023)
 */
export function formatFullDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}

/**
 * Format date to YYYY-MM-DDTHH:mm format (without seconds and timezone)
 */
function formatDateTimeSimple(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

/**
 * Get date range based on filter selection
 * Returns dates in YYYY-MM-DDTHH:mm format
 */
export function getDateRange(filterValue: DateFilterOption): {
  start: string | null;
  end: string | null;
} {
  const now = new Date();
  let start: Date;
  let end: Date;

  switch (filterValue) {
    case "today":
      start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 0);
      break;

    case "yesterday":
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      start = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 0, 0, 0);
      end = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 23, 59, 0);
      break;

    case "last7days":
      start = new Date(now);
      start.setDate(start.getDate() - 6);
      start.setHours(0, 0, 0, 0);
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 0);
      break;

    case "last30days":
      start = new Date(now);
      start.setDate(start.getDate() - 29);
      start.setHours(0, 0, 0, 0);
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 0);
      break;

    case "lastMonth":
      start = new Date(now.getFullYear(), now.getMonth() - 1, 1, 0, 0, 0);
      end = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 0);
      break;

    case "thisYear":
      start = new Date(now.getFullYear(), 0, 1, 0, 0, 0);
      end = new Date(now.getFullYear(), 11, 31, 23, 59, 0);
      break;

    case "lastYear":
      start = new Date(now.getFullYear() - 1, 0, 1, 0, 0, 0);
      end = new Date(now.getFullYear() - 1, 11, 31, 23, 59, 0);
      break;

    case "all":
      return { start: null, end: null };

    case "currentMonth":
    default:
      start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0);
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 0);
      break;
  }

  return {
    start: formatDateTimeSimple(start),
    end: formatDateTimeSimple(end),
  };
}
