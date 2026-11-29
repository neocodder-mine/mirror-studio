import { store } from './state.js';
import { esc, loc, safeUrl, t } from './format.js';
const stage = document.getElementById('orbitStage'), info = document.getElementById('teamInfo'), panel = document.getElementById('teamPanel');
function renderTeam() {
    if (!store.members.length) {
        return;
    }
    const n = store.members.length;
    store.teamIndex = (store.teamIndex + n) % n;
    const m = store.members[store.teamIndex];
    if (stage.children.length !== n || stage.dataset.signature !== JSON.stringify(store.members)) {
        stage.dataset.signature = JSON.stringify(store.members);
        stage.innerHTML = store.members.map((v, i) => `<button class="orbit-person" data-index="${i}" aria-label="${esc(v.name)}"><span>${esc(v.name.slice(0, 2).toUpperCase())}</span>${safeUrl(v.avatar) ? `<img src="${esc(safeUrl(v.avatar))}" alt="" onerror="this.hidden=true">` : ''}</button>`).join('');
    }
    [...stage.children].forEach((el, i) => {
        const d = (i - store.teamIndex + n) % n, angle = 2 * Math.PI * d / n, depth = Math.cos(angle);
        el.style.setProperty('--x', Math.sin(angle) * 42 + '%');
        el.style.setProperty('--y', (-depth * 23) + 'px');
        el.style.setProperty('--scale', String(.66 + .34 * (depth + 1) / 2));
        el.style.zIndex = String(Math.round(100 + depth * 50));
        el.style.opacity = String(.48 + .52 * (depth + 1) / 2);
        el.classList.toggle('selected', i === store.teamIndex);
        el.setAttribute('aria-pressed', String(i === store.teamIndex));
    });
    info.innerHTML = `<span class="eyebrow">${String(store.teamIndex + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span><h3>${esc(m.name)}</h3><p>${esc(loc(m.role))}</p><a href="${esc(safeUrl(m.url))}" target="_blank" rel="noopener">${store.language === 'ru' ? 'Профиль' : 'Profile'} ↗</a>`;
    document.getElementById('teamDots').innerHTML = store.members.map((v, i) => `<button data-index="${i}" class="orbit-dot ${i === store.teamIndex ? 'selected' : ''}" aria-label="${esc(v.name)}" aria-pressed="${i === store.teamIndex}"></button>`).join('');
    document.getElementById('teamSource').textContent = t(store.teamLive ? 'teamLive' : 'teamFallback');
    document.getElementById('teamPrev').setAttribute('aria-label', t('prev'));
    document.getElementById('teamNext').setAttribute('aria-label', t('next'));
    document.getElementById('teamPause').setAttribute('aria-label', t(store.teamPaused ? 'play' : 'pause'));
    document.getElementById('teamPause').textContent = store.teamPaused ? '▶' : 'Ⅱ';
}
function stepTeam(n) {
    store.teamIndex = (store.teamIndex + n + store.members.length) % store.members.length;
    renderTeam();
}
function bindTeam() {
    for (const el of [stage, document.getElementById('teamDots')])
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-index]');
            if (b) {
                store.teamIndex = Number(b.dataset.index);
                renderTeam();
            }
        });
    document.getElementById('teamPrev').onclick = () => stepTeam(-1);
    document.getElementById('teamNext').onclick = () => stepTeam(1);
    document.getElementById('teamPause').onclick = () => {
        store.teamPaused = !store.teamPaused;
        renderTeam();
    };
    panel.addEventListener('pointerenter', () => store.teamHover = true);
    panel.addEventListener('pointerleave', () => store.teamHover = false);
    panel.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            stepTeam(e.key === 'ArrowRight' ? 1 : -1);
        }
    });
    setInterval(() => {
        if (!store.teamPaused && !store.teamHover && !panel.contains(document.activeElement) && !store.motionOff && !matchMedia('(prefers-reduced-motion: reduce)').matches && !document.hidden) {
            stepTeam(1);
        }
    }, 4500);
}
export { stage, info, panel, renderTeam, stepTeam, bindTeam };
