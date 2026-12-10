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

  const paid = useMemo(() => orders.filter((o) => o.status === "paid"), [orders]);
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
    return {
      revenue: paid.reduce((s, o) => s + o.subtotal, 0),
      fees: paid.reduce((s, o) => s + o.fee, 0),
      orders: paid.length,
      tickets: tickets.length,
      people: tickets.reduce((s, t) => s + t.admits, 0),
      inPeople: tickets.filter((t) => t.checked_in_at).reduce((s, t) => s + t.admits, 0),
      inTickets: tickets.filter((t) => t.checked_in_at).length,
      byTier,
    };
  }, [paid]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      if (status !== "all" && o.status !== status) return false;
      if (!q) return true;
      const hay = [o.buyer_name, o.email, o.phone, o.reference, ...o.tickets.map((t) => t.code)].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [orders, status, query]);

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
    const rows = [["Order", "Name", "Email", "Phone", "Ticket code", "Tier", "Admits", "Paid at", "Checked in at"]];
    for (const o of paid) for (const t of o.tickets) rows.push([o.reference, o.buyer_name, o.email, o.phone || "", t.code, t.tier_name, t.admits, o.paid_at, t.checked_in_at || ""]);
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
          <Stat label="Checked in" value={`${stats.inPeople} / ${stats.people}`} sub={`people · ${stats.inTickets} of ${stats.tickets} tickets scanned`} highlight />
          <Stat label="Tickets sold" value={stats.tickets} sub={`${stats.people} people · ${stats.orders} paid orders`} />
          <Stat label="Ticket revenue" value={formatNaira(stats.revenue)} sub={`+ ${formatNaira(stats.fees)} booking fees`} />
          <Stat
            label="Pending / failed"
            value={orders.filter((o) => o.status !== "paid").length}
            sub="checkouts not completed"
          />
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

        <section className="mt-6 rounded-[18px] bg-white">
          <div className="flex flex-wrap items-center gap-2 border-b border-ink/10 p-4">
            {["paid", "pending", "failed", "all"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] ${status === s ? "bg-ink text-white" : "bg-cloud text-ink/60 hover:text-ink"}`}
              >
                {s} ({s === "all" ? orders.length : orders.filter((o) => o.status === s).length})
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
              {orders.length === 0 ? "No orders yet for this edition." : "No orders match."}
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
