import { projects } from '../data/projects.js';
import { lastUpdate, popularity, topProject, total } from '../domain/project-metrics.js';
import { art, projectAction, projectLinks, statsMarkup } from '../components/project-card.js';
import { dateLabel, esc, loc, number, t } from './format.js';
import { openProject } from '../components/project-modal.js';
import { grid, search } from './dom.js';
import { store } from './state.js';
function renderFeature() {
    const p = topProject();
    const [url, action] = projectAction(p);
    const el = document.getElementById('featureArt');
    if (el.dataset.icon !== p.icon) {
        el.innerHTML = art(p);
        el.dataset.icon = p.icon;
    }
    document.getElementById('featureCopy').innerHTML = `<span class="tag released">${t('mostPopular')}</span><h3>${esc(loc(p.name))}</h3><p>${esc(loc(p.desc))}</p><div class="meta"><span>${esc(p.version)}</span></div>${statsMarkup(p)}${projectLinks(p)}<div class="hero-actions"><a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">${action} ↗</a><button class="btn secondary" id="featureDetail">${t('details')}</button></div>`;
    document.getElementById('featureDetail').onclick = () => openProject(p.id);
}
function render() {
    const q = search.value.trim().toLowerCase();
    const sorters = {
        popular: popularity, recent: (a, b) => lastUpdate(b).localeCompare(lastUpdate(a)) || popularity(a, b), az: (a, b) => loc(a.name).localeCompare(loc(b.name))
    };
    const list = projects.filter(p => [p.id, loc(p.name), ...p.desc, ...p.category, p.version].join(' ').toLowerCase().includes(q)).sort(sorters[store.filter] || popularity);
    document.getElementById('projectCount').textContent = String(list.length).padStart(2, '0') + ' / ' + t('count');
    document.getElementById('filters').innerHTML = ['popular', 'recent', 'az'].map(f => `<button class="filter ${f === store.filter ? 'active' : ''}" data-filter="${f}" aria-pressed="${f === store.filter}">${t(f)}</button>`).join('');
    grid.innerHTML = list.length ? list.map(p => {
        const [url, action] = projectAction(p);
        return `<article class="project glass"><div class="project-visual" style="--cardGlow:${p.color}28"><span class="tag released">${t('released')}</span><span class="num">${String(projects.indexOf(p) + 1).padStart(2, '0')} / MS</span>${art(p)}</div><div class="project-body"><h3>${esc(loc(p.name))}</h3><p>${esc(loc(p.desc))}</p>${statsMarkup(p)}${projectLinks(p)}<div class="project-bottom"><span class="category">${esc(loc(p.category))}</span><a class="card-download" href="${esc(url)}" target="_blank" rel="noopener">${action} ↗</a><button class="detail-btn" data-project="${p.id}" aria-label="${esc(t('details') + ': ' + loc(p.name))}">↗</button></div></div></article>`;
    }).join('') : `<div class="empty glass">${t('empty')}</div>`;
    document.getElementById('totalDownloads').textContent = number(projects.reduce((n, p) => n + total(p), 0)) + (store.mrComplete ? '' : '+');
    document.getElementById('cfTotal').textContent = number(projects.reduce((n, p) => n + (p.downloads || 0), 0));
    document.getElementById('mrTotal').textContent = number(projects.reduce((n, p) => n + (p.mrDownloads || 0), 0)) + (store.mrComplete ? '' : '+');
    document.getElementById('statsDate').textContent = t(store.statsSource === 'api' ? 'synced' : 'snapshot') + ': ' + dateLabel(store.statsAsOf) + ' · ' + (store.mrComplete ? t('mrLive') : t('mrPartial'));
}
export { renderFeature, render };
