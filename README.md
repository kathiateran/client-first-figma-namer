# client-first-figma-namer

A Claude skill that audits a Figma file and renames layers, components and variables to the [Client-First (Finsweet)](https://finsweet.com/client-first) naming convention for Figma-to-Webflow handoff.

It previews a rename map, asks for confirmation, keeps a reversible log, and renames only (no visual or structural changes).

## Example

The example is a real client file: a landing page I redesigned for the Global Center for Climate Justice (GCCJ), renamed from ad hoc layer names to Client-First for Webflow handoff.

![Before and after layer names](images/before-after-layers.png)

The example comes from a real redesign proposal for the Global Center for Climate Justice website (a 340-layer Figma file). Run the skill on a file before handing it off to whoever will build it in Webflow, so the layer names already match the classes they'll create. See `references/rename-map-example.md` for the full dry run.

## Install
Copy this folder into your Claude skills directory (or upload it as a skill), then ask:

> Apply Client-First naming to https://www.figma.com/design/FILE_KEY/NAME?node-id=1-2

Requires the Figma MCP server (`use_figma`).

## Layout
- `SKILL.md`: workflow and guardrails
- `references/client-first-naming.md`: rules, mappings, assumptions
- `references/rename-map-example.md`: dry run on a real landing page
- `scripts/`: Plugin API snippets

## Caveat
Finsweet's docs don't specify Figma text-style names, spacing-variable names or variant property names. The skill documents the assumptions it makes in `references/client-first-naming.md`.
