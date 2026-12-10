import crypto from "crypto";

export const ADMIN_COOKIE = "rr_admin";
const SESSION_MS = 1000 * 60 * 60 * 24 * 3; // 3 days: long enough for a rave night

const sha = (s) => crypto.createHash("sha256").update(s).digest();

function signingKey() {
  const p = process.env.ADMIN_PASSWORD;
  return p ? sha("rr-admin-session:" + p) : null; // changing the password signs everyone out
}

export function passwordMatches(input) {
  const p = process.env.ADMIN_PASSWORD;
  if (!p || typeof input !== "string") return false;
  return crypto.timingSafeEqual(sha(input), sha(p));
}

export function createSession() {
  const exp = String(Date.now() + SESSION_MS);
  const sig = crypto.createHmac("sha256", signingKey()).update(exp).digest("hex");
  return { value: `${exp}.${sig}`, maxAge: SESSION_MS / 1000 };
}

export function isAdmin(req) {
  const key = signingKey();
  const value = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!key || !value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = Buffer.from(crypto.createHmac("sha256", key).update(exp).digest("hex"));
  const got = Buffer.from(sig);
  return expected.length === got.length && crypto.timingSafeEqual(expected, got);
}
