import '../components/header.js';
import { store } from './state.js';
import { t } from './format.js';
import { grid, overlay, search } from './dom.js';
import { render, renderFeature } from './catalog.js';
import { closeProject, openProject, renderModal } from '../components/project-modal.js';
import { bindTeam, renderTeam } from './team.js';
import { lens } from '../components/glass-lens.js';
import { refreshStats } from '../services/statistics.js';
import { bindHomeMotion } from './motion.js';
function applyLanguage() {
    document.documentElement.lang = store.language;
    document.querySelectorAll('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
    document.getElementById('lang').textContent = store.language === 'en' ? 'RU' : 'EN';
    search.placeholder = t('search') + '…';
    document.getElementById('motion').textContent = t(store.motionOff ? 'motionOff' : 'motion');
    renderFeature();
    render();
    if (store.current) {
        renderModal();
    }
    renderTeam();
}
function applyMotion() {
    document.body.classList.toggle('motion-off', store.motionOff);
    document.getElementById('motion').setAttribute('aria-pressed', String(store.motionOff));
    document.getElementById('motion').textContent = t(store.motionOff ? 'motionOff' : 'motion');
}
document.getElementById('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b) {
        return;
    }
    store.filter = b.dataset.filter;
    render();
    document.querySelector(`[data-filter="${store.filter}"]`)?.focus();
});
grid.addEventListener('click', e => {
    const b = e.target.closest('[data-project]');
    if (b) {
        openProject(b.dataset.project);
    }
});
search.addEventListener('input', render);
document.getElementById('close').onclick = closeProject;
overlay.addEventListener('click', e => {
    if (e.target === overlay) {
        closeProject();
    }
});
document.addEventListener('keydown', e => {
    if (!store.current) {
        return;
    }
    if (e.key === 'Escape') {
        closeProject();
    }
    if (e.key === 'Tab') {
        const a = [...overlay.querySelectorAll('button,a[href]')];
        if (e.shiftKey && document.activeElement === a[0]) {
            e.preventDefault();
            a.at(-1).focus();
        }
        else if (!e.shiftKey && document.activeElement === a.at(-1)) {
            e.preventDefault();
            a[0].focus();
        }
    }
});
document.getElementById('lang').onclick = () => {
    store.language = store.language === 'en' ? 'ru' : 'en';
    try {
        localStorage.setItem('mirror-language', store.language);
    }
    catch {
    }
    applyLanguage();
};
document.getElementById('motion').onclick = () => {
    store.motionOff = !store.motionOff;
    try {
        localStorage.setItem('mirror-motion', store.motionOff ? 'off' : 'on');
    }
    catch {
    }
    applyMotion();
};
const menu = document.getElementById('menu'), mobileLinks = document.getElementById('mobileLinks');
menu.onclick = () => {
    const open = mobileLinks.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
};
mobileLinks.addEventListener('click', () => {
    mobileLinks.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
});
document.querySelectorAll('.navlinks a').forEach(a => a.addEventListener('click', () => {
    document.querySelectorAll('.navlinks a').forEach(x => x.classList.toggle('active', x === a));
}));
function refreshGlass() {
    if (!CSS.supports('backdrop-filter', 'url(#glass-nav)')) {
        return;
    }
    lens(document.querySelector('.nav'), 'map-nav');
    lens(document.querySelector('.hero-chip'), 'map-chip');
}
if (/Chrome|Chromium|Edg\//.test(navigator.userAgent) && !/(iPhone|iPad)/.test(navigator.userAgent)) {
    const ro = new ResizeObserver(refreshGlass);
    ro.observe(document.querySelector('.nav'));
    ro.observe(document.querySelector('.hero-chip'));
    refreshGlass();
}
bindTeam();
applyLanguage();
applyMotion();
document.getElementById('refreshStats').addEventListener('click', refreshStats);
refreshStats();
setInterval(() => {
    if (!document.hidden) {
        refreshStats();
    }
}, 300000);
const copySelector = '.project-body h3,#featureCopy h3,#modalTitle,.project-links a,.card-download,#featureCopy a,.modal-action a,input,textarea,[contenteditable="true"]';
document.addEventListener('copy', e => {
    const el = document.activeElement;
    if (el?.matches('input,textarea,[contenteditable="true"]')) {
        return;
    }
    const sel = getSelection();
    if (!sel || sel.isCollapsed) {
        return;
    }
    const allowed = n => (n?.nodeType === 1 ? n : n?.parentElement)?.closest(copySelector);
    if (!allowed(sel.anchorNode) || allowed(sel.anchorNode) !== allowed(sel.focusNode)) {
        e.preventDefault();
    }
});
bindHomeMotion();
