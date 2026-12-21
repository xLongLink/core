# LongLink Core

Applications describe what to display. Core decides how to display it.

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

- DO use design tokens for styling.
- DO load heavy dependencies on demand.
- DO clean up timers and subscriptions.
- DO preserve component state on resize.
- DO import siblings directly to avoid cycles.
- DO validate inputs when types alone are insufficient.
- DO support keyboard navigation, focus, and accessible names.
- DO follow React conventions for controlled and uncontrolled state.
- DON'T expose `className`, `style`, CSS overrides, or styling callbacks.
- AVOID separate implementations for React applications and Solution Views.
- DO handle loading, disabled, empty, error, and overflow states where relevant.
- DO keep a component, its props, and related parts in `core/src/ui/<name>.tsx`.
- DO export the same component from `@xlonglink/core/ui` and `@xlonglink/core/ui/<name>`.
- DO keep each Solution View in one `.jsx` file using host-provided components and hooks.

## Verification

- DO build `docs/` after Core when changing guides or package exports.
- DO run `bun run lint`, `bun run typecheck`, `bun run test`, and `bun run build` in `core/`.
- DO update public types, examples in `docs/src/`, and behavioral tests in `core/tests/` together.
