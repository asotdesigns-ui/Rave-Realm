"use client";

import { useEffect, useState } from "react";
import { TIERS, BOOKING_FEE, MAX_PER_TIER, NEXT_EDITION, SITE, formatNaira } from "@/lib/site";
import { Check, Minus, Plus, Ticket } from "./Icons";

const BADGE = {
  available: "bg-lime text-ink",
  limited: "bg-lime text-ink",
  "sold-out": "bg-ink/10 text-ink/50",
  soon: "bg-ink/10 text-ink/70",
};

const STATUS_LABEL = {
  available: "On sale now",
  limited: "Limited",
  "sold-out": "Sold out",
  soon: "Coming soon",
};

export default function TicketSelector() {
  const [qty, setQty] = useState({});
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // /tickets?preview=1 lets staff test checkout before tiers go on sale (works with Paystack test keys only)
  const [preview, setPreview] = useState(false);
  useEffect(() => {
    setPreview(new URLSearchParams(window.location.search).get("preview") === "1");
  }, []);
  const e = NEXT_EDITION;

  const buyable = (t) =>
    t.price != null && (t.status === "available" || t.status === "limited" || (preview && t.status === "soon"));
  const set = (id, n) => setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(MAX_PER_TIER, n)) }));

  const subtotal = TIERS.reduce((s, t) => s + (buyable(t) ? (qty[t.id] || 0) * t.price : 0), 0);
  const fee = Math.round(subtotal * BOOKING_FEE);
  const total = subtotal + fee;
  const count = Object.values(qty).reduce((a, b) => a + b, 0);
  const anyLive = TIERS.some(buyable);

  async function checkout(ev) {
    ev.preventDefault();
    if (busy || count === 0) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...buyer, items: qty, preview }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || "Something went wrong. Please try again.");
      window.location.assign(data.url);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const field =
    "w-full rounded-full border border-ink/15 bg-white px-4 py-2.5 text-[13px] text-ink outline-none placeholder:text-ink/35 focus:border-ink/40";

  return (
    <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
      {preview ? (
        <p className="rounded-[14px] bg-[#F5A300]/15 px-4 py-3 text-[12px] text-ink lg:col-span-2">
          <strong>Test preview.</strong> Tiers marked &ldquo;soon&rdquo; can be bought here with Paystack test cards only. The public tickets page is unchanged.
        </p>
      ) : null}
      <div className="space-y-3">
        {TIERS.map((t, i) => {
          const live = buyable(t);
          const featured = live && i === TIERS.findIndex(buyable);
          const dark = featured;
          return (
            <div
              key={t.id}
              className={`rounded-[18px] border p-5 sm:p-6 ${
                dark ? "border-ink bg-ink text-white" : t.status === "sold-out" ? "border-ink/10 bg-cloud/60" : "border-ink/10 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className={t.status === "sold-out" ? "opacity-50" : ""}>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] ${
                      live ? "bg-lime text-ink" : BADGE[t.status]
                    }`}
                  >
                    {live ? STATUS_LABEL[t.status] : t.status === "soon" ? t.badge : STATUS_LABEL[t.status]}
                  </span>
                  <h3 className="mt-3 font-display text-[22px] font-semibold tracking-[-0.02em]">{t.name}</h3>
                  <p className={`mt-1 text-[12px] ${dark ? "text-white/60" : "text-ink-muted"}`}>
                    {t.price != null ? (
                      <>
                        {formatNaira(t.price)} {t.perTable ? "per table" : "per person"} · plus{" "}
                        {Math.round(BOOKING_FEE * 100)}% booking fee
                      </>
                    ) : (
                      "Price announced soon"
                    )}
                  </p>
                </div>

                {live ? (
                  <div
                    className={`flex items-center gap-1 rounded-full p-1 ${dark ? "bg-white/10" : "bg-cloud"}`}
                    aria-label={`${t.name} quantity`}
                  >
                    <button
                      type="button"
                      onClick={() => set(t.id, (qty[t.id] || 0) - 1)}
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${dark ? "text-white/70" : "text-ink/60"}`}
                      aria-label={`Remove one ${t.name}`}
                    >
                      <Minus />
                    </button>
                    <span className="w-5 text-center text-[13px] font-medium tabular-nums">{qty[t.id] || 0}</span>
                    <button
                      type="button"
                      onClick={() => set(t.id, (qty[t.id] || 0) + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-lime text-ink"
                      aria-label={`Add one ${t.name}`}
                    >
                      <Plus />
                    </button>
                  </div>
                ) : (
                  <span className="shrink-0 rounded-full border border-ink/15 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ink/50">
                    {t.status === "sold-out" ? "Sold out" : "Soon"}
                  </span>
                )}
              </div>

              <ul className={`mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[12px] ${dark ? "text-white/80" : "text-ink/70"}`}>
                {t.perks.map((p) => (
                  <li key={p} className="flex items-center gap-1.5">
                    <span className={dark ? "text-lime" : "text-lime-deep"}>
                      <Check />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <aside className="rounded-[18px] border border-ink/10 bg-cloud/50 p-6 lg:sticky lg:top-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted">Your order</p>
        <h3 className="mt-3 font-display text-[20px] font-semibold tracking-[-0.02em]">{e.name}</h3>
        <p className="mt-1 text-[12px] text-ink-muted">
          {e.dateLabel} · {e.venue ?? e.area}
        </p>

        <div className="mt-5 border-t border-ink/10 pt-5 text-[12px] text-ink/70">
          {anyLive ? (
            count > 0 ? (
              <ul className="space-y-1.5">
                {TIERS.filter((t) => qty[t.id] > 0).map((t) => (
                  <li key={t.id} className="flex justify-between">
                    <span>
                      {qty[t.id]} × {t.name}
                    </span>
                    <span>{formatNaira(qty[t.id] * t.price)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Pick a tier to start. You&apos;ll pay securely with Paystack, and your QR tickets appear right after.</p>
            )
          ) : (
            <p>Tickets for Edition {e.number} go on sale soon. {e.ticketsNote}</p>
          )}
        </div>

        <dl className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-[12px]">
          <div className="flex justify-between text-ink/70">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{formatNaira(subtotal)}</dd>
          </div>
          <div className="flex justify-between text-ink/70">
            <dt>Booking fee ({Math.round(BOOKING_FEE * 100)}%)</dt>
            <dd className="tabular-nums">{formatNaira(fee)}</dd>
          </div>
          <div className="flex items-end justify-between pt-4">
            <dt className="text-ink/70">Total</dt>
            <dd className="display text-[28px] tabular-nums">{formatNaira(total)}</dd>
          </div>
        </dl>

        {anyLive ? (
          <form onSubmit={checkout} className="mt-5 space-y-2.5">
            {count > 0 ? (
              <>
                <input
                  className={field}
                  required
                  autoComplete="name"
                  placeholder="Full name"
                  aria-label="Full name"
                  value={buyer.name}
                  onChange={(ev) => setBuyer({ ...buyer, name: ev.target.value })}
                />
                <input
                  className={field}
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="Email address"
                  aria-label="Email"
                  value={buyer.email}
                  onChange={(ev) => setBuyer({ ...buyer, email: ev.target.value })}
                />
                <input
                  className={field}
                  type="tel"
                  autoComplete="tel"
                  placeholder="WhatsApp number (optional)"
                  aria-label="Phone"
                  value={buyer.phone}
                  onChange={(ev) => setBuyer({ ...buyer, phone: ev.target.value })}
                />
              </>
            ) : null}
            {error ? <p className="px-1 text-[12px] text-[#C0262D]" role="alert">{error}</p> : null}
            <button
              type="submit"
              disabled={count === 0 || busy}
              className={`flex w-full items-center justify-center gap-2 rounded-full py-3 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                count > 0 && !busy ? "bg-lime text-ink hover:bg-lime-hover" : "bg-ink/10 text-ink/40"
              }`}
            >
              <Ticket /> {count === 0 ? "Select tickets" : busy ? "Opening Paystack…" : `Pay ${formatNaira(total)}`}
            </button>
          </form>
        ) : (
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-ink-soft"
          >
            Get notified on Instagram
          </a>
        )}

        <p className="mt-4 text-[10px] leading-relaxed text-ink-muted">
          18+ only. Payments are handled by Paystack — we never see your card details.
        </p>
      </aside>
    </div>
  );
}
