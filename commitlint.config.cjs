/**
 * Commit message linting — enforces Conventional Commits.
 *
 * Examples:
 *   feat(table): add column pinning
 *   fix(button): correct loading focus ring
 *   docs: expand accessibility guide
 *   chore(deps): bump storybook
 */
module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
      ],
    ],
    "subject-case": [0],
    "header-max-length": [2, "always", 100],
  },
};
