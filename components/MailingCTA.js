import { SITE } from "@/lib/site";
import Button from "./Button";

export default function MailingCTA() {
  return (
    <section className="container-x py-16 sm:py-24">
      <div className="rounded-[24px] bg-lime px-6 py-14 text-center sm:px-12 sm:py-16">
        <h2 className="display text-[34px] text-ink sm:text-[46px]">Dates drop to the list first</h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-[14px] leading-relaxed text-ink/80">
          Tier 1 has sold out in under 48 hours for the last four editions. The mailing list and Instagram get the
          link before anyone else.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={SITE.instagram} variant="dark" size="sm">
            Follow {SITE.instagramHandle}
          </Button>
          <Button href="/tickets" variant="light" size="sm" arrow={false} className="!py-2">
            See ticket tiers
          </Button>
        </div>
      </div>
    </section>
  );
}
