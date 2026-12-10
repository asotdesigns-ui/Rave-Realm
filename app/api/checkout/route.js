import { NextResponse } from "next/server";
import { TIERS, BOOKING_FEE, NEXT_EDITION, MAX_PER_TIER } from "@/lib/site";
import { rpc } from "@/lib/server/db";
import { initializeTransaction, paystackReady } from "@/lib/server/paystack";
import { newReference } from "@/lib/server/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const fail = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req) {
  if (!paystackReady()) return fail("Payments aren't switched on yet. Check back soon.", 503);

  let body;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.");
  }

  const name = String(body.name ?? "").trim().replace(/\s+/g, " ");
  const email = String(body.email ?? "").trim().toLowerCase();
  const phone = String(body.phone ?? "").trim();
  if (name.length < 2 || name.length > 80) return fail("Enter your full name.");
  if (!EMAIL_RE.test(email) || email.length > 160) return fail("Enter a valid email address.");
  if (phone && !/^\+?[0-9 ()-]{7,20}$/.test(phone)) return fail("Enter a valid phone number.");

  // Test preview: "soon" tiers can be bought only while Paystack is on a test key.
  const testMode = String(process.env.PAYSTACK_SECRET_KEY).startsWith("sk_test_");
  const allowSoon = testMode && body.preview === true;

  // Prices always come from the server copy of the tiers, never from the browser.
  const items = [];
  for (const [tierId, raw] of Object.entries(body.items ?? {})) {
    const qty = Number(raw);
    if (!qty) continue;
    const t = TIERS.find((x) => x.id === tierId);
    if (!t || t.price == null || !(["available", "limited"].includes(t.status) || (allowSoon && t.status === "soon"))) return fail("One of those tiers isn't on sale.");
    if (!Number.isInteger(qty) || qty < 0 || qty > MAX_PER_TIER) return fail("Invalid ticket quantity.");
    items.push({ tierId: t.id, name: t.name, qty, price: t.price, admits: t.admits ?? 1 });
  }
  if (!items.length) return fail("Pick at least one ticket.");

  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const fee = Math.round(subtotal * BOOKING_FEE);
  const total = subtotal + fee;
  const e = NEXT_EDITION;
  const reference = newReference(e.number);

  try {
    await rpc("create_order", {
      p_reference: reference, p_edition: e.number, p_edition_title: e.name, p_name: name, p_email: email,
      p_phone: phone || null, p_items: items, p_subtotal: subtotal, p_fee: fee, p_total: total,
    });
  } catch (err) {
    console.error(err);
    return fail("Couldn't start your order. Please try again.", 500);
  }

  try {
    const tx = await initializeTransaction({
      email,
      amountKobo: total * 100,
      reference,
      callbackUrl: `${req.nextUrl.origin}/tickets/order/${reference}`,
      metadata: {
        edition: e.number,
        custom_fields: [
          { display_name: "Name", variable_name: "name", value: name },
          { display_name: "Tickets", variable_name: "tickets", value: items.map((i) => `${i.qty} × ${i.name}`).join(", ") },
        ],
      },
    });
    return NextResponse.json({ url: tx.authorization_url, reference });
  } catch (err) {
    console.error(err);
    await rpc("mark_order_failed", { p_reference: reference }).catch(() => {});
    return fail("Couldn't reach Paystack. Please try again in a moment.", 502);
  }
}
