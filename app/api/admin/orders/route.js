import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/server/admin-auth";
import { rpc } from "@/lib/server/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req) {
  if (!isAdmin(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const ed = req.nextUrl.searchParams.get("edition");
  const edition = ed && /^\d+$/.test(ed) ? Number(ed) : null;
  try {
    const orders = await rpc("admin_orders", { p_edition: edition });
    return NextResponse.json({ orders }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Couldn't load orders." }, { status: 500 });
  }
}
