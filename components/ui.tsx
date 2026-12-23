import type { ReactNode } from "react";
import type { RouteKey } from "@/content/site";
import { Junction } from "./Junction";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** Page header: one big sign. Route pages show the junction with their own arrow lit. */
export function PageSign({ title, lead, active, side, children }: { title: string; lead: string; active?: RouteKey; side?: ReactNode; children?: ReactNode }) {
  return (
    <div className="wrap page-sign">
      <div className="sign">
        <div className="page-sign-text">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {children && <div className="actions">{children}</div>}
        </div>
        <div className="page-sign-side">{side ?? <Junction active={active} labels />}</div>
      </div>
    </div>
  );
}

/** Seen from above, nose to the right. CSS turns it for vertical roads. */
const Car = () => (
  <svg className="car" viewBox="0 0 88 44" width="88" height="44">
    <rect x="2" y="3" width="84" height="38" rx="13" className="body" />
    <path d="M56 8Q67 22 56 36L48 33V11Z M22 11V33L15 35Q10 22 15 9Z M25 7H46L44 10H27Z M25 37H46L44 34H27Z" className="glass" />
    <path d="M79 7L85 12V16L78 11Z M79 37L85 32V28L78 33Z" className="lamp" />
  </svg>
);

export type Step = { title: string; text: string };

/** A real sequence, with the step numbers painted on the road. */
export function RoadSteps({ steps, vertical = false }: { steps: Step[]; vertical?: boolean }) {
  return (
    <div className={vertical ? "road road-v" : "road"} data-drive={vertical ? "roadv" : "road"} style={{ "--n": steps.length } as React.CSSProperties}>
      <ol>
        {steps.map((s, i) => (
          <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
            <span className="painted" aria-hidden="true">{i + 1}</span>
            <div><h3>{s.title}</h3><p>{s.text}</p></div>
          </li>
        ))}
      </ol>
      <div className="drive-lane" aria-hidden="true"><Car /></div>
    </div>
  );
}

export function Points({ items }: { items: Step[] }) {
  return (
    <dl className="points">
      {items.map((i) => <div key={i.title}><dt>{i.title}</dt><dd>{i.text}</dd></div>)}
    </dl>
  );
}

/** Red-bordered triangle, the road sign for "take care here". */
export function Caution({ title, items }: { title: string; items: string[] }) {
  return (
    <aside className="caution">
      <svg viewBox="0 0 120 106" width="120" height="106" aria-hidden="true">
        <path d="M60 9L111 97H9Z" className="tri" /><path d="M55 37H65L63 69H57Z" /><circle cx="60" cy="80" r="5.5" />
      </svg>
      <div><h2>{title}</h2><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>
    </aside>
  );
}
