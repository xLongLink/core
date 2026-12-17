---
title: Code blocks
icon: terminal
order: 10
---

Wrap code in three backticks and add the language after the opening backticks. Use the copy button to copy the code without the Markdown fences.

```js
import { amber } from '@xlonglink/core/brand';

console.log(amber);
```

## Markdown

````md
```js
import { amber } from '@xlonglink/core/brand';

console.log(amber);
```
````

Use `sh` for shell commands, `jsx` for React components, or `mermaid` for [diagrams](/charts/mermaid).

## React

Use `CodeBlock` inside `DocsLayout` to display a command outside a Markdown page.

```jsx
import { CodeBlock } from '@xlonglink/core/docs';

export function Install() {
    return <CodeBlock><code>npm install @xlonglink/core</code></CodeBlock>;
}
```
