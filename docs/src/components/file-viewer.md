---
title: FileViewer
section: Display
order: 13
---

Preview an image, PDF, text file, audio clip, or video. Set `title` to identify the file.

## Example

```jsx
function Example() {
  return (
    <Dialog title="Report" size="full" trigger={<Button>Open report</Button>}>
      <Box width="100%" height="100%">
        <FileViewer src="/api/reports/latest" title="report.pdf" fit="page" />
      </Box>
    </Dialog>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `src` | `string` | - |
| `title` | `string` | - |
