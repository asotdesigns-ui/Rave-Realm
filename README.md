# RAVE REALM — website

Next.js 14 (App Router) + Tailwind CSS. Deploys to Vercel with no extra settings.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Update the next edition (date, venue, lineup, tickets)
Everything lives in **`lib/site.js`**:
- `NEXT_EDITION`: name, number, date, time, venue. Anything left as `null` shows "announced soon".
- `LINEUP`: add artists when announced. The running order on the home page fills in automatically.
- `TIERS`: set each `price` (in naira) and `status` (`"available"`, `"limited"`, `"sold-out"` or `"soon"`).
- `CHECKOUT_URL`: paste your Paystack, Flutterwave or Partyverse payment link to turn on the checkout button.
- `PARTNERS`: sponsor names for the partners strip.

## Add gallery photos
1. Put images in `public/gallery/edition-XX/`
2. Add them to that edition in **`lib/gallery.js`** (`src`, `caption`, `category`, and `tall: true` for portrait shots).
The gallery groups photos edition by edition, and the Crowd / Artists / Behind tabs filter them.

## Structure
```
app/            pages: / , /about , /gallery , /tickets
components/     Header, Footer, Button, Marquee, NextEdition, TicketSelector, GalleryGrid, FAQ, PhotoTile
lib/site.js     all event + ticket content
lib/gallery.js  gallery photos by edition
```
