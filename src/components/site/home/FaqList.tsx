"use client";

import { useState } from "react";

type Props = { items: { q: string; a: string }[]; name: string; mark: React.ReactNode };

/** Update 8 §10: file-folder cards, one open at a time, the first by default. */
export function FaqList({ items, name, mark }: Props) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="fq-list">
      {items.map((item, i) => (
        <li className={i === open ? "fq-card open" : "fq-card"} key={item.q}>
          <span className="fq-back" aria-hidden="true" />
          <span className="fq-tab" aria-hidden="true" />
          <div className="fq-sheet" id={`faq-${i}`} hidden={i !== open}>
            <b>
              <span>{mark}</span>
              {name}
            </b>
            <p>{item.a}</p>
          </div>
          <div className="fq-front">
            <h3>
              <button
                type="button"
                aria-expanded={i === open}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(i === open ? -1 : i)}
              >
                <span className="fq-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="fq-q">{item.q}</span>
                <span className="fq-icon" aria-hidden="true">
                  {i === open ? "×" : "+"}
                </span>
              </button>
            </h3>
          </div>
        </li>
      ))}
    </ul>
  );
}
