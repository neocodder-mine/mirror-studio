import { store } from './state.js';
const loc = x => Array.isArray(x) ? x[store.lang] : x, L = (en, ru) => store.lang ? ru : en, esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c])), href = (m, a) => 'wiki.html' + (m ? '?mod=' + encodeURIComponent(m) + (a ? '&article=' + encodeURIComponent(a) : '') : ''), link = a => href(a.mod, a.id), github = m => `<a class="button github" href="https://github.com/neocodder-mine/${m.repo}" target="_blank" rel="noopener">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .7a11.3 11.3 0 0 0-3.57 22c.57.1.77-.24.77-.54v-2.1c-3.15.69-3.82-1.34-3.82-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1.01 1.73 2.65 1.23 3.3.94.1-.73.39-1.23.71-1.51-2.51-.28-5.15-1.26-5.15-5.59 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.11 1.16a10.83 10.83 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.34-2.64 5.3-5.16 5.58.4.35.77 1.04.77 2.1v3.1c0 .3.2.64.78.53A11.3 11.3 0 0 0 12 .7Z"/>
            </svg>GitHub ↗</a>`;
const unit = s => s.unit === 's' ? L('s', 'с') : s.unit === 'blocks' ? L('blocks', 'бл.') : s.unit === 'HP' ? L('HP', 'ОЗ') : loc(s.unit);
const fmt = (s, v) => v + (unit(s) ? (unit(s) === '%' ? '' : ' ') + unit(s) : '');
export { loc, L, esc, href, link, github, unit, fmt };
