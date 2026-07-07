/**
 * Reusable Zod schema primitives and validation helpers.
 *
 * These are generic, backend-agnostic building blocks that feature forms can
 * compose. They intentionally contain NO business rules.
 */
import { z } from "zod";

/** Trimmed, non-empty string with a friendly required message. */
export const requiredString = (label = "This field") =>
  z.string({ required_error: `${label} is required` }).trim().min(1, `${label} is required`);

/** Email. */
export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
  .email("Enter a valid email address");

/** Strong-ish password (min 8, upper, lower, number). */
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[a-z]/, "Include a lowercase letter")
  .regex(/[A-Z]/, "Include an uppercase letter")
  .regex(/[0-9]/, "Include a number");

/** URL (optional-friendly: empty string coerces to undefined). */
export const urlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL")
  .or(z.literal(""))
  .transform((v) => (v === "" ? undefined : v))
  .optional();

/** Loose international phone number. */
export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s\-().]{7,20}$/, "Enter a valid phone number");

/** Slug (lowercase, hyphenated). */
export const slugSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens");

/** Positive number from a possibly-string input (form inputs are strings). */
export const positiveNumber = (label = "Value") =>
  z.coerce.number({ invalid_type_error: `${label} must be a number` }).positive(`${label} must be positive`);

/** Non-negative integer. */
export const nonNegativeInt = (label = "Value") =>
  z.coerce
    .number({ invalid_type_error: `${label} must be a number` })
    .int(`${label} must be a whole number`)
    .min(0, `${label} cannot be negative`);

// ---------------------------------------------------------------------------
// Standalone predicate helpers (non-Zod), handy for quick checks.
// ---------------------------------------------------------------------------

export function isEmail(value: string): boolean {
  return emailSchema.safeParse(value).success;
}

export function isUrl(value: string): boolean {
  try {
    // eslint-disable-next-line no-new
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export function isEmpty(value: unknown): boolean {
  if (value == null) return true;
  if (typeof value === "string") return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}
