import "./nav";
import { startThread } from "./thread";

const root = document.documentElement;
root.classList.add("js");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
