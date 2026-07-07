import type { Preview } from "@storybook/react";
import { withThemeByClassName } from "@storybook/addon-themes";

import "../src/styles/globals.css";

/**
 * Global Storybook preview config.
 *
 * - Applies our light/dark themes by toggling the `.dark` class (matching the
 *   runtime ThemeProvider strategy) via the themes toolbar.
 * - Sets background + a11y defaults.
 * - Provides responsive viewports for the responsive audit.
 */
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
      expanded: true,
    },
    a11y: {
      // Surface violations in the a11y addon panel.
      config: {},
    },
    layout: "centered",
    viewport: {
      viewports: {
        mobile: {
          name: "Mobile (375px)",
          styles: { width: "375px", height: "740px" },
        },
        tablet: {
          name: "Tablet (768px)",
          styles: { width: "768px", height: "1024px" },
        },
        desktop: {
          name: "Desktop (1280px)",
          styles: { width: "1280px", height: "800px" },
        },
        wide: {
          name: "Wide (1536px)",
          styles: { width: "1536px", height: "900px" },
        },
      },
    },
    options: {
      storySort: {
        order: [
          "Introduction",
          "Design Tokens",
          "UI",
          "Navigation",
          "Feedback",
          "Table",
          "Forms",
          "Layout",
        ],
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
    (Story) => (
      <div className="bg-background p-6 text-foreground">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
};

export default preview;
