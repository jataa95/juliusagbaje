"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/works";
import { ButtonLink } from "./Button";

const links = [
  { href: "#works", label: "Works" },
  { href: "#index", label: "Index" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className={`header${scrolled ? " scrolled" : ""}`}>
        <div className="wrap">
          <a href="#top" className="mark" aria-label={`${site.name}, back to top`}>
            {site.first} <em>{site.last}</em>
          </a>
          <nav className="nav" aria-label="Primary">
            {links.slice(0, 4).map((l) => (
              <a key={l.href} href={l.href} className="link">{l.label}</a>
            ))}
            <ButtonLink href="#contact" variant="solid" size="sm" icon="↗">Enquire</ButtonLink>
            <button className="menu-btn" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu">
              Menu
            </button>
          </nav>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? " open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="top">
          <span className="mark">{site.first} <em>{site.last}</em></span>
          <button onClick={() => setOpen(false)}>Close ✕</button>
        </div>
        <ol>
          {links.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <a href={site.instagram} target="_blank" rel="noreferrer" className="small">Instagram — {site.handle} ↗</a>
      </div>
    </>
  );
}
