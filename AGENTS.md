# LongLink Core

This repository ships `@xlonglink/core` and its documentation site. Core owns
component appearance, accessibility, and default behavior. Applications and
Solution Views compose components, provide data, and handle business logic.

## Package boundary

- DO keep Core usable in a standalone React application.
- DO keep documentation build plugins in the documentation application.
- DO accept data and callbacks through component props for application behavior.
- DON'T re-export unrelated library APIs, React hooks, or application services.
- DON'T require a router, query client, sandbox, or LongLink runtime to render UI.
- DON'T implement API calls, URL synchronization, request policies, or SDK bindings in Core.

## Build a component

- Put each component in `core/src/ui/<name>.tsx`. Keep its props, styles,
  local helpers, and related parts together, such as `Avatar` and `AvatarGroup`.
- Export the same component from `core/src/ui/index.ts` and `@xlonglink/core/ui/<name>`.
  Import siblings directly inside Core to avoid cycles.
- Keep shared UI hooks in `hooks/` and private helpers in `lib/`.
  Keep large engines such as grid virtualization private.
- Use accessible library behavior directly. Avoid parallel platform and View
  implementations, pass-through wrappers, and public third-party configuration.
- Choose defaults that work without configuration. Use design tokens internally.
  Do not expose `className`, `style`, CSS overrides, or styling callbacks.
- Prefer composition. Add a semantic prop only when composition cannot express
  a real use case. Use one prop for mutually exclusive options.
- Support keyboard navigation, accessible names, focus, and responsive layouts.
  Preserve state on resize. Handle loading, disabled, error, empty, and overflow
  states where relevant.
- Follow React conventions for controlled and uncontrolled state. Validate
  inputs when types alone are insufficient. Clean up subscriptions and timers.
- Load heavy dependencies on demand. Keep application routing, transport, and
  business rules outside Core.

## Compose an interface

React applications import `@xlonglink/core/styles.css` once and components from
`@xlonglink/core/ui`. Import public hooks from `@xlonglink/core/hooks`.
Solution Views receive components and hooks from the host.
Keep each View in one `.jsx` file without imports, CSS, or build setup.

Write each page or View so a reader can see what it renders and how it behaves
by reading that file.

- Keep page-specific JSX and event handlers close to where they are used.
- Prefer Core components and their layout props over custom CSS or utility classes.
- Allow repeated JSX when it makes each page easier to follow.
- Extract shared behavior when it simplifies complex logic or keeps a rule consistent.
- Avoid registries, indirect lookups, and build transforms that hide how a page is assembled.

In a React Router application, wrap a non-interactive Core `Card` in the
router's `Link`. Keep the destination, illustration, and title together in
the page JSX. The router handles navigation and Core handles the card's appearance.

In a Solution View, compose host-provided components and hooks directly:

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <Stack direction="horizontal" gap={2}>
      <Button onClick={() => setCount(n => n + 1)}>Add one ({count})</Button>
      <Button disabled={count === 0} onClick={() => setCount(0)}>Reset</Button>
    </Stack>
  );
}
```

Use `Grid` for responsive columns, `Stack` for alignment and spacing, and
`Box` for sizing, surfaces, padding, and overflow. Use numeric spacing tokens.
Use `Item` to position one child in a `Grid` or `Stack`.

## Verify changes

Update public types, affected examples in `docs/src/components/`, and behavioral
tests in `core/tests/` together. Run `bun run lint`, `bun run test`, and `bun run build`
in `core/`. Build `docs/` after Core when changing guides or package exports.
