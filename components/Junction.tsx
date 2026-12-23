import { routes, type RouteKey } from "@/content/site";

const X = [150, 450, 750, 1050];
// Left and right branches run as two lanes side by side in the trunk, then part.
const branch = (x: number, top: number) => {
  const d = x < 600 ? -1 : 1;
  const lane = 600 + d * 12.5;
  return `M${lane} 270V205Q${lane} 165 ${lane + d * 40} 165H${x - d * 40}Q${x} 165 ${x} 125V${top + 48}`;
};
const head = (x: number, top: number) => `M${x} ${top}L${x + 36} ${top + 54}H${x - 36}Z`;

/** The road diagram: one trunk, four arrows. `active` lights one of them. */
export function Junction({ active, labels = false }: { active?: RouteKey; labels?: boolean }) {
  const top = labels ? -200 : 4;
  return (
    <svg className="junction" viewBox={labels ? "60 -290 1080 560" : "0 0 1200 270"} aria-hidden="true" focusable="false">
      <g className="j-base">
        {X.map((x) => <path key={x} d={branch(x, top)} pathLength={1} />)}
        {X.map((x) => <path key={x} d={head(x, top)} className="j-head" />)}
      </g>
      {routes.map((r, i) => (
        <g key={r.key} className={`j-lit j-${r.key}${active === r.key ? " is-on" : ""}`}>
          <path d={branch(X[i], top)} pathLength={1} />
          <path d={head(X[i], top)} className="j-head" />
        </g>
      ))}
      {labels && routes.map((r, i) => (
        <text key={r.key} x={X[i]} y={-228} textAnchor="middle" className={active === r.key ? "is-on" : ""}>
          {r.key === "manage" ? "Manage" : r.key === "ride" ? "Ride" : r.sign}
        </text>
      ))}
    </svg>
  );
}
