const siteConfig = {
    socialLinks: [
        {
            name: "Instagram",
            url: "https://www.instagram.com/hydrarugby",
            icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"/></svg>'
        },
        {
            name: "TikTok",
            url: "https://www.tiktok.com/@hydra.rugby",
            icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 6.2a6.8 6.8 0 0 1-4.1-1.4v9.1a6.1 6.1 0 1 1-5.3-6.1v3.2a2.9 2.9 0 1 0 2.1 2.8V2h3.2c.2 2 1.8 3.6 4.1 3.8v.4Z"/></svg>'
        },
        {
            name: "Facebook",
            url: "https://www.facebook.com/RioPretoHydraRugby",
            icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z"/></svg>'
        }
    ],
    sponsors: []
};

const socialLinks = siteConfig.socialLinks.map(({ name, url, icon }) =>
    `<a class="social-link" href="${url}" aria-label="${name}" target="_blank" rel="noopener noreferrer">${icon}</a>`
).join("");

document.querySelector("site-header").innerHTML = `
    <header class="site-header" aria-label="Redes sociais">
        ${socialLinks}
    </header>
`;

document.querySelector("site-side-menu").innerHTML = `
    <nav class="side-menu" id="side-menu" aria-label="Menu principal">
        <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Abrir menu" aria-controls="menu-links" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
        </button>
        <ul class="menu-links" id="menu-links">
            <li><a href="./index.html"><span class="menu-label">Home</span></a></li>
            <li><a href="./index.html#historia"><span class="menu-label">História</span></a></li>
            <li><a href="./index.html#titulos"><span class="menu-label">Títulos</span></a></li>
            <li><a href="./index.html#rugby"><span class="menu-label">O Rugby</span></a></li>
            <li><a href="./atletas.html"><span class="menu-label">Atletas</span></a></li>
            <li><a href="./index.html#agenda"><span class="menu-label">Agenda</span></a></li>
            <li><a href="./index.html#patrocinadores"><span class="menu-label">Produtos</span></a></li>
            <li><a href="./index.html#patrocinadores"><span class="menu-label">Patrocinadores</span></a></li>
        </ul>
    </nav>
    <button class="menu-backdrop" id="menu-backdrop" type="button" aria-label="Fechar menu"></button>
`;

document.querySelectorAll(".menu-links a").forEach((link) => {
    const linkUrl = new URL(link.href, window.location.href);
    if (linkUrl.pathname === window.location.pathname && linkUrl.hash === window.location.hash) {
        link.setAttribute("aria-current", "page");
    }
});

const sponsorLinks = siteConfig.sponsors.map(({ name, logo, url }) =>
    `<a class="sponsor-link" href="${url}" aria-label="${name}" target="_blank" rel="noopener noreferrer"><img src="${logo}" alt="${name}"></a>`
).join("");

document.querySelector("site-footer").innerHTML = `
    <footer class="site-footer" id="patrocinadores">
        <div class="footer-inner">
            <h2>Patrocinadores</h2>
            <div class="sponsor-list">${sponsorLinks}</div>
        </div>
    </footer>
`;

const siteHeader = document.querySelector(".site-header");
const siteFooter = document.querySelector(".site-footer");

function updateFixedLayoutSpace() {
    document.documentElement.style.setProperty("--site-header-height", `${siteHeader.offsetHeight}px`);
    document.documentElement.style.setProperty("--site-footer-height", `${siteFooter.offsetHeight}px`);
}

updateFixedLayoutSpace();
window.addEventListener("resize", updateFixedLayoutSpace);

if ("ResizeObserver" in window) {
    const fixedLayoutObserver = new ResizeObserver(updateFixedLayoutSpace);
    fixedLayoutObserver.observe(siteHeader);
    fixedLayoutObserver.observe(siteFooter);
}

const menu = document.getElementById("side-menu");
const menuToggle = document.getElementById("menu-toggle");
const menuBackdrop = document.getElementById("menu-backdrop");

function setMenu(open) {
    menu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuToggle.addEventListener("click", () => {
    setMenu(!menu.classList.contains("is-open"));
});

menuBackdrop.addEventListener("click", () => setMenu(false));

document.querySelectorAll(".menu-links a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
});
