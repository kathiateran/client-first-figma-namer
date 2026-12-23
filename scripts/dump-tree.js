// Read-only. Replace PAGE_ID and ROOT_ID. Run via use_figma (one page per call).
const page = await figma.getNodeByIdAsync('PAGE_ID');
if (page?.type !== 'PAGE') return { pageNotFound: 'PAGE_ID' };
await figma.setCurrentPageAsync(page);
const root = await figma.getNodeByIdAsync('ROOT_ID');
if (!root) return { rootNotFound: true };
const rows = [];
const walk = (n, p) => {
  const r = { id: n.id, p, t: n.type, n: n.name };
  if ('layoutMode' in n && n.layoutMode !== 'NONE') r.lm = n.layoutMode[0];
  if (n.type === 'TEXT') r.tx = n.characters.slice(0, 40);
  rows.push(r);
  if ('children' in n && n.type !== 'INSTANCE') for (const c of n.children) walk(c, n.id);
};
walk(root, null);
return { count: rows.length, rows };
