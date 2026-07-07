"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { cn } from "@/lib/cn";
import { SEARCH_DEBOUNCE_MS } from "@/lib/constants";
import { useControllableState } from "@/hooks/use-controllable-state";
import { useDebouncedCallback } from "@/hooks/use-debounce";
import { Input, type InputProps } from "@/components/ui/input";

export interface SearchInputProps
  extends Omit<InputProps, "onChange" | "value" | "defaultValue" | "type"> {
  value?: string;
  defaultValue?: string;
  /** Fired immediately on each keystroke. */
  onChange?: (value: string) => void;
  /** Fired after `debounceMs` of no typing — ideal for filtering/queries. */
  onDebouncedChange?: (value: string) => void;
  debounceMs?: number;
  /** Show a clear (X) button when there is text. */
  clearable?: boolean;
}

/**
 * SearchInput — a text input with a leading search icon, optional clear button,
 * and built-in debouncing. Backend-agnostic: it just emits strings.
 */
export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      onDebouncedChange,
      debounceMs = SEARCH_DEBOUNCE_MS,
      clearable = true,
      placeholder = "Search…",
      className,
      ...props
    },
    ref
  ) => {
    const [query, setQuery] = useControllableState<string>({
      value,
      defaultValue: defaultValue ?? "",
      onChange,
    });

    const emitDebounced = useDebouncedCallback((v: string) => {
      onDebouncedChange?.(v);
    }, debounceMs);

    const handleChange = (next: string) => {
      setQuery(next);
      emitDebounced(next);
    };

    return (
      <Input
        ref={ref}
        type="search"
        value={query ?? ""}
        placeholder={placeholder}
        className={cn("[&::-webkit-search-cancel-button]:hidden", className)}
        startAdornment={<Search />}
        endAdornment={
          clearable && query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => handleChange("")}
              className="pointer-events-auto rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" />
            </button>
          ) : undefined
        }
        onChange={(e) => handleChange(e.target.value)}
        {...props}
      />
    );
  }
);
SearchInput.displayName = "SearchInput";
