import { D, article, mod } from './state.js';
import { crumbs } from './navigation.js';
import { image } from '../components/relic-image.js';
import { L, esc, github, link, loc } from './format.js';
import { abilityCard, loot, progression } from './progression-view.js';
function renderArticle() {
    let a = article, p = a.progression, entries = D.articles.filter(x => x.mod === mod.id), idx = entries.indexOf(a);
    return `${crumbs()}<div class="hero-doc glass ${p ? 'relic-hero' : ''}" ${p ? `style="--item:${a.accent}"` : ''}><div class="header-row">${a.icon ? image(a, 'large', true) : image(mod, 'large')}<div><span class="eyebrow">${esc(mod.name)} / ${p ? 'RELIC' : 'GUIDE'}</span><h1>${esc(loc(a.title))}</h1><p>${esc(loc(a.summary || a.desc))}</p>${p ? `<small>${esc(loc(a.desc))}</small>` : ''}<div class="repo-link">${github(mod)}</div></div></div></div>${p ? `${progression(p)}${loot(a)}<div class="section-head" id="abilities"><h2>${L('Abilities', 'Способности')}</h2><small>${p.abilities.length} / ${L('ABILITIES', 'СПОСОБНОСТИ')}</small></div><div class="abilities-list">${p.abilities.map((b, i) => abilityCard(b, i, p)).join('')}</div>` : a.sections.map((s, i) => `<section class="article-block" id="section-${i}"><h2>${esc(loc(s.title))}</h2>${loc(s.body)}</section>`).join('')}<div class="pagination">${idx > 0 ? `<a href="${link(entries[idx - 1])}">← ${esc(loc(entries[idx - 1].title))}</a>` : '<span></span>'}${idx < entries.length - 1 ? `<a href="${link(entries[idx + 1])}">${esc(loc(entries[idx + 1].title))} →</a>` : ''}</div>`;
}
export { renderArticle };
