import crypto from "crypto";

const BASE = process.env.PAYSTACK_API_BASE || "https://api.paystack.co";

export const paystackReady = () => Boolean(process.env.PAYSTACK_SECRET_KEY);

async function call(path, init = {}) {
  const res = await fetch(BASE + path, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
  });
  const body = await res.json().catch(() => ({}));
  return { ok: res.ok && body.status === true, status: res.status, body };
}

export async function initializeTransaction({ email, amountKobo, reference, callbackUrl, metadata }) {
  const r = await call("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify({ email, amount: amountKobo, currency: "NGN", reference, callback_url: callbackUrl, metadata }),
  });
  if (!r.ok) throw new Error(`Paystack initialize failed (${r.status}): ${r.body?.message || "unknown"}`);
  return r.body.data; // { authorization_url, access_code, reference }
}

/** Returns Paystack's transaction data, or null if Paystack has no transaction with this reference yet. */
export async function verifyTransaction(reference) {
  const r = await call(`/transaction/verify/${encodeURIComponent(reference)}`);
  if (r.ok) return r.body.data;
  if (r.status === 400 || r.status === 404) return null;
  throw new Error(`Paystack verify failed (${r.status}): ${r.body?.message || "unknown"}`);
}

export function validWebhookSignature(rawBody, signature) {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key || !signature) return false;
  const expected = crypto.createHmac("sha512", key).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
