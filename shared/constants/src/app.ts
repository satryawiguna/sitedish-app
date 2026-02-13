// Application-wide constants
export const APP_NAME = "Sitedish";
export const APP_VERSION = "1.0.0";
export const APP_DESCRIPTION = "Enterprise platform";

// Environment
export const IS_PRODUCTION = process.env.NODE_ENV === "production";
export const IS_DEVELOPMENT = process.env.NODE_ENV === "development";
export const IS_TEST = process.env.NODE_ENV === "test";

// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

// Timeouts
export const API_TIMEOUT = 30000; // 30 seconds
export const REQUEST_RETRY_ATTEMPTS = 3;
export const REQUEST_RETRY_DELAY = 1000; // 1 second

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_PAGE = 1;

// Local Storage Keys
export const LOCAL_STORAGE_KEYS = {
  AUTH_TOKEN: "sitedish_auth_token",
  REFRESH_TOKEN: "sitedish_refresh_token",
  USER: "sitedish_user",
  THEME: "sitedish_theme",
  LANGUAGE: "sitedish_language",
} as const;
