"use client";

import { useState } from "react";
import type { Testimonials } from "@/content/schema";

type Quote = Testimonials["items"][number];

const pill = (item: Quote) => (
  <>
    <span className="tq-av" aria-hidden="true">
      {item.initials}
    </span>
    {item.short}
  </>
);

/** Update 8 §8: the approved quotes, word for word; the pills switch when there are several. */
export function Quotes({ items }: { items: Quote[] }) {
  const [on, setOn] = useState(0);
  const q = items[on];
  return (
    <>
      <figure className="tq-fig" key={on}>
        <blockquote>
          <p>{q.quote}</p>
        </blockquote>
        <figcaption>{q.name ? `${q.name}, ${q.role} · ${q.line}` : q.line}</figcaption>
      </figure>
      <div className="tq-pills">
        {items.map((item, i) =>
          items.length > 1 ? (
            <button
              type="button"
              className="tq-pill"
              aria-pressed={i === on}
              onClick={() => setOn(i)}
              key={item.quote}
            >
              {pill(item)}
            </button>
          ) : (
            <span className="tq-pill" key={item.quote}>
              {pill(item)}
            </span>
          ),
        )}
        <span className="tq-more" aria-hidden="true">
          +
        </span>
      </div>
    </>
  );
}
