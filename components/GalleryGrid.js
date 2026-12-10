"use client";

import { useMemo, useState } from "react";
import { CATEGORIES } from "@/lib/gallery";
import PhotoTile from "./PhotoTile";

const pad = (n) => String(n).padStart(2, "0");

export default function GalleryGrid({ editions }) {
  const [filter, setFilter] = useState("all");

  const withPhotos = editions.filter((e) => e.photos.length > 0);

  const visible = useMemo(
    () =>
      withPhotos
        .map((e) => ({
          ...e,
          photos: filter === "all" ? e.photos : e.photos.filter((p) => p.category === filter),
        }))
        .filter((e) => e.photos.length > 0),
    [withPhotos, filter]
  );

  if (withPhotos.length === 0) {
    return (
      <div className="mt-12">
        <div className="grid grid-flow-row-dense auto-rows-[200px] grid-cols-2 gap-3 opacity-90 lg:grid-cols-3" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={`photo-fill rounded-[18px] ${i === 1 || i === 3 ? "row-span-2" : ""}`} />
          ))}
        </div>
        <p className="mt-8 text-center text-[14px] text-ink-muted">
          Photos from past editions are landing here soon.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter photos">
        {CATEGORIES.map((c) => (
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

      {/* Jump links between editions */}
      {withPhotos.length > 1 && (
        <nav className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Jump to edition">
          {withPhotos.map((e) => (
            <a
              key={e.title}
              href={`#${slug(e)}`}
              className="text-[12px] text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {e.number ? `Edition ${pad(e.number)}` : e.title}
            </a>
          ))}
        </nav>
      )}

      <div className="mt-14 space-y-20">
        {visible.map((e) => (
          <section key={e.title} id={slug(e)} className="scroll-mt-6">
            <div className="flex flex-col gap-2 border-b border-ink/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                {e.number && (
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-lime-deep">
                    Edition {pad(e.number)}
                  </p>
                )}
                <h2 className="display mt-2 text-[28px] sm:text-[34px]">{e.title}</h2>
              </div>
              <p className="text-[12px] text-ink-muted">
                {[e.date, e.venue].filter(Boolean).join(" · ")} · {e.photos.length} photo{e.photos.length === 1 ? "" : "s"}
              </p>
            </div>

            <div className="mt-6 grid grid-flow-row-dense auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:grid-cols-3">
              {e.photos.map((p, i) => (
                <PhotoTile
                  key={p.src}
                  src={p.src}
                  caption={p.caption}
                  alt={`${p.caption ? p.caption + " — " : ""}${e.title}, Rave Realm`}
                  className={[p.tall && "row-span-2", p.wide && "col-span-2"].filter(Boolean).join(" ")}
                  sizes={p.wide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
                  priority={i < 3}
                />
              ))}
            </div>
          </section>
        ))}

        {visible.length === 0 && (
          <p className="text-center text-[14px] text-ink-muted">No photos in this category yet.</p>
        )}
      </div>
    </>
  );
}

function slug(e) {
  return e.number ? `edition-${e.number}` : e.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
