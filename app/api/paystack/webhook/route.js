import { NextResponse } from "next/server";
import { validWebhookSignature } from "@/lib/server/paystack";
import { settleOrder, REFERENCE_RE } from "@/lib/server/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Paystack calls this after every payment. Set it in Paystack → Settings → API Keys & Webhooks.
export async function POST(req) {
  const raw = await req.text();
  if (!validWebhookSignature(raw, req.headers.get("x-paystack-signature"))) {
    return NextResponse.json({ error: "bad signature" }, { status: 401 });
  }
  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: true });
  }
  const ref = event?.data?.reference;
  if (event?.event === "charge.success" && typeof ref === "string" && REFERENCE_RE.test(ref)) {
    try {
      await settleOrder(ref); // re-checks the payment with Paystack before issuing tickets
    } catch (err) {
      console.error("Webhook settle failed", ref, err);
      return NextResponse.json({ error: "retry" }, { status: 500 }); // Paystack retries later
    }
  }
  return NextResponse.json({ ok: true });
}
