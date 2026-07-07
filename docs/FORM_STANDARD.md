# Form Standard

All forms use **React Hook Form** for state and **Zod** for validation, wired
together with the `Form` primitives in `src/components/forms/`. This gives
consistent labels, descriptions, error messages, and full accessibility wiring
(ids + `aria-describedby` + `aria-invalid`) automatically.

## Anatomy

- **`Form`** — provides RHF context (thin wrapper over `FormProvider`).
- **`FormField`** — connects a field via RHF `Controller`.
- **`FormItem` / `FormLabel` / `FormControl` / `FormDescription` / `FormMessage`**
  — layout + a11y wiring. `FormMessage` auto-renders the field's Zod error.
- **Connected fields** — higher-level components that combine the above with an
  input: `TextField`, `TextareaField`, `SelectField`, `ComboboxField`,
  `DateField`, `CheckboxField`, `SwitchField`, `RadioGroupField`.

## Recommended usage (connected fields)

```tsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { emailSchema, requiredString } from "@/lib/validators";
import { Form, TextField, SwitchField } from "@/components/forms";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: requiredString("Name"),
  email: emailSchema,
  notify: z.boolean(),
});
type Values = z.infer<typeof schema>;

function ProfileForm() {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", notify: true },
  });

  const onSubmit = (values: Values) => {
    // No backend yet — validated values are ready for a future API call.
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <TextField control={form.control} name="name" label="Name" required />
        <TextField control={form.control} name="email" label="Email" type="email" required />
        <SwitchField control={form.control} name="notify" label="Email me updates" />
        <Button type="submit" loading={form.formState.isSubmitting}>Save</Button>
      </form>
    </Form>
  );
}
```

## Connected field reference

| Field              | Renders                          | Notes                          |
| ------------------ | -------------------------------- | ------------------------------ |
| `TextField`        | `Input`                          | Any input `type` (text/email/…)|
| `TextareaField`    | `Textarea`                       | `autoResize` supported         |
| `SelectField`      | `Select`                         | `options: Option[]`            |
| `ComboboxField`    | `Combobox`                       | Searchable single-select       |
| `DateField`        | `DatePicker`                     | Stores a `Date`                |
| `CheckboxField`    | `Checkbox` + inline label        | Boolean                        |
| `SwitchField`      | bordered row + `Switch`          | Boolean toggle setting         |
| `RadioGroupField`  | `RadioGroup`                     | `orientation` h/v              |

All connected fields share: `control`, `name`, `label`, `description`,
`required`, `className`.

## Low-level composition

When you need a control not covered by a connected field, use the primitives:

```tsx
<FormField
  control={form.control}
  name="bio"
  render={({ field, fieldState }) => (
    <FormItem>
      <FormLabel>Bio</FormLabel>
      <FormControl>
        <Textarea {...field} invalid={!!fieldState.error} autoResize />
      </FormControl>
      <FormDescription>Tell us about yourself.</FormDescription>
      <FormMessage />
    </FormItem>
  )}
/>
```

## Validation conventions

- Compose schemas from `src/lib/validators.ts` primitives: `requiredString`,
  `emailSchema`, `passwordSchema`, `urlSchema`, `phoneSchema`, `slugSchema`,
  `positiveNumber`, `nonNegativeInt`.
- Numeric inputs: use `z.coerce.number()` (inputs yield strings).
- Keep messages short, specific, and human ("Enter a valid email address").
- Validate on submit by default; RHF re-validates changed fields after the first
  submit.

## UX conventions

- Mark required fields with `required` (renders a red asterisk).
- Disable the submit button while `formState.isSubmitting`.
- Show success/failure with a `toast`, not inline banners, for transient results.
- Group related fields in a `Card`; put actions in the `CardFooter`.

## Accessibility

- Labels are associated to controls automatically (`FormLabel` → control id).
- Errors are linked via `aria-describedby`, and controls get `aria-invalid`.
- Error text is programmatically associated with the field via `FormMessage`.
