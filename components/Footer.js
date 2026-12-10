import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { InstagramIcon, MailIcon } from "./Icons";
import BrandLogo from "./BrandLogo";
import Button from "./Button";

export default function Footer() {
  return (
    <footer className="shell mb-2 bg-ink text-white sm:mb-3">
      <div className="container-x pb-8 pt-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-block" aria-label={`${SITE.name} home`}>
              <BrandLogo height={100} />
            </Link>
            <p className="mt-5 max-w-[34ch] text-[13px] leading-relaxed text-white/60">
              Rave Realm is a bi-monthly rave series — six nights a year, one sound system. Film it and tag{" "}
              {SITE.instagramHandle}.
            </p>
            <div className="mt-7">
              <Button href="/tickets" size="sm">
                Buy Tickets
              </Button>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">Pages</p>
            <ul className="mt-5 space-y-3 text-[14px]">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-white/85 transition-colors hover:text-lime">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">Find us</p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${SITE.instagramHandle}`}
                title={SITE.instagramHandle}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:border-lime hover:bg-lime hover:text-ink"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label={`Email ${SITE.email}`}
                title={SITE.email}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:border-lime hover:bg-lime hover:text-ink"
              >
                <MailIcon size={18} />
              </a>
            </div>
            <p className="mt-5 text-[14px] text-white/50">{SITE.city}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.14em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p className="normal-case tracking-normal">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>18+ · Drink responsibly</p>
        </div>
      </div>
    </footer>
  );
}
