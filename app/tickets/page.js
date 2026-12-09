import HeroShell from "@/components/HeroShell";
import TicketSelector from "@/components/TicketSelector";
import FAQ from "@/components/FAQ";
import MailingCTA from "@/components/MailingCTA";
import Footer from "@/components/Footer";
import { Clock, Pin, Floor } from "@/components/Icons";
import { NEXT_EDITION, FAQS } from "@/lib/site";

const e = NEXT_EDITION;

export const metadata = {
  title: "Tickets",
  description: `${e.name} — Edition ${e.number}. ${e.dateLabel}, ${e.area}.`,
};

export default function TicketsPage() {
  const info = [
    {
      icon: <Clock />,
      title: e.timeLabel ? `Doors ${e.timeLabel}` : "Set times announced soon",
      body: "Come early if you want the opening set — residents open every Realm and the room fills fast after midnight.",
    },
    {
      icon: <Pin />,
      title: e.venue ?? e.area,
      body: "Exact address and gate number go out by email 48 hours before doors.",
    },
    {
      icon: <Floor />,
      title: "Phones down after 1 AM",
      body: "No filming on the main floor from 1am. Bar and courtyard are fair game. Our photographers cover the rest.",
    },
  ];

  const statusLine =
    e.ticketsStatus === "live"
      ? "Tickets are on sale now."
      : e.ticketsStatus === "sold-out"
        ? "This edition is sold out."
        : "Tickets drop soon — follow on Instagram to catch Tier 1.";

  return (
    <>
      <HeroShell>
        <div className="container-x pb-16 pt-10 text-center sm:pb-20 sm:pt-14">
          <p className="eyebrow eyebrow-light">Tickets</p>
          <h1 className="display mx-auto mt-5 max-w-[16ch] animate-rise text-[42px] text-white sm:text-[60px] lg:text-[70px]">
            {e.name} <span className="text-lime">— Edition {e.number}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[14px] leading-relaxed text-white/70">
            {e.dateLabel}
            {e.timeLabel ? ` · ${e.timeLabel}` : ""} · {e.venue ? `${e.venue}, ` : ""}
            {e.area}. {statusLine}
          </p>
        </div>
      </HeroShell>

      <section className="container-x pt-14 sm:pt-20">
        <TicketSelector />
      </section>

      <section className="container-x pt-16">
        <div className="grid gap-3 md:grid-cols-3">
          {info.map((i) => (
            <div key={i.title} className="rounded-[18px] bg-cloud p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-ink">{i.icon}</span>
              <h3 className="mt-6 font-display text-[16px] font-semibold tracking-[-0.02em]">{i.title}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-ink-muted">{i.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pt-20 sm:pt-28">
        <div className="text-center">
          <p className="eyebrow">Before you buy</p>
          <h2 className="display mx-auto mt-5 max-w-[16ch] text-[36px] sm:text-[46px]">Questions we get every edition</h2>
        </div>
        <FAQ items={FAQS} />
      </section>

      <MailingCTA />
      <Footer />
    </>
  );
}
