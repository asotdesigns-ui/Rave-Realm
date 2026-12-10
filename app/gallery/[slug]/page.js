import Link from "next/link";
import { notFound } from "next/navigation";
import HeroShell from "@/components/HeroShell";
import EditionPhotos from "@/components/EditionPhotos";
import MailingCTA from "@/components/MailingCTA";
import Footer from "@/components/Footer";
import { EDITIONS, editionSlug, pad2 } from "@/lib/gallery";
import { SITE } from "@/lib/site";

const withPhotos = EDITIONS.filter((e) => e.photos.length > 0);
const find = (slug) => withPhotos.find((e) => editionSlug(e) === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return withPhotos.map((e) => ({ slug: editionSlug(e) }));
}

export function generateMetadata({ params }) {
  const e = find(params.slug);
  if (!e) return {};
  return {
    title: `${e.title} — Gallery`,
    description: `${e.photos.length} photos from Rave Realm ${e.title}${e.date ? `, ${e.date}` : ""}.`,
  };
}

export default function EditionGalleryPage({ params }) {
  const e = find(params.slug);
  if (!e) notFound();

  const i = withPhotos.indexOf(e);
  const newer = withPhotos[i - 1];
  const older = withPhotos[i + 1];

  return (
    <>
      <HeroShell>
        <div className="container-x pb-16 pt-10 text-center sm:pb-20 sm:pt-14">
          <p className="eyebrow eyebrow-light">{e.number ? `Edition ${pad2(e.number)}` : "Gallery"}</p>
          <h1 className="display mx-auto mt-5 animate-rise text-[44px] text-white sm:text-[64px] lg:text-[76px]">{e.title}</h1>
          <p className="mx-auto mt-6 text-[15px] text-white/70">
            {[e.date, e.venue].filter(Boolean).join(" · ")} · {e.photos.length} photos
          </p>
        </div>
      </HeroShell>

      <section className="container-x pt-12 sm:pt-16">
        <Link href="/gallery" className="text-[12px] font-medium text-ink-muted hover:text-ink">
          ← All editions
        </Link>

        <EditionPhotos title={e.title} photos={e.photos} />

        <nav className="mt-14 flex items-center justify-between gap-4 border-t border-ink/10 pt-6 text-[13px]" aria-label="More editions">
          {newer ? (
            <Link href={`/gallery/${editionSlug(newer)}`} className="text-ink-muted hover:text-ink">
              ← {newer.title}
            </Link>
          ) : (
            <span />
          )}
          {older && (
            <Link href={`/gallery/${editionSlug(older)}`} className="text-right text-ink-muted hover:text-ink">
              {older.title} →
            </Link>
          )}
        </nav>

        <p className="mt-12 text-center text-[12px] text-ink-muted">
          Shot at this edition and want a photo taken down?{" "}
          <a href={`mailto:${SITE.email}?subject=Photo%20removal`} className="font-medium text-ink underline underline-offset-2">
            Email us
          </a>{" "}
          and it&apos;s gone within 24 hours.
        </p>
      </section>

      <MailingCTA />
      <Footer />
    </>
  );
}
