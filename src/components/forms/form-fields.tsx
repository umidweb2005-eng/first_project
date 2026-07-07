"use client";

import * as React from "react";
import type {
  Control,
  FieldPath,
  FieldValues,
} from "react-hook-form";

import type { Option } from "@/types/common";
import { Checkbox } from "@/components/ui/checkbox";
import { Combobox } from "@/components/ui/combobox";
import { DatePicker } from "@/components/ui/date-picker";
import { Input, type InputProps } from "@/components/ui/input";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea, type TextareaProps } from "@/components/ui/textarea";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form";

/**
 * Higher-level, form-connected field components. Each wires a labeled,
 * validated field to a specific input using the `Form` primitives, so feature
 * forms stay declarative:
 *
 * @example
 * <Form {...form}>
 *   <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
 *     <TextField control={form.control} name="email" label="Email" required />
 *     <SelectField control={form.control} name="role" label="Role" options={roles} />
 *   </form>
 * </Form>
 */

interface BaseFieldProps<TValues extends FieldValues> {
  control: Control<TValues>;
  name: FieldPath<TValues>;
  label?: React.ReactNode;
  description?: React.ReactNode;
  required?: boolean;
  className?: string;
}

/** Single-line text / email / number / password input. */
export function TextField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  ...inputProps
}: BaseFieldProps<TValues> & Omit<InputProps, "name">) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label ? <FormLabel required={required}>{label}</FormLabel> : null}
          <FormControl>
            <Input {...inputProps} {...field} invalid={!!fieldState.error} />
          </FormControl>
          {description ? <FormDescription>{description}</FormDescription> : null}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

/** Multi-line textarea. */
export function TextareaField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  ...textareaProps
}: BaseFieldProps<TValues> & Omit<TextareaProps, "name">) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label ? <FormLabel required={required}>{label}</FormLabel> : null}
          <FormControl>
            <Textarea {...textareaProps} {...field} invalid={!!fieldState.error} />
          </FormControl>
          {description ? <FormDescription>{description}</FormDescription> : null}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

interface SelectFieldProps<TValues extends FieldValues>
  extends BaseFieldProps<TValues> {
  options: Option[];
  placeholder?: string;
}

/** Native-style dropdown select. */
export function SelectField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  options,
  placeholder = "Select…",
}: SelectFieldProps<TValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label ? <FormLabel required={required}>{label}</FormLabel> : null}
          <Select
            onValueChange={field.onChange}
            value={field.value ?? ""}
            defaultValue={field.value}
          >
            <FormControl>
              <SelectTrigger invalid={!!fieldState.error}>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {options.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {description ? <FormDescription>{description}</FormDescription> : null}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

interface ComboboxFieldProps<TValues extends FieldValues>
  extends BaseFieldProps<TValues> {
  options: Option[];
  placeholder?: string;
  searchPlaceholder?: string;
}

/** Searchable combobox field. */
export function ComboboxField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  options,
  placeholder,
  searchPlaceholder,
}: ComboboxFieldProps<TValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label ? <FormLabel required={required}>{label}</FormLabel> : null}
          <Combobox
            options={options}
            value={field.value ?? ""}
            onChange={field.onChange}
            placeholder={placeholder}
            searchPlaceholder={searchPlaceholder}
            invalid={!!fieldState.error}
          />
          {description ? <FormDescription>{description}</FormDescription> : null}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

/** Date picker field. */
export function DateField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  placeholder,
}: BaseFieldProps<TValues> & { placeholder?: string }) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label ? <FormLabel required={required}>{label}</FormLabel> : null}
          <DatePicker
            value={field.value}
            onChange={field.onChange}
            placeholder={placeholder}
            invalid={!!fieldState.error}
          />
          {description ? <FormDescription>{description}</FormDescription> : null}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

/** Single checkbox (boolean) field with inline label. */
export function CheckboxField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  className,
}: BaseFieldProps<TValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem
          className={`flex flex-row items-start gap-3 space-y-0 ${className ?? ""}`}
        >
          <FormControl>
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          </FormControl>
          <div className="space-y-1 leading-none">
            {label ? <FormLabel>{label}</FormLabel> : null}
            {description ? (
              <FormDescription>{description}</FormDescription>
            ) : null}
            <FormMessage />
          </div>
        </FormItem>
      )}
    />
  );
}

/** Switch (boolean) field with label + description on the left. */
export function SwitchField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  className,
}: BaseFieldProps<TValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem
          className={`flex flex-row items-center justify-between gap-3 rounded-lg border p-4 ${className ?? ""}`}
        >
          <div className="space-y-0.5">
            {label ? <FormLabel>{label}</FormLabel> : null}
            {description ? (
              <FormDescription>{description}</FormDescription>
            ) : null}
          </div>
          <FormControl>
            <Switch checked={field.value} onCheckedChange={field.onChange} />
          </FormControl>
        </FormItem>
      )}
    />
  );
}

interface RadioGroupFieldProps<TValues extends FieldValues>
  extends BaseFieldProps<TValues> {
  options: Option[];
  orientation?: "horizontal" | "vertical";
}

/** Radio group field. */
export function RadioGroupField<TValues extends FieldValues>({
  control,
  name,
  label,
  description,
  required,
  className,
  options,
  orientation = "vertical",
}: RadioGroupFieldProps<TValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label ? <FormLabel required={required}>{label}</FormLabel> : null}
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              value={field.value}
              className={
                orientation === "horizontal" ? "flex flex-wrap gap-4" : "grid gap-2"
              }
            >
              {options.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 text-sm font-normal"
                >
                  <RadioGroupItem
                    value={option.value}
                    disabled={option.disabled}
                  />
                  {option.label}
                </label>
              ))}
            </RadioGroup>
          </FormControl>
          {description ? <FormDescription>{description}</FormDescription> : null}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
