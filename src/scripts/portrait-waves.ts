/**
 * Water on the portrait.
 *
 * After the idea behind React Bits' PatternWaves: a wave
 * equation runs on a small float texture, the pointer pushes the surface,
 * and a halftone of dots is drawn from that surface. Here the dots are
 * sampled from the portrait itself, printed in one ink on the ember field:
 * their size comes from the photo's shadows and the water displaces them.
 * Around the pointer the photograph opens in colour through the same screen
 * of dots, stays while the pointer rests, and closes back to ink behind it.
 * The figure is opaque, so the name and the thread pass behind it.
 *
 * Progressive: the pre-rendered dither <img> stays in the page and is the
 * LCP. This only takes over (figure.is-gl) after the first frame, and never
 * runs under prefers-reduced-motion or without WebGL2 float targets.
 */
import { Mesh, Program, Renderer, RenderTarget, Texture, Triangle } from "ogl";

const CELL = 4; // CSS px between dots, and between water samples
const STEPS_PER_SECOND = 60;
const DAMPING = 0.972; // how long a ripple keeps travelling
const DRY = 0.984; // how fast the colour closes behind the pointer
const OPEN = 0.14; // how fast it opens under it
const FOLLOW = 14; // how closely the opening trails the pointer

const vertex = /* glsl */ `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const waterFragment = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D tState;
uniform vec2 uTexel;
uniform vec2 uSize;
uniform vec2 uFrom;
uniform vec2 uTo;
uniform float uRadius;
uniform float uImpulse;
uniform float uDamping;
uniform float uDry;
uniform float uReveal;
uniform float uRevealRadius;
uniform float uOpen;
out vec4 fragColor;

void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec4 s = texture(tState, uv);
  float l = texture(tState, uv - vec2(uTexel.x, 0.0)).r;
  float r = texture(tState, uv + vec2(uTexel.x, 0.0)).r;
  float b = texture(tState, uv - vec2(0.0, uTexel.y)).r;
  float a = texture(tState, uv + vec2(0.0, uTexel.y)).r;
  float next = ((l + r + b + a) * 0.5 - s.g) * uDamping;

  vec2 p = uv * uSize;
  vec2 seg = uTo - uFrom;
  float along = clamp(dot(p - uFrom, seg) / max(dot(seg, seg), 1e-4), 0.0, 1.0);
  float away = length(p - uFrom - seg * along);
  float d = away / uRadius;
  next -= uImpulse * exp(-d * d * 2.0);

  float lens = uReveal * (1.0 - smoothstep(0.35, 1.0, away / uRevealRadius));
  float wet = max(s.b * uDry, mix(s.b, lens, uOpen));
  fragColor = vec4(next, s.r, wet, 1.0);
}
`;

