export const chapters = [
  { id: "cover", number: "01", label: "The cover" },
  { id: "the-girl", number: "02", label: "The girl" },
  { id: "universe", number: "03", label: "Her universe" },
  { id: "soundtrack", number: "04", label: "The soundtrack" },
  { id: "letters", number: "05", label: "Love letters" },
  { id: "final-chapter", number: "06", label: "The final chapter" },
];

const referenceAsset = (source) => ({
  source,
  src: `/photos/fav/editorial/references/${source.toLowerCase().replace(/ /g, "-").replace(/\.(jpg|png)$/i, ".webp")}`,
});

export const aestheticArtDirection = {
  cover: [
    "budapest 1.jpg",
    "dior2.jpg",
    "paris 3.jpg",
    "tulips 2.jpg",
    "ysl.jpg",
  ].map(referenceAsset),
  girl: [
    "budapest 2.jpg",
    "budapest 3.jpg",
    "italy 1.jpg",
    "japan 4.jpg",
    "lilies 1.jpg",
    "seol.jpg",
  ].map(referenceAsset),
  universe: [
    "tulips 1.jpg",
    "lilies 2.png",
    "europe 1.png",
    "japan 5.jpg",
    "paris 1.png",
    "tennis 1.jpg",
    "lv.jpg",
  ].map(referenceAsset),
  soundtrack: [
    "dior.jpg",
    "italy.jpg",
    "japan 1.jpg",
    "japan 2.jpg",
    "praggue 3.jpg",
    "ysl2.jpg",
  ].map(referenceAsset),
  letters: [
    "lv1.jpg",
    "paris 2.jpg",
    "tennis 2.png",
    "tulips 3.png",
    "tulips 4.jpg",
  ].map(referenceAsset),
  finalChapter: [
    "italy 2.jpg",
    "japan 3.png",
    "prague 2.jpg",
    "prague 4.jpg",
    "prague.jpg",
  ].map(referenceAsset),
};

