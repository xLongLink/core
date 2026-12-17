---
title: Field
section: Forms
order: 14
---

Use `Field` inside `Form` to bind a custom control. Forward the ref, blur handler, and accessibility attributes to the focusable element.

## Example

```jsx
export default function Quantity() {
  const form = useForm('/api/orders', { defaultValues: { quantity: 1 } });

  return (
    <Form form={form}>
      <Stack gap={3}>
        <Field name="quantity" label="Quantity">
          {({ value, onChange, ...control }) => (
            <Button {...control} type="button" onClick={() => onChange(value + 1)}>
              Add one ({value})
            </Button>
          )}
        </Field>
        <Button type="submit">Save</Button>
      </Stack>
    </Form>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `name` | `string` | - |
| `children` | `({ value, onChange, onBlur, ref, name, disabled, id, ...aria }) => ReactNode` | - |
| `label` | `string` | - |
| `description` | `string` | - |
| `error` | `string` | - |
| `disabled` | `boolean` | - |
| `id` | `string` | - |
