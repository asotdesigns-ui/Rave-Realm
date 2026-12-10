import Link from "next/link";
import { editionSlug, pad2 } from "@/lib/gallery";
import PhotoTile from "./PhotoTile";

const PREVIEW = 5;

/** Gallery overview: each edition shows a 5-photo preview, the last tile opens the full edition. */
export default function GalleryGrid({ editions }) {
  const withPhotos = editions.filter((e) => e.photos.length > 0);

  if (withPhotos.length === 0) {
    return (
      <div className="mt-12">
        <div className="grid grid-flow-row-dense auto-rows-[200px] grid-cols-2 gap-3 opacity-90 lg:grid-cols-3" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={`photo-fill rounded-[18px] ${i === 1 || i === 3 ? "row-span-2" : ""}`} />
          ))}
        </div>
        <p className="mt-8 text-center text-[14px] text-ink-muted">Photos from past editions are landing here soon.</p>
      </div>
    );
  }

  return (
    <>
      {withPhotos.length > 1 && (
        <nav className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="Jump to edition">
          {withPhotos.map((e) => (
            <a
              key={e.title}
              href={`#${editionSlug(e)}`}
              className="text-[12px] text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {e.number ? `Edition ${pad2(e.number)}` : e.title}
            </a>
          ))}
        </nav>
      )}

      <div className="mt-14 space-y-20">
        {withPhotos.map((e, ei) => {
          const href = `/gallery/${editionSlug(e)}`;
          const preview = e.photos.slice(0, PREVIEW);
          const more = e.photos.length - preview.length;
          return (
            <section key={e.title} id={editionSlug(e)} className="scroll-mt-6">
              <EditionHeader edition={e} href={href} />

              {/* Big cover + four small tiles: gap-free at 2 and 4 columns */}
              <div className="mt-6 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] lg:auto-rows-[220px] lg:grid-cols-4">
                {preview.map((p, i) => {
                  const last = i === preview.length - 1;
                  return (
                    <PhotoTile
                      key={p.src}
                      src={p.src}
                      alt={`${p.caption ? p.caption + " — " : ""}${e.title}, Rave Realm`}
                      className={i === 0 ? "col-span-2 row-span-2" : ""}
                      sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                      priority={ei === 0 && i < 3}
                    >
                      {last && (
                        <Link
                          href={href}
                          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/55 text-white backdrop-blur-[2px] transition-colors hover:bg-black/40"
                        >
                          {more > 0 && <span className="display text-[30px] leading-none sm:text-[36px]">+{more}</span>}
                          <span className="rounded-full border border-white/70 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.16em]">
                            View all {e.photos.length}
                          </span>
                        </Link>
                      )}
                    </PhotoTile>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

export function EditionHeader({ edition: e, href, as: Tag = "h2" }) {
  return (
    <div className="flex flex-col gap-2 border-b border-ink/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {e.number && (
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-lime-deep">Edition {pad2(e.number)}</p>
        )}
        <Tag className="display mt-2 text-[28px] sm:text-[34px]">
          {href ? (
            <Link href={href} className="hover:underline hover:underline-offset-4">
              {e.title}
            </Link>
          ) : (
            e.title
          )}
        </Tag>
      </div>
      <p className="text-[12px] text-ink-muted">
        {[e.date, e.venue].filter(Boolean).join(" · ")} · {e.photos.length} photo{e.photos.length === 1 ? "" : "s"}
      </p>
    </div>
  );
}
