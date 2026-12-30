/* ---------- nav: solid on scroll, mobile drawer ---------- */

const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navDrawer = document.getElementById("navDrawer");

const setMenu = (open: boolean) => {
	nav?.classList.toggle("menu-open", open);
	navDrawer?.classList.toggle("is-open", open);
	navDrawer?.setAttribute("aria-hidden", String(!open));
	navDrawer?.toggleAttribute("inert", !open);
	navToggle?.setAttribute("aria-expanded", String(open));
	document.body.classList.toggle("nav-open", open);
};

navToggle?.addEventListener("click", () => {
	setMenu(!nav?.classList.contains("menu-open"));
});

document.addEventListener("keydown", (e) => {
	if (e.key === "Escape" && nav?.classList.contains("menu-open")) {
		setMenu(false);
		navToggle?.focus();
	}
});

window.matchMedia("(min-width: 60.0625rem)").addEventListener("change", (e) => {
	if (e.matches) setMenu(false);
});

const hero = document.querySelector<HTMLElement>(".hero");

let ticking = false;
const onScroll = () => {
	if (ticking) return;
	ticking = true;
	requestAnimationFrame(() => {
		nav?.classList.toggle("scrolled", window.scrollY > 24);
		nav?.classList.toggle(
			"on-field",
			!!hero && hero.getBoundingClientRect().bottom > nav.offsetHeight,
		);
		ticking = false;
	});
};
document.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- in-page anchors ----------
   The browser does the jump, so focus and the Back button follow it. The
   smooth scroll is in portfolio.css, off under reduced motion. */

for (const anchor of document.querySelectorAll('a[href^="#"]')) {
	anchor.addEventListener("click", () => {
		if (nav?.classList.contains("menu-open")) setMenu(false);
	});
}
