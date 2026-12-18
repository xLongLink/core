# LongLink Core

This repository ships `@xlonglink/core` and its documentation site. Core owns
component appearance, accessibility, and default behavior. Applications and
Solution Views compose components, provide data, and handle business logic.
Both use the same component API.

## Build a component

- Put each component in `core/src/ui/<name>.tsx`. Keep its props, styles,
  local helpers, and related parts together, such as `Stack` and `StackItem`.
- Export the same component from `core/src/index.ts` and `@xlonglink/core/ui/<name>`.
  Import siblings directly inside Core to avoid cycles.
- Keep shared hooks in `hooks/`, private helpers in `lib/`, and host capabilities
  in `runtime/`. Keep large engines such as grid virtualization private.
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
`@xlonglink/core`. Solution Views receive components and hooks from the host.
Keep each View in one `.jsx` file without imports, CSS, or build setup.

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
Use `GridItem` or `StackItem` to position one child.

## Verify changes

Update public types, affected examples in `docs/src/components/`, and behavioral
tests in `core/tests/` together. Run `npm run lint`, `npm test`, and `npm run build`
in `core/`. Build `docs/` after Core when changing guides or package exports.
