import Link from "next/link";
import { routes } from "@/content/site";
import { Junction } from "./Junction";

export function RouteBoard() {
  return (
    <nav className="board sign" id="pathways" aria-label="Choose your route">
      <ul>
        {routes.map((r, i) => (
          <li key={r.key} style={{ "--i": i } as React.CSSProperties}>
            <Link href={r.href} data-route={r.key}>
              <strong>{r.sign}</strong>
              <span>{r.line}</span>
              <svg className="turn" viewBox="0 0 64 56" aria-hidden="true"><path d="M10 56V44Q10 28 26 28H42" /><path className="tip" d="M62 28L40 14V42Z" /></svg>
            </Link>
          </li>
        ))}
      </ul>
      <Junction />
    </nav>
  );
}
