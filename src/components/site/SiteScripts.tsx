"use client";

import { useEffect } from "react";

const REVEAL =
  ".x-ideas-head, .x-shot, .o-text, .o-stage, .sv-top, .sv-row, .x-work-grid, .x-words, .hw2-card, .hw2-stage, .x-crew-head, .x-arch, .x-tband, .x-contact-text, .x-mapwrap, .x-head, .s-row, .sol-moment, .i-item, .i-news, .rd-panel, .x-stop, .x-story, .st-lead, .st-flow, .st-facts, .x-cta, .x-lower > *";

/**
 * The reference's shared page script, run once per page load: theme toggle,
 * the footer's back-to-top and reveal, and the staggered scroll reveals. Internal links are plain <a>, so each page is a
 * fresh document and this runs on every page.
 */
export function SiteScripts() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const done = () => cleanups.forEach((c) => c());
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    // Theme toggle: data-site-theme="light" on <html>, saved as afk-theme.
    const btns = [...document.querySelectorAll<HTMLButtonElement>(".x-theme button")];
    const setTheme = (t: string, save: boolean) => {
      if (t === "light") root.setAttribute("data-site-theme", "light");
      else root.removeAttribute("data-site-theme");
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.t === t)));
      if (!save) return;
      try {
        localStorage.setItem("afk-theme", t);
      } catch {
        // Storage blocked: the choice lasts for this page only.
      }
    };
    setTheme(root.getAttribute("data-site-theme") === "light" ? "light" : "dark", false);
    btns.forEach((b) => (b.onclick = () => setTheme(b.dataset.t ?? "dark", true)));

    // Back to top, and the footer that sits under the page (update 8 §14, §3).
    const footer = document.querySelector<HTMLElement>(".ftr");
    const main = document.getElementById("main");
    if (footer && main) {
      // A footer taller than the window sticks higher, so it uncovers from the top.
      // A page shorter than the window has nothing to uncover it with.
      const fit = () => {
        footer.style.position = main.offsetHeight < innerHeight ? "relative" : "";
        footer.style.bottom = Math.min(0, innerHeight - footer.offsetHeight) + "px";
      };
      const sized = new ResizeObserver(fit);
      sized.observe(footer);
      sized.observe(main);
      let raf = 0;
      const check = () => {
        raf = 0;
        const uncovered = scrollY > 0 && main.getBoundingClientRect().bottom < innerHeight * 0.55;
        root.classList.toggle("nav-off", uncovered);
      };
      const onScroll = () => {
        raf ||= requestAnimationFrame(check);
      };
      const onResize = () => {
        fit();
        onScroll();
      };
      // Tabbing into the covered footer must bring it into view.
      const onFocus = () => scrollTo(0, root.scrollHeight);
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("resize", onResize);
      footer.addEventListener("focusin", onFocus);
      fit();
      check();
      cleanups.push(() => {
        sized.disconnect();
        cancelAnimationFrame(raf);
        removeEventListener("scroll", onScroll);
        removeEventListener("resize", onResize);
        footer.removeEventListener("focusin", onFocus);
      });
    }
    const top = document.querySelector<HTMLAnchorElement>(".ftr-top");
    if (top) {
      top.onclick = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      };
    }

    if (reduce) return done;

    // Staggered scroll reveals, only for things below the first screen at load.
    if (!("IntersectionObserver" in window)) return done;
    const els = [...document.querySelectorAll<HTMLElement>(REVEAL)];
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("fx-in");
          en.target.classList.remove("fx-pre");
          io.unobserve(en.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      const sibs = el.parentElement
        ? [...el.parentElement.children].filter((c) => c.matches(REVEAL))
        : [];
      const i = Math.max(0, sibs.indexOf(el));
      el.style.setProperty("--fx-d", Math.min(i, 5) * 0.09 + "s");
      el.classList.add("fx-pre");
      io.observe(el);
    });
    // Safety net: never leave anything on screen hidden.
    const safety = setTimeout(() => {
      els.forEach((el) => {
        if (
          el.classList.contains("fx-pre") &&
          el.getBoundingClientRect().top < window.innerHeight
        ) {
          el.classList.add("fx-in");
          el.classList.remove("fx-pre");
        }
      });
    }, 2500);
    cleanups.push(() => {
      io.disconnect();
      clearTimeout(safety);
    });
    return done;
  }, []);
  return null;
}
