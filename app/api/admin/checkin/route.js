import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/server/admin-auth";
import { rpc } from "@/lib/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Body: { code, undo? }. Scanned codes may arrive as a bare code or inside a URL. */
export async function POST(req) {
  if (!isAdmin(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { code: raw, undo } = await req.json().catch(() => ({}));
  const match = String(raw ?? "").toUpperCase().match(/RR-[A-Z2-9]{5}-[A-Z2-9]{5}/);
  if (!match) return NextResponse.json({ status: "invalid", code: String(raw ?? "").slice(0, 40) });
  try {
    if (undo) {
      const ok = await rpc("undo_check_in", { p_code: match[0] });
      return NextResponse.json({ status: ok ? "undone" : "unchanged", code: match[0] });
    }
    const result = await rpc("check_in_ticket", { p_code: match[0] });
    return NextResponse.json(result);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Check-in failed. Try again." }, { status: 500 });
  }
}
