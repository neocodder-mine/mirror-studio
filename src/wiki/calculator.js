import { $, state, states } from './state.js';
import { cap, statValue } from '../domain/relic-math.ts';
import { L, esc, fmt, loc } from './format.js';
function drawChart(a, i, p) {
    const st = states[i], max = cap(p, state.rank), end = cap(p, p.maxRank), s = a.stats[st.stat];
    const val = (l, q) => statValue(s, l, q, end), vs = Array.from({ length: end + 1 }, (_, l) => val(l, st.quality)), lo = Array.from({ length: end + 1 }, (_, l) => val(l, 0)), hi = Array.from({ length: end + 1 }, (_, l) => val(l, 10));
    let mn = Math.min(...lo, ...hi), mx = Math.max(...lo, ...hi), X = l => 40 + l / end * 280, Y = v => 18 + (mx - v) / (mx - mn || 1) * 100, points = a => a.map((v, l) => `${X(l)},${Y(v)}`).join(' ');
    const tickPrecision = Math.min(s.decimals ?? 0, 2);
    const tickLabel = value => Number(value.toFixed(tickPrecision));
    $(`[data-chart="${i}"]`).innerHTML = `<svg viewBox="0 0 340 148" role="img" aria-label="${esc(loc(s.label))}">${[0, .25, .5, .75, 1].map(n => `<line x1="40" x2="320" y1="${18 + n * 100}" y2="${18 + n * 100}" stroke="#ffffff13"/><text x="32" y="${21 + n * 100}" text-anchor="end" fill="#bca7ac" font-size="9">${tickLabel(mx - n * (mx - mn))}</text>`).join('')}<polygon points="${points(hi)} ${lo.map((v, l) => `${X(l)},${Y(v)}`).reverse().join(' ')}" fill="#d62b2d27"/><rect x="${X(max)}" y="18" width="${320 - X(max)}" height="100" fill="#0006"/><polyline points="${points(vs)}" fill="none" stroke="#f06a6c" stroke-width="2.2"/><line x1="${X(st.level)}" x2="${X(st.level)}" y1="18" y2="118" stroke="#fff8" stroke-dasharray="3 3"/><circle cx="${X(st.level)}" cy="${Y(vs[st.level])}" r="4.5" fill="#fff" stroke="#f06a6c" stroke-width="2"/><text x="40" y="137" fill="#bca7ac" font-size="10">0</text><text x="320" y="137" text-anchor="end" fill="#bca7ac" font-size="10">${end}</text></svg><small>${L('Ability level · shaded: above selected rank', 'Уровень способности · затемнение: выше выбранного ранга')}</small>`;
}
function updateAbility(a, i, p) {
    let s = states[i], max = cap(p, state.rank), end = cap(p, p.maxRank);
    s.level = Math.min(max, s.level);
    if (a.modes && a.modes[s.mode].rank > state.rank) {
        s.mode = 0;
    }
    const vals = a.stats.map(st => fmt(st, statValue(st, s.level, s.quality, end)));
    const input = $(`[data-level="${i}"]`);
    input.max = end;
    input.value = s.level;
    input.style.setProperty('--range-width', '100%');
    $(`[data-level-output="${i}"]`).textContent = `${s.level} / ${end}`;
    $(`[data-level-pill="${i}"]`).textContent = `${L('Level', 'Уровень')} ${s.level}`;
    $(`[data-fill="${i}"]`).style.width = 100 * s.level / end + '%';
    const quality = $(`[data-quality="${i}"]`);
    quality.value = s.quality;
    let stars = $(`[data-stars="${i}"]`);
    stars.innerHTML = Array.from({ length: 5 }, (_, j) => `<span class="quality-star"><span style="width:${Math.max(0, Math.min(100, (s.quality - j * 2) * 50))}%">★</span>★</span>`).join('');
    $(`[data-quality-text="${i}"]`).textContent = `${s.quality / 2} / 5 ${L('stars', 'звёзд')}`;
    let desc = loc(a.modes ? a.modes[s.mode].description : a.description);
    $(`[data-description="${i}"]`).innerHTML = esc(desc).replace(/\{(\d+)\}/g, (_, n) => `<strong class="inline-value">${esc(vals[+n])}</strong>`);
    $(`[data-stats="${i}"]`).innerHTML = a.stats.map((st, j) => `<span class="param-chip"><small>${esc(loc(st.label))}</small><b>${esc(vals[j])}</b></span>`).join('');
    const mods = $(`[data-rankmods="${i}"]`);
    if (mods) {
        mods.innerHTML = a.modifiers.map(m => `<div class="rankmod ${state.rank >= m.rank ? 'on' : ''}"><strong>${state.rank >= m.rank ? '✓ ' : ''}${L('Rank', 'Ранг')} ${m.rank}</strong><span>${esc(loc(m.text))}</span></div>`).join('');
    }
    document.querySelectorAll(`[data-index="${i}"][data-mode]`).forEach(b => {
        const j = +b.dataset.mode;
        b.disabled = a.modes[j].rank > state.rank;
        b.setAttribute('aria-pressed', String(j === s.mode));
        b.title = b.disabled ? `${L('Rank', 'Ранг')} ${a.modes[j].rank}` : '';
    });
    drawChart(a, i, p);
}
function updateRank(p) {
    let max = cap(p, state.rank), end = cap(p, p.maxRank);
    $('#rank').value = state.rank;
    $('#rankOut').textContent = `${state.rank} / ${p.maxRank}`;
    $('#rankCap').textContent = `${L('Ability cap', 'Лимит способности')}: ${max} / ${end} · ${L('Relic cap', 'Лимит реликвии')}: ${max * p.abilities.length}`;
    $('#globalFill').style.width = 100 * max / end + '%';
    p.abilities.forEach((a, i) => updateAbility(a, i, p));
}
export { drawChart, updateAbility, updateRank };
