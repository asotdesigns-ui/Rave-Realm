import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL || "https://auoonmahnorhoxbnbvqz.supabase.co";

let client;
function db() {
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SECRET_KEY is not set");
  if (!client)
    client = createClient(SUPABASE_URL, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      // Next.js caches fetch() by default; ticket data must always be live.
      global: { fetch: (url, init) => fetch(url, { ...init, cache: "no-store" }) },
    });
  return client;
}

/** All database access goes through locked-down Postgres functions. */
export async function rpc(name, args = {}) {
  const { data, error } = await db().rpc(name, args);
  if (error) throw new Error(`${name}: ${error.message}`);
  return data;
}
