/** Update 8 §4–§13: the home page's v3 sections, in page order. Data comes in as props. */
import { Img } from "@/components/site/Img";
import { LogoMark } from "@/components/site/LogoMark";
import { RotatingBadge } from "@/components/site/RotatingBadge";
import type { Home, Members, Services, Testimonials } from "@/content/schema";
import { FaqList } from "./FaqList";
import { CHECK, Label, PERSON, STAR, STEP_ICONS, UP_RIGHT } from "./parts";
import { Quotes } from "./Quotes";
import { TypedWord } from "./TypedWord";

type FolderCard = Home["products"]["cards"][string];

export function Products({ copy, cards }: { copy: Home["products"]; cards: FolderCard[] }) {
  return (
    <section className="v3-panel pr" id="work" aria-labelledby="pr-title">
      <div className="v3-in">
        <div className="pr-head v3-rv">
          <div>
            <Label>{copy.eyebrow}</Label>
            <h2 className="v3-h2" id="pr-title">
              {copy.heading.first}
              <br />
              {copy.heading.lead}
              <span className="v3-hl">{copy.heading.mark}</span>
            </h2>
          </div>
          <p>
            {copy.body}
            <br />
            <a href={copy.all.href}>{copy.all.label} →</a>
          </p>
        </div>
        <ul className="pr-grid">
          {cards.map((card) => (
            <li className="v3-rv" key={card.href}>
              <a className="pr-folder" href={card.href}>
                {card.images.map((src, i) => (
                  <span className={`pr-shot p${i + 1}`} key={src}>
                    <Img src={src} alt="" sizes="(max-width: 760px) 40vw, 270px" />
                  </span>
                ))}
                <span className="pr-front">
                  <span>
                    <b>{card.title}</b>
                    <small>{card.sub}</small>
                  </span>
                  <i>{UP_RIGHT}</i>
                </span>
              </a>
            </li>
          ))}
          <li className="v3-rv">
            <a className="pr-folder pr-open" href={copy.open.href}>
              <span className="pr-shot p1" aria-hidden="true" />
              <span className="pr-shot p2" aria-hidden="true">
                +
              </span>
              <span className="pr-shot p3" aria-hidden="true" />
              <span className="pr-front">
                <span>
                  <b>{copy.open.title}</b>
                  <small>{copy.open.sub}</small>
                </span>
                <i>{UP_RIGHT}</i>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function ServiceList({
  copy,
  items,
}: {
  copy: Home["serviceList"];
  items: Services["items"];
}) {
  return (
    <section className="sl" id="services" aria-labelledby="sl-title">
      <div className="v3-in">
        <h2 className="v3-label v3-rv" id="sl-title">
          {STAR}
          {copy.eyebrow}
        </h2>
        <ol className="sl-list">
          {items.map((item, i) => (
            <li key={item.name}>
              <a className="sl-row" href={`/services#svc-${i + 1}`}>
                <span className="sl-main">
                  <span className="sl-n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <b>{item.name}</b>
                    <small>{item.card.sub}</small>
                  </span>
                  <span className="sl-thumb" aria-hidden="true">
                    <Img src={copy.rows[i].thumb} alt="" sizes="130px" />
                    <svg viewBox="0 0 24 24">
                      <path d="M4 3l16 7-7 2-2 7z" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                <span className="sl-body">
                  <span>{item.sub}</span>
                  <span className="sl-chips">
                    {copy.rows[i].chips.map((chip) => (
                      <i key={chip}>{chip}</i>
                    ))}
                  </span>
                </span>
                <span className="sl-btn">{UP_RIGHT}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Roadmap({ copy }: { copy: Home["process"] }) {
  return (
    <section className="rm" id="process" aria-labelledby="rm-title">
      <div className="v3-in">
        <div className="rm-head v3-rv">
          <Label>{copy.eyebrow}</Label>
          <h2 className="v3-h2" id="rm-title">
            {copy.heading.lead}
            <span className="v3-hl">{copy.heading.mark}</span>
          </h2>
          <p>{copy.body}</p>
        </div>
        <div className="rm-stage">
          <svg
            className="rm-line"
            viewBox="0 0 1240 960"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="v3-draw"
              pathLength="1"
              d="M 700 -20 C 760 80, 980 60, 1060 160 C 1120 240, 900 300, 760 300 C 640 300, 560 220, 620 180 C 690 140, 720 300, 560 360 C 420 420, 200 340, 240 470 C 270 570, 520 520, 760 560 C 980 600, 1060 700, 900 760 C 760 810, 420 720, 360 840 C 330 900, 380 940, 420 1000"
            />
          </svg>
          <ol>
            {copy.steps.map((step, i) => (
              <li className="v3-rv" key={step.title}>
                <span className="rm-dot">{STEP_ICONS[step.icon]}</span>
                <div>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Crew({ copy, members }: { copy: Home["crew"]; members: Members }) {
  return (
    <section className="v3-panel tm" id="about" aria-labelledby="tm-title">
      <svg className="tm-line" viewBox="0 0 1240 300" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="v3-draw"
          pathLength="1"
          d="M 420 -10 C 460 120, 160 140, 80 60 M 420 -10 C 520 160, 900 40, 1240 120"
        />
      </svg>
      <div className="v3-in tm-grid">
        <div>
          <Label>{copy.eyebrow}</Label>
          <h2 className="v3-h2" id="tm-title">
            {copy.heading.first}
            <br />
            {copy.heading.lead}
            <TypedWord words={copy.words} className="v3-hl" />
          </h2>
          <p>{copy.body}</p>
          <div className="tm-btns">
            <a className="tm-book" href={copy.book.href}>
              {copy.book.label}
            </a>
            <a className="tm-more" href={copy.more.href}>
              {copy.more.label} →
            </a>
          </div>
        </div>
        <ul className="tm-badges">
          {members.map((m) => (
            <li className="tm-badge" key={m.abbr}>
              <span className="tm-cord" aria-hidden="true">
                <LogoMark strokeWidth={180} />
              </span>
              <span className="tm-clip" aria-hidden="true" />
              <span className="tm-ring" aria-hidden="true" />
              <figure className="tm-card">
                <Img src={m.photo.src} alt={m.photo.alt} sizes="190px" />
                <figcaption>
                  <b>{m.name.join(" ")}</b>
                  <span>{m.abbr}, Afrokan Labs</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonial({
  copy,
  items,
}: {
  copy: Home["testimonial"];
  items: Testimonials["items"];
}) {
  return (
    <section className="tq" aria-labelledby="tq-title">
      <div className="tq-card">
        <span className="tq-tile" aria-hidden="true">
          “
        </span>
        <div className="tq-content">
          <h2 className="v3-label" id="tq-title">
            {STAR}
            {copy.eyebrow}
          </h2>
          <Quotes items={items} />
          <a className="tq-view" href={copy.view.href}>
            {copy.view.label} →
          </a>
        </div>
      </div>
    </section>
  );
}

export function AfterLaunch({ copy }: { copy: Home["after"] }) {
  const { statement, care, enquiries } = copy;
  const words = [
    ...statement.before.split(" ").map((t) => [t, ""]),
    ...statement.mark.split(" ").map((t) => [t, "al-mark"]),
    ...statement.after.split(" ").map((t) => [t, ""]),
  ];
  return (
    <section className="al">
      <p className="al-say">
        {words.map(([word, cls], i) => (
          <span
            className={cls || undefined}
            style={{ animationRange: `cover ${18 + 1.6 * i}% cover ${24 + 1.6 * i}%` }}
            key={i}
          >
            {word}{" "}
          </span>
        ))}
      </p>
      <div className="al-grid">
        <article className="al-card v3-rv">
          <div className="al-vis al-care" aria-hidden="true">
            <div className="al-ticker">
              <ul>
                {[...care.rows, ...care.rows].map(([what, state], i) => (
                  <li key={i}>
                    <i>{CHECK}</i>
                    <b>{what}</b> · {state}
                  </li>
                ))}
              </ul>
            </div>
            <span className="al-shade" />
            <span className="al-band">
              <LogoMark strokeWidth={170} />
              {care.band}
            </span>
          </div>
          <CardText {...care} />
        </article>
        <article className="al-card v3-rv">
          <div className="al-vis" aria-hidden="true">
            <span className="al-funnel" />
            {Array.from({ length: 6 }, (_, i) => (
              <span className="al-drop" key={i}>
                {PERSON}
              </span>
            ))}
            <span className="al-hub">
              <LogoMark strokeWidth={170} />
            </span>
          </div>
          <ul className="al-leads">
            {enquiries.leads.map((lead) => (
              <li key={lead}>
                {PERSON}
                {lead}
              </li>
            ))}
          </ul>
          <CardText {...enquiries} />
        </article>
      </div>
    </section>
  );
}

function CardText({
  label,
  title,
  body,
}: {
  label: string;
  title: [string, string];
  body: string;
}) {
  return (
    <div className="al-text">
      <span>{label}</span>
      <h2>
        {title[0]}
        <br />
        {title[1]}
      </h2>
      <p>{body}</p>
    </div>
  );
}

export function Faq({
  copy,
  replyWithin,
  name,
}: {
  copy: Home["faq"];
  replyWithin: string;
  name: string;
}) {
  return (
    <section className="v3-panel fq" id="faq" aria-labelledby="fq-title">
      <div className="fq-grid">
        <div>
          <p className="v3-label fq-label">
            <LogoMark strokeWidth={170} />
            {copy.eyebrow}
          </p>
          <h2 className="v3-h2" id="fq-title">
            {copy.heading.first}
            <br />
            {copy.heading.lead}
            <span className="v3-hl">{copy.heading.mark}</span>
          </h2>
          <p>{copy.note.replace("{replyWithin}", replyWithin)}</p>
        </div>
        <FaqList items={copy.items} name={name} mark={<LogoMark strokeWidth={170} />} />
      </div>
    </section>
  );
}

export function Wordmark({ copy }: { copy: Home["wordmark"] }) {
  return (
    <section className="wm" aria-hidden="true">
      <div className="wm-row">
        <span className="wm-l">{copy.words[0]}</span>
        <span className="wm-spin">
          <svg viewBox="105 115 1100 990">
            <defs>
              <linearGradient id="wm-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" />
                <stop offset=".35" />
                <stop offset=".7" />
                <stop offset="1" />
              </linearGradient>
            </defs>
            <path
              d="M685 500 L513 212 Q372 598 200 1010 Q482 842 750 645 L993 1003 L1160 922"
              fill="none"
              stroke="url(#wm-grad)"
              strokeWidth="170"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="wm-r">{copy.words[1]}</span>
      </div>
      <div className="wm-notes">
        <span>{copy.notes[0]}</span>
        <span>{copy.notes[1]}</span>
      </div>
    </section>
  );
}

export function Cta({
  copy,
  availability,
  badge,
  whatsapp,
}: {
  copy: Home["cta"];
  availability: string;
  badge: string;
  whatsapp: string;
}) {
  return (
    <section className="ct" id="contact" aria-labelledby="ct-title">
      <div className="ct-card">
        <RotatingBadge className="ct-badge" text={badge} center={STAR} />
        {availability && (
          <p className="ct-pill">
            <i />
            {availability}
          </p>
        )}
        <h2 id="ct-title">
          {copy.heading.first}
          <br />
          {copy.heading.lead}
          <TypedWord words={copy.words} className="ct-hl" />
        </h2>
        <p className="ct-body">{copy.body}</p>
        <div className="ct-btns">
          <a className="ct-book" href={copy.book.href}>
            <span>{copy.book.label}</span>
            <i>{UP_RIGHT}</i>
          </a>
          <a className="ct-wa" href={whatsapp}>
            {copy.whatsapp} →
          </a>
        </div>
      </div>
    </section>
  );
}

export function Gallery({ copy }: { copy: Home["gallery"] }) {
  return (
    <section className="gl">
      {/* Focusable: under reduced motion it's a row you scroll sideways. */}
      <div className="gl-scroll" tabIndex={0} role="group" aria-label={copy.label}>
        <div className="gl-move">
          {/* The list twice, for a seamless loop. */}
          {[0, 1].map((copyNo) => (
            <ul key={copyNo} aria-hidden="true">
              {copy.images.map((img) => (
                <li key={img.src} style={{ width: img.width, height: img.height }}>
                  <Img src={img.src} alt="" sizes={`${img.width}px`} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
