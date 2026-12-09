/**
 * GALLERY — grouped edition by edition, newest first.
 *
 * To add photos:
 *  1. Drop the files into /public/gallery/edition-XX/
 *  2. Add an entry to that edition's `photos` list below.
 *
 * category: "crowd" | "artists" | "behind"   (drives the filter tabs)
 * tall: true makes the photo span two rows in the grid (good for portrait shots)
 *
 * An edition with no photos yet is hidden from the page automatically.
 */

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "crowd", label: "Crowd" },
  { id: "artists", label: "Artists" },
  { id: "behind", label: "Behind" },
];

export const EDITIONS = [
  {
    number: 13,
    title: "The Realm Anniversary",
    date: "31 October 2026",
    venue: "Surulere, Lagos",
    photos: [],
  },
  {
    number: null, // TODO: confirm edition number
    title: "The All White Affair",
    date: "15 August 2026",
    venue: "Lagos",
    photos: [],
  },
  // Example entry:
  // {
  //   number: 8,
  //   title: "Edition 08",
  //   date: "2025",
  //   venue: "Lagos",
  //   photos: [
  //     { src: "/gallery/edition-08/main-floor.jpg", caption: "Main floor, 3am", category: "crowd", tall: true },
  //   ],
  // },
];
