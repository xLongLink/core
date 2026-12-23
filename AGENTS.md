# LongLink Core

Applications describe what to display. Core decides how to display it.

## Before changing or reviewing UI

- DO identify the task the user needs to complete.
- DO find the closest working example in `docs/src/`.
- DO compare the component with the Base UI version of its shadcn/ui counterpart when available.
- DO preserve Core’s public API and behavior when aligning with upstream conventions unless a change is requested.

## Component conventions

- DO use Lucide for standard interface icons.
- DON'T add aliases for existing sizes or variants.
- DO use `md` for medium controls and `icon-md` for medium icon buttons.
- DO explain during review why Core needs any differences from upstream.
- DO preserve Base UI keyboard and focus behavior when composing controls.
- DO follow shadcn/ui for other size names, component anatomy, variants and default behavior.

## Design philosophy

- AVOID pass-through wrappers.
- PREFER reusing existing components.
- DO make components responsive by default.
- DO provide one clear way to perform each task.
- DO choose defaults that work without configuration.
- PREFER a single prop for mutually exclusive choices.
- DO add a prop only when composition cannot meet a real need.
- DO use consistent prop names for the same behavior across components.

## Responsibilities

- DO keep Core usable in a standalone React application.
- DO accept application data and event handlers through props.
- DO keep logos, illustrations, and drawing tools in `brand/`.
- DO keep documentation build plugins in the documentation app.
- DO keep shared UI hooks in `hooks/` and private helpers in `lib/`.
- DO put reusable controls in `ui/` and page structures in `layouts/`.
- DON'T require a router, query client, SDK, sandbox, or LongLink runtime.
- DON'T expose third-party configuration or re-export unrelated library APIs.
- DO keep React Router integration optional and isolated in `@xlonglink/core/router`.
- DO leave route definitions, API calls, permissions, and business rules to the application.

## Implementation

- DO load heavy dependencies on demand.
- DO clean up timers and subscriptions.
- DO preserve component state on resize.
- DO import siblings directly to avoid cycles.
- DO validate inputs when types alone are insufficient.
- DO follow React conventions for controlled and uncontrolled state.
- DON'T expose `className`, `style`, CSS overrides, or styling callbacks.
- AVOID separate implementations for React applications and Solution Views.
- DO keep a component, its props, and related parts in `core/src/ui/<name>.tsx`.
- DO export the same component from `@xlonglink/core/ui` and `@xlonglink/core/ui/<name>`.
- DO keep each Solution View in one `.jsx` file using host-provided components and hooks.

## Tailwind CSS

- DO use the project’s Tailwind theme for utility values.
- AVOID arbitrary values when a Tailwind utility gives the same result.
- DO use Tailwind’s viewport and container breakpoints for responsive queries.
- DON'T duplicate Tailwind scales for typography, sizing, radii, shadows, opacity or motion.
- DO keep numeric `gap` and `padding` props in [Tailwind spacing units](README.md#spacing), so `gap={4}` matches `gap-4`.

## Layout and hierarchy

- DO adapt layouts to the container.
- DO wrap long labels and action groups.
- AVOID double gutters and redundant frames.
- DO keep labels, units and consequences visible.
- DO remove text that repeats the surrounding UI.
- DO keep essential content reachable on overflow.
- DO choose `Heading` level by document structure.
- DO use the `size` prop on `Heading` for visual emphasis.
- PREFER smaller gaps within groups and larger gaps between sections.
- DO set spacing on the parent: `gap` between children and `padding` inside the surface.
- PREFER `Stack` for one axis, `Grid` for columns and `Item` for a child that fills or spans space.

## Theme and states

- DO respect reduced motion preferences.
- DO update the theme reference when tokens change.
- DO pair meaningful color with text, shape or an icon.
- DO keep progress and completion apparent without animation.
- DO distinguish hover, keyboard focus, current location and selection.
- DO use LongLink’s [semantic tokens](README.md#theme) for surfaces, text and states.
- DO check contrast after opacity: 4.5:1 for normal text, 3:1 for large text and essential non-text cues.

## Interaction and accessibility

- AVOID nesting buttons and links.
- DO contain focus in open modals.
- DO give every control an accessible name.
- DO keep focus visible and clear of sticky UI.
- DO use links for navigation and buttons for actions.
- DO apply the relevant WCAG 2.2 Level A and AA criteria.
- DO preserve semantics, handlers and refs on the final control.
- DO restore focus to the trigger or a logical successor when a modal closes.
- DO follow the widget’s [WAI-ARIA keyboard pattern](https://www.w3.org/WAI/ARIA/apg/patterns/).
- DO check hit areas against the [24 × 24 CSS px rule and exceptions](https://www.w3.org/TR/WCAG22/#target-size-minimum).

## Feedback and recovery

- DO announce confirmed results.
- DO prevent duplicate submissions.
- DO explain how to correct errors.
- DO preserve valid input after a failure.
- DO offer a useful next action when available.
- DO provide undo or confirmation for costly actions.
- DO associate labels, help and errors with the control.
- DO distinguish loading, disabled, empty, no matches and failure.

## Data views

- DO include units and relevant dates.
- DO distinguish zero from missing data.
- DO keep table headers associated with values.
- DO use `role="grid"` only with managed cell navigation.
- DO contain necessary horizontal scrolling within the table.
- DO provide a text equivalent for essential chart information.
- PREFER labeled details for one record and a native table for comparison.
- DO keep sorting, pagination, selection scope and announcements consistent when results change.

## Verification

- DO check reflow at 320 CSS px for UI changes.
- DO check changed UI with text resized to 200%.
- DO try the affected task by keyboard, including recovery.
- DO build `docs/` after Core when changing guides or package exports.
- DO run `bun run lint`, `bun run typecheck`, `bun run test`, and `bun run build` in `core/`.
- DO update public types, examples in `docs/src/`, and behavioral tests in `core/tests/` together.
- DO check changed UI in a browser in both themes, at wide and narrow widths, and with long content.
