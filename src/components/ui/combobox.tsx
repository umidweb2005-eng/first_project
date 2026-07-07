"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/cn";
import type { Option } from "@/types/common";
import { useControllableState } from "@/hooks/use-controllable-state";
import { Button } from "./button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export interface ComboboxProps {
  options: Option[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  /** Allow clearing by selecting the current value again. */
  clearable?: boolean;
}

/**
 * Combobox — searchable single-select built from Popover + Command. Accessible,
 * keyboard-navigable, and controlled/uncontrolled compatible.
 */
export function Combobox({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyMessage = "No results found.",
  disabled,
  invalid,
  className,
  clearable = true,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = useControllableState<string>({
    value,
    defaultValue: defaultValue ?? "",
    onChange,
  });

  const selectedOption = options.find((o) => o.value === selected);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-invalid={invalid || undefined}
          disabled={disabled}
          className={cn(
            "w-full justify-between font-normal",
            !selectedOption && "text-muted-foreground",
            invalid && "border-destructive focus-visible:ring-destructive",
            className
          )}
        >
          <span className="flex items-center gap-2 truncate">
            {selectedOption?.icon ? (
              <selectedOption.icon className="size-4 shrink-0" />
            ) : null}
            {selectedOption?.label ?? placeholder}
          </span>
          <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] p-0"
        align="start"
      >
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.label}
                  disabled={option.disabled}
                  onSelect={() => {
                    const next =
                      clearable && option.value === selected
                        ? ""
                        : option.value;
                    setSelected(next);
                    setOpen(false);
                  }}
                >
                  {option.icon ? <option.icon className="size-4" /> : null}
                  <span className="flex-1 truncate">{option.label}</span>
                  <Check
                    className={cn(
                      "size-4",
                      selected === option.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
