import { store } from '../home/state.js';
import { art, projectAction, projectLinks, statsMarkup } from './project-card.js';
import { esc, loc, t } from '../home/format.js';
import { projects } from '../data/projects.js';
import { overlay } from '../home/dom.js';
function renderModal() {
    if (!store.current) {
        return;
    }
    const p = store.current;
    const [url, action] = projectAction(p);
    document.getElementById('modalVisual').style.background = `radial-gradient(ellipse at 50% 45%,${p.color}44,#141719 75%)`;
    document.getElementById('modalVisual').innerHTML = art(p);
    document.getElementById('modalCopy').innerHTML = `<span class="tag ${p.status}">${t(p.status)}</span><h2 id="modalTitle">${esc(loc(p.name))}</h2><div class="meta"><span>${esc(loc(p.category))}</span>${p.version ? `<span>${esc(p.version)}</span>` : ''}</div><p>${esc(loc(p.desc))}</p>${statsMarkup(p)}${projectLinks(p)}<strong>${t('highlights')}</strong><ul>${loc(p.features).map(s => `<li>${esc(s)}</li>`).join('')}</ul><div class="modal-action">${url ? `<a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">${action} ↗</a>` : `<span class="modal-note">${t('noLink')}</span>`}</div><p class="modal-note">${p.icon ? t('officialArt') : t('art')}</p>`;
}
function openProject(id) {
    store.current = projects.find(p => p.id === id);
    if (!store.current) {
        return;
    }
    store.lastFocus = document.activeElement;
    renderModal();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('close').focus();
}
function closeProject() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    store.current = null;
    store.lastFocus?.focus();
}
export { renderModal, openProject, closeProject };