const dotsFragment = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D tPhoto;
uniform sampler2D tWater;
uniform vec2 uRes;
uniform float uPitch;
uniform vec2 uWaterTexel;
uniform float uTime;
uniform vec3 uInk;
uniform vec3 uCrest;
uniform vec3 uGround;
out vec4 fragColor;

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 cell = floor(frag / uPitch);
  vec2 here = frag / uRes;
  vec4 under = texture(tPhoto, here);
  float body = smoothstep(0.4, 0.7, under.a);
  if (body <= 0.0) { fragColor = vec4(0.0); return; }
  vec4 best = vec4(0.0);
  float open = 0.0;
  vec3 lightDir = normalize(vec3(-0.45, 0.55, 0.7));

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 home = (c + 0.5) * uPitch;
      vec2 uv = home / uRes;
      if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) continue;
      vec4 photo = texture(tPhoto, uv);
      if (photo.a < 0.35) continue;

      vec4 w = texture(tWater, uv);
      float hx = texture(tWater, uv + vec2(uWaterTexel.x, 0.0)).r - texture(tWater, uv - vec2(uWaterTexel.x, 0.0)).r;
      float hy = texture(tWater, uv + vec2(0.0, uWaterTexel.y)).r - texture(tWater, uv - vec2(0.0, uWaterTexel.y)).r;
      // a slow swell under everything, so the surface is never dead still
      vec2 swell = 0.007 * vec2(
        sin(uv.y * 9.0 + uTime * 0.35) + 0.5 * sin(uv.x * 13.0 - uTime * 0.25),
        cos(uv.x * 8.0 - uTime * 0.3)
      );
      vec2 slope = vec2(hx, hy) * 1.6 + swell;

      vec2 center = home + slope * uPitch * 1.4;
      vec3 n = normalize(vec3(-slope * 3.0, 1.0));
      float shade = clamp(dot(n, lightDir), 0.0, 1.0);
      float glint = pow(shade, 28.0) * clamp(length(slope) * 5.0, 0.0, 1.0);

      // the opening: the same screen, its dots growing until they close up
      float wet = smoothstep(0.08, 0.62, w.b);
      float hole = uPitch * 0.78 * sqrt(wet);
      open = max(open, clamp(0.5 - (length(frag - center) - hole), 0.0, 1.0) * step(0.001, wet));

      float lum = dot(photo.rgb, vec3(0.2126, 0.7152, 0.0722));
      // shadows make the dots; the foot of the figure closes to solid ink
      float dark = 1.0 - pow(clamp(lum * 1.35, 0.0, 1.0), 0.62);
      dark = max(dark, smoothstep(0.16, 0.02, uv.y));
      float level = clamp(dark * (1.12 - 0.12 * shade) - glint * 0.4, 0.0, 1.0);
      float radius = uPitch * 0.74 * sqrt(level);

      float cov = clamp(0.5 - (length(frag - center) - radius), 0.0, 1.0);
      if (cov <= best.a) continue;

      float crest = smoothstep(0.05, 0.22, w.r);
      vec3 col = mix(uInk, uCrest, crest * 0.4);
      best = vec4(col, cov);
    }
  }
  // the photograph sits under the water, so the ripple bends it a little
  vec2 bend = vec2(
    texture(tWater, here + vec2(uWaterTexel.x, 0.0)).r - texture(tWater, here - vec2(uWaterTexel.x, 0.0)).r,
    texture(tWater, here + vec2(0.0, uWaterTexel.y)).r - texture(tWater, here - vec2(0.0, uWaterTexel.y)).r
  );
  vec4 bent = texture(tPhoto, here + bend * uPitch * 2.0 / uRes);
  vec3 photograph = mix(under.rgb, bent.rgb, step(0.95, bent.a)) + max(bend.x + bend.y, 0.0) * 0.25;
  vec3 color = mix(mix(uGround, best.rgb, best.a), photograph, open);
  fragColor = vec4(color * body, body);
}
`;

const toRgb = (value: string, fallback: [number, number, number]) => {
	const ctx = document.createElement("canvas").getContext("2d");
	if (!ctx) return fallback;
	ctx.fillStyle = "#000";
	ctx.fillStyle = value;
	ctx.fillRect(0, 0, 1, 1);
	const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
	return [r / 255, g / 255, b / 255] as [number, number, number];
};

const loaded = (img: HTMLImageElement) =>
	img.complete && img.naturalWidth
		? Promise.resolve()
		: new Promise<void>((resolve, reject) => {
				img.addEventListener("load", () => resolve(), { once: true });
				img.addEventListener("error", () => reject(), { once: true });
			});

export async function startPortraitWaves(figure: HTMLElement) {
	const photo = figure.querySelector<HTMLImageElement>(".portrait-photo");
	if (!photo) return;
	try {
		await loaded(photo);
	} catch {
		return;
	}

	const renderer = new Renderer({
		alpha: true,
		premultipliedAlpha: true,
		antialias: false,
		depth: false,
	});
	const gl = renderer.gl;
	if (!renderer.isWebgl2 || !gl.getExtension("EXT_color_buffer_float")) {
		gl.getExtension("WEBGL_lose_context")?.loseContext();
		return;
	}
	gl.clearColor(0, 0, 0, 0);
	const gl2 = gl as unknown as WebGL2RenderingContext;

	const canvas = gl.canvas as HTMLCanvasElement;
	canvas.className = "portrait-gl";
	canvas.setAttribute("aria-hidden", "true");
	canvas.dataset.keep = "";
	figure.append(canvas);

	const styles = getComputedStyle(figure);
	const token = (name: string, fallback: [number, number, number]) =>
		toRgb(styles.getPropertyValue(name).trim(), fallback);
	const ink = token("--color-paper", [0.07, 0.05, 0.04]);
	const crest = token("--color-ink", [0.94, 0.93, 0.9]);
	const ground = token("--color-field", [0.95, 0.42, 0.17]);

	const geometry = new Triangle(gl);
	const photoTexture = new Texture(gl, {
		image: photo,
		generateMipmaps: false,
		minFilter: gl.LINEAR,
		magFilter: gl.LINEAR,
	});

	const waterTarget = (w: number, h: number) =>
		new RenderTarget(gl, {
			width: w,
			height: h,
			depth: false,
			type: gl2.HALF_FLOAT,
			format: gl.RGBA,
			internalFormat: gl2.RGBA16F,
			minFilter: gl.LINEAR,
			magFilter: gl.LINEAR,
		});

	let water = {
		read: waterTarget(4, 4),
		write: waterTarget(4, 4),
		w: 4,
		h: 4,
	};

	const waterUniforms = {
		tState: { value: water.read.texture },
		uTexel: { value: [1 / 4, 1 / 4] },
		uSize: { value: [1, 1] },
		uFrom: { value: [0, 0] },
		uTo: { value: [0, 0] },
		uRadius: { value: 28 },
		uImpulse: { value: 0 },
		uDamping: { value: DAMPING },
		uDry: { value: DRY },
		uReveal: { value: 0 },
		uRevealRadius: { value: 100 },
		uOpen: { value: OPEN },
	};
	const waterMesh = new Mesh(gl, {
		geometry,
		program: new Program(gl, {
			vertex,
			fragment: waterFragment,
			uniforms: waterUniforms,
			depthTest: false,
			depthWrite: false,
		}),
	});

	const dotsUniforms = {
		tPhoto: { value: photoTexture },
		tWater: { value: water.read.texture },
		uRes: { value: [1, 1] },
		uPitch: { value: CELL },
		uWaterTexel: { value: [1 / 4, 1 / 4] },
		uTime: { value: 0 },
		uInk: { value: ink },
		uCrest: { value: crest },
		uGround: { value: ground },
	};
	const dotsMesh = new Mesh(gl, {
		geometry,
		program: new Program(gl, {
			vertex,
			fragment: dotsFragment,
			uniforms: dotsUniforms,
			depthTest: false,
			depthWrite: false,
			transparent: true,
		}),
	});

	let width = 1;
	let height = 1;
	const resize = () => {
		width = Math.max(1, figure.clientWidth);
		height = Math.max(1, figure.clientHeight);
		renderer.dpr = Math.min(window.devicePixelRatio || 1, 2);
		renderer.setSize(width, height);
		const w = Math.max(8, Math.round(width / CELL));
		const h = Math.max(8, Math.round(height / CELL));
		if (w !== water.w || h !== water.h) {
			for (const t of [water.read, water.write]) {
				gl.deleteFramebuffer(t.buffer);
				gl.deleteTexture(t.texture.texture);
			}
			water = { read: waterTarget(w, h), write: waterTarget(w, h), w, h };
		}
	};
	resize();

	const pointer = {
		x: 0,
		y: 0,
		lastX: 0,
		lastY: 0,
		inside: false,
		aimX: 0,
		aimY: 0,
		burst: 0,
		hold: 0, // seconds the opening stays without a hovering pointer
	};
	let clock = 0;
	let time = 0;
	let last = performance.now();
	let raf = 0;
	let visible = true;
	let shown = false;

	const step = (dt: number) => {
		clock = Math.min(clock + dt * STEPS_PER_SECOND, 4);
		const ease = 1 - Math.exp(-dt * FOLLOW);
		pointer.x += (pointer.aimX - pointer.x) * ease;
		pointer.y += (pointer.aimY - pointer.y) * ease;
		pointer.hold = Math.max(0, pointer.hold - dt);
		const moved = Math.hypot(
			pointer.x - pointer.lastX,
			pointer.y - pointer.lastY,
		);
		let impulse = pointer.inside ? Math.min(moved / 18, 1) * 0.12 : 0;
		impulse += pointer.burst;
		pointer.burst = 0;

		waterUniforms.uTexel.value = [1 / water.w, 1 / water.h];
		waterUniforms.uSize.value = [width, height];
		waterUniforms.uFrom.value = [pointer.lastX, height - pointer.lastY];
		waterUniforms.uTo.value = [pointer.x, height - pointer.y];
		waterUniforms.uRadius.value = Math.max(18, width * 0.045);
		waterUniforms.uReveal.value =
			pointer.inside || pointer.hold > 0 ? 1 : 0;
		waterUniforms.uRevealRadius.value = Math.max(80, width * 0.21);
		while (clock >= 1) {
			clock -= 1;
			waterUniforms.tState.value = water.read.texture;
			waterUniforms.uImpulse.value = impulse;
			renderer.render({
				scene: waterMesh,
				target: water.write,
				clear: false,
			});
			[water.read, water.write] = [water.write, water.read];
			impulse = 0;
		}
		pointer.lastX = pointer.x;
		pointer.lastY = pointer.y;
	};

	const frame = (now: number) => {
		raf = 0;
		const dt = Math.min(0.05, Math.max(1 / 240, (now - last) / 1000));
		last = now;
		time += dt;
		step(dt);

		dotsUniforms.tWater.value = water.read.texture;
		dotsUniforms.uWaterTexel.value = [1 / water.w, 1 / water.h];
		dotsUniforms.uRes.value = [gl.canvas.width, gl.canvas.height];
		dotsUniforms.uPitch.value = CELL * renderer.dpr;
		dotsUniforms.uTime.value = time;
		renderer.render({ scene: dotsMesh });

		if (!shown) {
			shown = true;
			figure.classList.add("is-gl");
		}
		if (visible) raf = requestAnimationFrame(frame);
	};

	const start = () => {
		if (raf || !visible) return;
		last = performance.now();
		raf = requestAnimationFrame(frame);
	};

	const locate = (e: PointerEvent) => {
		const box = figure.getBoundingClientRect();
		return { x: e.clientX - box.left, y: e.clientY - box.top };
	};

	const place = (x: number, y: number) => {
		pointer.x = pointer.lastX = pointer.aimX = x;
		pointer.y = pointer.lastY = pointer.aimY = y;
	};

	figure.addEventListener("pointerenter", (e) => {
		const at = locate(e);
		place(at.x, at.y);
		pointer.inside = e.pointerType !== "touch";
	});
	figure.addEventListener("pointermove", (e) => {
		if (e.pointerType === "touch") return;
		const at = locate(e);
		pointer.aimX = at.x;
		pointer.aimY = at.y;
		pointer.inside = true;
	});
	figure.addEventListener("pointerleave", () => {
		pointer.inside = false;
	});
	figure.addEventListener("pointerdown", (e) => {
		const at = locate(e);
		place(at.x, at.y);
		pointer.burst = 0.5;
		if (e.pointerType === "touch") pointer.hold = 0.9;
	});

	new ResizeObserver(resize).observe(figure);
	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting && !document.hidden;
		start();
	}).observe(figure);
	document.addEventListener("visibilitychange", () => {
		visible = !document.hidden;
		start();
	});

	// the face opens once when the portrait first comes into view
	window.setTimeout(() => {
		if (pointer.inside) return;
		place(width * 0.47, height * 0.3);
		pointer.burst = 0.3;
		pointer.hold = 0.9;
	}, 900);

	start();
}
