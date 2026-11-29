import { lens } from '../components/glass-lens.js';
import '../components/header.js';
import { $, article, mod, reduced, relic, state, states, store } from './state.js';
import { L, esc, loc } from './format.js';
import { renderSide } from './navigation.js';
import { renderArticle } from './article.js';
import { catalog, home } from './catalog.js';
import { drawChart, updateAbility, updateRank } from './calculator.js';
import { bindWikiMotion, nav, prepareMotion, resetTilt, schedule } from './motion.js';
import { cap } from '../domain/relic-math.ts';
import { syncRelicMotion } from '../components/relic-image.js';
import { loadConstellation } from '../components/constellation.js';
'use strict';
function render() {
    document.documentElement.lang = store.lang ? 'ru' : 'en';
    $('#lang').textContent = store.lang ? 'EN' : 'RU';
    const labels = {
        home: L('Home', 'Главная'), projects: L('Projects', 'Проекты'), team: L('Team', 'Команда'), documentation: L('Documentation', 'Документация'), about: L('About', 'О студии')
    };
    document.querySelectorAll('.nav-shell [data-i]').forEach(el => el.textContent = labels[el.dataset.i]);
    $('#sideLabel').textContent = L('KNOWLEDGE BASE', 'БАЗА ЗНАНИЙ');
    $('#search').placeholder = L('Search documentation', 'Поиск документации');
    $('#search').setAttribute('aria-label', $('#search').placeholder);
    renderSide();
    $('#content').innerHTML = article ? renderArticle() : mod ? catalog() : home();
    document.title = (article ? loc(article.title) : mod ? mod.name : L('Documentation', 'Документация')) + ' — Mirror Studio';
    const anchors = article ? (relic ? [['progression', L('Progression', 'Прогрессия')], ['loot', L('Loot', 'Добыча')], ['abilities', L('Abilities', 'Способности')], ...relic.abilities.map((a, i) => ['ability-' + i, loc(a.name)])] : article.sections.map((s, i) => ['section-' + i, loc(s.title)])) : [];
    $('#toc').innerHTML = article ? `<span class="eyebrow">${L('ON THIS PAGE', 'НА ЭТОЙ СТРАНИЦЕ')}</span>` + anchors.map(([id, title]) => `<a href="#${id}">${esc(title)}</a>`).join('') : '';
    if (relic) {
        updateRank(relic);
    }
    prepareMotion();
}
$('#content').addEventListener('input', e => {
    if (!relic) {
        return;
    }
    let t = e.target;
    if (t.id === 'rank') {
        state.rank = +t.value;
        updateRank(relic);
    }
    else if (t.dataset.level !== undefined) {
        let i = +t.dataset.level;
        states[i].level = +t.value;
        const needed = Array.from({ length: relic.maxRank + 1 }, (_, r) => r).find(r => cap(relic, r) >= states[i].level);
        if (needed > state.rank) {
            state.rank = needed;
            updateRank(relic);
        }
        else
            updateAbility(relic.abilities[i], i, relic);
    }
    else if (t.dataset.quality !== undefined) {
        let i = +t.dataset.quality;
        states[i].quality = +t.value;
        updateAbility(relic.abilities[i], i, relic);
    }
    else if (t.dataset.chartStat !== undefined) {
        let i = +t.dataset.chartStat;
        states[i].stat = +t.value;
        drawChart(relic.abilities[i], i, relic);
    }
});
$('#content').addEventListener('click', e => {
    let b = e.target.closest('[data-mode]');
    if (!b || !relic) {
        return;
    }
    let i = +b.dataset.index;
    states[i].mode = +b.dataset.mode;
    updateAbility(relic.abilities[i], i, relic);
});
$('#lang').addEventListener('click', () => {
    store.lang = 1 - store.lang;
    try {
        localStorage.setItem('mirror-language', store.lang ? 'ru' : 'en');
    }
    catch {
    }
    render();
});
$('#search').addEventListener('input', () => {
    renderSide();
    syncRelicMotion();
});
$('#sideToggle').addEventListener('click', () => {
    const show = $('.sidebar').classList.toggle('expanded');
    $('#sideToggle').setAttribute('aria-expanded', String(show));
});
$('#motionWiki').addEventListener('click', () => {
    resetTilt();
    store.motionOff = !store.motionOff;
    try {
        localStorage.setItem('mirror-motion', store.motionOff ? 'off' : 'on');
    }
    catch {
    }
    prepareMotion();
});
reduced.addEventListener('change', prepareMotion);
const menu = $('#menu'), mobileLinks = $('#mobileLinks');
menu.onclick = () => menu.setAttribute('aria-expanded', String(mobileLinks.classList.toggle('open')));
mobileLinks.addEventListener('click', () => {
    mobileLinks.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
});

if (/Chrome|Chromium|Edg\//.test(navigator.userAgent) && CSS.supports('backdrop-filter', 'url(#glass-nav)')) {
    let refresh = () => lens(nav, 'map-nav');
    new ResizeObserver(refresh).observe(nav);
    refresh();
}
bindWikiMotion();
loadConstellation();
render();
schedule();
