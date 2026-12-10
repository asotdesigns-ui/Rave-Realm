/**
 * GALLERY — grouped edition by edition, newest first.
 *
 * To add photos:
 *  1. Drop the files into /public/gallery/edition-XX/
 *  2. Add an entry to that edition's `photos` list below.
 *
 * category: "djs" | "crowd" | "stage" | "carpet"   (drives the filter tabs)
 * tall: true makes the photo span two rows (portrait shots)
 * wide: true makes the photo span two columns (landscape shots)
 *
 * An edition with no photos yet is hidden from the page automatically.
 */

export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "djs", label: "DJs" },
  { id: "crowd", label: "Crowd" },
  { id: "stage", label: "Stage" },
  { id: "carpet", label: "Red carpet" },
];

export const EDITIONS = [
  {
    number: 13,
    title: "Anniversary 3.0",
    date: "November 2026",
    venue: "Lagos",
    // Photos go in /public/gallery/edition-13/
    photos: [
      { src: "/gallery/edition-13/DSC00850.jpg", caption: "Bazz on the decks", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01387.jpg", caption: "The booth at peak time", category: "djs", wide: true },
      { src: "/gallery/edition-13/DSC00863.jpg", caption: "Silhouette on the X", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01393.jpg", caption: "Hype from the riser", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01472.jpg", caption: "On the decks", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC00915.jpg", caption: "Bazzified on the decks", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC00945.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC00944.jpg", caption: "Anniversary wall fit", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC01103.jpg", caption: "The anniversary wall", category: "carpet", wide: true },
      { src: "/gallery/edition-13/DSC01184.jpg", caption: "Selfie light on", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC00912.jpg", caption: "Anniversary 3.0 visuals", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC00979.jpg", caption: "Wristbands at the gate", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01537.jpg", caption: "Booth packed out", category: "djs", wide: true },
      { src: "/gallery/edition-13/DSC01433.jpg", caption: "On the mic", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01217.jpg", caption: "Towel in the air", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC00870.jpg", caption: "Bazz in the mix", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01019.jpg", caption: "Jameson backdrop set", category: "djs" },
      { src: "/gallery/edition-13/DSC01050.jpg", caption: "Residents on the wall", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC00958.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC00923.jpg", caption: "Realm on the screen", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01069.jpg", caption: "Shades on", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01242.jpg", caption: "Around the booth", category: "crowd", wide: true },
      { src: "/gallery/edition-13/DSC01548.jpg", caption: "Working the room", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01108.jpg", caption: "Olamzy on the screen", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01405.jpg", caption: "Three years, one cake", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01049.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC01122.jpg", caption: "Table talk", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01514.jpg", caption: "Locked in", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01388.jpg", caption: "Hands up behind the decks", category: "djs", wide: true },
      { src: "/gallery/edition-13/DSC01183.jpg", caption: "Selfie light", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01336.jpg", caption: "Main floor", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC00866.jpg", caption: "Stage visuals", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01192.jpg", caption: "Sip and shisha", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01540.jpg", caption: "This one's for you", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01229.jpg", caption: "Hands up from the booth", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01105.jpg", caption: "Our journey so far", category: "carpet", wide: true },
      { src: "/gallery/edition-13/DSC00871.jpg", caption: "Bazz", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01442.jpg", caption: "Between sets", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01307.jpg", caption: "Bazz locked in", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC00994.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC01395.jpg", caption: "Riser energy", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01331.jpg", caption: "Smoke break", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01031.jpg", caption: "In the room", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01444.jpg", caption: "Hype on the mic", category: "djs", wide: true },
      { src: "/gallery/edition-13/DSC01394.jpg", caption: "On the riser", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01484.jpg", caption: "On percussion", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01045.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC01417.jpg", caption: "Next set up", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01420.jpg", caption: "Silhouette set", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01437.jpg", caption: "On the mic", category: "stage", tall: true },
    ],
  },
  {
    number: null, // TODO: confirm edition number
    title: "The All White Affair",
    date: "August 2026",
    venue: "Lagos",
    // Photos go in /public/gallery/all-white/
    photos: [
      { src: "/gallery/all-white/DSC02934.jpg", caption: "Hype over the yard", category: "stage", wide: true },
      { src: "/gallery/all-white/DSC03078.jpg", caption: "Masked set", category: "djs", tall: true },
      { src: "/gallery/all-white/DSC03353.jpg", caption: "On the decks", category: "djs", wide: true },
      { src: "/gallery/all-white/DSC02559.jpg", caption: "The Jameson x Realm wall", category: "carpet", wide: true },
      { src: "/gallery/all-white/DSC02804.jpg", caption: "All white, red cap", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC03168.jpg", caption: "Mic and decks", category: "djs", wide: true },
      { src: "/gallery/all-white/DSC02958.jpg", caption: "The Jameson booth", category: "stage", wide: true },
      { src: "/gallery/all-white/DSC02924.jpg", caption: "Dancing in white", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC03419.jpg", caption: "Crowded booth", category: "djs", wide: true },
      { src: "/gallery/all-white/DSC02763.jpg", caption: "Bazz in the booth", category: "djs", wide: true },
      { src: "/gallery/all-white/DSC03165.jpg", caption: "Locked in", category: "djs", tall: true },
      { src: "/gallery/all-white/DSC03128.jpg", caption: "Sponsor wall moves", category: "crowd", wide: true },
      { src: "/gallery/all-white/DSC02949.jpg", caption: "Cup up", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC03050.jpg", caption: "Masked on the decks", category: "djs", wide: true },
      { src: "/gallery/all-white/DSC03374.jpg", caption: "Cans on", category: "djs", tall: true },
      { src: "/gallery/all-white/DSC03007.jpg", caption: "Fit check", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC03367.jpg", caption: "Lost in it", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC03179.jpg", caption: "Spraying at the booth", category: "djs", wide: true },
      { src: "/gallery/all-white/DSC02883.jpg", caption: "View from the decks", category: "djs", wide: true },
      { src: "/gallery/all-white/DSC03475.jpg", caption: "On the mic", category: "stage", tall: true },
      { src: "/gallery/all-white/DSC03346.jpg", caption: "The girls", category: "crowd", wide: true },
      { src: "/gallery/all-white/DSC03182.jpg", caption: "Booth and bills", category: "djs", wide: true },
      { src: "/gallery/all-white/DSC02996.jpg", caption: "Mid-move", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC03437.jpg", caption: "Late set", category: "djs", tall: true },
      { src: "/gallery/all-white/DSC03108.jpg", caption: "Table view", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC02988.jpg", caption: "Together", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC03120.jpg", caption: "Hands up", category: "crowd", tall: true },
      { src: "/gallery/all-white/DSC03449.jpg", caption: "On the decks", category: "djs" },
      { src: "/gallery/all-white/DSC03081.jpg", caption: "Good to see you", category: "crowd", wide: true },
    ],
  },
  {
    number: null, // TODO: confirm edition number
    title: "The Vault",
    date: "June 2026",
    venue: "Lagos",
    // Photos go in /public/gallery/the-vault/
    photos: [
      { src: "/gallery/the-vault/DSC09639.jpg", caption: "Bazz in the cage", category: "djs", wide: true },
      { src: "/gallery/the-vault/DSC09739.jpg", caption: "On the decks", category: "djs", tall: true },
      { src: "/gallery/the-vault/DSC09623.jpg", caption: "Beats, rhymes & life", category: "crowd", wide: true },
      { src: "/gallery/the-vault/DSC09597.jpg", caption: "Shades and jersey", category: "crowd", tall: true },
      { src: "/gallery/the-vault/DSC09729.jpg", caption: "Purple haze", category: "stage", wide: true },
      { src: "/gallery/the-vault/DSC09822.jpg", caption: "In the mix", category: "djs", tall: true },
      { src: "/gallery/the-vault/DSC09609.jpg", caption: "Fit check", category: "crowd", tall: true },
      { src: "/gallery/the-vault/DSC09878.jpg", caption: "Locked in", category: "djs", tall: true },
      { src: "/gallery/the-vault/DSC09833.jpg", caption: "Floor moving", category: "crowd", wide: true },
      { src: "/gallery/the-vault/DSC09746.jpg", caption: "The cage", category: "djs", wide: true },
      { src: "/gallery/the-vault/DSC09844.jpg", caption: "Towel in the air", category: "crowd", wide: true },
      { src: "/gallery/the-vault/DSC09662.jpg", caption: "Smoke and light", category: "stage", tall: true },
      { src: "/gallery/the-vault/DSC09786.jpg", caption: "Booth and mic", category: "djs", wide: true },
      { src: "/gallery/the-vault/DSC09720.jpg", caption: "Lost in it", category: "crowd", tall: true },
      { src: "/gallery/the-vault/DSC09758.jpg", caption: "Round the table", category: "crowd", wide: true },
      { src: "/gallery/the-vault/DSC09812.jpg", caption: "Under the neon", category: "djs", tall: true },
      { src: "/gallery/the-vault/DSC09870.jpg", caption: "Mic up", category: "djs", wide: true },
      { src: "/gallery/the-vault/DSC09770.jpg", caption: "Good vibes only", category: "crowd", tall: true },
      { src: "/gallery/the-vault/DSC09849.jpg", caption: "Through the cage", category: "djs", tall: true },
      { src: "/gallery/the-vault/DSC09901.jpg", caption: "Mid-move", category: "crowd", tall: true },
      { src: "/gallery/the-vault/DSC09857.jpg", caption: "Red light", category: "stage", wide: true },
      { src: "/gallery/the-vault/DSC09928.jpg", caption: "Pink on the floor", category: "crowd", wide: true },
      { src: "/gallery/the-vault/DSC09934.jpg", caption: "The room", category: "crowd", wide: true },
      { src: "/gallery/the-vault/DSC09709.jpg", caption: "Under the green", category: "crowd", tall: true },
      { src: "/gallery/the-vault/DSC09919.jpg", caption: "The squad", category: "crowd", wide: true },
      { src: "/gallery/the-vault/DSC09996.jpg", caption: "Cup up", category: "crowd", tall: true },
      { src: "/gallery/the-vault/DSC09940.jpg", caption: "Smiles in the booth", category: "djs", wide: true },
    ],
  },
  {
    number: null, // TODO: confirm edition number
    title: "The Fest",
    date: "December 2025",
    venue: "Lagos",
    // Photos go in /public/gallery/the-fest/
    photos: [
      { src: "/gallery/the-fest/DSC09715.jpg", caption: "The whole yard", category: "stage", wide: true },
      { src: "/gallery/the-fest/DSC09697.jpg", caption: "Hype on the mic", category: "djs", tall: true },
      { src: "/gallery/the-fest/DSC09689.jpg", caption: "Four on the decks", category: "djs", wide: true },
      { src: "/gallery/the-fest/DSC09766.jpg", caption: "Party popper at the booth", category: "djs", tall: true },
      { src: "/gallery/the-fest/DSC09659.jpg", caption: "Under The Fest wall", category: "crowd", wide: true },
      { src: "/gallery/the-fest/DSC09753.jpg", caption: "Fit check", category: "crowd", tall: true },
      { src: "/gallery/the-fest/DSC09638.jpg", caption: "Masked set", category: "djs", tall: true },
      { src: "/gallery/the-fest/DSC09656.jpg", caption: "Realm regulars", category: "crowd", tall: true },
      { src: "/gallery/the-fest/DSC09660.jpg", caption: "Behind the decks", category: "djs", wide: true },
      { src: "/gallery/the-fest/DSC09758.jpg", caption: "The Fest floor", category: "crowd", wide: true },
      { src: "/gallery/the-fest/DSC09718.jpg", caption: "The booth from above", category: "djs", wide: true },
      { src: "/gallery/the-fest/DSC09587.jpg", caption: "On the mic", category: "djs", tall: true },
      { src: "/gallery/the-fest/DSC09627.jpg", caption: "Floor going up", category: "crowd", wide: true },
      { src: "/gallery/the-fest/DSC09711.jpg", caption: "Dancing it out", category: "crowd", tall: true },
      { src: "/gallery/the-fest/DSC09628.jpg", caption: "Spraying at the booth", category: "djs", wide: true },
      { src: "/gallery/the-fest/DSC09637.jpg", caption: "Masked on the decks", category: "djs", tall: true },
      { src: "/gallery/the-fest/DSC09592.jpg", caption: "Hankies up", category: "crowd", wide: true },
      { src: "/gallery/the-fest/DSC09607.jpg", caption: "The cage from above", category: "djs", wide: true },
      { src: "/gallery/the-fest/DSC09688.jpg", caption: "Shades on", category: "crowd", tall: true },
      { src: "/gallery/the-fest/DSC09726.jpg", caption: "Booth and floor", category: "djs", wide: true },
      { src: "/gallery/the-fest/DSC09621.jpg", caption: "Good company", category: "crowd", wide: true },
      { src: "/gallery/the-fest/DSC09543.jpg", caption: "Peace signs", category: "crowd", tall: true },
      { src: "/gallery/the-fest/DSC09572.jpg", caption: "Through the mesh", category: "djs", wide: true },
      { src: "/gallery/the-fest/DSC09611.jpg", caption: "Packed yard", category: "crowd", wide: true },
      { src: "/gallery/the-fest/DSC09570.jpg", caption: "In the cage", category: "djs", tall: true },
      { src: "/gallery/the-fest/DSC09695.jpg", caption: "Hands up at the booth", category: "djs", wide: true },
      { src: "/gallery/the-fest/DSC09536.jpg", caption: "The Fest, from the top", category: "stage", wide: true },
    ],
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

/** URL slug for an edition's full gallery page: /gallery/<slug> */
export function editionSlug(e) {
  return e.title.toLowerCase().replace(/^the\s+/, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const pad2 = (n) => String(n).padStart(2, "0");
