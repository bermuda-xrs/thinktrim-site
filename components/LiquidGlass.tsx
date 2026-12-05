"use client";
import { useEffect } from "react";

// Optical "liquid glass" for every `.glass` element. Mounted once; no wrapper markup, so layout is untouched.
// Chromium only (SVG filters in backdrop-filter). Everything else keeps the solid CSS fallback.

const NS = "http://www.w3.org/2000/svg";
const BEVEL = 18; // px of refracting edge
const SCALE = 36; // displacement strength
const ABERRATION = 0.07; // R/B scale spread. 0 = no colour fringes
const MAX_AREA = 3_000_000; // px; larger surfaces stay solid

/** Normal map of a bevelled rounded rect: R = x refraction, G = y refraction, 128 = none. */
function normalMap(w: number, h: number, radius: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const bevel = Math.min(BEVEL, Math.min(w, h) / 3);
  const r = Math.min(Math.max(radius, bevel), Math.min(w, h) / 2); // rounds the normals on square corners
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - (w / 2 - r);
      const qy = Math.abs(py) - (h / 2 - r);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const len = Math.hypot(ox, oy);
      const inside = -(len + Math.min(Math.max(qx, qy), 0) - r); // distance in from the edge
      let nx = 0;
      let ny = 0;
      if (inside < bevel) {
        if (len > 0) [nx, ny] = [ox / len, oy / len];
        else if (qx > qy) nx = 1;
        else ny = 1;
        const s = (1 - Math.max(inside, 0) / bevel) ** 2;
        nx *= s * Math.sign(px);
        ny *= s * Math.sign(py);
      }
      const i = (y * w + x) * 4;
      img.data[i] = 128 - nx * 127; // sample inwards: the edge bends the backdrop like a lens
      img.data[i + 1] = 128 - ny * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

function el(parent: Element, name: string, attrs: Record<string, string | number>) {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  parent.appendChild(n);
  return n;
}

function buildFilter(f: Element, w: number, h: number, map: string, nav: boolean) {
  f.replaceChildren();
  for (const [k, v] of Object.entries({ x: 0, y: 0, width: w, height: h })) f.setAttribute(k, String(v));
  el(f, "feImage", { href: map, x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none", result: "map" });
  const channels = [
    ["r", 1 + ABERRATION, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],
    ["g", 1, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],
    ["b", 1 - ABERRATION, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"],
  ] as const;
  for (const [id, k, matrix] of channels) {
    el(f, "feDisplacementMap", { in: "SourceGraphic", in2: "map", scale: SCALE * k, xChannelSelector: "R", yChannelSelector: "G", result: `d${id}` });
    el(f, "feColorMatrix", { in: `d${id}`, type: "matrix", values: matrix, result: id });
  }
  el(f, "feBlend", { in: "r", in2: "g", mode: "screen", result: "rg" });
  el(f, "feBlend", { in: "rg", in2: "b", mode: "screen", result: "rgb" });
  // The nav has page text scrolling under it: soften and dim the backdrop so its labels stay WCAG AA.
  // Other surfaces sit on the quiet background and only get a slight lift.
  el(f, "feGaussianBlur", { in: "rgb", stdDeviation: nav ? 2.5 : 0, result: "soft" });
  const t = el(f, "feComponentTransfer", { in: "soft" });
  for (const fn of ["feFuncR", "feFuncG", "feFuncB"]) el(t, fn, { type: "linear", slope: nav ? 0.2 : 0.9, intercept: nav ? 0.045 : 0.035 });
}

export default function LiquidGlass() {
  useEffect(() => {
    const uaData = (navigator as { userAgentData?: { brands: { brand: string }[] } }).userAgentData;
    if (!uaData?.brands.some((b) => b.brand === "Chromium")) return;
    const solid = matchMedia("(prefers-reduced-transparency: reduce)");

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    document.body.appendChild(svg);

    const filters = new Map<HTMLElement, { f: Element; key: string }>();
    let next = 0;

    const reset = (n: HTMLElement) => {
      n.classList.remove("is-liquid");
      n.style.backdropFilter = "";
    };
    const draw = (n: HTMLElement) => {
      const entry = filters.get(n);
      if (!entry) return;
      const w = Math.round(n.offsetWidth);
      const h = Math.round(n.offsetHeight);
      if (solid.matches || w < 8 || h < 8 || w * h > MAX_AREA) return reset(n);
      const radius = parseFloat(getComputedStyle(n).borderTopLeftRadius) || 0;
      const key = `${w}x${h}r${radius}`;
      if (entry.key !== key) {
        buildFilter(entry.f, w, h, normalMap(w, h, radius), n.tagName === "NAV");
        entry.key = key;
      }
      n.style.backdropFilter = `url(#${entry.f.id})`;
      n.classList.add("is-liquid");
    };

    const ro = new ResizeObserver((list) => list.forEach((e) => draw(e.target as HTMLElement)));
    const scan = () => {
      for (const [n, { f }] of filters)
        if (!n.isConnected) {
          ro.unobserve(n);
          f.remove();
          filters.delete(n);
        }
      document.querySelectorAll<HTMLElement>(".glass").forEach((n) => {
        if (filters.has(n)) return;
        const f = el(svg, "filter", { id: `lg${next++}`, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
        filters.set(n, { f, key: "" });
        ro.observe(n, { box: "border-box" });
      });
    };
    scan();
    const mo = new MutationObserver(scan); // client navigations and the form's success state
    mo.observe(document.body, { childList: true, subtree: true });
    const onPref = () => filters.forEach((_, n) => draw(n));
    solid.addEventListener("change", onPref);

    return () => {
      mo.disconnect();
      ro.disconnect();
      solid.removeEventListener("change", onPref);
      filters.forEach((_, n) => reset(n));
      svg.remove();
    };
  }, []);
  return null;
}
