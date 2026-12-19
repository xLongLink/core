---
title: Form
section: Forms
order: 14
---

Bind named controls to `useForm` to validate, submit, and reset their values. Use [Field](/components/field) for custom controls or [Controller](/components/controller) outside `Form`.

## Example

```jsx
import { useForm } from 'react-hook-form';

const statusOptions = [
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' }
];

export default function OrderStatus({ onSave }) {
  const form = useForm({ defaultValues: { status: 'open' } });
  const { errors, isDirty, isSubmitting, isSubmitSuccessful } = form.formState;

  return (
    <Box width={320} maxWidth="100%">
      <Form form={form} onSubmit={form.handleSubmit(onSave)}>
        <Stack gap={3}>
          <Select name="status" label="Status" options={statusOptions} />
          <Stack direction="horizontal" gap={2}>
            <Button type="submit">Save</Button>
            <Button type="reset" variant="outline" disabled={!isDirty || isSubmitting}>
              Reset
            </Button>
          </Stack>
          {errors.root?.message && <Text role="alert">{errors.root.message}</Text>}
          {isSubmitSuccessful && <Text role="status">Status saved.</Text>}
        </Stack>
      </Form>
    </Box>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | - |
| `form` | `ReturnType<typeof useForm>` | - |
| `onSubmit` | `FormEventHandler<HTMLFormElement>` | - |
| `noValidate` | `boolean` | - |
