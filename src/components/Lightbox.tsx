"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import type { LightItem } from "@/content/works";
export type { LightItem };

type Ctx = { open: (items: LightItem[], index: number) => void };
const LightboxContext = createContext<Ctx>({ open: () => {} });

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ items: LightItem[]; index: number } | null>(null);
  const open = useCallback((items: LightItem[], index: number) => setState({ items, index }), []);
  const close = useCallback(() => setState(null), []);
  const step = useCallback(
    (d: number) => setState((s) => (s ? { ...s, index: (s.index + d + s.items.length) % s.items.length } : s)),
    [],
  );

  useEffect(() => {
    if (!state) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [state, close, step]);

  const item = state?.items[state.index];

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {state && item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={close}>
          <div className="bar" onClick={(e) => e.stopPropagation()}>
            <span>
              {String(state.index + 1).padStart(2, "0")} / {String(state.items.length).padStart(2, "0")}
            </span>
            <button onClick={close} autoFocus>
              Close ✕
            </button>
          </div>
          <div className="stage">
            <Image
              key={item.src}
              src={item.src}
              width={item.w}
              height={item.h}
              alt={item.alt}
              sizes="100vw"
              style={{ height: "100%", width: "auto" }}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="cap" onClick={(e) => e.stopPropagation()}>
            <div>
              <h3>{item.title}</h3>
              {item.sub && <p className="small" style={{ margin: ".35rem 0 0", opacity: 0.7 }}>{item.sub}</p>}
            </div>
            {state.items.length > 1 && (
              <div className="arrows">
                <button onClick={() => step(-1)} aria-label="Previous">←</button>
                <button onClick={() => step(1)} aria-label="Next">→</button>
              </div>
            )}
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}

export const useLightbox = () => useContext(LightboxContext);

/** A button that opens `items` in the lightbox at `index`. */
export function Zoom({
  items,
  index = 0,
  className = "zoomable",
  label,
  children,
}: {
  items: LightItem[];
  index?: number;
  className?: string;
  label?: string;
  children: ReactNode;
}) {
  const { open } = useLightbox();
  return (
    <button type="button" className={className} onClick={() => open(items, index)} aria-label={label ?? `View ${items[index].title} full screen`}>
      {children}
    </button>
  );
}
