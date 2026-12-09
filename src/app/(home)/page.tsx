import "@/styles/pages/home.css";
import "@/styles/pages/home-v3.css";
import { Fragment } from "react";
import { Img } from "@/components/site/Img";
import { WaIcon } from "@/components/site/LogoMark";
import { HeroRing } from "@/components/site/HeroRing";
import { HomeScripts } from "@/components/site/HomeScripts";
import {
  AfterLaunch,
  Crew,
  Cta,
  Faq,
  Gallery,
  Products,
  Roadmap,
  ServiceList,
  Testimonial,
  Wordmark,
} from "@/components/site/home/Sections";
import { Nav } from "@/components/site/Nav";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getHome,
  getLeads,
  getMembers,
  getProjects,
  getServices,
  getSite,
  getTestimonials,
} from "@/lib/content";
import { getLinks } from "@/lib/links";
import { faqJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/", ...getHome().meta });

/** The hero's arrow (Start your project) and four-point star (badge, corner). */
const ARROW = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const STAR = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 0c.7 6.6 5.4 11.3 12 12-6.6.7-11.3 5.4-12 12-.7-6.6-5.4-11.3-12-12C6.6 11.3 11.3 6.6 12 0Z"
    />
  </svg>
);

/** Where each orbit slider's knob starts (reference); HomeScripts moves them. */
const SLIDER_START = [".15", ".55", ".1"];

/** Heading lines with the reference's <br> between them. */
function lines(items: readonly string[]) {
  return items.map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));
}

export default function HomePage() {
  const links = getLinks();
  const members = getMembers();
  const leads = getLeads();
  const home = getHome();
  const { hero, orbit, products } = home;
  const site = getSite();
  // The hero's avatar stack: four of the team's cut-outs, then a "+".
  const heroTeam = [...members, ...leads].slice(0, 4);
  // Real projects first, then one open slot; four cards at most. A folder shows
  // the client's name and screens, so only a named client gets one.
  const folders = getProjects()
    .filter((p) => p.client.nameApproved)
    .flatMap((p) => products.cards[p.slug] ?? [])
    .slice(0, 3);
  const quotes = getTestimonials().items;
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={faqJsonLd(home.faq.items)} />
      <HomeScripts tiles={orbit.tiles} />
      <div className="x x-glow">
        <div className="hx-frame">
          <div className="hx-wrap">
            <section className="hx" id="top" aria-labelledby="hero-title">
              <Nav current="home" logoHref="#top" />
              <div className="hx-head">
                <h1 id="hero-title">
                  <span>{hero.headline.lead}</span>{" "}
                  <em>
                    {hero.headline.tail}
                    <span className="hx-dot" aria-hidden="true">
                      .
                    </span>
                  </em>
                </h1>
                <p className="hx-sub">{hero.lede}</p>
                <div className="hx-ctas">
                  <a className="hx-btn hx-ink" href={hero.startProject.href}>
                    {hero.startProject.label}
                    {ARROW}
                  </a>{" "}
                  <a className="hx-btn hx-out" href={links.whatsapp}>
                    <span className="hx-wa">
                      <WaIcon />
                    </span>
                    {hero.whatsapp}
                  </a>
                </div>
              </div>
              <svg
                className="hx-wires"
                viewBox="0 0 1140 775"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M178 370 C 176 445, 232 488, 330 500" />
                <path d="M962 447 C 962 500, 905 524, 815 530" />
              </svg>
              <div className="hx-card hx-card-l">
                <svg
                  className="hx-ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" />
                </svg>
                <b>{hero.cards[0].title}</b>
                <p>{hero.cards[0].body}</p>
              </div>
              <div className="hx-card hx-card-r">
                <span className="hx-stack" aria-hidden="true">
                  <i>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" />
                    </svg>
                  </i>
                  <i>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
                    </svg>
                  </i>
                  <i>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </i>
                  <i className="hx-plus">+</i>
                </span>
                <b>{hero.cards[1].title}</b>
                <p>{hero.cards[1].body}</p>
              </div>
              <div className="hx-badge" aria-hidden="true">
                <svg className="hx-badge-ring" viewBox="0 0 80 80">
                  <defs>
                    <path id="hx-circ" d="M40 40 m-31 0 a31 31 0 1 1 62 0 a31 31 0 1 1 -62 0" />
                  </defs>
                  <text>
                    <textPath href="#hx-circ" textLength="192" lengthAdjust="spacing">
                      {hero.badge}
                    </textPath>
                  </text>
                </svg>
                <span className="hx-badge-mid">{STAR}</span>
              </div>
              <div className="hx-corner hx-k-l">
                <span className="hx-rule" />
                <span>{lines(hero.team)}</span>
                <span className="hx-stack" aria-hidden="true">
                  {heroTeam.map((m) => (
                    <Img key={m.cutout.src} src={m.cutout.src} alt="" sizes="40px" />
                  ))}
                  <i className="hx-plus">+</i>
                </span>
              </div>
              <div className="hx-corner hx-k-r">
                <span className="hx-star" aria-hidden="true">
                  {STAR}
                </span>
                <span className="hx-rule" />
                <span>{lines(hero.tagline)}</span>
              </div>
              <HeroRing
                label={hero.ring.label}
                panels={hero.ring.panels}
                pictures={hero.ring.pictures.map((p) => (
                  <Img key={p.src} src={p.src} alt={p.alt} sizes="160px" />
                ))}
              >
                <Img
                  src={hero.portrait.src}
                  alt={hero.portrait.alt}
                  className="hx-portrait"
                  sizes="(max-width: 900px) min(96vw, 520px), 45vw"
                  priority
                />
              </HeroRing>
            </section>
          </div>
        </div>
        <div className="x-wrap">
          <section className="o-sec" id="orbit" aria-labelledby="orbit-title">
            <div className="o-text">
              <span className="o-eyebrow">{orbit.eyebrow}</span>
              <h2 className="x-h2 o-h2" id="orbit-title">
                {orbit.heading.lead}
                <span className="x-hl">{orbit.heading.mark}</span>
              </h2>
              <p>{orbit.body}</p>
              <a className="o-btn" href={orbit.cta.href}>
                {orbit.cta.label}
                <span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path
                      d="M4 12 12 4M5.5 4H12v6.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </div>
            <div className="o-stage" id="ostage" aria-hidden="true">
              <div className="o-ctrl">
                {orbit.sliders.map(([from, to], k) => (
                  <div className="o-sl" key={from}>
                    <span>{from}</span>
                    <i>
                      <b style={{ "--p": SLIDER_START[k] } as React.CSSProperties} />
                    </i>
                    <span>{to}</span>
                  </div>
                ))}
              </div>
              <div className="o-ring" id="oring" />
            </div>
          </section>
        </div>
        <Products copy={products} cards={folders} />
        <ServiceList copy={home.serviceList} items={getServices().items} />
        <Roadmap copy={home.process} />
        <Crew copy={home.crew} members={members} />
        {/* Real, approved quotes only (testimonials.ts); omitted while there are none. */}
        {quotes[0] && <Testimonial copy={home.testimonial} items={quotes} />}
        <AfterLaunch copy={home.after} />
        <Faq copy={home.faq} replyWithin={site.replyWithin} name={site.name} />
        <Wordmark copy={home.wordmark} />
        <Cta
          copy={home.cta}
          availability={site.availability}
          badge={hero.badge}
          whatsapp={links.whatsapp}
        />
        <Gallery copy={home.gallery} />
      </div>
    </>
  );
}
