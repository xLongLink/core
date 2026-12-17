---
title: Mermaid charts
section: Docs
icon: workflow
order: 8
updated: '2026-12-17'
---

Write a `mermaid` code block in Markdown or MDX. Core renders the chart with hand-drawn lines and follows the reader’s light or dark theme.

## Flowchart

Use `TD` for a top-down layout. Add `:::primary` to highlight a node with the site’s accent color.

```mermaid
flowchart TD
    ledger[Ledger]:::primary --> accounts[Accounts]
    ledger --> journal[Journal]
    ledger --> periods[Periods]
```

````md
```mermaid
flowchart TD
    ledger[Ledger]:::primary --> accounts[Accounts]
    ledger --> journal[Journal]
    ledger --> periods[Periods]
```
````

## Decision

Use `LR` to read from left to right. Put a question in braces and label each branch between `|` characters.

```mermaid
flowchart LR
    check{Balanced?}:::primary -->|Yes| post[Post entry]
    check -->|No| review[Review amounts]
```

````md
```mermaid
flowchart LR
    check{Balanced?}:::primary -->|Yes| post[Post entry]
    check -->|No| review[Review amounts]
```
````

## Setup

Core loads Mermaid when a chart appears. If you see code instead of a chart, check the Mermaid syntax and enable language classes in the [Vite configuration](/docs#configure-vite).
