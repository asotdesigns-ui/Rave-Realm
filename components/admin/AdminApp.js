"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import BrandLogo from "@/components/BrandLogo";
import { NEXT_EDITION, formatNaira } from "@/lib/site";

const Scanner = dynamic(() => import("./Scanner"), { ssr: false });

const fmtDate = (iso) =>
  iso ? new Date(iso).toLocaleString("en-NG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Africa/Lagos" }) : "—";

const STATUS_PILL = {
  paid: "bg-lime text-ink",
  pending: "bg-ink/10 text-ink/60",
  failed: "bg-[#D92D20]/10 text-[#B42318]",
};

export default function AdminApp() {
  const [authed, setAuthed] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [edition, setEdition] = useState(String(NEXT_EDITION.number));
  const [status, setStatus] = useState("paid");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);
  const [view, setView] = useState("orders"); // "orders" | "guests"
  const [scanning, setScanning] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/orders${edition === "all" ? "" : `?edition=${edition}`}`, { cache: "no-store" });
      if (res.status === 401) return setAuthed(false);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Couldn't load orders.");
      setOrders(data.orders || []);
      setAuthed(true);
      setLoadError("");
      setUpdatedAt(new Date());
    } catch (err) {
      setLoadError(err.message);
      setAuthed((a) => (a === null ? true : a));
    } finally {
      setLoading(false);
    }
  }, [edition]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!authed || scanning) return;
    const id = setInterval(load, 30000);
    return () => clearInterval(id);
  }, [authed, scanning, load]);

  const sales = useMemo(() => orders.filter((o) => (o.kind || "sale") === "sale"), [orders]);
  const guests = useMemo(() => orders.filter((o) => o.kind === "guest"), [orders]);
  const paid = useMemo(() => sales.filter((o) => o.status === "paid"), [sales]);
  const stats = useMemo(() => {
    const tickets = paid.flatMap((o) => o.tickets);
    const byTier = {};
    for (const t of tickets) {
      const b = (byTier[t.tier_name] ||= { tickets: 0, people: 0, inTickets: 0, inPeople: 0 });
      b.tickets += 1;
      b.people += t.admits;
      if (t.checked_in_at) {
        b.inTickets += 1;
        b.inPeople += t.admits;
      }
    }
    const guestTickets = guests.flatMap((o) => o.tickets);
    return {
      guests: guests.length,
      guestPeople: guestTickets.reduce((s, t) => s + t.admits, 0),
      guestIn: guestTickets.filter((t) => t.checked_in_at).reduce((s, t) => s + t.admits, 0),
      revenue: paid.reduce((s, o) => s + o.subtotal, 0),
      fees: paid.reduce((s, o) => s + o.fee, 0),
      orders: paid.length,
      tickets: tickets.length,
      people: tickets.reduce((s, t) => s + t.admits, 0),
      inPeople: tickets.filter((t) => t.checked_in_at).reduce((s, t) => s + t.admits, 0),
      inTickets: tickets.filter((t) => t.checked_in_at).length,
      byTier,
    };
  }, [paid, guests]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sales.filter((o) => {
      if (status !== "all" && o.status !== status) return false;
      if (!q) return true;
      const hay = [o.buyer_name, o.email, o.phone, o.reference, ...o.tickets.map((t) => t.code)].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [sales, status, query]);

  async function setCheckin(code, undo) {
    const res = await fetch("/api/admin/checkin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, undo }),
    });
    if (res.status === 401) return setAuthed(false);
    await load();
  }

  async function signOut() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
    setOrders([]);
  }

  function exportCsv() {
    const rows = [["Type", "Order", "Name", "Email", "Phone", "Ticket code", "Tier", "Admits", "Note", "Paid / added at", "Checked in at"]];
    for (const o of [...paid, ...guests])
      for (const t of o.tickets)
        rows.push([o.kind === "guest" ? "Guest list" : "Ticket", o.reference, o.buyer_name, o.email, o.phone || "", o.kind === "guest" ? "" : t.code, t.tier_name, t.admits, o.note || "", o.paid_at, t.checked_in_at || ""]);
    const csv = rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `rave-realm-tickets-${edition === "all" ? "all" : `edition-${edition}`}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (authed === null) return <Center>Loading…</Center>;
  if (authed === false) return <Login onDone={load} />;

  const editions = Array.from(new Set([NEXT_EDITION.number, ...orders.map((o) => o.edition)])).sort((a, b) => b - a);

  return (
    <div className="min-h-screen bg-cloud/60 pb-28">
      <header className="shell haze mt-2 text-white sm:mt-3">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="flex items-center gap-4">
            <BrandLogo height={44} />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">Admin</p>
              <p className="font-display text-[18px] font-semibold tracking-[-0.02em]">Tickets &amp; check-in</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={edition}
              onChange={(e) => setEdition(e.target.value)}
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[12px] text-white outline-none"
              aria-label="Edition"
            >
              {editions.map((n) => (
                <option key={n} value={String(n)} className="text-ink">
                  Edition {n}
                  {n === NEXT_EDITION.number ? ` · ${NEXT_EDITION.name}` : ""}
                </option>
              ))}
              <option value="all" className="text-ink">
                All editions
              </option>
            </select>
            <button type="button" onClick={signOut} className="rounded-full border border-white/20 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 hover:bg-white/10">
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="container-x pt-6">
        <button
          type="button"
          onClick={() => setScanning(true)}
          className="flex w-full items-center justify-center gap-3 rounded-[18px] bg-lime py-5 font-display text-[20px] font-semibold tracking-[-0.02em] text-ink hover:bg-lime-hover"
        >
          <QrIcon /> Verify tickets — scan QR
        </button>

        {loadError ? <p className="mt-4 rounded-[14px] bg-[#D92D20]/10 px-4 py-3 text-[13px] text-[#B42318]">{loadError}</p> : null}

        <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat
            label="Checked in"
            value={`${stats.inPeople + stats.guestIn} / ${stats.people + stats.guestPeople}`}
            sub={`people · ${stats.inTickets}/${stats.tickets} tickets · ${stats.guestIn}/${stats.guestPeople} guest list`}
            highlight
          />
          <Stat label="Tickets sold" value={stats.tickets} sub={`${stats.people} people · ${stats.orders} paid orders`} />
          <Stat label="Ticket revenue" value={formatNaira(stats.revenue)} sub={`+ ${formatNaira(stats.fees)} booking fees`} />
          <Stat label="Guest list" value={stats.guests} sub={`${stats.guestPeople} people incl. plus-ones · ${stats.guestIn} in`} />
        </section>

        {Object.keys(stats.byTier).length ? (
          <section className="mt-3 rounded-[18px] bg-white p-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted">By tier</p>
            <div className="mt-3 grid gap-x-8 gap-y-2 text-[13px] sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(stats.byTier).map(([name, b]) => (
                <div key={name} className="flex justify-between border-b border-ink/5 py-1.5">
                  <span>{name}</span>
                  <span className="tabular-nums text-ink-muted">
                    {b.inTickets}/{b.tickets} in
                  </span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-6 flex gap-2">
          {[
            ["orders", `Ticket orders (${sales.length})`],
            ["guests", `Guest list (${guests.length})`],
          ].map(([v, label]) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`flex-1 rounded-full py-3 text-[11px] font-medium uppercase tracking-[0.14em] sm:flex-none sm:px-6 ${view === v ? "bg-ink text-white" : "bg-white text-ink/60 hover:text-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {view === "guests" ? (
          <GuestList
            guests={guests}
            edition={edition === "all" ? NEXT_EDITION.number : Number(edition)}
            reload={load}
            setCheckin={setCheckin}
            onSignedOut={() => setAuthed(false)}
          />
        ) : (
        <section className="mt-3 rounded-[18px] bg-white">
          <div className="flex flex-wrap items-center gap-2 border-b border-ink/10 p-4">
            {["paid", "pending", "failed", "all"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] ${status === s ? "bg-ink text-white" : "bg-cloud text-ink/60 hover:text-ink"}`}
              >
                {s} ({s === "all" ? sales.length : sales.filter((o) => o.status === s).length})
              </button>
            ))}
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, phone, order or ticket code"
              className="ml-auto w-full rounded-full border border-ink/15 px-4 py-2 text-[13px] outline-none focus:border-ink/40 sm:w-[340px]"
            />
          </div>
          <div className="flex items-center justify-between px-4 py-2 text-[11px] text-ink-muted">
            <span>
              {loading ? "Refreshing…" : updatedAt ? `Updated ${updatedAt.toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true, timeZone: "Africa/Lagos" })}` : ""}
            </span>
            <span className="flex gap-3">
              <button type="button" onClick={load} className="underline hover:text-ink">
                Refresh
              </button>
              <button type="button" onClick={exportCsv} className="underline hover:text-ink">
                Export CSV
              </button>
            </span>
          </div>

          {visible.length === 0 ? (
            <p className="px-4 pb-10 pt-6 text-center text-[13px] text-ink-muted">
              {sales.length === 0 ? "No orders yet for this edition." : "No orders match."}
            </p>
          ) : (
            <ul className="divide-y divide-ink/10">
              {visible.map((o) => {
                const inCount = o.tickets.filter((t) => t.checked_in_at).length;
                const isOpen = open === o.id;
                return (
                  <li key={o.id}>
                    <button type="button" onClick={() => setOpen(isOpen ? null : o.id)} className="grid w-full gap-1 px-4 py-3.5 text-left hover:bg-cloud/50 sm:grid-cols-[1.4fr_1.4fr_0.8fr_0.7fr] sm:items-center sm:gap-4">
                      <div>
                        <p className="text-[14px] font-medium">{o.buyer_name}</p>
                        <p className="text-[12px] text-ink-muted">
                          {o.email}
                          {o.phone ? ` · ${o.phone}` : ""}
                        </p>
                      </div>
                      <p className="text-[12px] text-ink/70">{o.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}</p>
                      <div className="text-[12px]">
                        <p className="font-medium tabular-nums">{formatNaira(o.total)}</p>
                        <p className="text-ink-muted">{fmtDate(o.paid_at || o.created_at)}</p>
                      </div>
                      <div className="flex items-center gap-2 sm:justify-end">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${STATUS_PILL[o.status]}`}>{o.status}</span>
                        {o.status === "paid" ? (
                          <span className="text-[12px] tabular-nums text-ink-muted">
                            {inCount}/{o.tickets.length} in
                          </span>
                        ) : null}
                      </div>
                    </button>
                    {isOpen ? (
                      <div className="bg-cloud/50 px-4 pb-4 pt-1">
                        <p className="py-2 font-mono text-[11px] text-ink-muted">
                          Order {o.reference}
                          {o.channel ? ` · paid by ${o.channel}` : ""}
                        </p>
                        {o.status === "paid" ? <ShareTickets order={o} /> : null}
                        {o.tickets.length === 0 ? (
                          <p className="text-[12px] text-ink-muted">No tickets — this order wasn&apos;t paid.</p>
                        ) : (
                          <ul className="space-y-2">
                            {o.tickets.map((t) => (
                              <li key={t.code} className="flex flex-wrap items-center gap-3 rounded-[12px] bg-white px-3 py-2.5 text-[12px]">
                                <span className="font-mono text-[13px]">{t.code}</span>
                                <span className="text-ink/70">
                                  {t.tier_name} · admits {t.admits}
                                </span>
                                <span className="ml-auto text-ink-muted">{t.checked_in_at ? `In at ${fmtDate(t.checked_in_at)}` : "Not checked in"}</span>
                                <button
                                  type="button"
                                  onClick={() => setCheckin(t.code, Boolean(t.checked_in_at))}
                                  className={`rounded-full px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] ${t.checked_in_at ? "border border-ink/15 text-ink/60" : "bg-ink text-white"}`}
                                >
                                  {t.checked_in_at ? "Undo" : "Check in"}
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        )}
      </main>

      {scanning ? (
        <Scanner
          onClose={() => {
            setScanning(false);
            load();
          }}
        />
      ) : null}
    </div>
  );
}

/** Names-only guest list: no tickets are sent; the door checks guests in by name. */
function GuestList({ guests, edition, reload, setCheckin, onSignedOut }) {
  const [form, setForm] = useState({ name: "", plusOnes: 0, note: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [confirmRemove, setConfirmRemove] = useState(null);

  async function add(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, edition }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (res.status === 401) return onSignedOut();
    if (!res.ok) return setError(data.error || "Couldn't add the guest.");
    setForm({ name: "", plusOnes: 0, note: "" });
    reload();
  }

  async function remove(reference) {
    const res = await fetch("/api/admin/guests", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference }),
    });
    if (res.status === 401) return onSignedOut();
    setConfirmRemove(null);
    reload();
  }

  const q = query.trim().toLowerCase();
  const list = guests
    .filter((g) => !q || [g.buyer_name, g.note].join(" ").toLowerCase().includes(q))
    .sort((a, b) => a.buyer_name.localeCompare(b.buyer_name));
  const input = "rounded-full border border-ink/15 bg-white px-4 py-2.5 text-[13px] outline-none focus:border-ink/40";

  return (
    <section className="mt-3 rounded-[18px] bg-white">
      <form onSubmit={add} className="grid gap-2 border-b border-ink/10 p-4 sm:grid-cols-[1.4fr_0.7fr_1.2fr_auto]">
        <input className={input} required placeholder="Guest name" aria-label="Guest name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <select className={input} aria-label="Plus-ones" value={form.plusOnes} onChange={(e) => setForm({ ...form, plusOnes: Number(e.target.value) })}>
          {Array.from({ length: 11 }, (_, n) => (
            <option key={n} value={n}>
              {n === 0 ? "No plus-ones" : `+${n}`}
            </option>
          ))}
        </select>
        <input className={input} placeholder="Note (e.g. guest DJ, Jameson)" aria-label="Note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        <button type="submit" disabled={busy} className="rounded-full bg-lime px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink hover:bg-lime-hover disabled:opacity-60">
          {busy ? "Adding…" : "Add guest"}
        </button>
        {error ? <p className="text-[12px] text-[#B42318] sm:col-span-4">{error}</p> : null}
      </form>

      <div className="p-4 pb-2">
        <input className={`${input} w-full`} placeholder="Find a guest by name" aria-label="Find a guest" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {list.length === 0 ? (
        <p className="px-4 pb-10 pt-6 text-center text-[13px] text-ink-muted">{guests.length === 0 ? "No guests yet for this edition." : "No guest by that name."}</p>
      ) : (
        <ul className="divide-y divide-ink/10">
          {list.map((g) => {
            const t = g.tickets[0];
            const inAt = t?.checked_in_at;
            return (
              <li key={g.id} className="flex flex-wrap items-center gap-3 px-4 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium">
                    {g.buyer_name}
                    {t && t.admits > 1 ? <span className="ml-2 text-ink-muted">+{t.admits - 1}</span> : null}
                  </p>
                  <p className="text-[12px] text-ink-muted">
                    {g.note ? `${g.note} · ` : ""}
                    {inAt ? `In at ${fmtDate(inAt)}` : "Not checked in"}
                  </p>
                </div>
                {confirmRemove === g.reference ? (
                  <>
                    <button type="button" onClick={() => remove(g.reference)} className="rounded-full bg-[#D92D20] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
                      Confirm remove
                    </button>
                    <button type="button" onClick={() => setConfirmRemove(null)} className="text-[11px] text-ink-muted underline">
                      Cancel
                    </button>
                  </>
                ) : (
                  <button type="button" onClick={() => setConfirmRemove(g.reference)} className="text-[11px] text-ink-muted underline hover:text-ink">
                    Remove
                  </button>
                )}
                {t ? (
                  <button
                    type="button"
                    onClick={() => setCheckin(t.code, Boolean(inAt))}
                    className={`rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] ${inAt ? "border border-ink/15 text-ink/60" : "bg-ink text-white"}`}
                  >
                    {inAt ? "Undo" : "Check in"}
                  </button>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/** Lets staff resend a buyer their ticket page (no email set up yet). */
function ShareTickets({ order }) {
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}/tickets/order/${order.reference}`;
  const message = `Hi ${order.buyer_name.split(" ")[0]}, here are your Rave Realm tickets for Edition ${order.edition}. Show the QR codes at the door: ${link}`;
  // Nigerian numbers like 0803… become 234803… for WhatsApp
  let phone = String(order.phone || "").replace(/\D/g, "");
  if (phone.startsWith("0")) phone = "234" + phone.slice(1);

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      window.prompt("Copy this ticket link:", link);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const btn = "rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em]";
  return (
    <div className="mb-3 flex flex-wrap gap-2">
      <button type="button" onClick={copy} className={`${btn} bg-ink text-white`}>
        {copied ? "Link copied" : "Copy ticket link"}
      </button>
      <a href={`https://wa.me/${phone.length >= 10 ? phone : ""}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className={`${btn} bg-[#25D366] text-white`}>
        Send on WhatsApp
      </a>
      <a href={link} target="_blank" rel="noreferrer" className={`${btn} border border-ink/15 text-ink/70`}>
        Open tickets
      </a>
    </div>
  );
}

function Stat({ label, value, sub, highlight }) {
  return (
    <div className={`rounded-[18px] p-5 ${highlight ? "bg-ink text-white" : "bg-white"}`}>
      <p className={`text-[10px] font-medium uppercase tracking-[0.18em] ${highlight ? "text-lime" : "text-ink-muted"}`}>{label}</p>
      <p className="display mt-3 text-[28px] tabular-nums sm:text-[32px]">{value}</p>
      <p className={`mt-1 text-[11px] ${highlight ? "text-white/60" : "text-ink-muted"}`}>{sub}</p>
    </div>
  );
}

function Center({ children }) {
  return <div className="flex min-h-screen items-center justify-center text-[13px] text-ink-muted">{children}</div>;
}

function Login({ onDone }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <div className="shell haze grain mt-2 flex min-h-[calc(100vh-1rem)] items-center justify-center px-5 sm:mt-3">
      <form
        className="relative z-10 w-full max-w-[360px] rounded-[22px] bg-white p-7"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          const res = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password }),
          });
          const data = await res.json().catch(() => ({}));
          setBusy(false);
          if (!res.ok) return setError(data.error || "Couldn't sign in.");
          setPassword("");
          onDone();
        }}
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted">Rave Realm admin</p>
        <h1 className="display mt-3 text-[30px]">Staff sign in</h1>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          aria-label="Password"
          className="mt-6 w-full rounded-full border border-ink/15 px-4 py-3 text-[14px] outline-none focus:border-ink/40"
          required
        />
        {error ? <p className="mt-3 text-[12px] text-[#B42318]">{error}</p> : null}
        <button type="submit" disabled={busy} className="mt-4 w-full rounded-full bg-lime py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-ink hover:bg-lime-hover disabled:opacity-60">
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function QrIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3M21 14v.01M17 21h4v-4M14 18v3" />
    </svg>
  );
}
