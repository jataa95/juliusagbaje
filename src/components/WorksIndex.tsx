"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { categories, toItem, works, type Category } from "@/content/works";
import { useLightbox } from "./Lightbox";

export function WorksIndex() {
  const [cat, setCat] = useState<Category | "all">("all");
  const { open } = useLightbox();
  const list = useMemo(() => (cat === "all" ? works : works.filter((w) => w.category === cat)), [cat]);
  const items = useMemo(() => list.map(toItem), [list]);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter works">
        {categories.map((c) => (
          <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {c.label}
            <sup>{c.id === "all" ? works.length : works.filter((w) => w.category === c.id).length}</sup>
          </button>
        ))}
      </div>
      <table className="index-table">
        <thead>
          <tr>
            <th scope="col">No. / Title</th>
            <th scope="col" className="medium">Medium</th>
            <th scope="col" style={{ textAlign: "right" }}>Year</th>
          </tr>
        </thead>
        <tbody>
          {list.map((w, n) => (
            <tr key={w.slug} className="row" onClick={() => open(items, n)}>
              <td>
                <div className="cell">
                  <span className="no">{String(works.indexOf(w) + 1).padStart(2, "0")}</span>
                  <span className="thumb">
                    <Image src={w.image.src} alt="" width={96} height={120} sizes="48px" style={{ objectPosition: w.image.pos }} />
                  </span>
                  <button className="title" onClick={(e) => { e.stopPropagation(); open(items, n); }}>
                    {w.title}
                  </button>
                </div>
              </td>
              <td className="medium">{w.medium}</td>
              <td className="year">{w.year ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
