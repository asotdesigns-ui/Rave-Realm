import HeroShell from "@/components/HeroShell";
import GalleryGrid from "@/components/GalleryGrid";
import MailingCTA from "@/components/MailingCTA";
import Footer from "@/components/Footer";
import { EDITIONS } from "@/lib/gallery";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Gallery",
  description: "Photos from Rave Realm editions, grouped night by night.",
};

export default function GalleryPage() {
  return (
    <>
      <HeroShell>
        <div className="container-x pb-16 pt-10 text-center sm:pb-20 sm:pt-14">
          <p className="eyebrow eyebrow-light">Gallery</p>
          <h1 className="display mx-auto mt-5 animate-rise text-[44px] text-white sm:text-[64px] lg:text-[76px]">
            Every edition, <span className="text-lime">one floor</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[48ch] text-[15px] leading-relaxed text-white/70">
            Our photographers shoot every edition and everything lands here within a week. Got your own clips? Tag{" "}
            {SITE.instagramHandle} on all your socials.
          </p>
        </div>
      </HeroShell>

      <section className="container-x pt-16 sm:pt-20">
        <p className="eyebrow mx-auto flex w-max">Browse by edition</p>
        <GalleryGrid editions={EDITIONS} />
        <p className="mt-16 text-center text-[12px] text-ink-muted">
          Shot at your edition and want a photo taken down?{" "}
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
