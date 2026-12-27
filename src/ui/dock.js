/* Disposição dos painéis do <ui-dock>: dados puros, para guardar e alterar.

     layout = {
       panels: { nav: { side: 'left', visible: true } },
       size:   { left: 250, right: 260, bottom: 210 },
       weights:{ nav: 1 },                                // proporção entre painéis do mesmo lado
       tabbed: { left: false, right: false, bottom: false }, // lado agrupado em abas
       active: { left: null, right: null, bottom: null },    // aba visível de cada lado
     }

   As funções de alteração mudam o objeto recebido. */

export const DOCK_SIDES = [
  { id: 'left', icon: 'dock-left', label: 'Encaixar à esquerda' },
  { id: 'right', icon: 'dock-right', label: 'Encaixar à direita' },
  { id: 'bottom', icon: 'dock-bottom', label: 'Encaixar embaixo' },
];

/* larguras mínimas: o cabeçalho (título, abas e botões) sempre cabe */
export const DOCK_LIMITS = { left: [240, 560], right: [240, 560], bottom: [110, Infinity] };

/* `panels`: { id: { side, visible } } ou [{ id, side, visible }]. */
export function createDockLayout({ panels = {}, size = {}, weights = {} } = {}) {
  const list = Array.isArray(panels) ? panels.map(p => [p.id, p]) : Object.entries(panels);
  const layout = {
    panels: {},
    size: { left: 250, right: 260, bottom: 210, ...size },
    weights: {},
    tabbed: { left: false, right: false, bottom: false },
    active: { left: null, right: null, bottom: null },
  };
  for (const [id, p] of list) {
    layout.panels[id] = { side: p.side || 'left', visible: p.visible !== false };
    layout.weights[id] = weights[id] || 1;
  }
  return layout;
}

/* Lê o que foi guardado por cima do padrão; painéis novos mantêm o padrão. */
export function loadDockLayout(key, defaults) {
  const d = JSON.parse(JSON.stringify(typeof defaults === 'function' ? defaults() : defaults));
  try {
    const raw = JSON.parse(localStorage.getItem(key) || 'null');
    if (raw && raw.panels) {
      Object.keys(d.panels).forEach(id => Object.assign(d.panels[id], raw.panels[id] || {}));
      ['size', 'weights', 'tabbed', 'active'].forEach(k => Object.assign(d[k], raw[k] || {}));
      d.size.left = Math.max(DOCK_LIMITS.left[0], d.size.left);
      d.size.right = Math.max(DOCK_LIMITS.right[0], d.size.right);
    }
  } catch { /* armazenamento indisponível: usa o padrão */ }
  return d;
}

export function saveDockLayout(key, layout) {
  try { localStorage.setItem(key, JSON.stringify(layout)); } catch { /* sem armazenamento */ }
}

/* Painéis visíveis num lado, na ordem de `panels` (as definições do <ui-dock>). */
export function panelsIn(layout, panels, side) {
  return panels.filter(p => {
    const st = layout.panels[p.id];
    return !!st && st.visible && st.side === side;
  });
}

export function isTabbed(layout, panels, side) {
  return !!layout.tabbed[side] && panelsIn(layout, panels, side).length > 1;
}

/* Aba visível de um lado agrupado (a escolhida, ou a primeira). */
export function activeIn(layout, panels, side) {
  const list = panelsIn(layout, panels, side), a = layout.active[side];
  return list.some(p => p.id === a) ? a : (list[0] ? list[0].id : '');
}

export function dockPanel(layout, id, side) {
  layout.active[side] = id; // num lado em abas, o painel chega como aba ativa
  layout.panels[id] = { ...layout.panels[id], side, visible: true };
}

export function hidePanel(layout, id) { layout.panels[id].visible = false; }

export function togglePanel(layout, id) { layout.panels[id].visible = !layout.panels[id].visible; }

export function tabify(layout, side, id) {
  layout.tabbed[side] = true;
  layout.active[side] = id;
}
