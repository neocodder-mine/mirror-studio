import { wikiData } from '../data/wiki.js';
const store = {
    lang: 0,
    motionOff: false
};
const D = wikiData, $ = s => document.querySelector(s), q = new URLSearchParams(location.search), mod = D.mods.find(m => m.id === q.get('mod')), article = mod && D.articles.find(a => a.mod === mod.id && a.id === q.get('article'));
try {
    store.lang = localStorage.getItem('mirror-language') === 'ru' ? 1 : 0;
    store.motionOff = localStorage.getItem('mirror-motion') === 'off';
}
catch {
}
;
const relic = article?.progression, states = relic ? relic.abilities.map(() => ({
    level: 0, quality: 10, mode: 0, stat: 0
})) : [], state = { rank: 0 };
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const enabled = () => !store.motionOff && !reduced.matches;
export { D, $, q, mod, article, relic, states, state, reduced, enabled, store };
