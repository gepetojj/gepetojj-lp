import { startThread } from "./thread";

const root = document.documentElement;
root.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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

/* ---------- in-page anchors ---------- */

for (const anchor of document.querySelectorAll<HTMLAnchorElement>(
	'a[href^="#"]',
)) {
	anchor.addEventListener("click", (e) => {
		const id = anchor.getAttribute("href");
		if (!id) return;

		if (nav?.classList.contains("menu-open")) setMenu(false);

		const behavior: ScrollBehavior = reduceMotion.matches
			? "auto"
			: "smooth";

		if (id === "#top" || id === "#") {
			e.preventDefault();
			window.scrollTo({ top: 0, behavior });
			return;
		}

		const target = document.querySelector(id);
		if (!target) return;

		e.preventDefault();
		target.scrollIntoView({ behavior, block: "start" });
		history.replaceState(null, "", id);
	});
}

/* ---------- one reveal (content is visible without script) ---------- */

const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");

if ("IntersectionObserver" in window) {
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				entry.target.classList.add("is-in");
				io.unobserve(entry.target);
			}
		},
		{ rootMargin: "0px 0px -10% 0px" },
	);
	for (const el of revealEls) io.observe(el);
} else {
	for (const el of revealEls) el.classList.add("is-in");
}

/* ---------- figures count up once (the final text is in the HTML) ---------- */

const counters = document.querySelectorAll<HTMLElement>("[data-count]");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function countUp(el: HTMLElement) {
	const final = el.dataset.count ?? "";
	const match = final.match(/^(\D*)([\d.,]+)(.*)$/);
	if (!match) return;
	const [, prefix, digits, suffix] = match;
	const sep = digits.match(/[.,]/)?.[0];
	const target = Number(digits.replace(/[.,]/g, ""));
	const decimals =
		sep && digits.split(sep)[1]?.length !== 3
			? digits.split(sep)[1].length
			: 0;
	const value = decimals ? target / 10 ** decimals : target;
	const format = (n: number) => {
		if (decimals) return n.toFixed(decimals).replace(".", sep ?? ".");
		const whole = Math.round(n).toString();
		return sep ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : whole;
	};
	const start = performance.now();
	const duration = 1100;
	el.classList.add("is-counting");
	const tick = (now: number) => {
		const p = Math.min((now - start) / duration, 1);
		const eased = 1 - (1 - p) ** 3;
		el.textContent = `${prefix}${format(value * eased)}${suffix}`;
		if (p < 1) requestAnimationFrame(tick);
		else {
			el.textContent = final;
			el.classList.remove("is-counting");
		}
	};
	requestAnimationFrame(tick);
}

if (counters.length && !calm && "IntersectionObserver" in window) {
	const cio = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				countUp(entry.target as HTMLElement);
				cio.unobserve(entry.target);
			}
		},
		{ threshold: 0.6 },
	);
	for (const el of counters) cio.observe(el);
}

/* ---------- scroll spy ---------- */

const spyLinks = document.querySelectorAll<HTMLAnchorElement>("a[data-link]");

if (spyLinks.length && "IntersectionObserver" in window) {
	const spy = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				for (const link of spyLinks) {
					link.classList.toggle(
						"active",
						link.getAttribute("href") === `#${entry.target.id}`,
					);
				}
			}
		},
		{ rootMargin: "-45% 0px -50% 0px" },
	);

	for (const section of document.querySelectorAll("section, .hero")) {
		spy.observe(section);
	}
}

/* ---------- copy email ---------- */

for (const btn of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
	const label = btn.querySelector(".copy-label");
	const original = label?.textContent ?? "";

	btn.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(btn.dataset.copy ?? "");
		} catch {
			return;
		}
		btn.classList.add("is-copied");
		if (label) label.textContent = btn.dataset.copiedLabel ?? original;
		setTimeout(() => {
			btn.classList.remove("is-copied");
			if (label) label.textContent = original;
		}, 1800);
	});
}

/* ---------- signature: water on the portrait (WebGL, loaded on demand) ---------- */

const waterFigure = document.querySelector<HTMLElement>("[data-waves]");

if (waterFigure && !reduceMotion.matches) {
	import("./portrait-waves")
		.then(({ startPortraitWaves }) => startPortraitWaves(waterFigure))
		.catch(() => {
			// the dither <img> stays; nothing to undo
		});
}

/* ---------- signature: the laço, one line down the page ---------- */

const page = document.querySelector<HTMLElement>(".page");
if (page) startThread(page, reduceMotion.matches);
