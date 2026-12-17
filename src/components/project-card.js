import { dateLabel, esc, loc, number, t } from '../home/format.js';
import { lastUpdate, total } from '../domain/project-metrics.js';
function art(p) {
    return `<div class="official-art"><div class="icon-halo" style="--icon-glow:${p.color}"></div><div class="mod-icon"><span aria-hidden="true">${p.initials}</span><img src="${esc(p.icon)}" alt="${esc(loc(p.name))}" onerror="this.hidden=true"></div><span class="art-label">ORIGINAL / ARTWORK</span></div>`;
}
const dlIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>';
const calIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/></svg>';
function statsMarkup(p) {
    const cfDownloads = p.cfId ? p.downloads : null;
    const hasDownloads = cfDownloads != null || (p.mrSlug && p.mrDownloads != null);
    const isPartial = (p.cfId && cfDownloads == null) || p.mrDownloads == null;
    const downloads = hasDownloads ? number(total(p)) + (isPartial ? '+' : '') : '—';
    return `<div class="mod-stats"><div class="stat-pill">${dlIcon}<div><strong>${downloads}</strong><small>${t('downloads')}</small></div></div><div class="stat-pill">${calIcon}<div><strong><time datetime="${esc(lastUpdate(p))}">${dateLabel(lastUpdate(p))}</time></strong><small>${t('updated')}</small></div></div></div><div class="platform-mini"><span>CF ${cfDownloads == null ? '—' : number(cfDownloads)}</span><span>MR ${p.mrDownloads == null ? '—' : number(p.mrDownloads)}</span></div>`;
}
function projectAction(p) {
    const download = p.url || (p.mrSlug && 'https://modrinth.com/mod/' + encodeURIComponent(p.mrSlug));
    return [download || p.github, t(download ? 'download' : 'sourceCode')];
}
function projectLinks(p) {
    return `<div class="project-links">${p.documentation ? `<a class="wiki-link" href="wiki.html?mod=${encodeURIComponent(p.id)}">${t('documentation')} <span>↗</span></a>` : ''}${[[p.cfId ? p.url : null, 'CurseForge'], [p.mrSlug ? 'https://modrinth.com/mod/' + p.mrSlug : null, 'Modrinth'], [p.github, 'GitHub'], [p.discord, p.discordStudio ? t('studioDiscord') : 'Discord']].filter(([url]) => url).map(([url, label]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span>↗</span></a>`).join('')}</div>`;
}
export { art, dlIcon, calIcon, statsMarkup, projectAction, projectLinks };
