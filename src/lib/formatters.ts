/**
 * Presentation formatters — pure functions for turning raw values into
 * human-readable strings. Locale-aware via `Intl`. No side effects.
 */
import { DEFAULT_CURRENCY, DEFAULT_LOCALE } from "./constants";

/** Format a number with thousands separators and optional fraction digits. */
export function formatNumber(
  value: number | null | undefined,
  options: Intl.NumberFormatOptions = {},
  locale: string = DEFAULT_LOCALE
): string {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat(locale, options).format(value);
}

/** Format a monetary value. */
export function formatCurrency(
  value: number | null | undefined,
  currency: string = DEFAULT_CURRENCY,
  locale: string = DEFAULT_LOCALE
): string {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(value);
}

/** Format a 0–1 ratio (or 0–100 if `isPercent`) as a percentage string. */
export function formatPercent(
  value: number | null | undefined,
  { fractionDigits = 1, isRatio = true }: { fractionDigits?: number; isRatio?: boolean } = {},
  locale: string = DEFAULT_LOCALE
): string {
  if (value == null || Number.isNaN(value)) return "—";
  return new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(isRatio ? value : value / 100);
}

/** Format bytes into a human-readable size (KB, MB, GB…). */
export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const units = ["B", "KB", "MB", "GB", "TB", "PB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const unit = units[Math.min(i, units.length - 1)] ?? "B";
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${unit}`;
}

/** Format a date (Date | string | number) using Intl. */
export function formatDate(
  value: Date | string | number | null | undefined,
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
  locale: string = DEFAULT_LOCALE
): string {
  if (value == null) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(locale, options).format(date);
}

/** Format date + time. */
export function formatDateTime(
  value: Date | string | number | null | undefined,
  locale: string = DEFAULT_LOCALE
): string {
  return formatDate(value, { dateStyle: "medium", timeStyle: "short" }, locale);
}

/** Relative time ("3 days ago", "in 2 hours"). */
export function formatRelativeTime(
  value: Date | string | number | null | undefined,
  locale: string = DEFAULT_LOCALE
): string {
  if (value == null) return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const diffMs = date.getTime() - Date.now();
  const diffSec = Math.round(diffMs / 1000);
  const absSec = Math.abs(diffSec);

  const divisions: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.34524, "week"],
    [12, "month"],
    [Number.POSITIVE_INFINITY, "year"],
  ];

  let unitValue = absSec;
  let unit: Intl.RelativeTimeFormatUnit = "second";
  let accumulated = 1;
  for (const [amount, currentUnit] of divisions) {
    if (unitValue < amount) {
      unit = currentUnit;
      break;
    }
    unitValue /= amount;
    accumulated *= amount;
  }
  return rtf.format(Math.round(diffSec / accumulated), unit);
}

/** Truncate a string to `max` chars, appending an ellipsis. */
export function truncate(value: string, max = 50): string {
  if (value.length <= max) return value;
  return `${value.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

/** Get up-to-two-letter initials from a name. */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return (parts[0]?.[0] ?? "?").toUpperCase();
  return `${parts[0]?.[0] ?? ""}${parts[parts.length - 1]?.[0] ?? ""}`.toUpperCase();
}

/** Capitalize the first character. */
export function capitalize(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Convert a string to Title Case. */
export function titleCase(value: string): string {
  return value
    .toLowerCase()
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}
