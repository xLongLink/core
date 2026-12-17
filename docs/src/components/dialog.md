---
title: Dialog
section: Layouts
order: 11
---

Give the dialog a title. Put actions in the footer so they stay visible as the body scrolls.

## Example

```jsx
function Example() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      title="Order details"
      description="Review this order before continuing."
      trigger={<Button variant="outline">Open dialog</Button>}
      footer={<Button type="button" variant="outline" onClick={() => setOpen(false)}>Done</Button>}
    >
      <Input name="reference" label="Reference" defaultValue="PO-871" />
    </Dialog>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `open` | `boolean` | - |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open, eventDetails) => void` | - |
| `size` | `"sm" \| "md" \| "lg" \| "full"` | `"md"` |
| `title` | `string` | - |
| `layout` | `"default" \| "custom"` | `"default"` |
| `description` | `string` | - |
| `trigger` | `ReactElement` | - |
| `children` | `ReactNode` | - |
| `footer` | `ReactNode` | - |
| `dismissible` | `boolean` | `true` |
