/**
 * ─────────────────────────────────────────────────────────────
 *  RAVE REALM — site content
 *  Edit this file to update the next edition, lineup and tickets.
 *  Every page reads from here, so one change updates the whole site.
 * ─────────────────────────────────────────────────────────────
 */

export const SITE = {
  name: "RAVE REALM",
  url: "https://rave-realm.vercel.app",
  description:
    "Rave Realm is a bi-monthly rave in Lagos. Six editions a year, one sound system, and a floor that belongs to whoever showed up to dance.",
  instagram: "https://www.instagram.com/raverealm_/",
  instagramHandle: "@raverealm_",
  email: "hello@raverealm.com",
  city: "Lagos, Nigeria",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/tickets", label: "Tickets" },
];

export const GENRES = ["Afrobeat", "Afro House", "Amapiano", "3 Steps", "Mara", "RnB"];

/**
 * NEXT EDITION
 * Anything set to null shows as "TBA" / "Announced soon" on the site.
 * When details drop, fill them in here.
 */
export const NEXT_EDITION = {
  number: 14,
  name: "The New Year Rave",
  // Display strings. Leave time / venue / address null until confirmed.
  dateLabel: "Friday 1 January 2027",
  dateShort: "1 January 2027",
  timeLabel: null, // e.g. "10:00 PM — 5:00 AM"
  area: "Yaba, Lagos",
  venue: null, // e.g. "12 Example Street, Yaba"
  ticketsStatus: "soon", // "soon" | "live" | "sold-out"
  ticketsNote: "Tickets drop to the mailing list and Instagram first.",
};

/**
 * LINEUP
 * Residents play every edition. Add guest DJs, hypemen and a headliner
 * (if there is one) as they're announced — set `headliner: true` on the headliner.
 * Optional fields: genre, time (e.g. "12:00 AM").
 */
export const LINEUP = [
  { name: "BAZZ", role: "Resident DJ", genre: "Afrobeat" },
  { name: "FIXUS", role: "Resident DJ", genre: "Afro House / 3 Step" },
  { name: "JOEBEZT", role: "Resident hypeman" },
];

/** Shown under the lineup until guests are confirmed. Set to null to hide. */
export const LINEUP_TBA = {
  title: "Guest DJs & hypemen",
  note: "Plus a headliner, if there's one this edition. Announced soon.",
};

/**
 * TICKET TIERS
 * price: number in naira, or null for "TBA".
 * status: "available" | "limited" | "sold-out" | "soon"
 * perTable: true shows the price as "per table" instead of "per person".
 */
export const BOOKING_FEE = 0.025;
export const BOOKING_FEE_LABEL = `${+(BOOKING_FEE * 100).toFixed(2)}%`; // "2.5%"

export const TIERS = [
  {
    id: "early",
    name: "Early Realm",
    price: 5000,
    status: "soon",
    badge: "Tier 1",
    perks: ["Entry before 11:30 PM", "First-release price", "Non-transferable"],
  },
  {
    id: "general",
    name: "General Entry",
    price: 7500,
    status: "soon",
    badge: "Tier 2",
    perks: ["Entry all night"],
  },
  {
    id: "vip",
    name: "VIP Realm",
    price: 20000,
    status: "soon",
    badge: "Limited",
    perks: ["Stage access", "A cocktail included"],
  },
  {
    id: "table6",
    name: "Table of Six",
    price: 200000,
    status: "soon",
    badge: "6 people",
    perTable: true,
    admits: 6,
    perks: ["Reserved booth for six", "Bottle service", "Dedicated host"],
  },
  {
    id: "table10",
    name: "Table of Ten",
    price: 400000,
    status: "soon",
    badge: "10 people",
    perTable: true,
    admits: 10,
    perks: ["Reserved booth for ten", "Bottle service", "Dedicated host"],
  },
];

/**
 * Payments run through Paystack (see app/api/checkout). To open sales,
 * set a tier's status to "available" or "limited" above. While every tier
 * is "soon", the button tells people to follow on Instagram for the drop.
 * `admits` is how many people one ticket lets in (tables let in the whole table).
 */
export const MAX_PER_TIER = 10;

/**
 * PARTNERS — add a logo file to /public/partners/ and set `logo` to its path.
 * Without a logo, the name shows as text.
 */
export const PARTNERS = [{ name: "Jameson", logo: "/partners/jameson.png", url: "https://www.jamesonwhiskey.com" }];

export const FAQS = [
  {
    q: "How often does Rave Realm happen?",
    a: "Every two months — six editions a year. Dates are announced roughly six weeks ahead on Instagram and to the mailing list first.",
  },
  {
    q: "What is the age policy?",
    a: "Rave Realm is strictly 18+.",
  },
  {
    q: "Can I transfer my ticket?",
    a: "General Entry and VIP tickets can be transferred once, up to 24 hours before doors. Email us the order number and the new attendee's name.",
  },
  {
    q: "Can I record at the rave?",
    a: "Yes, film the whole night. Post your clips and tag @raverealm_ on every social. Our photographers shoot every edition too, and the photos land in the gallery.",
  },
  {
    q: "Is there a dress code?",
    a: "Dress for seven hours of dancing. No suits, no white sneakers you care about.",
  },
  {
    q: "What if the event is postponed?",
    a: "Your ticket rolls to the new date automatically. If you can't make it, email us within seven days of the announcement for a full refund.",
  },
];

export const formatNaira = (n) => "₦" + Math.round(n).toLocaleString("en-NG");
