/** Marks shared by the update 8 sections. */

export const STAR = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 0c.7 6.6 5.4 11.3 12 12-6.6.7-11.3 5.4-12 12-.7-6.6-5.4-11.3-12-12C6.6 11.3 11.3 6.6 12 0Z"
    />
  </svg>
);

const stroke = (d: string, width = 2.6) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const UP_RIGHT = stroke("M7 17L17 7M8 7h9v9");
export const RIGHT = stroke("M5 12h14M13 5l7 7-7 7");
export const CHECK = stroke("M5 12l5 5 9-10", 3.5);

export const STEP_ICONS = {
  bulb: stroke(
    "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
    2,
  ),
  document: stroke("M5 3h10l4 4v14H5zM9 12h6M9 16h6M9 8h3", 2),
  code: stroke("M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16", 2),
  rocket: stroke("M12 15l-3-3c1-4 4-8 10-9-1 6-5 9-9 10zM9 12l-4 1 2-4h3M12 15l-1 4 4-2v-3", 2),
  shield: stroke("M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4", 2),
};

export const PERSON = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="currentColor">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </g>
  </svg>
);

/** The section label: the four-point star, then small capitals. */
export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="v3-label">
      {STAR}
      {children}
    </p>
  );
}
