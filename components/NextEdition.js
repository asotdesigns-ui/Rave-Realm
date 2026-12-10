import { NEXT_EDITION, LINEUP, LINEUP_TBA } from "@/lib/site";
import { Clock, Pin, Ticket } from "./Icons";
import Button from "./Button";

const pad = (n) => String(n).padStart(2, "0");

export default function NextEdition() {
  const e = NEXT_EDITION;
  const rows = [
    { icon: <Clock />, title: e.dateLabel, sub: e.timeLabel ?? "Set times announced soon" },
    { icon: <Pin />, title: e.venue ?? e.area, sub: e.venue ? e.area : "Exact venue announced soon" },
    {
      icon: <Ticket />,
      title:
        e.ticketsStatus === "live" ? "Tickets on sale now" : e.ticketsStatus === "sold-out" ? "Sold out" : "Tickets on sale soon",
      sub: e.ticketsNote,
    },
  ];

  return (
    <section className="shell haze grain relative" id="next-edition">
      <div className="container-x relative z-10 grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <p className="eyebrow eyebrow-light">Next edition</p>
          <h2 className="display mt-5 text-[44px] text-white sm:text-[56px]">{e.name}</h2>
          <p className="mt-3 text-[13px] text-white/60">Edition {pad(e.number)}</p>

          <ul className="mt-9 space-y-5">
            {rows.map((r) => (
              <li key={r.title} className="flex items-start gap-4">
                <span className="glass flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lime">
                  {r.icon}
                </span>
                <span>
                  <span className="block text-[14px] font-medium text-white">{r.title}</span>
                  <span className="block text-[12px] text-white/55">{r.sub}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button href="/tickets" size="sm">
              {e.ticketsStatus === "live" ? "Buy tickets" : "Ticket details"}
            </Button>
          </div>
        </div>

        <div className="glass rounded-[22px] p-6 sm:p-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/50">Running order</p>

          <ul className="mt-4 divide-y divide-white/10">
            {LINEUP.map((a) => (
              <li key={a.name} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-display text-[18px] font-semibold tracking-[-0.02em] text-white">
                    {a.name}
                    {a.headliner && (
                      <span className="ml-2 rounded-full bg-lime px-2 py-0.5 align-middle text-[9px] font-semibold uppercase tracking-[0.14em] text-ink">
                        Headliner
                      </span>
                    )}
                  </p>
                  <p className="text-[11px] text-white/50">{[a.role, a.genre].filter(Boolean).join(" — ")}</p>
                </div>
                {a.time ? (
                  <span className="shrink-0 rounded-full bg-lime/15 px-2.5 py-1 text-[10px] font-medium text-lime">
                    {a.time}
                  </span>
                ) : (
                  <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white/55">
                    {/resident/i.test(a.role ?? "") ? "Resident" : "Guest"}
                  </span>
                )}
              </li>
            ))}
            {LINEUP_TBA && (
              <li className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-display text-[18px] font-semibold tracking-[-0.02em] text-white/45">
                    {LINEUP_TBA.title}
                  </p>
                  <p className="text-[11px] text-white/45">{LINEUP_TBA.note}</p>
                </div>
                <span className="shrink-0 rounded-full border border-dashed border-white/25 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white/45">
                  TBA
                </span>
              </li>
            )}
          </ul>
          <p className="mt-5 text-[11px] leading-relaxed text-white/45">
            Residents open and close every Realm. Set times are announced the week of the event.
          </p>
        </div>
      </div>
    </section>
  );
}
