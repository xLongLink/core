---
title: Controller
section: Forms
order: 14
---

Use `form.control` to bind a controlled input outside `Form`.

## Example

```jsx
import { useForm } from 'react-hook-form';

export default function Quantity() {
  const form = useForm({ defaultValues: { quantity: 1 } });

  return (
    <Controller
      name="quantity"
      control={form.control}
      render={({ field }) => (
        <Button ref={field.ref} onBlur={field.onBlur} onClick={() => field.onChange(field.value + 1)}>
          Add one ({field.value})
        </Button>
      )}
    />
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `name` | `FieldPath` | - |
| `control` | `Control` | - |
| `rules` | `validation rules` | - |
| `render` | `({ field, fieldState, formState }) => ReactElement` | - |
