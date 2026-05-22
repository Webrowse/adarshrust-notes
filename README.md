# adarshrust-notes

Personal technical knowledge base. Deployed at [notes.adarshrust.com](https://notes.adarshrust.com).

Stack: Docusaurus v3 · TypeScript · MDX · Cloudflare Pages

## Local Development

```bash
npm install
npm start        # dev server at http://localhost:3000
npm run build    # production build → ./build
npm run serve    # preview production build locally
npm run typecheck
```

## Adding a Note

1. Copy `docs/_templates/concept-note.mdx` to the appropriate section
2. Fill in front matter (`title`, `description`, `tags`, `difficulty`, `status`)
3. Write the note following the TL;DR → core → gotchas → related structure
4. Use `<ConceptRef>` for cross-links to related notes

## Folder Structure

```
docs/
├── index.mdx               # Root overview
├── _templates/             # Note templates (excluded from sidebar)
├── rust/                   # Rust language reference
│   ├── ownership/          # Ownership, borrowing, lifetimes
│   ├── async-rust/         # Futures, async/await, Tokio
│   ├── concurrency/        # Threads, Arc, Mutex, channels
│   └── patterns/           # Error handling, builder, newtype
├── backend/                # Backend engineering
├── async-systems/          # Tokio runtime, event loops, channels
├── concurrency/            # Language-agnostic concurrency theory
├── system-design/          # Distributed systems, CAP, scalability
├── architecture/           # Patterns, ADRs
└── interviews/             # Interview prep

src/
├── components/
│   └── ConceptRef/         # Cross-reference component for MDX
├── css/custom.css          # Theme overrides
└── pages/index.tsx         # Landing page
```

## Conventions

### Front Matter

```yaml
title: "Concept Name"
description: "One-line description — shows in search and meta tags"
tags: [rust, async]
sidebar_position: 1        # controls order within section
difficulty: beginner | intermediate | advanced
status: draft | in-progress | complete
```

### Sidebar Ordering

- Files: set `sidebar_position` in front matter
- Directories: set `position` in `_category_.json`

### Internal Links

Use the `<ConceptRef>` MDX component for in-note cross-references:

```mdx
import ConceptRef from '@site/src/components/ConceptRef';

<ConceptRef
  title="Related Concept"
  href="/docs/section/concept"
  description="Why this is related"
/>
```

For plain inline links, use standard Markdown: `[text](../relative/path)`.

## Deployment

Deploys to Cloudflare Pages on push to `main` via GitHub Actions.

Required repository secrets:
- `CLOUDFLARE_API_TOKEN` — Pages:Edit permission
- `CLOUDFLARE_ACCOUNT_ID`

Cloudflare Pages project name: `adarshrust-notes`
Custom domain: `notes.adarshrust.com`
