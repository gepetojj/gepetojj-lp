/**
 * The laço: one line that runs down the whole page.
 *
 * It is the stroke of the mark. It lassoes the portrait in the hero, weaves
 * behind the captures, takes the free column beside each section and ends by
 * drawing the mark in one stroke: down the stem, around the hook of the J,
 * through the waist, around the bowl of the P and back to the stem. Then the
 * grain it carries drops to the waist and the stroke swells to its weight.
 *
 * The path is built from the real boxes on the page, so it never crosses
 * text, and is rebuilt whenever the layout changes. Under reduced motion it
 * is drawn whole and stays still. Without script the page has no line and
 * nothing is missing from the content.
 */

type Point = [number, number];
interface Box {
	x: number;
	y: number;
	w: number;
	h: number;
	r: number;
	b: number;
}

const WIDE = 960;
const TIP_AT = 0.7; // where on the screen the tip sits while scrolling
const FOLLOW = 5.5; // how tightly the tip follows the scroll, per second
const MARK_DONE_AT = 0.3; // the mark is whole when its top is this far down
const MARK_STROKE = 6; // the mark's own weights, on its 64 grid
const MARK_GRAIN = 3.4;
const WAIST: Point = [32, 32];
// the knot: a spring, slightly loose, so the weight lands
const STIFFNESS = 130;
const LOOSENESS = 14;

const n = (v: number) => v.toFixed(1);
const cubic = (a: Point, b: Point, to: Point) =>
	`C${n(a[0])} ${n(a[1])} ${n(b[0])} ${n(b[1])} ${n(to[0])} ${n(to[1])}`;

