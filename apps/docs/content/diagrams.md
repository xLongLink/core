---
title: Mermaid diagrams
section: '@xlonglink/docs'
order: 4
updated: '2026-12-16'
icon: workflow
---

## Flowchart

Use a flowchart to show how a page moves from draft to publication.

```mermaid
flowchart TD
    accTitle: Preview a draft, then publish or revise it.
    preview[Preview draft]:::primary --> publish[Publish]
    preview --> revise[Revise]
```

## Sequence diagram

A sequence diagram shows who sends each message and in what order.

```mermaid
sequenceDiagram
    accTitle: A reader searches the local index and opens a matching page.
    actor Reader
    participant Docs
    participant Index
    Reader->>Docs: Search for colors
    Docs->>Index: Find matches
    Index-->>Docs: Brand
    Docs-->>Reader: Show results
    Reader->>Docs: Open Brand
```
