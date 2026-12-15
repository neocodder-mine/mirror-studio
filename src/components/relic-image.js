import { enabled } from '../wiki/state.js';
import { esc, loc } from '../wiki/format.js';
const animNames = new Set(['boots_of_swiftness', 'corrupted_seeds', 'soul_healer', 'ghoste_cloack', 'flaming_quiver', 'absorption_ring', 'compulsion_pearl', 'underwater_whip', 'protective_belt']);
const christmasAnimations = new Set(['gingerbread_belt', 'new_year_hat']);
const gifFor = src => {
    const [, folder, name] = String(src || '').match(/^assets\/(relics|christmas)\/([^/]+)\.png$/) ?? [];
    const animations = folder === 'christmas' ? christmasAnimations : animNames;
    return animations.has(name) ? 'assets/' + folder + '/' + name + '.gif' : null;
};
function syncRelicMotion() {
    document.querySelectorAll('img[data-still]').forEach(im => {
        let src = enabled() ? im.dataset.animated : im.dataset.still;
        if (im.getAttribute('src') !== src) {
            im.src = src;
        }
    });
}
function relicAttrs(src) {
    const gif = gifFor(src);
    return gif ? `data-still="${esc(src)}" data-animated="${gif}" src="${enabled() ? gif : esc(src)}"` : `src="${esc(src)}"`;
}
const image = (obj, size = '', pixel = false) => {
    const fallback = obj.initial || ((loc(obj.title) || '').split(/\s+/).map(s => s[0]).slice(0, 2).join(''));
    return `<span class="${pixel ? 'pixel' : 'mod-icon'} ${size}"><span class="initial">${esc(fallback)}</span>${pixel ? '<span class="asset">' : ''}<img alt="${pixel ? esc(loc(obj.title)) : ''}" ${pixel ? relicAttrs(obj.icon) : `src="${esc(obj.icon)}"`} ${pixel ? '' : 'loading="lazy"'} onerror="this.hidden=true">${pixel ? '</span>' : ''}</span>`;
};
export { animNames, gifFor, syncRelicMotion, relicAttrs, image };
