# Worked dry run: "Option A: The Library Prototype" (Figma node 108:34)

Read-only audit of 340 layers (135 frames, 134 text, 36 rectangles, 26 vectors, 9 ellipses, 0 components). Nothing was renamed. This is the kind of map step 3 of the workflow produces.

## Before: observed patterns
- Title-case words (`Hero text`, `Cover shelf`), `Type Name` prefixes (`Button Donate`, `Chip All`), slash icons (`icon/search`), content-as-name (`Cover The Global South’s Debt`), and ~55 default `Frame` layers.
- Stale text layer names (a layer named `Research` now says "About Us").

![Before and after layer names](../images/before-after-layers.png)

## Sections
| id | old | new |
|---|---|---|
| 108:34 | Option A: The Library Prototype | page-wrapper |
| 108:35 | Header | section_header |
| 108:47 | Hero | section_hero |
| 108:97 | Impact strip | section_impact |
| 108:116 | Browse by collection | section_collections |
| 108:186 | Latest publications | section_publications |
| 108:251 | Featured report | section_featured-report |
| 108:267 | Resource hubs | section_hubs |
| 108:286 | Donation band | section_donate |
| 108:312 | News and newsletter | section_news |
| 108:338 | Footer | section_footer |

(Wrapping the nine content sections in a `main-wrapper` is a structural change, so the skill lists it as a suggestion and does not apply it.)

## Elements (sample)
| id | old | new |
|---|---|---|
| 108:36 | Logo | header_logo |
| 108:37 | Logo image | header_logo-image |
| 108:38 | Nav | header_nav |
| 108:39 | Research (text: "About Us") | header_link  (renamed from the live text, not the stale name) |
| 108:44 | Actions | header_actions |
| 108:45 | Button Donate | button |
| 108:46 | Donate | button_text |
| 108:48 | Hero text | hero_content |
| 108:49 | Research library | hero_eyebrow |
| 108:50 | Climate justice research… | hero_title |
| 108:51 | Free reports, briefs… | hero_subtitle |
| 108:52 | Search bar | hero_search |
| 108:53 | icon/search | hero_search-icon |
| 108:57 | Button Search | button |
| 108:59 | Popular topics | hero_topics |
| 108:61 | Frame | hero_topic-chip |
| 108:69 | Cover shelf | hero_covers |
| 108:70 | Cover Climate Superfund Laws | hero_cover |
| 108:71 | Legibility overlay | hero_cover-overlay |
| 108:72 | Deco | hero_cover-decoration |
| 108:77 | Rule | hero_cover-divider |
| 108:98 | Frame | container-large |
| 108:99 | Stat | impact_item |
| 108:101 | 00 (text: "26") | impact_number |
| 108:102 | Reports and briefs published | impact_label |

## Components (suggested, since the file has none yet)
`Global / Nav`, `Global / Footer`, `Button / Primary`, `Button / Secondary`, `Card / Publication`, `Card / Collection`, `Form / Newsletter`.

## Variables
| old | new |
|---|---|
| Collection `GCCJ Colors` | `Base` |
| `color/teal` | `teal-600` (primitive, by value; shade is chosen from the hex) |
| `color/paper` | `paper` |
| Collection `Semantic` | `Theme` |
| `bg/page` | `Background / primary` |
| `bg/surface` | `Background / secondary` |
| `bg/brand` | `Background / brand` |
| `text/body` | `Text / primary` |
| `text/heading` | `Text / heading` |
| `text/inverse` | `Text / alternate` |
| `action/primary-bg` | `Button / background` |
| `border/default` | `Border / primary` |
| Collection `Layout` | `Layout` |
| `space/16` | `Spacing / small` (the px-to-keyword scale must be confirmed with the user) |
| `radius/md` | `Radius / medium` |

Text styles (24) would become e.g. `Slide/Title` → `Heading / H1`, `Body/Default` → `Text / Regular`, `UI/Button` → `Text / Button`.

## Items flagged for review
- Whether to split the single `Layout` collection into `Layout` + `Sizes`.
- Text-layer names that disagree with their content.
- Duplicate sibling names (`Stat` ×4 becomes `impact_item` ×4, which Figma allows).
