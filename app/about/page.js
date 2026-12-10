import HeroShell from "@/components/HeroShell";
import Marquee from "@/components/Marquee";
import Button from "@/components/Button";
import PhotoTile from "@/components/PhotoTile";
import MailingCTA from "@/components/MailingCTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us",
  description: "Rave Realm started in 2023 with 180 people, a hired sound system and tickets sold by DM.",
};

const STATS = [
  { value: "12k+", label: "Ravers through the doors since 2023", tone: "bg-cloud" },
  { value: "6", label: "Editions a year — one every two months", tone: "bg-lime" },
  { value: "40+", label: "Artists booked, mostly first-time headliners", tone: "bg-cloud" },
  { value: "8", label: "Cities that have asked us to travel", tone: "bg-ink text-white", muted: "text-white/60" },
];

const RULES = [
  {
    title: "Every two months, not every weekend",
    body: "Scarcity is the point. Six nights a year means we can build each one properly instead of filling a calendar.",
  },
  {
    title: "The floor sets the rules",
    body: "No pushing to the front, no tolerance for anyone making the room smaller. Welfare crew is always visible — and cameras are welcome.",
  },
  {
    title: "Local first, always",
    body: "Residents open and close every Realm. Visiting artists play in between — never over the people who built the room.",
  },
];

const TIMELINE = [
  { year: "2023", title: "First Realm", body: "180 people in a Yaba warehouse, one hired stack, tickets sold by DM." },
  { year: "2024", title: "The residency", body: "Went bi-monthly and built the residency around our own DJs. First sell-out in under 48 hours." },
  { year: "2025", title: "Own the sound", body: "Bought the sound system and added the welfare crew." },
  {
    year: "2026",
    title: "Three years in",
    body: "500+ guests at The All White Affair, Jameson came on board, and Edition 13 marked three years of the Realm.",
  },
];

const RESIDENTS = [
  { name: "Bazz", role: "Resident DJ", note: "Afrobeat" },
  { name: "Fixus", role: "Resident DJ", note: "Afro House / 3 Step" },
  { name: "Joebezt", role: "Resident hypeman", note: "On the mic all night" },
];

export default function AboutPage() {
  return (
    <>
      <HeroShell>
        <div className="container-x pb-20 pt-10 text-center sm:pb-24 sm:pt-14">
          <p className="eyebrow eyebrow-light">About us</p>
          <h1 className="display mx-auto mt-5 max-w-[14ch] animate-rise text-[44px] text-white sm:text-[64px] lg:text-[76px]">
            We only throw six parties <span className="text-lime">a year</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[46ch] text-[15px] leading-relaxed text-white/70">
            Rave Realm started in 2023 with 180 people, a hired sound system and tickets sold by DM. The format hasn&apos;t
            changed much — it just got louder.
          </p>
          <div className="mt-8">
            <Button href="/tickets">Get tickets</Button>
          </div>
        </div>
      </HeroShell>

      <Marquee />

      {/* Story */}
      <section className="container-x grid gap-10 py-20 sm:py-28 lg:grid-cols-2 lg:items-center">
        <PhotoTile src="/gallery/edition-13/DSC01103.jpg" alt="The Our Journey So Far wall at Rave Realm Anniversary 3.0" caption="Our journey so far · Anniversary 3.0" className="min-h-[340px] sm:min-h-[420px]" sizes="(min-width: 1024px) 50vw, 100vw" />
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="display mt-5 text-[34px] sm:text-[44px]">Built by people who kept leaving parties early</h2>
          <div className="mt-6 space-y-4 text-[14px] leading-relaxed text-ink/75">
            <p>
              Lagos has no shortage of nights out. What it had less of, in 2023, was a room where the sound was worth
              standing in front of. So we borrowed a stack, found a warehouse in
              Yaba, and sold 180 tickets through Instagram DMs.
            </p>
            <p>
              We went bi-monthly the next year — not because demand dropped, but because eight weeks between editions is
              what it takes to tune a room, book properly and pay everyone on time. In 2025 we stopped hiring sound and
              bought our own.
            </p>
            <p>
              Thirteen editions in, the rules are the same ones we wrote on the first night: residents open and close,
              water is free, and the floor belongs to whoever showed up to dance.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-x">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className={`rounded-[18px] p-6 ${s.tone}`}>
              <p className="display text-[34px]">{s.value}</p>
              <p className={`mt-3 text-[12px] leading-snug ${s.muted ?? "text-ink/65"}`}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rules */}
      <section className="container-x py-20 sm:py-28">
        <div className="text-center">
          <p className="eyebrow">What we hold to</p>
          <h2 className="display mx-auto mt-5 max-w-[18ch] text-[36px] sm:text-[48px]">Three rules that shape every edition</h2>
        </div>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {RULES.map((r) => (
            <div key={r.title} className="rounded-[18px] border border-ink/10 p-6">
              <h3 className="font-display text-[18px] font-semibold leading-tight tracking-[-0.02em]">{r.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">{r.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="container-x pb-20 sm:pb-28">
        <p className="eyebrow">Thirteen editions in</p>
        <h2 className="display mt-4 text-[34px] sm:text-[44px]">How the Realm grew</h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-[18px] bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE.map((t) => (
            <li key={t.year} className="bg-white p-6">
              <p className="text-[12px] font-medium text-lime-deep">{t.year}</p>
              <h3 className="mt-4 font-display text-[17px] font-semibold tracking-[-0.02em]">{t.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Residents */}
      <section className="container-x">
        <div className="text-center">
          <p className="eyebrow">The residents</p>
          <h2 className="display mx-auto mt-5 max-w-[16ch] text-[36px] sm:text-[48px]">The people who run the room</h2>
          <p className="mt-4 text-[14px] text-ink-muted">They open and close every Realm. Guests play in between.</p>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-3">
          {RESIDENTS.map((c) => (
            <div key={c.name} className="overflow-hidden rounded-[18px] bg-cloud">
              <PhotoTile caption={c.name} className="h-[240px] rounded-none" />
              <div className="p-5">
                <p className="font-display text-[18px] font-semibold tracking-[-0.02em]">{c.name}</p>
                <p className="mt-0.5 text-[12px] text-ink-muted">
                  {c.role} · {c.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <MailingCTA />
      <Footer />
    </>
  );
}
