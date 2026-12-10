import { NextResponse } from "next/server";
import { NEXT_EDITION } from "@/lib/site";
import { isAdmin } from "@/lib/server/admin-auth";
import { rpc } from "@/lib/server/db";
import { newReference, REFERENCE_RE } from "@/lib/server/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (error, status = 400) => NextResponse.json({ error }, { status });

/** Add a guest. Body: { name, phone?, plusOnes, note?, edition? } */
export async function POST(req) {
  if (!isAdmin(req)) return fail("unauthorized", 401);
  const body = await req.json().catch(() => ({}));
  const name = String(body.name ?? "").trim().replace(/\s+/g, " ");
  const phone = String(body.phone ?? "").trim();
  const note = String(body.note ?? "").trim().slice(0, 120);
  const plusOnes = Number(body.plusOnes ?? 0);
  const edition = Number.isInteger(Number(body.edition)) && Number(body.edition) > 0 ? Number(body.edition) : NEXT_EDITION.number;
  if (name.length < 2 || name.length > 80) return fail("Enter the guest's name.");
  if (phone && !/^\+?[0-9 ()-]{7,20}$/.test(phone)) return fail("That phone number doesn't look right.");
  if (!Number.isInteger(plusOnes) || plusOnes < 0 || plusOnes > 19) return fail("Plus-ones must be between 0 and 19.");

  try {
    const order = await rpc("add_guest", {
      p_reference: newReference(edition),
      p_edition: edition,
      p_edition_title: edition === NEXT_EDITION.number ? NEXT_EDITION.name : null,
      p_name: name,
      p_phone: phone || null,
      p_admits: plusOnes + 1,
      p_note: note || null,
    });
    return NextResponse.json({ order });
  } catch (err) {
    console.error(err);
    return fail("Couldn't add the guest. Try again.", 500);
  }
}

/** Remove a guest. Body: { reference } */
export async function DELETE(req) {
  if (!isAdmin(req)) return fail("unauthorized", 401);
  const { reference } = await req.json().catch(() => ({}));
  if (!REFERENCE_RE.test(String(reference))) return fail("Unknown guest.");
  try {
    const removed = await rpc("remove_guest", { p_reference: reference });
    return NextResponse.json({ removed });
  } catch (err) {
    console.error(err);
    return fail("Couldn't remove the guest. Try again.", 500);
  }
}
