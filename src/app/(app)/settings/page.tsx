"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { emailSchema, requiredString } from "@/lib/validators";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form, SwitchField, TextField } from "@/components/forms";

// Demo schema — illustrates the RHF + Zod pattern. Not connected to any API.
const schema = z.object({
  workspaceName: requiredString("Workspace name"),
  contactEmail: emailSchema,
  marketingEmails: z.boolean(),
});

type Values = z.infer<typeof schema>;

export default function GeneralSettingsPage() {
  const { toast } = useToast();
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      workspaceName: "Acme Corp",
      contactEmail: "ops@example.com",
      marketingEmails: true,
    },
  });

  const onSubmit = (values: Values) => {
    // No backend — just demonstrate validated submission.
    toast.success("Settings saved (demo)", {
      description: JSON.stringify(values),
    });
  };

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>General</CardTitle>
            <CardDescription>
              Basic workspace information and preferences.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <TextField
              control={form.control}
              name="workspaceName"
              label="Workspace name"
              required
            />
            <TextField
              control={form.control}
              name="contactEmail"
              label="Contact email"
              type="email"
              required
            />
            <SwitchField
              control={form.control}
              name="marketingEmails"
              label="Product updates"
              description="Receive occasional emails about new features."
            />
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => form.reset()}
            >
              Reset
            </Button>
            <Button type="submit" loading={form.formState.isSubmitting}>
              Save changes
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
