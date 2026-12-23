---
name: client-first-figma-namer
description: Audit and rename Figma layers, components and variables to the Client-First (Finsweet) naming convention for Figma-to-Webflow handoff. Use when asked to apply Client-First naming, clean up layer names for Webflow, or prepare a Figma file for developer handoff.
---

# Client-First Figma Namer

Renames a Figma file (layers, components, variable collections, variables) to Client-First naming so the Figma file reads like the Webflow class structure it will become. **Rename only.** Never change content, layout, fills, or structure.

## Workflow

1. **Scope.** Get the Figma URL (file key + node id). Call `create_session` first, then load the `figma-use` skill before any `use_figma` call. Pass `skillNames: "resource:figma-use"` (or `figma-use`).
2. **Audit (read-only).** Dump a compact tree (id, parent, type, name, layout, text) with `scripts/dump-tree.js`. Inventory variables, styles and components in separate calls. Keep each return small; never read `valuesByMode` across a collection.
3. **Build a rename map.** Apply `references/client-first-naming.md`. Produce a table `id | old name | new name | rule | confidence`. Mark ambiguous items `needs-review` rather than guessing.
4. **Preview and confirm.** Show the map (grouped: sections, elements, components, variables). Flag assumptions from the "Assumptions" section of the reference. **Do not apply until the user confirms.**
5. **Save a reversible log** (`old → new` by node/variable id) before applying, and give it to the user.
6. **Apply** with `scripts/apply-renames.js` patterns. One page per call (`setCurrentPageAsync` once per call). Layer renames never need fonts. Rename variables with `variable.name = ...` and collections with `collection.name = ...`. Return all mutated ids.
7. **Verify.** Re-dump names, diff against the map, confirm node count and variable count are unchanged, take one screenshot to confirm nothing visual changed.

## Core rules (short form)

- **Sections**: `section_[identifier]`, e.g. `section_hero`, `section_footer`.
- **Wrappers**: `page-wrapper` > `main-wrapper` > `section_*` > `container-large|medium|small`. Nav and footer sit outside `main-wrapper`.
- **Custom elements**: `[group]_[element]`, general to specific, lowercase, hyphens inside words: `hero_title`, `footer_link`, `publication-card_image` (card root: `publication-card_component`).
- **Component root**: `[group]_component` (only the root carries `component`).
- **Utilities** have no underscore: `padding-global`, `text-size-medium`, `max-width-small`, `margin-top-large`.
- **Variants** use `is-` : `button is-secondary`. In Figma layer names, write the base then combo: `button is-brand`.
- **Figma components**: `Group / Identifier` in Title Case, e.g. `Global / Nav`, `Card / Publication`, `Form / Newsletter`.
- **Interactions**: `Element [Action + State]`.
- **Variables**: five V3 collections `Base`, `Theme`, `Typography`, `Layout`, `Sizes`. Groups in sentence case, variables lowercase-hyphenated. Primitives are named by value (`teal-600`); semantic tokens by role (`Background/primary`), never by color. In variable names the slash makes a group, so write it with no spaces around it.
- No abbreviations, no shorthand, no content-derived names (`Cover The Global South’s Debt` → `publication-card_image`).

## Guardrails

- Never rename without the confirmed map. Never delete, restyle, or restructure.
- Renaming a variable keeps bindings intact (Figma binds by id). Renaming a variable collection or moving a variable between collections does **not** preserve bindings if you recreate it, so rename in place; if a variable must move collections, list it separately and ask first.
- Skip hidden or locked nodes unless asked. Skip instances' internal layers (rename the main component instead).
- Duplicate sibling names are fine in Figma but flag them; add a numeric suffix only if the user asks.
- Finsweet docs are silent on some Figma-specific items; see the Assumptions section of the reference and state which ones you used.

## Files

- `references/client-first-naming.md`: full rules, mapping tables, assumptions.
- `references/rename-map-example.md`: worked dry run on a real landing page.
- `scripts/dump-tree.js`, `scripts/apply-renames.js`: Plugin API snippets for `use_figma`.
