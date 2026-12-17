import { dateLabel, t } from '../home/format.js';
import { store } from '../home/state.js';
import { projects } from '../data/projects.js';
import { render, renderFeature } from '../home/catalog.js';
import { renderModal } from '../components/project-modal.js';
async function refreshCF() {
    const b = document.getElementById('refreshStats');
    if (b.disabled) {
        return;
    }
    b.disabled = true;
    b.textContent = t('refreshing');
    try {
        if (location.protocol === 'file:') {
            throw Error('Local file');
        }
        const r = await fetch('./stats.json', {
            cache: 'no-store', signal: AbortSignal.timeout(8000)
        });
        if (!r.ok) {
            throw Error('HTTP');
        }
        const data = await r.json();
        if (!data.asOf || !Number.isFinite(Date.parse(data.asOf)) || Date.parse(data.asOf) < Date.parse(store.statsAsOf)) {
            throw Error('Invalid date');
        }
        const next = projects.map(p => {
            if (!p.cfId) {
                return {
                    p, v: null
                };
            }
            const v = data.mods?.[p.cfId];
            const validDownloads = (Number.isSafeInteger(v?.downloads) && v.downloads >= 0)
                || (data.source === 'snapshot' && v?.downloads === null);
            if (!validDownloads || typeof v.updated !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v.updated) || !Number.isFinite(Date.parse(v.updated))) {
                throw Error('Invalid stats');
            }
            return {
                p, v
            };
        });
        for (const { p, v } of next) {
            if (!v) {
                continue;
            }
            if (v.downloads !== null) {
                p.downloads = v.downloads;
                p.updated = v.updated;
            }
            if (typeof v.icon === 'string' && /^https:\/\/media\.forgecdn\.net\//.test(v.icon) && (!p.icon.endsWith('.gif') || /\.gif(?:\?|$)/i.test(v.icon))) {
                p.icon = v.icon;
            }
        }
        store.statsAsOf = data.asOf;
        store.statsSource = data.source === 'api' ? 'api' : 'snapshot';
        renderFeature();
        render();
        if (store.current) {
            renderModal();
        }
    }
    catch (e) {
        document.getElementById('statsDate').textContent = t('refreshError') + ' · ' + dateLabel(store.statsAsOf);
    }
    finally {
        b.disabled = false;
        b.textContent = t('refresh');
    }
}
export { refreshCF };