export function startThread(page: HTMLElement, calm: boolean) {
	const back = page.querySelector<SVGSVGElement>(".thread--back");
	const front = page.querySelector<SVGSVGElement>(".thread--front");
	const line = back?.querySelector<SVGPathElement>("path");
	const over = front?.querySelector<SVGPathElement>("path");
	const grain = back?.querySelector<SVGCircleElement>("circle");
	const figure = page.querySelector<HTMLElement>("[data-thread='portrait']");
	const mark = page.querySelector<HTMLElement>("[data-thread='mark']");
	const knot = mark?.querySelector<SVGPathElement>("path");
	const seed = mark?.querySelector<SVGCircleElement>("circle");
	if (!back || !front || !line || !over || !grain || !figure) return;
	if (!mark || !knot || !seed) return;

	const knotUnits = knot.getTotalLength();
	knot.style.strokeDasharray = `${knotUnits} ${knotUnits}`;

	let total = 0; // the line, down to the top of the stem
	let whole = 0; // the line and the mark
	let unit = 1; // px per unit of the mark's grid
	let weight = 8; // px, the line's stroke
	let markTop = 0;
	let tied = calm ? 1 : 0; // 0 a line, 1 the mark
	let tiedSpeed = 0;
	let overFrom = 0;
	let overLength = 0;
	let heroLength = 0;
	let samples: { at: number; y: number }[] = [];
	let drawn = 0;
	let fields: Box[] = [];
	let raf = 0;
	let last = 0;

	const box = (el: Element): Box => {
		const p = page.getBoundingClientRect();
		const e = el.getBoundingClientRect();
		const x = e.left - p.left;
		const y = e.top - p.top;
		return {
			x,
			y,
			w: e.width,
			h: e.height,
			r: x + e.width,
			b: y + e.height,
		};
	};
	const find = (name: string) =>
		[...page.querySelectorAll(`[data-thread='${name}']`)].map(box);

	/** Points below the hero: every leg leaves and lands vertically. */
	const route = (width: number): (Point | { loop: number; at: Point })[] => {
		const shots = find("shot");
		const [index] = find("index");
		const [statement] = find("statement");
		const [prose] = find("prose");
		const [band] = find("band");
		const [bandHead] = find("band-head");
		const [stack] = find("stack");
		// open source, and the posts under it once there are any
		const columns = find("oss");
		const oss = columns[0];
		const last = columns[columns.length - 1];
		const [s1, s2, s3] = shots;

		if (width < WIDE) {
			const right = width - 8;
			const left = 8;
			return [
				[right, find("portrait")[0].b + 24],
				[right, s1.y - 40],
				[s1.x + s1.w * 0.5, s1.y + s1.h * 0.5],
				[left, s1.b],
				[left, s2.y - 24],
				[s2.x + s2.w * 0.5, s2.y + s2.h * 0.5],
				[right, s2.b],
				[right, s3.y - 24],
				[s3.x + s3.w * 0.5, s3.y + s3.h * 0.5],
				[left, s3.b],
				[left, index.b],
				[right, statement.y],
				[right, band.b],
				[right, stack.b],
				[left, oss.y],
				[left, last.b],
			];
		}

		const pad = box(
			page.querySelector("#trabalho .container") as HTMLElement,
		);
		const gutter = Number.parseFloat(
			getComputedStyle(document.documentElement).getPropertyValue(
				"--gutter",
			),
		);
		const col = (k: number) => pad.x + gutter + (pad.w - gutter * 2) * k;
		const r = Math.min(120, width * 0.08);

		return [
			[col(0.93), s1.y - 150],
			[s1.r - s1.w * 0.16, s1.y + s1.h * 0.5],
			[s1.x + s1.w * 0.22, s1.b],
			[col(0.05), s2.y - (s2.y - s1.b) * 0.1],
			[s2.x + s2.w * 0.18, s2.y + s2.h * 0.56],
			[s2.r - s2.w * 0.2, s2.b],
			[col(0.95), s3.y - (s3.y - s2.b) * 0.1],
			[s3.r - s3.w * 0.18, s3.y + s3.h * 0.56],
			[s3.x + s3.w * 0.2, s3.b],
			[col(0.1), index.y + 60],
			[col(0.1), index.b - 40],
			[col(0.97), statement.y + statement.h * 0.75],
			[col(0.05), prose.y + 40],
			{ loop: r, at: [col(0.05), prose.y + 120] },
			[col(0.05), prose.b],
			[col(0.93), bandHead.y + 10],
			[col(0.93), stack.b - 110],
			[col(0.1), oss.y + 10],
			[col(0.1), last.b],
		];
	};

	const build = () => {
		const width = page.clientWidth;
		// not scrollHeight: it counts this very svg, so the page could never shrink back
		const height = page.offsetHeight;
		const stroke = Math.max(8, Math.min(22, width * 0.0145));
		for (const svg of [back, front]) {
			svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
			svg.style.height = `${height}px`;
			svg.style.setProperty("--thread", `${stroke}px`);
		}
		grain.setAttribute("r", n(stroke * 0.6));
		weight = stroke;

		// the lasso, in thousandths of the portrait's own square
		const f = box(figure);
		const at = (u: number, v: number): Point => [
			f.x + (u / 1000) * f.w,
			f.y + (v / 1000) * f.h,
		];
		const enter =
			`M${n(width + stroke)} ${n(at(0, 400)[1])}` +
			cubic(at(1120, 350), at(930, 590), at(600, 610)) +
			cubic(at(350, 626), at(100, 650), at(112, 775));
		const crossStart = at(112, 775);
		const cross =
			cubic(at(124, 895), at(400, 905), at(610, 850)) +
			cubic(at(750, 813), at(880, 752), at(985, 772));

		const stops = route(width);
		const first = stops[0] as Point;
		const leave = cubic(at(1100, 794), [first[0], f.b - f.h * 0.1], first);

		let d = "";
		let from = first;
		const go = (to: Point, k = 0.55) => {
			const dy = to[1] - from[1];
			d += cubic(
				[from[0], from[1] + dy * k],
				[to[0], to[1] - dy * k],
				to,
			);
			from = to;
		};
		for (const stop of stops.slice(1)) {
			if (Array.isArray(stop)) {
				go(stop);
				continue;
			}
			const { loop: r } = stop;
			go(stop.at);
			const [x, y] = stop.at;
			const turn: Point = [x + r * 2, y + r * 1.3];
			const out: Point = [x, y + r * 3];
			d += cubic([x, y + r * 1.7], [turn[0], y + r * 2.6], turn);
			d += cubic([turn[0], y + r * 0.1], [x, y + r * 0.9], out);
			from = out;
		}

		// into the top of the stem (viewBox 12 2 42 60); the mark takes over
		const m = box(mark);
		unit = m.w / 42;
		markTop = m.y + 3 * unit;
		go([m.x + (32 - 12) * unit, markTop]);
		d += "v3"; // laps under the stem, so no seam shows

		const measure = (path: string) => {
			line.setAttribute("d", path);
			return line.getTotalLength();
		};
		overFrom = measure(enter);
		overLength = measure(enter + cross) - overFrom;
		heroLength = measure(enter + cross + leave);
		const complete = whole > 0 && drawn >= whole;
		total = measure(enter + cross + leave + d);
		whole = total + knotUnits * unit;
		over.setAttribute(
			"d",
			`M${n(crossStart[0])} ${n(crossStart[1])}${cross}`,
		);

		fields = [...page.querySelectorAll(".hero, .band")].map(box);
		samples = [];
		let low = 0;
		const count = Math.ceil(total / 24);
		for (let i = 0; i <= count; i++) {
			const length = (total * i) / count;
			low = Math.max(low, line.getPointAtLength(length).y);
			samples.push({ at: length, y: low });
		}
		line.style.strokeDasharray = `${total} ${total}`;
		over.style.strokeDasharray = `${overLength} ${overLength}`;
		drawn = calm || complete ? whole : Math.min(drawn, whole);
		paint();
		start();
	};

	const target = () => {
		if (calm) return whole;
		const room = document.documentElement.scrollHeight - innerHeight;
		const done = Math.min(room - 4, markTop - innerHeight * MARK_DONE_AT);
		if (scrollY >= done) return whole;
		const begin = Math.min(
			markTop - innerHeight * TIP_AT,
			done - innerHeight * 0.2,
		);
		if (scrollY > begin)
			return (
				total + ((whole - total) * (scrollY - begin)) / (done - begin)
			);
		const y = scrollY + innerHeight * TIP_AT;
		let lo = 0;
		let hi = samples.length - 1;
		while (lo < hi) {
			const mid = (lo + hi + 1) >> 1;
			if (samples[mid].y <= y) lo = mid;
			else hi = mid - 1;
		}
		// the lasso is always tied in the hero, whatever the scroll
		return Math.max(samples[lo].at, heroLength * 0.93);
	};

	const paint = () => {
		const run = Math.min(drawn, total);
		line.style.strokeDashoffset = `${total - run}`;
		const crossed = Math.max(0, Math.min(overLength, drawn - overFrom));
		over.style.strokeDashoffset = `${overLength - crossed}`;
		const tip = line.getPointAtLength(run);
		grain.setAttribute("cx", n(tip.x));
		grain.setAttribute("cy", n(tip.y));
		// ember on graphite, graphite on ember
		grain.classList.toggle(
			"on-field",
			fields.some((field) => tip.y > field.y && tip.y < field.b),
		);
		// in front of the chest the back line is hidden, so the grain waits
		const hidden = crossed > 0 && crossed < overLength;
		grain.style.opacity = hidden ? "0" : "1";
		paintMark();
	};

	const paintMark = () => {
		const units = Math.min(knotUnits, Math.max(0, (drawn - total) / unit));
		const inMark = units > 0;
		knot.style.visibility = inMark ? "" : "hidden";
		seed.style.visibility = inMark ? "" : "hidden";
		grain.style.visibility = inMark ? "hidden" : "";
		if (!inMark) return;
		const mix = (a: number, b: number) => a + (b - a) * tied;
		const at = knot.getPointAtLength(units);
		knot.style.strokeDashoffset = `${knotUnits - units}`;
		knot.style.strokeWidth = mix(weight / unit, MARK_STROKE).toFixed(3);
		seed.setAttribute("cx", mix(at.x, WAIST[0]).toFixed(3));
		seed.setAttribute("cy", mix(at.y, WAIST[1]).toFixed(3));
		seed.setAttribute(
			"r",
			mix((weight * 0.6) / unit, MARK_GRAIN).toFixed(3),
		);
	};

	/** Ties or loosens the knot; true while it is still moving. */
	const settle = (dt: number, tie: boolean) => {
		if (!tie) {
			// the grain climbs back to the end of the stroke before it undraws
			tied = Math.max(0, tied - dt * 6);
			tiedSpeed = 0;
			return tied > 0;
		}
		for (let i = 0; i < 4; i++) {
			const h = dt / 4;
			tiedSpeed += ((1 - tied) * STIFFNESS - tiedSpeed * LOOSENESS) * h;
			tied += tiedSpeed * h;
		}
		if (Math.abs(1 - tied) > 0.001 || Math.abs(tiedSpeed) > 0.01)
			return true;
		tied = 1;
		tiedSpeed = 0;
		return false;
	};

	const tick = (now: number) => {
		raf = 0;
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		const goal = target();
		const tie = goal === whole && whole - drawn < weight;
		const tying = settle(dt, tie);
		// going back up, the knot loosens first
		if (!tie && tying) {
			paint();
			raf = requestAnimationFrame(tick);
			return;
		}
		const gap = goal - drawn;
		const arrived = Math.abs(gap) < 0.8;
		drawn = arrived ? goal : drawn + gap * (1 - Math.exp(-dt * FOLLOW));
		paint();
		if (!arrived || tying) raf = requestAnimationFrame(tick);
	};
	const start = () => {
		if (raf || calm) return;
		last = performance.now();
		raf = requestAnimationFrame(tick);
	};

	build();
	page.classList.add("has-thread");
	addEventListener("scroll", start, { passive: true });

	let pending = 0;
	new ResizeObserver(() => {
		cancelAnimationFrame(pending);
		pending = requestAnimationFrame(build);
	}).observe(page);
	document.fonts?.ready.then(build);
}
