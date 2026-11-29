import { safeUrl } from '../home/format.js';
import { store } from '../home/state.js';
import { renderTeam } from '../home/team.js';
import { projects } from '../data/projects.js';
import { render, renderFeature } from '../home/catalog.js';
import { renderModal } from '../components/project-modal.js';
const api = async (path) => {
    const r = await fetch('https://api.modrinth.com/' + path, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) {
        throw Error('Modrinth ' + r.status);
    }
    return r.json();
};
async function refreshMR() {
    try {
        const org = await api('v3/organization/mirrors');
        const id = encodeURIComponent(org.id || 'mirrors');
        const [ps, ms] = await Promise.allSettled([api('v3/organization/' + id + '/projects'), Array.isArray(org.members) ? Promise.resolve(org.members) : api('v3/organization/' + id + '/members').catch(() => api('v3/team/' + encodeURIComponent(org.team_id) + '/members'))]);
        if (ms.status === 'fulfilled' && Array.isArray(ms.value) && ms.value.length) {
            const next = ms.value.filter(x => x.user && x.accepted !== false).map(x => ({
                name: x.user.username, role: x.role || 'Member', avatar: safeUrl(x.user.avatar_url), url: 'https://modrinth.com/user/' + encodeURIComponent(x.user.id || x.user.username)
            }));
            if (next.length) {
                store.members = next;
                store.teamLive = true;
                store.teamIndex %= store.members.length;
                renderTeam();
            }
        }
        if (ps.status === 'fulfilled' && Array.isArray(ps.value)) {
            const approved = ps.value.filter(x => !x.status || ['approved', 'listed'].includes(x.status));
            const matched = new Set();
            for (const x of approved) {
                if (!Number.isSafeInteger(x.downloads) || x.downloads < 0 || !x.slug) {
                    continue;
                }
                const slug = x.slug.toLowerCase(), norm = v => String(v).toLowerCase().replace(/[^a-z0-9]/g, '');
                let p = projects.find(p => p.mrSlug === slug || norm(p.name) === norm(x.title) || p.id === 'backpacks' && ['justabackpack', 'ajustabackpack'].includes(norm(x.title)));
                if (!p) {
                    p = {
                        id: 'mr-' + x.id, cfId: null, downloads: 0, updated: null, name: x.title || x.slug, status: 'released', category: ['Mod', 'Мод'], version: (x.game_versions || []).slice(-3).join(' / '), color: '#99c7db', initials: (x.title || x.slug).slice(0, 2), desc: [x.description || '', x.description || ''], features: [[], []], url: 'https://modrinth.com/mod/' + encodeURIComponent(x.slug), icon: safeUrl(x.icon_url)
                    };
                    projects.push(p);
                }
                p.mrSlug = x.slug;
                p.mrDownloads = x.downloads;
                const dt = x.updated || x.date_modified;
                if (dt && Number.isFinite(Date.parse(dt))) {
                    p.mrUpdated = dt.slice(0, 10);
                }
                if (safeUrl(x.icon_url) && !p.icon?.endsWith('.gif')) {
                    p.icon = safeUrl(x.icon_url);
                }
                const links = x.link_urls || {};
                p.github = p.github || safeUrl(x.source_url || links.source?.url || links.source);
                p.discord = p.discord || safeUrl(x.discord_url || links.discord?.url || links.discord);
                matched.add(p.id);
            }
            store.mrComplete = true;
            for (const p of projects)
                if (!matched.has(p.id) && p.mrDownloads == null) {
                    p.mrDownloads = 0;
                }
        }
    }
    catch {
    }
    renderFeature();
    render();
    if (store.current) {
        renderModal();
    }
}
export { api, refreshMR };
