import { SITE, NEXT_EDITION, formatNaira } from "@/lib/site";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const siteBase = () => (process.env.SITE_URL || SITE.url).replace(/\/$/, "");

export function ticketsEmailHtml(order) {
  const base = siteBase();
  const e = NEXT_EDITION;
  const title = order.edition_title || e.name;
  const orderUrl = `${base}/tickets/order/${order.reference}`;
  const where = order.edition === e.number ? `${e.dateLabel} · ${e.venue ?? e.area}` : "";

  const tickets = order.tickets
    .map(
      (t, i) => `
      <tr><td style="padding:0 0 16px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px">
          <tr>
            <td width="168" style="padding:16px"><img src="${base}/api/qr/${t.code}" width="152" height="152" alt="Ticket QR ${esc(t.code)}" style="display:block;border:0"></td>
            <td style="padding:16px 16px 16px 0;font-family:Arial,sans-serif;color:#08080A">
              <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#6B6B73">Ticket ${i + 1} of ${order.tickets.length}</div>
              <div style="font-size:20px;font-weight:bold;margin-top:6px">${esc(t.tier_name)}</div>
              <div style="font-size:13px;color:#6B6B73;margin-top:4px">Admits ${t.admits}</div>
              <div style="font-family:Courier,monospace;font-size:15px;margin-top:12px;letter-spacing:1px">${esc(t.code)}</div>
            </td>
          </tr>
        </table>
      </td></tr>`
    )
    .join("");

  return `<!doctype html><html><body style="margin:0;background:#120A2E">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#120A2E">
    <tr><td align="center" style="padding:32px 16px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
        <tr><td style="font-family:Arial,sans-serif;color:#ffffff;padding-bottom:24px">
          <div style="font-size:12px;letter-spacing:3px;font-weight:bold">RAVE REALM</div>
          <div style="font-size:30px;font-weight:bold;margin-top:20px">You're in, ${esc(order.buyer_name.split(" ")[0])}.</div>
          <div style="font-size:15px;color:#FAD701;margin-top:6px">${esc(title)} — Edition ${order.edition}</div>
          ${where ? `<div style="font-size:13px;color:rgba(255,255,255,0.7);margin-top:4px">${esc(where)}</div>` : ""}
          <div style="font-size:13px;color:rgba(255,255,255,0.7);margin-top:16px;line-height:1.5">Show the QR code at the door. Each code works once. The exact address goes out by email 48 hours before doors.</div>
        </td></tr>
        ${tickets}
        <tr><td style="font-family:Arial,sans-serif;color:rgba(255,255,255,0.7);font-size:13px;line-height:1.6;padding-top:8px">
          <a href="${orderUrl}" style="display:inline-block;background:#FAD701;color:#08080A;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px;font-size:12px;letter-spacing:1px;text-transform:uppercase">View tickets online</a>
          <p style="margin:20px 0 0">Order ${esc(order.reference)} · Paid ${formatNaira(order.total)} (incl. ${formatNaira(order.fee)} booking fee)</p>
          <p style="margin:8px 0 0">Strictly 18+. Questions? Reply to this email or DM ${esc(SITE.instagramHandle)}.</p>
        </td></tr>
      </table>
    </td></tr>
  </table></body></html>`;
}

export async function sendTicketsEmail(order) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    cache: "no-store",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: [order.email],
      reply_to: process.env.EMAIL_REPLY_TO || undefined,
      subject: `Your Rave Realm tickets — Edition ${order.edition}`,
      html: ticketsEmailHtml(order),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
