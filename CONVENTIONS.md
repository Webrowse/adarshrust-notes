# adarshrust-notes — Conventions

The rules that keep this system maintainable at scale. Read before writing your first note. Update when a rule changes.

---

## 1. Folder Structure

```
docs/
├── rust/           ← Rust language internals
│   ├── ownership/
│   ├── async/
│   ├── concurrency/
│   ├── patterns/
│   ├── smart-pointers/
│   ├── unsafe/
│   └── memory/
├── backend/        ← Rust backend ecosystem
│   ├── axum/
│   ├── sqlx/
│   ├── tracing/
│   ├── auth/
│   ├── caching/
│   └── databases/
├── systems/        ← Runtime and distributed systems
│   ├── tokio/
│   ├── networking/
│   ├── distributed/
│   ├── event-driven/
│   └── observability/
├── system-design/  ← Architecture and distributed design theory
├── architecture/   ← ADRs and design decisions
├── interviews/     ← Interview preparation
└── projects/       ← Project-specific notes and learnings
```

**Section ownership — never create ambiguous notes:**
- Rust-specific concurrency → `rust/concurrency/`
- Distributed/systems concurrency theory → `systems/distributed/`
- Tokio internals → `systems/tokio/`
- Axum-specific backend patterns → `backend/axum/`
- Generic backend patterns → `backend/databases/`, `backend/caching/`

---

## 2. URL Rules

**Pattern:** `/docs/{section}/{subsection}/{note-slug}`

**Rules (permanent — a URL that changes is a URL that breaks):**
1. All lowercase, kebab-case only — `ownership-model`, not `OwnershipModel` or `ownership_model`
2. Max depth: 3 levels — `rust/ownership/lifetimes`, never `rust/ownership/advanced/hrtb`
3. No dates, versions, or sequence numbers in slugs
4. No action phrases — `ownership-model` not `understanding-ownership`
5. No articles — `mutex-patterns` not `the-mutex-patterns`
6. Abbreviations only when universally understood: `api`, `sql`, `tcp`, `jwt`, `ffi` — ok. `impl`, `mgmt` — not ok.
7. `index.mdx` files render at the directory URL — `/docs/rust/ownership`, never `/docs/rust/ownership/index`

**Section slugs are permanent. Never rename them.**

---

## 3. File Naming

| File type | Convention | Example |
|---|---|---|
| Note | `{concept-slug}.mdx` | `ownership-model.mdx` |
| Section index | `index.mdx` | `docs/rust/ownership/index.mdx` |
| Category config | `_category_.json` | `docs/rust/ownership/_category_.json` |
| Template | `{type}.mdx` | `docs/_templates/concept.mdx` |

**One concept per file.** If a file exceeds ~300 lines, it's probably two concepts.

---

## 4. Front Matter Schema

Every note gets this front matter. Required fields are marked.

```yaml
---
# REQUIRED
title: "Ownership Model"                        # H1 of the page, used in sidebar and search
description: "One sentence — specific enough"   # meta description, shows in search results

# REQUIRED for non-draft notes
tags: [rust, ownership, memory-management]       # 1–5 tags, see §6 for tag rules
difficulty: intermediate                         # beginner | intermediate | advanced
status: complete                                 # draft | in-progress | complete | evergreen

# OPTIONAL — signals for findability
relevance:
  interview: high                                # high | medium | low
  production: high                               # high | medium | low

# DOCUSAURUS — controls sidebar order within a section
sidebar_position: 1
---
```

**`status` definitions:**
- `draft` — skeleton, incomplete, do not link to this yet
- `in-progress` — content exists but coverage is incomplete
- `complete` — covers the concept well, may have minor gaps
- `evergreen` — stable, core concept, unlikely to change with library versions

**`difficulty` calibration:**
- `beginner` — no prior Rust knowledge assumed
- `intermediate` — comfortable with basic Rust, learning the concept
- `advanced` — requires solid Rust foundation, goes deep into internals

---

## 5. Note Structure by Template

Use the templates in `docs/_templates/`. Copy the right one based on what you're writing:

| Template | Use for |
|---|---|
| `concept.mdx` | Core concept explanation (ownership, CAP theorem, async/await) |
| `implementation.mdx` | How to build something (implementing a rate limiter, building a connection pool) |
| `interview.mdx` | Interview question + structured answer |
| `architecture.mdx` | Architecture Decision Record (ADR) — why a design choice was made |
| `debugging.mdx` | Root cause analysis and fix for a real problem |
| `project.mdx` | Per-project technical decisions and learnings |

