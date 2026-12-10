import Image from "next/image";
import HeroShell from "@/components/HeroShell";
import Marquee from "@/components/Marquee";
import Button from "@/components/Button";
import NextEdition from "@/components/NextEdition";
import MailingCTA from "@/components/MailingCTA";
import Footer from "@/components/Footer";
import PhotoTile from "@/components/PhotoTile";
import { Clock, Sound, Spark, Music, Floor, Star } from "@/components/Icons";
import { NEXT_EDITION, PARTNERS, SITE } from "@/lib/site";

const pad = (n) => String(n).padStart(2, "0");

function StatCards() {
  return (
    <div className="mx-auto mt-14 flex max-w-[920px] flex-wrap items-end justify-center gap-3 pb-16 sm:mt-16 sm:flex-nowrap sm:gap-0 sm:pb-20">
      <div className="w-[46%] text-left rotate-[-6deg] rounded-[18px] bg-white p-4 text-ink shadow-2xl sm:-mr-2 sm:w-[190px] sm:translate-y-4 sm:p-5">
        <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-ink-muted">Capacity</p>
        <p className="display mt-10 text-[30px] sm:mt-14">500</p>
        <p className="mt-1 text-[11px] text-ink-muted">One room, one stack</p>
      </div>
      <div className="w-[46%] text-left rotate-[-3deg] rounded-[18px] bg-white p-4 text-ink shadow-2xl sm:-mr-2 sm:w-[190px] sm:translate-y-1 sm:p-5">
        <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-ink-muted">Doors open</p>
        <p className="display mt-10 text-[30px] sm:mt-14">10 PM</p>
        <p className="mt-1 text-[11px] text-ink-muted">Open till sunrise</p>
      </div>
      <div className="z-10 w-full text-center sm:w-[180px]">
        <div className="glass rounded-[18px] px-4 py-6 text-white">
          <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
            <Clock />
          </span>
          <p className="mt-4 font-display text-[18px] font-semibold tracking-[-0.02em]">Seven hours</p>
          <p className="mt-1 text-[11px] text-white/60">10 PM — 5 AM, no cut-off</p>
        </div>
        <p className="mt-3 text-[11px] text-white/60">Rated 4.9/5 by 4,900+ ravers</p>
        <div className="mt-1.5 flex justify-center gap-1 text-lime">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} />
          ))}
        </div>
      </div>
      <div className="w-[46%] text-left rotate-[4deg] rounded-[18px] bg-ink p-4 text-white shadow-2xl sm:-ml-2 sm:w-[180px] sm:-translate-y-3 sm:p-5">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime text-ink">
          <Spark size={12} />
        </span>
        <p className="mt-9 text-[12px] leading-snug text-white/85">
          Residents open and close every Realm. Guests play in between.
        </p>
      </div>
      <div className="w-[46%] text-left rotate-[7deg] rounded-[18px] bg-lime p-4 text-ink shadow-2xl sm:-ml-2 sm:w-[190px] sm:translate-y-2 sm:p-5">
        <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-ink/60">Sound</p>
        <p className="display mt-10 text-[30px] sm:mt-14">24kW</p>
        <p className="mt-1 text-[11px] text-ink/70">Tuned to the room</p>
      </div>
    </div>
  );
}

const PILLARS = [
  {
    icon: <Sound />,
    title: "The Sound",
    body: "A 24kW stack tuned for the room, not the rider. Sub you feel in your ribs, tops you can still talk over at the bar.",
  },
  {
    icon: <Music />,
    title: "The Lineup",
    body: "No headliner announced before the openers. We book the room's own DJs first and let the night build in one direction.",
  },
  {
    icon: <Floor />,
    title: "The Floor",
    body: "Welfare crew in green, water free all night, and cameras welcome. Film it, post it, tag @raverealm_. The floor belongs to whoever showed up to dance.",
  },
];

