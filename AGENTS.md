# Agent instructions

LongLink components are ready-to-use building blocks. Components own styling and
default behavior. Views own application logic.

## Building a View

- **Compose** — Combine components to build the interface.
- **Configure** — Set props to control layout and behavior.
- **Connect** — Pass state to components and handle events in the View.

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <Stack direction="horizontal" gap={2}>
      <Button onClick={() => setCount(n => n + 1)}>Add one ({count})</Button>
      <Button disabled={count === 0} onClick={() => setCount(0)}>
        Reset
      </Button>
    </Stack>
  );
}
```

- DON'T require imports, custom stylesheets, or frontend build setup in Views.
- DO keep each View in one `.jsx` file, including local components, helpers, and data fetching.

### Layout

- DO use `Grid` for responsive columns.
- DO use `Stack` for direction, spacing, and alignment.
- DO use `Box` for sizing, surfaces, padding, and overflow.
- DO use numeric spacing values from the shared design system.
- DO use `StackItem` or `GridItem` to control a single child's layout.

## Designing components

- DO give each component one responsibility.
- DO use one prop for mutually exclusive options.
- DO provide defaults that work without customization.
- PREFER composing existing components over adding props.
- DO use consistent prop names across related components.
- DO follow React conventions for controlled and uncontrolled state.
- DON'T expose `className`, `style`, or similar styling controls to Views.
- DO use semantic variants and design tokens instead of arbitrary CSS values.
- DO keep library setup and implementation details out of the public View API.
- DO address common styling needs in the component API when Views would otherwise need CSS.
- DO simplify APIs in LongLink rather than changing ReUI, ShadcnUI, or MapCN for that purpose.

### Behavior and compatibility

- DO make components responsive and accessible by default.
- DO clean up listeners, timers, subscriptions, and observers.
- DO preserve user state across interactions and layout changes.
- DON'T change existing behavior unless the API change is intentional.
- DO validate public inputs at runtime when types alone are insufficient.
- DO handle loading, empty, error, disabled, and overflow states where relevant.
- DO handle keyboard navigation, focus, and accessible names within each component.
- DO update consumers, public types, SDK docs, examples, and relevant tests when changing an API.
