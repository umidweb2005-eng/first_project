"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";

import { cn } from "@/lib/cn";
import { useControllableState } from "@/hooks/use-controllable-state";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export interface DatePickerProps {
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  /** date-fns format string. */
  dateFormat?: string;
  className?: string;
  /** Restrict selectable dates. */
  fromDate?: Date;
  toDate?: Date;
}

/** DatePicker — single-date selection (Popover + Calendar). */
export function DatePicker({
  value,
  defaultValue,
  onChange,
  placeholder = "Pick a date",
  disabled,
  invalid,
  dateFormat = "PPP",
  className,
  fromDate,
  toDate,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = useControllableState<Date | undefined>({
    value,
    defaultValue,
    onChange,
  });

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          aria-invalid={invalid || undefined}
          className={cn(
            "w-full justify-start gap-2 font-normal",
            !date && "text-muted-foreground",
            invalid && "border-destructive focus-visible:ring-destructive",
            className
          )}
        >
          <CalendarIcon className="size-4" />
          {date ? format(date, dateFormat) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(d) => {
            setDate(d);
            setOpen(false);
          }}
          fromDate={fromDate}
          toDate={toDate}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

export interface DateRangePickerProps {
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (range: DateRange | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  dateFormat?: string;
  className?: string;
}

/** DateRangePicker — start/end date range selection. */
export function DateRangePicker({
  value,
  defaultValue,
  onChange,
  placeholder = "Pick a date range",
  disabled,
  invalid,
  dateFormat = "LLL dd, y",
  className,
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [range, setRange] = useControllableState<DateRange | undefined>({
    value,
    defaultValue,
    onChange,
  });

  const label =
    range?.from && range?.to
      ? `${format(range.from, dateFormat)} – ${format(range.to, dateFormat)}`
      : range?.from
        ? format(range.from, dateFormat)
        : placeholder;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          aria-invalid={invalid || undefined}
          className={cn(
            "w-full justify-start gap-2 font-normal",
            !range?.from && "text-muted-foreground",
            invalid && "border-destructive focus-visible:ring-destructive",
            className
          )}
        >
          <CalendarIcon className="size-4" />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
          numberOfMonths={2}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}
