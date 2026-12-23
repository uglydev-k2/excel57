"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { previewBase, routes } from "@/content/site";

const links = [...routes.map((r) => ({ href: r.href as string, label: r.nav as string })), { href: "/about", label: "About" }, { href: "/faq", label: "FAQ" }];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  return (
    <header className="site-header" onBlur={(e) => { if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close(); }}>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Excel57 home" onClick={close}>
          <img src={`${previewBase}/excel57-logo.png`} alt="" width={542} height={396} /><span>Excel57</span>
        </Link>
        <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? "is-open" : ""}>
          {links.map((l) => <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={close}>{l.label}</Link>)}
          <Link href="/contact" className="button dark" aria-current={path === "/contact" ? "page" : undefined} onClick={close}>Contact us</Link>
        </nav>
      </div>
    </header>
  );
}
