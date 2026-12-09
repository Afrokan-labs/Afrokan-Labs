"use client";

import { useEffect, useRef, useState } from "react";

const TICK_MS = 85;
const HOLD = 24;
const GAP = 4;

/** How many ticks one word takes: type, hold, delete at twice the speed, gap. */
const span = (w: string) => w.length + HOLD + Math.ceil(w.length / 2) + GAP;

/** The word on screen at tick t of the whole cycle. */
function typedAt(words: readonly string[], t: number): string {
  let p = t % words.reduce((sum, w) => sum + span(w), 0);
  let i = 0;
  while (p >= span(words[i])) p -= span(words[i++]);
  const w = words[i];
  const n = p < w.length + HOLD ? p : w.length - 2 * (p - w.length - HOLD);
  return w.slice(0, Math.max(0, Math.min(w.length, n)));
}

/**
 * Update 8 §7, §12: a word that types and deletes itself, only while on screen.
 * The server renders the first word, which is also what screen readers get and
 * what stays under reduced motion.
 */
export function TypedWord({ words, className }: { words: string[]; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = words[0].length;
    let id = 0;
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(id);
      if (entry.isIntersecting)
        id = window.setInterval(() => setText(typedAt(words, ++t)), TICK_MS);
    });
    seen.observe(el);
    return () => {
      seen.disconnect();
      clearInterval(id);
    };
  }, [words]);

  return (
    <span ref={ref} className="tw">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true">
        {/* A zero-width space holds the line's height between words. */}
        <span className={className}>{text || "​"}</span>
        <span className="tw-caret" />
      </span>
    </span>
  );
}
