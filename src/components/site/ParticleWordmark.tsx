"use client";

import { useEffect, useRef } from "react";

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

/**
 * Update 8 §14: the footer's word drawn as square dots that scatter from the
 * pointer and spring back. Colours come from the canvas's CSS variables. Frames
 * run only on screen, and stop once every dot is at rest.
 */
export function ParticleWordmark({ word }: { word: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const text = word.toLowerCase();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let size = 4;
    let dots: Dot[] = [];
    let raf = 0;
    let visible = false;
    let busy = false;
    let t = 0;
    let mx = -9999;
    let my = -9999;
    let colours = { rest: "", lime: "", deep: "" };

    const readColours = () => {
      const css = getComputedStyle(cv);
      colours = {
        rest: css.getPropertyValue("--dot-rest"),
        lime: css.getPropertyValue("--dot-lime"),
        deep: css.getPropertyValue("--dot-deep"),
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const R = Math.max(110, W * 0.09);
      const rest: Dot[] = [];
      const lime: Dot[] = [];
      const deep: Dot[] = [];
      busy = false;
      for (const p of dots) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const d = Math.hypot(dx, dy);
        if (!reduce && d < R && d > 0.01) {
          const f = (1 - d / R) * 7;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx = (p.vx + (p.hx - p.x) * 0.055) * 0.8;
        p.vy = (p.vy + (p.hy - p.y) * 0.055) * 0.8;
        p.x += p.vx;
        p.y += p.vy;
        const moved = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
        if (moved > 0.1 || Math.abs(p.vx) + Math.abs(p.vy) > 0.1) busy = true;
        if (moved > 3) (((Math.atan2(dy, dx) * 6 + t) | 0) % 2 ? lime : deep).push(p);
        else if (d < R * 1.5) lime.push(p);
        else rest.push(p);
      }
      for (const [list, colour] of [
        [rest, colours.rest],
        [deep, colours.deep],
        [lime, colours.lime],
      ] as const) {
        ctx.fillStyle = colour;
        ctx.beginPath();
        for (const p of list) ctx.rect(p.x, p.y, size, size);
        ctx.fill();
      }
    };

    const loop = () => {
      raf = 0;
      t += 0.08;
      draw();
      if (visible && busy) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!reduce && visible && !raf) raf = requestAnimationFrame(loop);
    };

    const build = () => {
      const box = cv.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = box.width;
      H = box.height;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const off = document.createElement("canvas");
      off.width = Math.ceil(W);
      off.height = Math.ceil(H);
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      const family = getComputedStyle(cv).fontFamily;
      let fs = H * 1.4;
      const measure = () => {
        o.font = `700 ${fs}px ${family}`;
        if ("letterSpacing" in o) o.letterSpacing = `${-fs * 0.04}px`;
        return o.measureText(text);
      };
      let m = measure();
      fs *= Math.min(
        (W * 0.97) / m.width,
        (H * 0.97) / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent),
      );
      m = measure();
      o.fillText(text, (W - m.width) / 2, H - m.actualBoundingBoxDescent - H * 0.015);
      const gap = Math.max(6, Math.round(W / 150));
      size = gap - 2;
      const alpha = o.getImageData(0, 0, off.width, off.height).data;
      dots = [];
      for (let y = 0; y < off.height; y += gap)
        for (let x = 0; x < off.width; x += gap)
          if (alpha[(y * off.width + x) * 4 + 3] > 140)
            dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
      readColours();
      draw();
    };

    const move = (e: PointerEvent) => {
      const box = cv.getBoundingClientRect();
      mx = e.clientX - box.left;
      my = e.clientY - box.top;
      wake();
    };
    const leave = () => {
      mx = my = -9999;
      wake();
    };
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerleave", leave);
    const sized = new ResizeObserver(() => void document.fonts.ready.then(build));
    sized.observe(cv);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    seen.observe(cv);
    const theme = new MutationObserver(() => {
      readColours();
      draw();
    });
    theme.observe(document.documentElement, { attributeFilter: ["data-site-theme"] });
    return () => {
      sized.disconnect();
      seen.disconnect();
      theme.disconnect();
      cancelAnimationFrame(raf);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerleave", leave);
    };
  }, [word]);

  return (
    <div className="ftr-word">
      <canvas ref={ref} aria-hidden="true" />
      <span className="sr-only">{word}</span>
    </div>
  );
}
