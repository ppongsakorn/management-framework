import { Fragment } from "react";

/** Spec of a `matrix` diagram (scripts/diagram-renderer.mjs). Cells run top-left, top-right, bottom-left, bottom-right; "|" is a line break. */
interface MatrixSpec {
  title?: string;
  x: string;
  xl: string[];
  y: string;
  yl: string[];
  q: { t: string; e?: string }[];
  note?: string;
}

const axis = (s: string) => s.replace(/\s*→\s*$/, "");
/** Keeps each phrase of the diagram text together, so Thai lines break between phrases when there is room. */
const phrases = (s: string) =>
  s.split("|").map((l, i) => (
    <Fragment key={l}>
      {i > 0 && " "}
      <span>{l}</span>
    </Fragment>
  ));

/** The same matrix as the diagram, as cards from top to bottom, so a phone shows every cell without scrolling sideways. */
export function MMatrixCards({ spec }: { spec: unknown }) {
  const d = spec as MatrixSpec;
  const cards = d.q
    .map((c, i) => ({ n: parseInt(c.t, 10) || i + 1, x: d.xl[i % 2], y: d.yl[i < 2 ? 1 : 0], e: c.e }))
    .sort((a, b) => a.n - b.n);
  return (
    <div className="m-mx">
      {d.title && <h2>{d.title}</h2>}
      <ol>
        {cards.map((c) => (
          <li key={c.n}>
            <h3>
              <span>
                <small>{axis(d.x)}:</small> {c.x}
              </span>
              <span>
                <small>{axis(d.y)}:</small> {c.y}
              </span>
            </h3>
            {c.e && <p>{phrases(c.e)}</p>}
          </li>
        ))}
      </ol>
      {d.note && (
        <p className="m-mx-note">
          {d.note.split("|").map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
      )}
    </div>
  );
}
