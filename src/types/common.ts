/**
 * Common, framework-agnostic types shared across the UI layer.
 * No backend/domain models here — those will be added when the API stabilizes.
 */
import type { LucideIcon } from "lucide-react";

/** Semantic status used by badges, alerts, etc. */
export type Status =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

/** Common component size scale. */
export type Size = "xs" | "sm" | "md" | "lg" | "xl";

/** A generic option for selects, comboboxes, radio groups, etc. */
export interface Option<T = string> {
  label: string;
  value: T;
  description?: string;
  icon?: LucideIcon;
  disabled?: boolean;
}

/** A grouped set of options. */
export interface OptionGroup<T = string> {
  label: string;
  options: Option<T>[];
}

/** Generic key/value record. */
export type Dict<T = unknown> = Record<string, T>;

/** Make selected keys optional. */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Value or array of value. */
export type MaybeArray<T> = T | T[];

/** Async data envelope (client-side view state, not a backend contract). */
export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

/** Generic pagination request/response shapes for future API use. */
export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
