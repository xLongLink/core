---
title: Field
section: Forms
order: 14
---

Use `Field` inside `Form` to bind a custom control. Forward the ref, blur handler, and accessibility attributes to the focusable element.

## Example

```jsx
import { useForm } from 'react-hook-form';

export default function Quantity({ onSave }) {
  const form = useForm({ defaultValues: { quantity: 1 } });

  return (
    <Form form={form} onSubmit={form.handleSubmit(onSave)}>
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
