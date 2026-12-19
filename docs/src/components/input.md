---
title: Input
section: Forms
order: 14
---

Use a labeled input with validation feedback.

## Example

```jsx
import { useForm } from 'react-hook-form';

function Example({ onSave }) {
  const form = useForm({
    defaultValues: { name: "New order" },
  });

  return (
    <Form form={form} onSubmit={form.handleSubmit(onSave)}>
      <Stack gap={4}>
        <Input name="name" label="Name" description="The order name." />
        <Button type="submit">Save</Button>
        {form.formState.errors.root?.message && <p role="alert">{form.formState.errors.root.message}</p>}
      </Stack>
    </Form>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | - |
| `description` | `string` | - |
| `error` | `string` | - |
| `name` | `string` | - |
| `type` | `HTMLInputTypeAttribute` | - |
| `required` | `boolean` | - |
| `disabled` | `boolean` | - |
| `readOnly` | `boolean` | - |
| `maxLength` | `number` | - |
| `min` | `string \| number` | - |
| `max` | `string \| number` | - |
| `step` | `string \| number` | - |
| `onChange` | `ChangeEventHandler<HTMLInputElement>` | - |
| `value` | `string \| number` | - |
| `defaultValue` | `string \| number` | - |
| `accept` | `string` | - |
| `multiple` | `boolean` | - |
