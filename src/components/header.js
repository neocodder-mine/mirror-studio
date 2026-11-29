const navigation = [
    { href: '#home', key: 'home', label: 'Home' },
    { href: '#projects', key: 'projects', label: 'Projects' },
    { href: '#team', key: 'team', label: 'Team' },
    { href: 'wiki.html', key: 'documentation', label: 'Wiki' },
    { href: '#about', key: 'about', label: 'About' },
];

const curseForgeUrl = 'https://www.curseforge.com/members/neocodder/projects';

function navigationLinks() {
    return navigation.map(({ href, key, label }) => `
        <a href="${href}" data-i="${key}">${label}</a>
    `).join('');
}

function headerMarkup() {
    return `
        <header class="nav-shell wrap">
            <nav class="nav glass refract" aria-label="Main navigation">
                <a class="brand" href="#home" aria-label="Mirror Studio home">
                    <span class="logo">
                        <svg viewBox="0 0 32 32" fill="none">
                            <path d="M3 25V7l13 10L29 7v18L16 15 3 25Z"
                                stroke="#d3e7f0" stroke-width="2" stroke-linejoin="round"/>
                            <path d="M16 4v24" stroke="#b9d9e6" stroke-opacity=".5"/>
                        </svg>
                    </span>
                    <span>mirror<span class="brand-dot">.</span><small>STUDIO</small></span>
                </a>
                <div class="navlinks">${navigationLinks()}</div>
                <div class="navtools">
                    <button class="lang" id="lang" aria-label="Switch language">RU</button>
                    <a class="btn primary small" href="${curseForgeUrl}" target="_blank" rel="noopener">CurseForge <span class="arrow">↗</span></a>
                    <button class="mobile-nav" id="menu" aria-label="Menu" aria-expanded="false">☰</button>
                </div>
            </nav>
            <div class="mobile-links" id="mobileLinks">
                ${navigationLinks()}
                <a href="${curseForgeUrl}" target="_blank" rel="noopener">CurseForge ↗</a>
            </div>
        </header>
    `;
}

function mountHeader() {
    const isWiki = document.body.dataset.page === 'wiki';
    const template = document.createElement('template');
    template.innerHTML = headerMarkup().trim();
    const header = template.content.firstElementChild;

    for (const anchor of header.querySelectorAll('a')) {
        const href = anchor.getAttribute('href');
        if (isWiki && href.startsWith('#')) {
            anchor.setAttribute('href', 'index.html' + href);
        }
        const active = isWiki ? href === 'wiki.html' : href === '#home';
        if (active && !anchor.classList.contains('brand')) {
            anchor.classList.add('active');
            anchor.setAttribute('aria-current', 'page');
        }
    }

    document.getElementById('headerMount').replaceWith(header);
}

mountHeader();
