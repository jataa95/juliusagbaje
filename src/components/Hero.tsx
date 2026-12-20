"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { bySlug, heroSlugs, site } from "@/content/works";
import { ButtonLink } from "./Button";

const slides = heroSlugs.map(bySlug);
const pad = (n: number) => String(n).padStart(2, "0");
const DURATION = 6500;
const RM = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = matchMedia(RM);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => matchMedia(RM).matches, () => false);

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, reduced]);

  const go = useCallback((d: number) => setI((v) => (v + d + slides.length) % slides.length), []);
  const cur = slides[i];

  return (
    <section className="hero" id="top" aria-roledescription="carousel" aria-label="Featured works">
      <div className="wrap hero-inner">
        <h1 className="hero-name" aria-label={site.name}>
          <span className="hn-first">{site.first}</span>
          <span className="hn-last"><em>{site.last}</em></span>
        </h1>

        <div className="hero-stage">
          <aside className="hero-side hero-left">
            <p className="caps muted">{site.tagline}</p>
            <p className="hero-intro">{site.intro}</p>
            <div className="hero-ctas">
              <ButtonLink href="#works">View the works</ButtonLink>
              <ButtonLink href="#contact" variant="ghost" icon="↗">Enquire</ButtonLink>
            </div>
          </aside>

          <div
            className="hero-frame"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="hero-canvas">
              {slides.map((s, n) => (
                <figure key={s.slug} className={n === i ? "on" : ""} aria-hidden={n !== i}>
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(max-width: 860px) 80vw, 34vw"
                    style={{ objectPosition: s.image.pos ?? "50% 35%" }}
                    preload={n === 0}
                    loading={n === 0 ? "eager" : "lazy"}
                  />
                </figure>
              ))}
            </div>
          </div>

          <aside className="hero-side hero-right" aria-live="polite">
            <div className="plate">
              <span className="plate-no">{pad(i + 1)} <i>/ {pad(slides.length)}</i></span>
              <h2 className="plate-title"><em>{cur.title}</em></h2>
              <p className="small muted">{cur.medium}{cur.year ? `, ${cur.year}` : ""}</p>
            </div>
            <div className="hero-arrows">
              <button className="round" onClick={() => go(-1)} aria-label="Previous work">←</button>
              <button className="round" onClick={() => go(1)} aria-label="Next work">→</button>
              <button className="round" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
                {paused ? "▶" : "❚❚"}
              </button>
            </div>
          </aside>
        </div>

        <ol className="filmstrip" aria-label="Choose a work">
          {slides.map((s, n) => (
            <li key={s.slug}>
              <button aria-current={n === i} onClick={() => setI(n)} aria-label={`Show ${s.title}`}>
                <span className="fs-thumb">
                  <Image src={s.image.src} alt="" width={120} height={150} sizes="60px" style={{ objectPosition: s.image.pos ?? "50% 30%" }} />
                </span>
                <span className="fs-text">
                  <span className="fs-no">{pad(n + 1)}</span>
                  <span className="fs-title">{s.title}</span>
                </span>
                <span className="fs-bar">
                  {n === i && !paused && !reduced && <i key={`${i}`} style={{ animationDuration: `${DURATION}ms` }} />}
                  {n === i && (paused || reduced) && <i className="full" />}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
