import QRCode from "qrcode";
import { TICKET_RE } from "@/lib/server/orders";

export const runtime = "nodejs";

// QR image for ticket emails (email apps block inline images, so they load this URL).
export async function GET(_req, { params }) {
  const code = String(params.code || "").replace(/\.png$/, "");
  if (!TICKET_RE.test(code)) return new Response("Not found", { status: 404 });
  const png = await QRCode.toBuffer(code, { width: 456, margin: 2, errorCorrectionLevel: "M" });
  return new Response(png, {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