export const photographs = [
  {
    id: "portrait",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(10).jpg",
    alt: "Ritika in a burgundy dress in front of a dressing-room mirror.",
    caption: "A look all her own",
    note: "THE GIRL",
  },
  {
    id: "friendship",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(27).jpg",
    alt: "Ritika sharing a hug with a friend at a decorated gathering.",
    caption: "A moment in good company",
    note: "KEPT CLOSE",
  },
  {
    id: "sweet-detour",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(17).jpg",
    alt: "Ritika holding an ice-cream cone across a table.",
    caption: "The sweetest little detour",
    note: "LITTLE JOYS",
  },
  {
    id: "traditional-portrait",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(18).jpg",
    alt: "A close portrait of Ritika in embroidered traditional clothing.",
    caption: "A portrait, in her own light",
    note: "HER OWN EDITION",
  },
  {
    id: "out-and-about",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(14).jpg",
    alt: "Ritika wearing a helmet.",
    caption: "Off the beaten path",
    note: "A CHANGE OF SCENE",
  },
  {
    id: "moment-15",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(15).jpg",
    alt: "Ritika in a personal photograph.",
    caption: "A frame worth keeping",
    note: "KEPT CLOSE",
  },
  {
    id: "moment-16",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(16).jpg",
    alt: "Ritika in a personal photograph.",
    caption: "Just her",
    note: "HER OWN EDITION",
  },
  {
    id: "moment-17",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(17).jpg",
    alt: "Ritika sharing a moment with a friend.",
    caption: "In good company",
    note: "A MOMENT TO KEEP",
  },
  {
    id: "moment-25",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(25).jpg",
    alt: "A portrait of Ritika on a phone lock screen.",
    caption: "A favorite face",
    note: "ALWAYS NEAR",
  },
  {
    id: "moment-32",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32.jpg",
    alt: "Ritika in a personal photograph.",
    caption: "A little piece of her story",
    note: "FROM THE CAMERA ROLL",
  },
  {
    id: "moment-32-15",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(15).jpg",
    alt: "Ritika in a personal photograph.",
    caption: "A moment in her own light",
    note: "KEPT CLOSE",
  },
  {
    id: "close-up-portrait",
    image: "/photos/Ritika/1.jpeg",
    alt: "A close-up selfie of Ritika smiling.",
    caption: "A smile worth keeping",
    note: "KEPT CLOSE",
  },
  {
    id: "greenery-portrait",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(20).jpg",
    alt: "Ritika standing among tall green plants in a dark outfit.",
    caption: "A portrait in green",
    note: "HER OWN EDITION",
  },
  {
    id: "moment-32-7",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(7).jpg",
    alt: "Ritika in a burgundy dress in a full-length photo.",
    caption: "A little extra elegance",
    note: "HER OWN EDITION",
  },
  {
    id: "moment-31-20",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(20).jpg",
    alt: "Ritika standing with a friend in traditional outfits.",
    caption: "Side by side",
    note: "KEPT CLOSE",
  },
  {
    id: "moment-32-11",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(11).jpg",
    alt: "Ritika smiling in a close portrait with a friend.",
    caption: "A favorite kind of company",
    note: "A MOMENT TO KEEP",
  },
  {
    id: "moment-31",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31.jpg",
    alt: "Ritika in a personal photograph.",
    caption: "A portrait to remember",
    note: "HER OWN EDITION",
  },
  {
    id: "moment-32-1",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(1).jpg",
    alt: "Ritika in a personal photograph.",
    caption: "A little more of Ritika",
    note: "A MOMENT TO KEEP",
  },
  {
    id: "moment-32-3",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(3).jpg",
    alt: "Ritika in a close portrait wearing a burgundy top.",
    caption: "Simply, her",
    note: "HER OWN EDITION",
  },
  {
    id: "moment-31-5",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(5).jpg",
    alt: "Ritika in a personal photograph.",
    caption: "One to smile at",
    note: "KEPT CLOSE",
  },
  {
    id: "moment-31-1",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(1).jpg",
    alt: "Ritika beside a microphone.",
    caption: "A voice all her own",
    note: "HER OWN EDITION",
  },
  {
    id: "moment-31-7",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(7).jpg",
    alt: "Ritika in a personal photograph.",
    caption: "A candid little moment",
    note: "A MOMENT TO KEEP",
  },
  {
    id: "moment-31-9",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(9).jpg",
    alt: "Ritika in a personal photograph.",
    caption: "A favorite from the roll",
    note: "KEPT CLOSE",
  },
  {
    id: "moment-31-29",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(29).jpg",
    alt: "Ritika standing with two companions in a turquoise outfit.",
    caption: "Together in color",
    note: "KEPT CLOSE",
  },
  {
    id: "moment-32-12",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(12).jpg",
    alt: "Ritika standing with a friend in colorful traditional clothing.",
    caption: "A portrait in good company",
    note: "A MOMENT TO KEEP",
  },
  {
    id: "moment-32-13",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(13).jpg",
    alt: "Ritika smiling in a car selfie with a companion.",
    caption: "A little ride together",
    note: "KEPT CLOSE",
  },
  {
    id: "new-portrait",
    image: "/photos/Ritika/new.JPG",
    alt: "A portrait of Ritika.",
    caption: "A new page in her story",
    note: "FRESHLY KEPT",
  },
  {
    id: "new-selfie",
    image: "/photos/Ritika/new2.PNG",
    alt: "Ritika smiling in a close-up selfie.",
    caption: "A smile to come back to",
    note: "KEPT CLOSE",
  },
];

export const coverPortrait = {
  image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(16).jpg",
  alt: "Ritika in a dark outfit among tall green plants.",
};

export const videos = [
  {
    id: "moving-memory-01",
    src: "/photos/Ritika/VIDEO-2026-11-26-00-18-32.mp4",
    caption: "A moment in motion · 01",
  },
  {
    id: "moving-memory-02",
    src: "/photos/Ritika/VIDEO-2026-11-26-00-18-32(1).mp4",
    caption: "A moment in motion · 02",
  },
];

// Add local MP3s and associate each with a photoId above or a collection name.
export const songs = [];

// These fields are intentionally blank until personal writing is provided.
export const letters = [
  { label: "A little note", text: "" },
  { label: "For your next chapter", text: "" },
  { label: "A reminder", text: "" },
];

export const birthdayLetter = "";
