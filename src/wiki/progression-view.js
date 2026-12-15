import { cap } from '../domain/relic-math.ts';
import { L, esc, loc } from './format.js';
import { state, states } from './state.js';
function markers(p, multiplier = 1) {
    const end = cap(p, p.maxRank) * multiplier;
    return `<div class="rank-marks" aria-hidden="true"><span class="rank-zero">0</span>${Array.from({ length: p.maxRank + 1 }, (_, i) => `<span class="rank-mark ${p.maxRank > 5 && i % 2 ? 'minor' : ''}" style="left:${cap(p, i) * multiplier / end * 100}%"><i></i><b>${L('Rank', 'Ранг')} ${i}</b><em>${cap(p, i) * multiplier}</em></span>`).join('')}</div>`;
}
function progression(p) {
    const max = cap(p, p.maxRank), n = p.abilities.length;
    return `<section id="progression" class="article-block relic-progression glass">
        <div class="progress-top">
        <div><span class="eyebrow">RELIC / PROGRESSION</span>
        <h2>${L('Progression', 'Прогрессия')}</h2></div><div class="metric-group"><div class="metric"><small>${L('Max relic level', 'Макс. ур. реликвии')}</small><strong>${max * n}</strong></div><div class="metric"><small>${L('Max rank', 'Макс. ранг')}</small><strong>${p.maxRank}</strong>
            </div>
            </div>
            </div>
            <div class="global-track">
            <div class="global-fill" id="globalFill">
            </div>${markers(p, n)}</div><div class="global-controls"><label for="rank">${L('Preview rank', 'Выбранный ранг')} <output id="rankOut">0 / ${p.maxRank}</output></label><input type="range" id="rank" min="0" max="${p.maxRank}" value="${state.rank}" step="1"><small id="rankCap"></small></div></section>`;
}
function loot(a) {
    let s = a.sections.find(s => s.title[0] === 'Where to find');
    return `<section id="loot" class="article-block loot-block"><h2>${L('Loot', 'Добыча')}</h2>${a.loot ? `<div class="loot-head"><span class="loot-dot"></span><strong>${esc(loc(a.loot))}</strong>${a.lootChance ? `<span class="loot-chance">${esc(a.lootChance)}</span>` : ''}</div>${s ? `<details class="loot-details"><summary>${a.lootChance ? L('Exact loot tables', 'Таблицы добычи') : L('Loot rules', 'Правила добычи')}</summary>${loc(s.body)}</details>` : ''}` : `<p>${L('A survival loot table is not specified in the current source.', 'В текущем коде таблица добычи для выживания не задана.')}</p>`}</section>`;
}
function abilityCard(a, i, p) {
    let s = states[i];
    return `<section class="ability-card glass" data-ability-card="${i}" id="ability-${i}">
            <div class="ability-visual">
            <div class="constellation-card">
            <canvas class="constellation-canvas" width="176" height="248" aria-label="${L('Animated five-star research constellation', 'Анимированное созвездие исследования из пяти звёзд')}" role="img"></canvas></div><div class="quality-stars" aria-hidden="true" data-stars="${i}"></div><div class="quality-output" data-quality-text="${i}"></div><input class="quality-slider" aria-label="${L('Initial quality', 'Начальное качество')} — ${esc(loc(a.name))}" data-quality="${i}" type="range" min="0" max="10" step="1" value="${s.quality}"></div><div class="ability-copy"><div class="ability-heading"><h3>${esc(loc(a.name))}</h3><span class="level-pill" data-level-pill="${i}"></span></div>${a.requiredLevel ? `<div class="unlock-note">${L('Unlocks at relic level', 'Открывается на уровне реликвии')} ${a.requiredLevel}</div>` : ''}<div class="level-label"><label for="ability-level-${i}">${L('Ability level', 'Уровень способности')}</label><output data-level-output="${i}"></output></div><div class="ability-track"><div class="ability-fill" data-fill="${i}"></div><input id="ability-level-${i}" data-level="${i}" type="range" min="0" max="${cap(p, p.maxRank)}" step="1" value="${s.level}">${markers(p)}</div>${a.modes ? `<div class="mode-switch">${a.modes.map((m, j) => `<button class="button small" data-mode="${j}" data-index="${i}" aria-pressed="${j === s.mode}">${esc(loc(m.name))}</button>`).join('')}</div>` : ''}<p class="ability-description" data-description="${i}"></p><div class="ability-stats" data-stats="${i}"></div>${a.modifiers.length ? `<h4 class="ability-subtitle">${L('Rank modifiers', 'Модификаторы ранга')}</h4><div class="rankmods" data-rankmods="${i}"></div>` : ''}${a.experience ? `<h4 class="ability-subtitle">${L('Experience', 'Опыт')}</h4><div class="experience-row">${esc(loc(a.experience))}</div>` : ''}<details class="curve"><summary>${L('Stat progression chart', 'График изменения параметра')}</summary><div class="curve-choice"><label>${L('Parameter', 'Параметр')} <select data-chart-stat="${i}">${a.stats.map((st, j) => `<option value="${j}" ${j === s.stat ? 'selected' : ''}>${esc(loc(st.label))}</option>`).join('')}</select></label></div><div class="chart-wrap" data-chart="${i}"></div></details></div></section>`;
}
export { markers, progression, loot, abilityCard };
