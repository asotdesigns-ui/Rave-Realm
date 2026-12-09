import { NEXT_EDITION, LINEUP } from "@/lib/site";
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

          {LINEUP.length > 0 ? (
            <>
              <ul className="mt-4 divide-y divide-white/10">
                {LINEUP.map((a) => (
                  <li key={a.name} className="flex items-center justify-between py-4">
                    <div>
                      <p className="font-display text-[18px] font-semibold tracking-[-0.02em] text-white">{a.name}</p>
                      <p className="text-[11px] text-white/50">
                        {[a.role, a.genre].filter(Boolean).join(" — ")}
                      </p>
                    </div>
                    {a.time ? (
                      <span className="rounded-full bg-lime/15 px-2.5 py-1 text-[10px] font-medium text-lime">{a.time}</span>
                    ) : (
                      <span className="h-1 w-5 rounded-full bg-white/20" />
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[11px] leading-relaxed text-white/45">
                Set times can shift by up to 30 minutes on the night.
              </p>
            </>
          ) : (
            <>
              <ul className="mt-4 divide-y divide-white/10" aria-hidden="true">
                {[68, 52, 60, 44, 56].map((w, i) => (
                  <li key={i} className="flex items-center justify-between py-4">
                    <div>
                      <span className="block h-3.5 rounded-full bg-white/15" style={{ width: `${w * 2.2}px` }} />
                      <span className="mt-2 block h-2 w-20 rounded-full bg-white/10" />
                    </div>
                    <span className="h-5 w-14 rounded-full bg-white/10" />
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-display text-[20px] font-semibold tracking-[-0.02em] text-white">
                Lineup announced soon
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-white/55">
                Residents open and close every Realm. Follow along on Instagram for the reveal.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
