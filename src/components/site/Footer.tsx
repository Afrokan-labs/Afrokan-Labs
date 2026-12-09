import { getProjects, getSite } from "@/lib/content";
import { getLinks, NAV } from "@/lib/links";
import { RIGHT } from "./home/parts";
import { LogoMark, SocialIcon, WaIcon } from "./LogoMark";
import { ParticleWordmark } from "./ParticleWordmark";

const STUDIO = ["/work", "/services", "/about", "/contact", "/insights"];
const CONNECT = ["instagram", "linkedin", "x"];

/**
 * Update 8 §14: the footer sits under the page and is uncovered as the last
 * panel scrolls away (site.css .ftr; SiteScripts fits a tall one).
 */
export function Footer() {
  const links = getLinks();
  const { closing, ui } = getSite();
  const hasWork = getProjects().length > 0;
  const studio = STUDIO.filter((href) => hasWork || href !== "/work").flatMap((href) =>
    NAV.all.filter((l) => l.href === href),
  );
  const social = CONNECT.flatMap((key) => links.social.filter((p) => p.key === key));
  return (
    <footer className="ftr">
      <div className="ftr-cols">
        <div className="ftr-brand">
          <LogoMark />
          <p>{closing.line}</p>
          <p>{closing.place}</p>
        </div>
        <div className="ftr-col">
          <h2>{closing.studio}</h2>
          <ul>
            {studio.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="ftr-col">
          <h2>{closing.connect}</h2>
          <ul>
            {social.map((p) => (
              <li key={p.key}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.label} ${links.opensNewTab}`}
                >
                  <SocialIcon path={p.path} />
                  {p.name} <i aria-hidden="true">↗</i>
                </a>
              </li>
            ))}
            <li>
              <a href={links.whatsapp}>
                <WaIcon />
                WhatsApp <i aria-hidden="true">↗</i>
              </a>
            </li>
          </ul>
        </div>
        <div className="ftr-col ftr-contact">
          <h2>{closing.contact}</h2>
          <a href={links.mailto}>{links.email}</a>
          {links.phone && (
            <a href={links.phone.tel} aria-label={links.phone.callLabel}>
              {links.phone.display}
            </a>
          )}
          <a className="ftr-book" href={NAV.contact.href}>
            <span>{ui.nav.book}</span>
            <i>{RIGHT}</i>
          </a>
        </div>
      </div>
      <div className="ftr-end">
        <span>
          <a href="/privacy">{closing.privacy}</a>
          <a href="/terms">{closing.terms}</a>
        </span>
        <a className="ftr-top" href="#main">
          {closing.top} ↑
        </a>
      </div>
      <ParticleWordmark word={closing.wordmark} />
    </footer>
  );
}