export default function HomePage() {
  const e = NEXT_EDITION;
  return (
    <>
      <HeroShell>
        <div className="container-x pt-10 text-center sm:pt-16">
          <h1 className="display mx-auto max-w-[14ch] animate-rise text-[44px] text-white sm:text-[68px] lg:text-[82px]">
            The night opens <span className="block">every <span className="text-lime">two months</span></span>
          </h1>
          <p className="mx-auto mt-6 max-w-[48ch] text-[15px] leading-relaxed text-white/70">
            Rave Realm is a bi-monthly rave on the Lagos Mainland. Six editions a year, one sound system, and a floor that
            belongs to whoever showed up to dance.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/gallery" variant="glass" arrow={false} size="sm" className="!py-2.5">
              See past editions
            </Button>
            <Button href="/tickets">Get tickets</Button>
          </div>
          <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-white/55">
            Edition {pad(e.number)} · {e.dateLabel} · {e.area}
          </p>
          <StatCards />
        </div>
      </HeroShell>

      <Marquee />

      {/* About teaser */}
      <section className="container-x py-20 sm:py-28">
        <div className="text-center">
          <p className="eyebrow">About us</p>
          <h2 className="display mx-auto mt-5 max-w-[20ch] text-[36px] sm:text-[52px]">
            A rave built for the floor{" "}
            <span className="inline-flex h-8 w-8 translate-y-[-4px] items-center justify-center rounded-full bg-haze-violet align-middle text-white">
              <Sound />
            </span>{" "}
            first, <span className="text-ink/35">the lineup</span>{" "}
            <span className="inline-flex h-8 w-8 translate-y-[-4px] items-center justify-center rounded-full bg-lime align-middle text-ink">
              <Spark />
            </span>{" "}
            <span className="text-ink/35">second</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-3">
          <div className="relative min-h-[300px] overflow-hidden rounded-[18px] photo-fill p-3">
            <div className="absolute bottom-3 left-3 right-3 rounded-[14px] bg-white p-4">
              <p className="display text-[26px]">12k+</p>
              <p className="mt-1 text-[11px] leading-snug text-ink-muted">
                Ravers through the doors since the first warehouse night in 2023.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[18px] bg-cloud p-6">
            <div>
              <p className="text-[11px] text-ink-muted">Editions that sold out</p>
              <p className="display mt-1 text-[34px]">100%</p>
            </div>
            <div className="mt-10">
              <div className="flex -space-x-1.5">
                {["bg-haze-violet", "bg-haze-magenta", "bg-lime", "bg-haze-cyan"].map((c) => (
                  <span key={c} className={`h-6 w-6 rounded-full border-2 border-cloud ${c}`} />
                ))}
              </div>
              <p className="mt-4 font-display text-[18px] font-semibold leading-snug tracking-[-0.02em] text-ink">
                Film it. Post it. Tag us.
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink/75">
                Record the night and tag{" "}
                <a href={SITE.instagram} target="_blank" rel="noreferrer" className="font-medium text-ink underline underline-offset-2">
                  {SITE.instagramHandle}
                </a>{" "}
                on all your socials.
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="rounded-[18px] bg-lime p-6">
              <p className="text-[11px] text-ink/70">Nights a year</p>
              <p className="display mt-1 text-[34px]">6</p>
              <p className="mt-3 max-w-[30ch] text-[12px] leading-snug text-ink/75">
                One every two months. Scarcity is deliberate — it buys us eight weeks to build each room properly.
              </p>
            </div>
            <div className="flex items-end justify-between rounded-[18px] bg-ink p-6 text-white">
              <p className="max-w-[18ch] text-[11px] leading-snug text-white/60">
                Artists booked, mostly first-time headliners
              </p>
              <p className="display text-[34px]">40+</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Realm pillars */}
      <section className="container-x pb-20 sm:pb-28">
        <div className="text-center">
          <p className="eyebrow">The Realm</p>
          <h2 className="display mx-auto mt-5 max-w-[18ch] text-[36px] sm:text-[48px]">Three things we refuse to get wrong</h2>
          <p className="mt-4 text-[14px] text-ink-muted">Everything else about the night can change. These do not.</p>
          <div className="mt-7">
            <Button href="/about" variant="dark" size="sm">
              Read our story
            </Button>
          </div>
        </div>

        <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div key={p.title} className="rounded-[18px] border border-ink/10 p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-ink">{p.icon}</span>
              <h3 className="mt-12 font-display text-[17px] font-semibold tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">{p.body}</p>
            </div>
          ))}
          <PhotoTile src="/gallery/edition-13/DSC01537.jpg" alt="The booth packed out at Rave Realm Anniversary 3.0" caption="Anniversary 3.0" className="min-h-[260px]" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" />
        </div>
      </section>

      <NextEdition />

      {/* Partners */}
      <section className="container-x pt-16 sm:pt-20">
        <div className="flex flex-col items-center justify-between gap-6 rounded-[18px] border border-ink/10 px-6 py-6 sm:flex-row sm:px-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <p className="eyebrow">Partners</p>
            {PARTNERS.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noreferrer" className="block opacity-80 transition-opacity hover:opacity-100">
                {p.logo ? (
                  <Image src={p.logo} alt={p.name} width={152} height={40} className="h-10 w-auto object-contain" />
                ) : (
                  <span className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink/70">{p.name}</span>
                )}
              </a>
            ))}
          </div>
          <Button href={`mailto:${SITE.email}?subject=Partnering%20with%20Rave%20Realm`} variant="dark" size="sm">
            Partner with us
          </Button>
        </div>
      </section>

      <MailingCTA />
      <Footer />
    </>
  );
}