**Concept notes follow this order:**
1. TL;DR (2 sentences max)
2. Mental model / analogy
3. How it works (mechanics, internals)
4. Patterns (idiomatic usage)
5. Gotchas (non-obvious behaviors)
6. Interview angle (brief, 1-2 bullets)
7. Related (ConceptRef links)

---

## 6. Tag Rules

**Format:** lowercase, kebab-case. No plurals except established terms.

**Approved tag taxonomy:**

| Category | Tags |
|---|---|
| Rust language | `rust`, `ownership`, `borrowing`, `lifetimes`, `async`, `futures`, `concurrency`, `unsafe`, `traits`, `generics`, `macros` |
| Smart pointers | `smart-pointers`, `arc`, `rc`, `box`, `cell`, `pin` |
| Runtime | `tokio`, `axum`, `sqlx`, `tracing` |
| Backend | `backend`, `databases`, `caching`, `auth`, `api`, `rest`, `grpc` |
| Systems | `networking`, `distributed-systems`, `observability`, `event-driven` |
| Concurrency | `thread-safety`, `atomics`, `mutex`, `channels`, `lock-free` |
| Design | `architecture`, `patterns`, `error-handling`, `performance` |
| Interview | `interview`, `system-design` |

**Rules:**
- Maximum 5 tags per note
- Use existing tags before creating new ones — check `/docs/tags` before adding
- Do not prefix with section name: `ownership` not `rust-ownership`
- Do not use action words: `caching` not `how-to-cache`
- Do not create synonym tags: use `async` not both `async` and `asynchronous`

---

## 7. Internal Linking

**Two mechanisms:**

### Plain Markdown links
Use for inline references within prose:
```md
The [borrow checker](../ownership/borrowing) enforces these rules at compile time.
```

### `<ConceptRef>` component
Use at the bottom of a note under `## Related` for explicit cross-references:
```mdx
import ConceptRef from '@site/src/components/ConceptRef';

<ConceptRef
  title="Borrowing & References"
  href="/docs/rust/ownership/borrowing"
  description="Shared (&T) and exclusive (&mut T) borrows without transferring ownership"
/>
```

**Rules:**
- Always use absolute paths in `ConceptRef` (`/docs/...`) — relative paths break when notes move
- Use relative paths in inline prose links (`../ownership/borrowing`) — these catch broken links at build time
- The `description` in ConceptRef should say *why* the link is relevant, not just repeat the title
- Link bidirectionally where the relationship is strong: if A links to B, consider linking B back to A
- Maximum 5 ConceptRef links per note — more than that and the note probably needs splitting

---

## 8. Adding a New Section

When the taxonomy needs a new top-level section:

1. Check it doesn't belong in an existing section first
2. Create `docs/{section}/_category_.json` with the next available `position` integer
3. Create `docs/{section}/index.mdx` as the section landing page
4. Create `docs/{section}/{subsection}/_category_.json` and `index.mdx` for each subsection
5. Add the section to `docs/index.mdx` (the root overview table)
6. Add the section card to `src/pages/index.tsx` (the landing page)
7. Update `CONVENTIONS.md` §1 to include the new section

---

## 9. Adding a New Subsection

1. Create `docs/{section}/{subsection}/_category_.json` — set `position` and `link.id`
2. Create `docs/{section}/{subsection}/index.mdx` — add to section's `index.mdx` table
3. The subsection appears in the sidebar automatically via autogenerated sidebars

---

## 10. Search Optimization

The search index is built at compile time from note content and front matter.

**To make notes searchable:**
- Write a specific `description` — it's indexed and shown in search results
- Use the concept's real name as H1 (not a clever variant) — search is literal
- Mention alternate spellings or synonyms in the first paragraph if relevant
- Tags are indexed — use them consistently

---

## 11. What NOT to Write

- **No tutorials** — tutorials go out of date and have better homes (The Book, official docs). Write *reference* notes: the concept, the gotchas, the patterns.
- **No copy-paste from official docs** — summarize in your own words. Paraphrase + link.
- **No version-locked content without noting the version** — if writing about a specific crate version, add `# note: as of crate-name v1.x` near the affected content.
- **No motivation without substance** — "This is important because..." followed by nothing concrete is noise.
- **No long intro paragraphs** — the TL;DR is the intro. Start with the concept immediately.

---

## 12. When to Update vs When to Create

**Update an existing note** when:
- You find a mistake
- You have a better example
- A gotcha or pattern is missing
- The information is still current but incomplete

**Create a new note** when:
- The concept is genuinely distinct from existing notes
- The existing note is already at ~300 lines and you're adding a related but separate concept

**Do not create stub notes** — a one-paragraph note that says "planned" adds noise to the search index. Create the note when you're ready to write it.
