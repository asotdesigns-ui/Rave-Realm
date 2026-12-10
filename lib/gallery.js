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
    date: "27 November 2026",
    venue: "Lagos",
    // Photos go in /public/gallery/edition-13/
    photos: [
      { src: "/gallery/edition-13/DSC00850.jpg", caption: "Bazz on the decks", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01387.jpg", caption: "The booth at peak time", category: "djs", wide: true },
      { src: "/gallery/edition-13/DSC00863.jpg", caption: "Silhouette on the X", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01393.jpg", caption: "Hype from the riser", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01472.jpg", caption: "On the decks", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01103.jpg", caption: "The anniversary wall", category: "carpet", wide: true },
      { src: "/gallery/edition-13/DSC00945.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC01184.jpg", caption: "Selfie light on", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC00912.jpg", caption: "Anniversary 3.0 visuals", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01537.jpg", caption: "Booth packed out", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01433.jpg", caption: "On the mic", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01217.jpg", caption: "Towel in the air", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC00870.jpg", caption: "Bazz in the mix", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC00958.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC00923.jpg", caption: "Realm on the screen", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01242.jpg", caption: "Around the booth", category: "crowd", wide: true },
      { src: "/gallery/edition-13/DSC01548.jpg", caption: "Working the room", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01405.jpg", caption: "Three years, one cake", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01049.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC01514.jpg", caption: "Locked in", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01388.jpg", caption: "Hands up behind the decks", category: "djs", wide: true },
      { src: "/gallery/edition-13/DSC01336.jpg", caption: "Main floor", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC00866.jpg", caption: "Stage visuals", category: "stage", tall: true },
      { src: "/gallery/edition-13/DSC01540.jpg", caption: "This one's for you", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01105.jpg", caption: "Our journey so far", category: "carpet", wide: true },
      { src: "/gallery/edition-13/DSC00871.jpg", caption: "Bazz", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01442.jpg", caption: "Between sets", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC00994.jpg", caption: "Red carpet", category: "carpet", tall: true },
      { src: "/gallery/edition-13/DSC01395.jpg", caption: "Riser energy", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01444.jpg", caption: "Hype on the mic", category: "djs", wide: true },
      { src: "/gallery/edition-13/DSC01031.jpg", caption: "In the room", category: "crowd", tall: true },
      { src: "/gallery/edition-13/DSC01484.jpg", caption: "On percussion", category: "djs", tall: true },
      { src: "/gallery/edition-13/DSC01045.jpg", caption: "Red carpet", category: "carpet", tall: true },
    ],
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
