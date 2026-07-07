import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * Vitest configuration for unit/component tests.
 *
 * - jsdom environment for DOM APIs
 * - `@` path alias resolved from tsconfig
 * - global test APIs + jest-dom matchers wired in `vitest.setup.ts`
 * - Playwright specs (in `e2e/`) are excluded (they run under Playwright)
 */
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    css: true,
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    exclude: ["node_modules/**", "e2e/**", ".next/**"],
    coverage: {
      provider: "v8",
      reportsDirectory: "./coverage",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.stories.tsx",
        "src/**/*.d.ts",
        "src/**/index.ts",
        "src/app/**",
      ],
    },
  },
});
