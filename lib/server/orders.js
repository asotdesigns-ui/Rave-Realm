import crypto from "crypto";
import { rpc } from "./db";
import { verifyTransaction } from "./paystack";
import { sendTicketsEmail } from "./email";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function newReference(edition) {
  const bytes = crypto.randomBytes(16);
  let s = "";
  for (const b of bytes) s += ALPHABET[b % 32];
  return `RR${edition}-${s}`;
}

export const REFERENCE_RE = /^RR\d{1,4}-[A-Z2-9]{16}$/;
export const TICKET_RE = /^RR-[A-Z2-9]{5}-[A-Z2-9]{5}$/;

/**
 * Brings an order up to date with Paystack: if it's still pending and Paystack
 * says it was paid, mark it paid and issue tickets (exactly once), then email them.
 * Safe to call from the redirect page and the webhook at the same time.
 */
export async function settleOrder(reference) {
  let order = await rpc("get_order", { p_reference: reference });
  if (!order) return null;

  if (order.status === "pending") {
    const tx = await verifyTransaction(reference);
    if (tx && tx.status === "success" && tx.currency === "NGN" && tx.amount >= order.total * 100) {
      await rpc("fulfil_order", { p_reference: reference, p_amount_kobo: tx.amount, p_channel: tx.channel || null });
      order = await rpc("get_order", { p_reference: reference });
    } else if (tx && (tx.status === "failed" || tx.status === "reversed")) {
      await rpc("mark_order_failed", { p_reference: reference });
      order.status = "failed";
    }
  }

  if (order.status === "paid" && order.kind !== "guest" && order.email && !order.email_sent_at) {
    try {
      await deliverEmail(order);
    } catch (err) {
      console.error("Ticket email failed", reference, err);
    }
  }
  return order;
}

async function deliverEmail(order) {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return;
  const claimed = await rpc("claim_order_email", { p_reference: order.reference });
  if (!claimed) return; // another request is already sending it
  try {
    await sendTicketsEmail(order);
  } catch (err) {
    await rpc("release_order_email", { p_reference: order.reference });
    throw err;
  }
}
