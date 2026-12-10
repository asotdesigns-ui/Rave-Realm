"use client";

import { useState } from "react";
import { CATEGORIES } from "@/lib/gallery";
import PhotoTile from "./PhotoTile";

/** Full photo grid for one edition, with category filter tabs. */
export default function EditionPhotos({ title, photos }) {
  const [filter, setFilter] = useState("all");
  const tabs = CATEGORIES.filter((c) => c.id === "all" || photos.some((p) => p.category === c.id));
  const shown = filter === "all" ? photos : photos.filter((p) => p.category === filter);

  return (
    <>
      {tabs.length > 2 && (
        <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter photos">
          {tabs.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`rounded-full border px-4 py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
                filter === c.id ? "border-ink bg-ink text-white" : "border-ink/15 text-ink/70 hover:border-ink/40"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 grid grid-flow-row-dense auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-3">
        {shown.map((p, i) => (
          <PhotoTile
            key={p.src}
            src={p.src}
            alt={`${p.caption ? p.caption + " — " : ""}${title}, Rave Realm`}
            className={[p.tall && "row-span-2", p.wide && "col-span-2"].filter(Boolean).join(" ")}
            sizes={p.wide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
            priority={i < 3}
          />
        ))}
      </div>
    </>
  );
}
