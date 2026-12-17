---
title: Input
section: Forms
order: 14
---

Use a labeled input with validation feedback.

## Example

```jsx
const schema = z.object({ name: z.string().trim().min(1, "Enter an order name.") });

function Example() {
  const form = useForm("/api/orders", {
    schema,
    defaultValues: { name: "New order" },
  });

  return (
    <Form form={form}>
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
