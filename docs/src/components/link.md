---
title: Link
section: Actions
order: 12
---

Navigate to a page, download a file, or run an action.

## Example

```jsx
function Example() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Stack>
      <Link href="/orders">Orders</Link>
      <Link href="/api/documents/sample" download="sample-document.txt">
        sample-document.txt
      </Link>
      <Link onClick={() => setIsOpen(true)} aria-haspopup="dialog">Preview document</Link>
      {isOpen && (
        <Dialog title="sample-document.txt" open onOpenChange={setIsOpen}>
          <FileViewer src="/api/documents/sample" title="sample-document.txt" />
        </Dialog>
      )}
    </Stack>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `href` | `string` | - |
| `...props` | `native anchor or button props` | - |
| `onClick` | `(event: MouseEvent) => void \| Promise<void>` | - |
| `download` | `string \| boolean` | - |
| `disabled` | `boolean` | - |
| `isExternalLink` | `boolean` | `false` |
| `variant` | `"link" \| "primary" \| "outline" \| "secondary" \| "ghost" \| "destructive" \| null` | `"link"` |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "icon" \| "icon-xs" \| "icon-sm" \| "icon-lg" \| null` | - |
| `fullWidth` | `boolean` | `false` |
| `children` | `ReactNode` | - |
