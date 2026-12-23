// Apply a CONFIRMED map. Replace PAGE_ID and MAP ({ "nodeId": "new name" }).
// Also returns the reversible log (old names).
const page = await figma.getNodeByIdAsync('PAGE_ID');
if (page?.type !== 'PAGE') return { pageNotFound: 'PAGE_ID' };
await figma.setCurrentPageAsync(page);
const MAP = {/* "108:35": "section_header" */};
const log = [], missing = [];
for (const [id, name] of Object.entries(MAP)) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { missing.push(id); continue; }
  log.push({ id, old: n.name, new: name });
  n.name = name;
}
return { renamed: log.length, missing, log };

// Variables (separate call): rename in place so bindings are kept.
// const v = await figma.variables.getVariableByIdAsync('VariableID:..'); v.name = 'Background/primary';
// const c = await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:..'); c.name = 'Theme';
