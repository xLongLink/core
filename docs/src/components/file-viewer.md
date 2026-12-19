---
title: FileViewer
section: Display
order: 13
---

Preview an image, PDF, text file, audio clip, or video. Set `title` to identify the file.

## Example

```jsx
function Example({ file }) {
  return (
    <Dialog title="Report" size="full" trigger={<Button>Open report</Button>}>
      <Box width="100%" height="100%">
        <FileViewer file={file} title="report.pdf" fit="page" />
      </Box>
    </Dialog>
  );
}
```

## Properties

| Prop | Type | Default |
| --- | --- | --- |
| `file` | `Blob` | - |
| `error` | `Error` | - |
| `fit` | `"width" \| "page"` | `"width"` |
| `title` | `string` | - |
