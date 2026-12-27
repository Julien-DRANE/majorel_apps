const grid = document.querySelector('#app-grid');
const filters = document.querySelector('#filters');
const status = document.querySelector('#status');
const dialog = document.querySelector('#app-dialog');
const english = document.documentElement.lang === 'en';
const copy = english ? {
  all: 'All', discover: 'Discover', discoverApp: name => `Discover ${name}`,
  count: n => `${n} app${n === 1 ? '' : 's'} displayed.`,
  screenGroup: 'Screenshots', screen: (name, i) => `${name}: screenshot ${i}`,
  play: 'View on Google Play ↗', unavailable: 'The catalogue is temporarily unavailable. Find the apps on Google Play.'
} : {
  all: 'Toutes', discover: 'Découvrir', discoverApp: name => `Découvrir ${name}`,
  count: n => `${n} application${n > 1 ? 's' : ''} affichée${n > 1 ? 's' : ''}.`,
  screenGroup: 'Captures d’écran', screen: (name, i) => `${name} : capture d’écran ${i}`,
  play: 'Voir sur Google Play ↗', unavailable: 'Le catalogue est momentanément indisponible. Retrouvez les applications sur Google Play.'
};
const prefix = english ? '../' : '';
document.querySelector('#year').textContent = new Date().getFullYear();
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
let apps = [], selected = copy.all;
function draw() {
  grid.replaceChildren();
  const visible = apps.filter(a => selected === copy.all || a.category === selected);
  status.textContent = copy.count(visible.length);
  for (const a of visible) {
    const card = el('article', 'card'), top = el('div', 'card-top'), img = el('img');
    img.src = prefix + a.icon; img.alt = ''; img.loading = 'lazy'; img.width = 72; img.height = 72;
    top.append(img, el('span', 'category', a.category));
    const actions = el('div', 'card-actions'), more = el('button', '', copy.discover);
    more.type = 'button'; more.setAttribute('aria-label', copy.discoverApp(a.name)); more.addEventListener('click', () => show(a));
    const play = el('a', '', 'Google Play ↗'); play.href = a.play; play.setAttribute('aria-label', `${a.name} — Google Play`);
    actions.append(more, play); card.append(top, el('h3', '', a.name), el('p', '', a.summary), actions); grid.append(card);
  }
}
function show(a) {
  const content = document.querySelector('#dialog-content'); content.replaceChildren();
  const head = el('div', 'detail-head'), img = el('img'); img.src = prefix + a.icon; img.alt = '';
  const title = el('h2', '', a.name); title.id = 'dialog-title';
  const meta = el('div'); meta.append(el('span', 'category', a.category), title); head.append(img, meta);
  const desc = el('p', 'detail-description', a.description || a.summary), shots = el('div', 'screens'); shots.setAttribute('aria-label', copy.screenGroup);
  a.screenshots.forEach((s, i) => { const image = el('img'); image.src = prefix + s; image.loading = 'lazy'; image.alt = copy.screen(a.name, i + 1); shots.append(image); });
  const link = el('a', 'button primary', copy.play); link.href = a.play; content.append(head, desc, shots, link); dialog.showModal();
}
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
fetch(prefix + 'data/' + (english ? 'apps.en.json' : 'apps.json')).then(r => { if (!r.ok) throw Error(); return r.json(); }).then(data => {
  apps = data;
  for (const cat of [copy.all, ...new Set(apps.map(a => a.category))]) {
    const b = el('button', '', cat); b.type = 'button'; b.setAttribute('aria-pressed', String(cat === selected));
    b.addEventListener('click', () => { selected = cat; filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); });
    filters.append(b);
  }
  draw();
}).catch(() => { grid.replaceChildren(el('p', '', copy.unavailable)); });
