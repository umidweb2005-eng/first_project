# Component Workflow

The lifecycle every reusable component follows — from idea to shipped,
documented, tested, and accessible.

```
 idea → design tokens? → build → story → docs → a11y → test → review → ship
```

## 1. Decide it belongs here

A component belongs in this library if it is **reusable and backend-agnostic**.
Business/domain-specific UI does **not** live here. If an existing component
covers the need with a new `variant`/prop, extend it instead of creating a new
one (see "Common mistakes" in `COMPONENT_GUIDELINES.md`).

## 2. Pick the right folder

| Folder                     | For                                              |
| -------------------------- | ------------------------------------------------ |
| `components/ui`            | Primitives (Button, Input, Dialog…)              |
| `components/layout`        | Shell/layout structures                          |
| `components/table`         | DataTable and its parts                          |
| `components/forms`         | Form primitives + connected fields               |
| `components/feedback`      | Loading/empty/error/status                       |
| `components/navigation`    | Breadcrumb, pagination, search                   |

## 3. Build

- Use tokens (never hardcode values). Merge classes with `cn`.
- Use **CVA** for variants/sizes. Support controlled + uncontrolled via
  `useControllableState` when stateful.
- `forwardRef` on DOM-wrapping components. Accept and merge `className`.
- Prefer Radix primitives for anything with focus/keyboard semantics.

## 4. Export

Add to the folder barrel (`index.ts`). Keep public exports intentional.

## 5. Write a story

Colocate `*.stories.tsx`. Include `default`, and as applicable `variants`,
`sizes`, `disabled`, `loading`, `error`. Add a rich
`parameters.docs.description.component` covering: **Purpose, Usage, Props,
Accessibility, Variants, Best practices, Common mistakes** (Part 2 doc
requirement). Tag `autodocs`.

## 6. Document

Autodocs generates the props table from your TS types + JSDoc — so **write
JSDoc on props**. Cross-link from `COMPONENT_GUIDELINES.md` if it's a headline
component.

## 7. Accessibility pass

- Keyboard operable, visible focus, correct roles/labels.
- Check the Storybook **a11y** panel (axe) — zero violations.
- Follow `ACCESSIBILITY_GUIDE.md`.

## 8. Test

Colocate `*.test.tsx`. Cover behavior, key states, and a11y affordances. See
`TESTING_GUIDE.md`.

## 9. Verify & review

Run `lint`, `type-check`, `test`, `build`. Open a PR-less branch per the repo's
current workflow; self-review against the checklist below.

## Definition of Done

- [ ] Uses tokens only (no magic values)
- [ ] `className` merged; `forwardRef` where relevant
- [ ] Exported from the barrel
- [ ] Story with states/variants + docs description
- [ ] JSDoc on props (feeds autodocs)
- [ ] Keyboard + screen-reader accessible; a11y panel clean
- [ ] Unit test(s) colocated
- [ ] `lint` + `type-check` + `test` + `build` pass
- [ ] No public API break (or documented + justified)

See `HOW_TO_CREATE_NEW_COMPONENT.md` for a concrete, copy-paste walkthrough.
