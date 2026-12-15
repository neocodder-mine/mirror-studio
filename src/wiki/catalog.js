import { L, esc, github, href, link, loc } from './format.js';
import { image } from '../components/relic-image.js';
import { crumbs } from './navigation.js';
import { D, mod } from './state.js';
function card(a) {
    const pixel = !!a.icon;
    return `<a class="doc-card ${pixel ? 'relic-row' : ''}" href="${link(a)}" ${pixel ? `style="--item:${a.accent}"` : ''}>${pixel ? image(a, '', true) : '<span class="mod-icon" aria-hidden="true">↳</span>'}<div class="card-text"><h3>${esc(loc(a.title))}</h3>${pixel ? '<div class="item-rule"></div>' : ''}<p>${esc(loc(a.summary || a.desc))}</p>${pixel ? `<small>${a.progression.abilities.length} ${L(a.progression.abilities.length === 1 ? 'ability' : 'abilities', 'способн.')} · ${L('Max rank', 'Макс. ранг')} ${a.progression.maxRank}</small>` : ''}</div><span class="arrow">↗</span></a>`;
}
function home() {
    return `${crumbs()}<div class="hero-doc glass"><div class="eyebrow">MIRROR / KNOWLEDGE BASE</div><h1>${L('Documentation.', 'Документация.')}</h1><p>${L('Explore every project, learn its mechanics and make it your own.', 'Изучайте проекты, их механики и возможности настройки.')}</p></div><div class="section-head"><h2>${L('Choose a project', 'Выберите проект')}</h2><small>${String(D.mods.length).padStart(2, '0')} / PROJECTS</small></div><div class="grid">${D.mods.map(m => `<a class="doc-card" href="${href(m.id)}">${image(m)}<div><h3 class="copyable">${esc(m.name)}</h3><p>${esc(loc(m.desc))}</p><small>${esc(m.version)}</small></div><span class="arrow">↗</span></a>`).join('')}</div>`;
}
function catalog() {
    let entries = D.articles.filter(a => a.mod === mod.id);
    return `${crumbs()}<div class="hero-doc glass"><div class="header-row">${image(mod, 'large')}<div><span class="eyebrow">${esc(mod.version)}</span><h1 class="copyable">${esc(mod.name)}</h1><p>${esc(loc(mod.desc))}</p>${github(mod)}</div></div></div><div class="section-head"><h2>${mod.kind === 'relic' ? L('Relics', 'Реликвии') : L('Guides', 'Руководства')}</h2><small>${String(entries.length).padStart(2, '0')} / ${mod.kind === 'relic' ? 'RELICS' : 'ARTICLES'}</small></div><div class="grid ${mod.kind === 'relic' ? 'relic-list' : ''}">${entries.map(card).join('')}</div>`;
}
export { card, home, catalog };
