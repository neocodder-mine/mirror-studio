import { store } from './state.js';
import { grid, overlay } from './dom.js';
function bindHomeMotion() {
    const body = document.body, root = document.documentElement, hero = document.querySelector('.hero-art'), nav = document.querySelector('.nav');
    const fine = matchMedia('(hover: hover) and (pointer: fine)'), reduce = matchMedia('(prefers-reduced-motion: reduce)');
    nav.insertAdjacentHTML('beforeend', '<div class="scroll-meter" aria-hidden="true"><span></span></div>');
    document.querySelector('.ambient').insertAdjacentHTML('beforeend', '<div class="cursor-halo"></div>');
    const links = [...document.querySelectorAll('.navlinks a,.mobile-links a[href^="#"]')];
    let frame = 0, point = null, hovered = null, magnet = null, heroActive = false, scrollDirty = true;
    const enabled = () => !store.motionOff && !reduce.matches;
    const pointerEnabled = () => enabled() && fine.matches && !store.current;
    const set = (el, obj) => {
        if (el) {
            for (const [k, v] of Object.entries(obj))
                el.style.setProperty(k, v);
        }
    };
    function resetCard(el) {
        if (!el) {
            return;
        }
        el.classList.remove('lit');
        set(el, {
            '--rx': '0deg', '--ry': '0deg', '--lift': '0px', '--ax': '0px', '--ay': '0px'
        });
    }
    function resetMagnet(el) {
        set(el, {
            '--mx': '0px', '--my': '0px'
        });
    }
    function clear() {
        resetCard(hovered);
        resetMagnet(magnet);
        hovered = magnet = null;
        heroActive = false;
        point = null;
        set(hero, {
            '--hx': '0px', '--hy': '0px', '--cx': '0px', '--cy': '0px'
        });
        set(root, {
            '--px': '50%', '--py': '30%'
        });
    }
    function schedule() {
        if (!frame) {
            frame = requestAnimationFrame(tick);
        }
    }
    function tick() {
        frame = 0;
        if (scrollDirty) {
            scrollDirty = false;
            const max = root.scrollHeight - innerHeight;
            set(nav, { '--progress': String(max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0) });
            let section = 'home';
            if (document.getElementById('projects').getBoundingClientRect().top < innerHeight * .45) {
                section = 'projects';
            }
            if (document.getElementById('team').getBoundingClientRect().top < innerHeight * .55) {
                section = 'team';
            }
            if (document.getElementById('about').getBoundingClientRect().top < innerHeight * .75 || max > 0 && scrollY >= max - 4) {
                section = 'about';
            }
            for (const a of links) {
                const active = a.hash === '#' + section;
                a.classList.toggle('active', active);
                if (active) {
                    a.setAttribute('aria-current', 'location');
                }
                else {
                    a.removeAttribute('aria-current');
                }
            }
        }
        if (!point || !pointerEnabled()) {
            return;
        }
        const { x, y } = point;
        set(root, {
            '--px': x + 'px', '--py': y + 'px'
        });
        const target = document.elementFromPoint(x, y), card = target?.closest('.project,.feature,.nav,.hero-chip,.about'), button = target?.closest('.hero-actions .btn,.navtools .btn');
        if (hovered !== card) {
            resetCard(hovered);
            hovered = card;
            if (card) {
                if (!card.querySelector(':scope > .kinetic-light')) {
                    card.insertAdjacentHTML('beforeend', '<div class="kinetic-light" aria-hidden="true"></div>');
                }
                card.classList.add('lit');
            }
        }
        if (card) {
            const r = card.getBoundingClientRect(), nx = Math.max(-1, Math.min(1, 2 * (x - r.left) / r.width - 1)), ny = Math.max(-1, Math.min(1, 2 * (y - r.top) / r.height - 1));
            set(card, {
                '--lx': (x - r.left) + 'px', '--ly': (y - r.top) + 'px'
            });
            if (card.classList.contains('project')) {
                set(card, {
                    '--rx': (-ny * 4) + 'deg', '--ry': (nx * 5) + 'deg', '--lift': '-4px', '--ax': (nx * 6) + 'px', '--ay': (ny * 5) + 'px'
                });
            }
        }
        if (magnet !== button) {
            resetMagnet(magnet);
            magnet = button;
        }
        if (button) {
            const r = button.getBoundingClientRect();
            set(button, {
                '--mx': ((x - r.left - r.width / 2) * .09) + 'px', '--my': ((y - r.top - r.height / 2) * .14) + 'px'
            });
        }
        const h = hero.getBoundingClientRect(), inHero = y >= h.top && y <= h.bottom && x >= h.left - h.width * .6 && x <= h.right;
        if (inHero) {
            const nx = Math.max(-1, Math.min(1, (x - h.left - h.width / 2) / (h.width * .8))), ny = Math.max(-1, Math.min(1, (y - h.top - h.height / 2) / (h.height * .5)));
            set(hero, {
                '--hx': nx * 12 + 'px', '--hy': ny * 9 + 'px', '--cx': -nx * 7 + 'px', '--cy': -ny * 5 + 'px'
            });
            heroActive = true;
        }
        else if (heroActive) {
            set(hero, {
                '--hx': '0px', '--hy': '0px', '--cx': '0px', '--cy': '0px'
            });
            heroActive = false;
        }
    }
    document.addEventListener('pointermove', e => {
        if (e.pointerType === 'mouse' && pointerEnabled()) {
            point = {
                x: e.clientX, y: e.clientY
            };
            schedule();
        }
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', clear);
    window.addEventListener('blur', clear);
    window.addEventListener('scroll', () => {
        scrollDirty = true;
        schedule();
    }, { passive: true });
    window.addEventListener('resize', () => {
        scrollDirty = true;
        clear();
        schedule();
    }, { passive: true });
    const revealEls = [...document.querySelectorAll('.section-head,.feature,.toolbar,.about,.team-panel')];
    let observer = null;
    function syncMotion() {
        const on = enabled();
        body.classList.toggle('kinetic-on', on && fine.matches);
        body.classList.toggle('reveal-ready', on && !!observer);
        if (!on || !fine.matches) {
            clear();
        }
        if (!on) {
            for (const el of revealEls)
                el.classList.add('reveal-visible');
        }
        else if (observer) {
            for (const el of revealEls)
                if (!el.classList.contains('reveal-visible')) {
                    observer.observe(el);
                }
        }
    }
    if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => {
            for (const e of entries)
                if (e.isIntersecting) {
                    e.target.classList.add('reveal-visible');
                    observer.unobserve(e.target);
                }
        }, { threshold: .08 });
        for (const el of revealEls) {
            el.classList.add('reveal-pending');
            if (el.getBoundingClientRect().top < innerHeight) {
                el.classList.add('reveal-visible');
            }
        }
    }
    fine.addEventListener('change', syncMotion);
    reduce.addEventListener('change', syncMotion);
    document.getElementById('motion').addEventListener('click', syncMotion);
    new MutationObserver(() => {
        if (store.current) {
            clear();
        }
    }).observe(overlay, {
        attributes: true, attributeFilter: ['class']
    });
    new MutationObserver(() => {
        if (hovered && !hovered.isConnected) {
            resetCard(hovered), hovered = null;
        }
        if (enabled()) {
            grid.querySelectorAll('.project').forEach((el, i) => {
                el.style.setProperty('--delay', Math.min(i, 5) * 45 + 'ms');
                el.classList.add('fresh');
            });
        }
        scrollDirty = true;
        schedule();
    }).observe(grid, { childList: true });
    syncMotion();
    schedule();
}
export { bindHomeMotion };
