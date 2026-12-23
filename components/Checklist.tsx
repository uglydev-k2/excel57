"use client";
import { useState } from "react";
import type { Step } from "./ui";

export function Checklist({ items }: { items: Step[] }) {
  const [on, setOn] = useState<boolean[]>(() => items.map(() => false));
  const n = on.filter(Boolean).length;
  return (
    <>
      <ul className="checklist">
        {items.map((it, i) => (
          <li key={it.title}><label>
            <input type="checkbox" checked={on[i]} autoComplete="off" onChange={() => setOn(on.map((v, j) => (j === i ? !v : v)))} />
            <span><strong>{it.title}</strong><span>{it.text}</span></span>
          </label></li>
        ))}
      </ul>
      <p className="check-count" role="status">
        {n === 0 ? "Tick what you already have." : n === items.length ? "You have everything on the list. Start your application below." : `${n} of ${items.length} ready. You can still apply, and we will explain what is missing.`}
      </p>
    </>
  );
}
