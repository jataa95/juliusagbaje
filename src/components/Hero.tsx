"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { bySlug, heroSlugs, site } from "@/content/works";

const slides = heroSlugs.map(bySlug);
const pad = (n: number) => String(n).padStart(2, "0");

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [i, paused]);

  const cur = slides[i];

  return (
    <section className="hero" id="top">
      <div className="wrap grid">
        <div>
          <h1 aria-label={site.name}>
            <span>{site.first}</span>
            <span className="indent"><em>{site.last}</em></span>
          </h1>
          <div className="meta small">
            <span>{site.tagline}</span>
            <span className="muted">Selected works 2022 — 2026</span>
          </div>
          <p className="intro">{site.intro}</p>
          <ol aria-label="Featured works">
            {slides.map((s, n) => (
              <li key={s.slug}>
                <button aria-current={n === i} onClick={() => setI(n)}>
                  <span>{pad(n + 1)}</span>
                  <span>{s.title}</span>
                  <span>{s.year ?? ""}</span>
                </button>
              </li>
            ))}
          </ol>
          <a href="#practice" className="scroll-cue"><i aria-hidden /> Scroll</a>
        </div>

        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="slides" aria-live="polite">
            {slides.map((s, n) => (
              <figure key={s.slug} className={n === i ? "on" : ""} aria-hidden={n !== i}>
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 45vw"
                  style={{ objectPosition: s.image.pos ?? "50% 30%" }}
                  preload={n === 0}
                  loading={n === 0 ? "eager" : "lazy"}
                />
              </figure>
            ))}
          </div>
          <div className="slide-bar">
            <span><em className="serif">{cur.title}</em>, {cur.year ?? "n.d."}</span>
            <span className="muted">{pad(i + 1)} / {pad(slides.length)}</span>
          </div>
          <div className="progress" aria-hidden>
            {!paused && <i key={i} />}
          </div>
        </div>
      </div>
    </section>
  );
}
