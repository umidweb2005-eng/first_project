import type { Meta, StoryObj } from "@storybook/react";

import { spacing } from "@/config/spacing";
import { radius } from "@/config/radius";
import { shadows } from "@/config/shadows";
import { zIndex } from "@/config/z-index";
import { iconSizes } from "@/config/icon-sizes";

/**
 * Visual reference for the centralized design tokens. These map 1:1 to the
 * values in `src/config/*` and the Tailwind theme.
 */
const meta = {
  title: "Design Tokens/Overview",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The single source of truth for the visual language. All components consume these tokens rather than hardcoded values.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// Static class names so Tailwind's JIT compiler keeps them (no dynamic strings).
const semanticColors: { name: string; className: string }[] = [
  { name: "primary", className: "bg-primary" },
  { name: "secondary", className: "bg-secondary" },
  { name: "success", className: "bg-success" },
  { name: "warning", className: "bg-warning" },
  { name: "info", className: "bg-info" },
  { name: "destructive", className: "bg-destructive" },
  { name: "muted", className: "bg-muted" },
  { name: "accent", className: "bg-accent" },
];

export const Colors: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-3 p-6 sm:grid-cols-4">
      {semanticColors.map((c) => (
        <div key={c.name} className="space-y-1">
          <div className={`h-14 rounded-md border ${c.className}`} />
          <p className="text-xs font-medium capitalize">{c.name}</p>
        </div>
      ))}
    </div>
  ),
};

export const Spacing: Story = {
  render: () => (
    <div className="space-y-2 p-6">
      {Object.entries(spacing).map(([key, value]) => (
        <div key={key} className="flex items-center gap-3">
          <span className="w-10 text-xs text-muted-foreground">{key}</span>
          <div className="h-4 bg-primary" style={{ width: value }} />
          <span className="text-xs text-muted-foreground">{value}</span>
        </div>
      ))}
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 p-6">
      {Object.entries(radius).map(([key, value]) => (
        <div key={key} className="space-y-1 text-center">
          <div
            className="size-16 border bg-muted"
            style={{ borderRadius: value }}
          />
          <p className="text-xs text-muted-foreground">{key}</p>
        </div>
      ))}
    </div>
  ),
};

export const Elevation: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6 p-8">
      {Object.entries(shadows).map(([key, value]) => (
        <div key={key} className="space-y-1 text-center">
          <div
            className="size-20 rounded-lg bg-card"
            style={{ boxShadow: value }}
          />
          <p className="text-xs text-muted-foreground">{key}</p>
        </div>
      ))}
    </div>
  ),
};

export const IconSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-6 p-6">
      {Object.entries(iconSizes).map(([key, value]) => (
        <div key={key} className="space-y-1 text-center">
          <div
            className="rounded bg-primary"
            style={{ width: value, height: value }}
          />
          <p className="text-xs text-muted-foreground">
            {key} · {value}px
          </p>
        </div>
      ))}
    </div>
  ),
};

export const ZIndex: Story = {
  render: () => (
    <div className="space-y-1 p-6 font-mono text-sm">
      {Object.entries(zIndex).map(([key, value]) => (
        <div key={key} className="flex justify-between gap-8 border-b py-1">
          <span>{key}</span>
          <span className="text-muted-foreground">{value}</span>
        </div>
      ))}
    </div>
  ),
};
