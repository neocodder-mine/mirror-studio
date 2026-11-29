import { $, D, article, mod } from './state.js';
import { L, esc, href, link, loc } from './format.js';
import { image, relicAttrs } from '../components/relic-image.js';
function renderSide() {
    const search = $('#search').value.trim().toLowerCase();
    let total = 0;
    $('#sideNav').innerHTML = D.mods.map(m => {
        const entries = D.articles.filter(a => a.mod === m.id && (!search || [m.name, ...a.title, ...a.desc, ...(a.summary || []), ...a.sections.flatMap(s => [...s.title, ...s.body]), ...(a.progression?.abilities.flatMap(a => [...a.name, ...a.description]) || [])].join(' ').toLowerCase().includes(search)));
        if (search && !entries.length) {
            return '';
        }
        total += entries.length;
        return `<div class="side-mod"><a href="${href(m.id)}" class="${m === mod && !article ? 'selected' : ''}">${image(m, 'tiny')}<span>${esc(m.name)}</span></a>${(m === mod || search || !mod) && entries.length ? `<div class="side-entries"><div class="subgroup">${m.id === 'reliquified' ? L('Relics', 'Реликвии') : L('Guides', 'Руководства')}</div>${entries.map(a => `<a href="${link(a)}" class="${a === article ? 'selected' : ''}" ${a === article ? 'aria-current="page"' : ''}>${a.icon ? `<img class="side-pixel" ${relicAttrs(a.icon)} alt="">` : ''}${esc(loc(a.title))}</a>`).join('')}</div>` : ''}</div>`;
    }).join('');
    if (search) {
        $('#sideNav').insertAdjacentHTML('afterbegin', `<div class="search-result-count">${L('Articles found', 'Найдено статей')}: ${total}</div>`);
    }
    if (search && !total) {
        $('#sideNav').innerHTML += `<p class="empty">${L('No results', 'Ничего не найдено')}</p>`;
    }
}
const crumbs = () => `<div class="crumb"><a href="wiki.html">Wiki</a>${mod ? `<span>/</span><a class="copyable" href="${href(mod.id)}">${esc(mod.name)}</a>` : ''}${article ? `<span>/</span>${esc(loc(article.title))}` : ''}</div>`;
export { renderSide, crumbs };
