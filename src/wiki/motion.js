import '../components/header.js';
import { syncRelicMotion } from '../components/relic-image.js';
import { $, enabled } from './state.js';
import { L } from './format.js';
import { startAnimation } from '../components/constellation.js';
const observer = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
        e.target.classList.add('shown');
        observer.unobserve(e.target);
    }
}), { threshold: .08 }) : null;
function prepareMotion() {
    syncRelicMotion();
    document.body.classList.toggle('motion-off', !enabled());
    $('#motionWiki').textContent = L(enabled() ? 'Motion: on' : 'Motion: off', enabled() ? 'Анимация: вкл' : 'Анимация: выкл');
    $('#motionWiki').setAttribute('aria-pressed', String(!enabled()));
    observer?.disconnect();
    document.querySelectorAll('.doc-card,.ability-card,.article-block').forEach(el => {
        el.classList.add('reveal');
        if (!enabled() || el.getBoundingClientRect().top < innerHeight || !observer) {
            el.classList.add('shown');
        }
        else {
            observer.observe(el);
        }
    });
    startAnimation();
}
const nav = $('.nav-shell .nav');
function bindWikiMotion() {
    nav.insertAdjacentHTML('beforeend', '<div class="scroll-meter" aria-hidden="true"><span></span></div><div class="kinetic-light" aria-hidden="true"></div>');
    document.addEventListener('pointermove', e => {
        if (e.pointerType === 'mouse') {
            lastPointer = {
                x: e.clientX, y: e.clientY
            };
            schedule();
        }
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
        lastPointer = null;
        schedule();
    });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            startAnimation();
        }
    });
}
let tilted = null;
function resetTilt() {
    if (tilted) {
        for (let k of ['--icon-x', '--icon-y', '--icon-rx', '--icon-ry'])
            tilted.style.removeProperty(k);
        tilted = null;
    }
}
function iconTilt(x, y) {
    let hit = document.elementFromPoint(x, y), parent = hit?.closest('.relic-row,.relic-hero,.side-entries a'), icon = parent?.querySelector('.pixel .asset,.side-pixel');
    if (icon !== tilted) {
        resetTilt();
    }
    if (!icon) {
        return;
    }
    tilted = icon;
    let r = parent.getBoundingClientRect(), nx = Math.max(-1, Math.min(1, (x - r.left - r.width / 2) / (r.width / 2))), ny = Math.max(-1, Math.min(1, (y - r.top - r.height / 2) / (r.height / 2)));
    icon.style.setProperty('--icon-x', nx * 7 + 'px');
    icon.style.setProperty('--icon-y', ny * 7 + 'px');
    icon.style.setProperty('--icon-rx', -ny * 12 + 'deg');
    icon.style.setProperty('--icon-ry', nx * 12 + 'deg');
}
let queued = false, lastPointer = null;
const fine = matchMedia('(pointer:fine)');
let previous = null;
function frame() {
    queued = false;
    let max = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--scroll', Math.min(1, scrollY / Math.max(1, max)));
    nav.style.setProperty('--progress', String(Math.min(1, scrollY / Math.max(1, max))));
    document.body.classList.toggle('kinetic-on', fine.matches && enabled());
    let active = null;
    document.querySelectorAll('#toc a').forEach(a => {
        let t = document.getElementById(a.hash.slice(1));
        if (t && t.getBoundingClientRect().top < innerHeight * .32) {
            active = a;
        }
    });
    document.querySelectorAll('#toc a').forEach(a => a.classList.toggle('active', a === active));
    if (!lastPointer || !fine.matches || !enabled()) {
        previous?.classList.remove('lit');
        previous = null;
        resetTilt();
        return;
    }
    let { x, y } = lastPointer;
    iconTilt(x, y);
    document.documentElement.style.setProperty('--px', x + 'px');
    document.documentElement.style.setProperty('--py', y + 'px');
    const el = document.elementFromPoint(x, y)?.closest('.doc-card,.ability-card,.hero-doc,.nav,.relic-progression');
    if (el !== previous) {
        previous?.classList.remove('lit');
        previous = el;
        el?.classList.add('lit');
    }
    if (el) {
        let r = el.getBoundingClientRect();
        el.style.setProperty('--lx', x - r.left + 'px');
        el.style.setProperty('--ly', y - r.top + 'px');
    }
}
function schedule() {
    if (!queued) {
        queued = true;
        requestAnimationFrame(frame);
    }
}
export { observer, prepareMotion, nav, tilted, resetTilt, iconTilt, queued, lastPointer, fine, previous, frame, schedule, bindWikiMotion };
