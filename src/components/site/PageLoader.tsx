const SEEN_KEY = "afk-seen";

/**
 * Update 6 and update 8 §2: the first-load panel. Inline, so it paints before the
 * stylesheet arrives, which is why its colours are raw here and not tokens. An
 * 8 × 5 grid of blocks covers the page with the spinning mark; once the DOM is
 * ready they clear in a staircase from the bottom left (0.9s). CSS hides it at 6s
 * if the script never runs.
 */
const CSS = `
#afk-loader{position:fixed;inset:0;z-index:9999;animation:afk-failsafe .3s ease 6s forwards}
.afk-l-grid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(5,minmax(0,1fr))}
.afk-l-grid i{margin:0 -1px -1px 0;background:#0D0D0D;transform-origin:top;transition:transform .4s cubic-bezier(.7,0,.2,1)}
:root[data-site-theme="light"] .afk-l-grid i{background:#F3F3EF}
.afk-l-in{position:absolute;inset:0;display:grid;place-items:center;transition:opacity .3s}
.afk-l-mark{width:46px;height:42px;color:#94DE57;overflow:visible}
@keyframes afk-failsafe{to{opacity:0;visibility:hidden}}
html.afk-done #afk-loader{animation:none;visibility:hidden;pointer-events:none;transition:visibility 0s linear 1.1s}
html.afk-done .afk-l-grid i{transform:scaleY(0)}
html.afk-done .afk-l-in{opacity:0}
@media (prefers-reduced-motion:no-preference){
.afk-l-mark{animation:afk-spin 1.1s linear infinite}
@keyframes afk-spin{to{transform:rotate(360deg)}}
}
@media (prefers-reduced-motion:reduce){
html.afk-done #afk-loader{opacity:0;transition:opacity .3s ease,visibility 0s linear .3s}
html.afk-done .afk-l-grid i{transform:none;transition:none}
}
`;

/** Each block's delay: column + rows from the bottom, so the bottom left goes first. */
const BLOCKS = Array.from({ length: 40 }, (_, k) => ((k % 8) + 4 - Math.floor(k / 8)) * 45);

/**
 * For <head>. Every internal link is a full page load, so this is what keeps the
 * loader to the first load of a visit: later pages start with it already hidden,
 * and the browser keeps the old page up until the next one can paint.
 */
export const LOADER_HEAD = `try{if(sessionStorage.getItem("${SEEN_KEY}"))document.documentElement.classList.add("afk-done");else sessionStorage.setItem("${SEEN_KEY}","1")}catch(e){}`;

/** Hides the panel when the DOM is ready, without waiting for images. 5s failsafe. */
const HIDE = `(function(){var d=document.documentElement,L=document.getElementById("afk-loader");if(!L)return;function done(){d.classList.add("afk-done");L.setAttribute("aria-hidden","true")}if(document.readyState!=="loading")done();else document.addEventListener("DOMContentLoaded",done);setTimeout(done,5000)})()`;

/** For the top of <body>, in the server HTML, so it's there before hydration. */
export function PageLoader() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <noscript
        dangerouslySetInnerHTML={{ __html: "<style>#afk-loader{display:none!important}</style>" }}
      />
      {/* The script below sets aria-hidden before React hydrates. */}
      <div id="afk-loader" role="status" aria-label="Loading" suppressHydrationWarning>
        <div className="afk-l-grid" aria-hidden="true">
          {BLOCKS.map((delay, i) => (
            <i key={i} style={{ transitionDelay: `${delay}ms` }} />
          ))}
        </div>
        <div className="afk-l-in" aria-hidden="true">
          <svg className="afk-l-mark" viewBox="105 115 1100 990">
            <path
              d="M685 500 L513 212 Q372 598 200 1010 Q482 842 750 645 L993 1003 L1160 922"
              fill="none"
              stroke="currentColor"
              strokeWidth="150"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: HIDE }} />
    </>
  );
}
