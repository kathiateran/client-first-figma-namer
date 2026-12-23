# Client-First naming reference (Figma handoff)

Sources: Finsweet Client-First docs (finsweet.com/client-first/docs): component naming, folders strategy, core structure, typography strategy, utility class systems, variables (V3), and the Figma-to-Webflow kit. Re-check them if behavior seems out of date.

## 1. Layer / class naming

| Concept | Pattern | Example |
|---|---|---|
| Page wrapper | `page-wrapper` | |
| Main wrapper | `main-wrapper` | |
| Section | `section_[identifier]` | `section_hero`, `section_footer` |
| Container | `container-small\|medium\|large` | `container-large` |
| Custom class (folder) | `[group]_[element]` | `footer_link`, `hero_title` |
| Component root | `[group]_component` | `client-slider_component` |
| Page-specific | `[page]-[group]_[element]` | `home-slider_arrow` |
| Utility | `[property]-[value]` (no underscore) | `text-color-primary`, `margin-top-large` |
| Combo / variant | `base is-[state]` | `button is-brand`, `spacer-large is-home-tabs` |

Rules: lowercase; hyphens between words; one underscore max (a folder level); general to specific; no abbreviations; understandable by a non-technical reader.

### Size scales
- Spacing (margin, padding, gap): `0, xxtiny, xtiny, tiny, xxsmall, xsmall, small, medium, large, xlarge, xxlarge, huge, xhuge, xxhuge`.
- Section padding: `small, medium, large` (`padding-section-top-large`).
- Max width: `xxlarge … xxsmall`.
- Text size: `large, medium, regular, small, tiny`.
- Colors: `background-color-primary|secondary|tertiary|alternate`, `text-color-primary|secondary|alternate`.

### Typography
`heading-style-h1`…`h6`, `text-size-medium`, `text-weight-semibold`, `text-style-subtitle`. Custom: `footer_copyright-text`.

## 2. Figma component names

`Group / Identifier`, spaces around the slash, Title Case. Common groups: `Global`, `Template`, `Card`, `Form`, `Section`, `Component`, `Modal`, `Button`.
Examples: `Global / Nav`, `Global / Footer`, `Card / Publication`, `Card / Collection`, `Form / Newsletter`, `Button / Primary`.
The name and group must match the Webflow component name exactly if you want Webflow's Figma sync to group them.

Interactions: `Element [Action + State]`, e.g. `Sort Button Arrow [Rotate Open]`.

## 3. Variables (V3 structure)

Collections: **Base** (primitives), **Theme** (semantic color), **Typography**, **Layout** (spacing, section padding), **Sizes** (container, max width).
- Groups: sentence case (`Background`, `Text`, `Border`, `Spacing`). In Figma the slash in a variable name creates the group, so write `Background/primary` with no spaces around the slash. (Component names keep the spaced `Group / Identifier` form.)
- Variables: lowercase-hyphenated (`primary`, `secondary`, `heading-font-size`).
- Don't repeat the group in the variable name.
- Primitives are named by value (`teal-600`, `red-light`). Semantic variables are named by role, never by color.

## 4. Mapping rules for common source names

| Source layer | Client-First |
|---|---|
| Header / Nav bar | `section_header` (or `Global / Nav` if a component) |
| Hero | `section_hero`, text block `hero_content`, headline `hero_title` |
| Impact strip | `section_impact`, items `impact_item`, number `impact_number` |
| `Frame` that wraps a section's content | `container-large` |
| `Frame` that is a grid or row | `[section]_grid` / `[section]_list` |
| `Button X` | `button` (+ `is-secondary` etc.) with text `button_text` |
| `Chip X`, `Tag X` | `[group]_chip`, `[group]_tag` |
| `Publication card` | `publication-card_component` (root); parts `publication-card_image`, `publication-card_title` |
| `icon/arrow` | `icon-embed-small` / `[group]_icon` |
| `Divider`, `Rule` | `[group]_divider` |
| `Overlay`, `Tint`, `Legibility overlay` | `[group]_overlay` |
| Content-named (`Cover The Global South’s Debt`) | role-named `[group]_image` |
| `Frame`, `Rectangle`, `Group` default names | role-named; never leave defaults |

## 5. Assumptions (docs are silent)

State these when you use them:
1. **Spacing and size variable names.** Docs give no Figma variable pattern. Use the size keywords above (`Spacing/medium`).
2. **Text styles.** Docs give no Figma text-style mapping. Use `Heading / H1`, `Text / Medium`, matching `heading-style-h1`, `text-size-medium`.
3. **Multi-word section identifiers.** Use hyphens: `section_featured-report`.
4. **Variant property names.** Use `Style = Brand`, matching `is-brand`.
5. **Layer vs class.** Figma layers carry the class name; Webflow-only utilities (`padding-global`) are noted in layer names only when the user wants spacing documented.
