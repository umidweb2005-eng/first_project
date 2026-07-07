/**
 * App-wide, framework-agnostic constants. No backend calls, no business rules.
 */

/** Default page sizes offered by the standard data table. */
export const PAGE_SIZE_OPTIONS = [10, 20, 30, 50, 100] as const;
export const DEFAULT_PAGE_SIZE = 20;

/** Debounce delay (ms) used by search inputs and filters. */
export const SEARCH_DEBOUNCE_MS = 300;

/** Local-storage keys (namespaced to avoid collisions). */
export const STORAGE_KEYS = {
  theme: "nova.theme",
  sidebarCollapsed: "nova.sidebar.collapsed",
  activeCompany: "nova.company.active",
  tableState: "nova.table.state",
} as const;

/** Common date/number format presets consumed by formatters. */
export const DEFAULT_LOCALE = "en-US";
export const DEFAULT_CURRENCY = "USD";
export const DEFAULT_TIMEZONE = "UTC";

/** Toast display durations (ms). */
export const TOAST_DURATION = {
  short: 3000,
  default: 4000,
  long: 6000,
} as const;

/** HTTP-agnostic keyboard keys used for accessibility handling. */
export const KEYS = {
  Enter: "Enter",
  Escape: "Escape",
  Space: " ",
  ArrowUp: "ArrowUp",
  ArrowDown: "ArrowDown",
  ArrowLeft: "ArrowLeft",
  ArrowRight: "ArrowRight",
  Home: "Home",
  End: "End",
  Tab: "Tab",
} as const;
