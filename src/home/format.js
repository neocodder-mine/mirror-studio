import { store } from './state.js';
import { en, ru } from '../locales/home.js';
const t = k => (store.language === 'ru' ? ru : en)[k] || k;
const loc = v => Array.isArray(v) ? v[store.language === 'ru' ? 1 : 0] : v;
const esc = v => String(v).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const number = n => new Intl.NumberFormat(store.language === 'ru' ? 'ru-RU' : 'en-US').format(n);
const dateLabel = d => !d ? '—' : new Intl.DateTimeFormat(store.language === 'ru' ? 'ru-RU' : 'en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
}).format(new Date(d));
const safeUrl = v => {
    try {
        const u = new URL(v);
        return u.protocol === 'https:' ? u.href : '';
    }
    catch {
        return '';
    }
};
export { t, loc, esc, number, dateLabel, safeUrl };
