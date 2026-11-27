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
    id: "close-up-selfie",
    image: "/photos/Ritika/1.jpeg",
    alt: "A close-up selfie of Ritika smiling softly at the camera.",
    caption: "Some faces just make a day better",
    note: "A FAVOURITE FACE",
  },
  {
    id: "new-portrait",
    image: "/photos/Ritika/new.JPG",
    alt: "Ritika sharing a close, affectionate moment with you.",
    caption: "A little moment I wish I could keep forever",
    note: "MY KIND OF MEMORY",
  },
  {
    id: "pink-selfie",
    image: "/photos/Ritika/new2.PNG",
    alt: "Ritika smiling in a pink outfit in a close-up selfie.",
    caption: "Pink looks good, but her smile does it better",
    note: "THE PINK EDITION",
  },
  {
    id: "microphone-moment",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(1).jpg",
    alt: "Ritika taking a selfie beside a microphone.",
    caption: "Main character, even with a microphone in the frame",
    note: "HER OWN SPOTLIGHT",
  },
  {
    id: "helmet-adventure",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(14).jpg",
    alt: "Ritika and you wearing helmets during an outing.",
    caption: "Every little adventure is better together",
    note: "OUR LITTLE DETOURS",
  },
  {
    id: "car-ride",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(15).jpg",
    alt: "Ritika sitting beside you during a car ride.",
    caption: "The kind of company that makes every ride better",
    note: "THE ROAD TO REMEMBER",
  },
  {
    id: "night-out",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(16).jpg",
    alt: "Ritika and you sitting together during an evening outing.",
    caption: "A little night, a lovely memory",
    note: "BETTER IN COMPANY",
  },
  {
    id: "festival-hug",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(17).jpg",
    alt: "Ritika sharing a warm hug with a female friend at a colourful gathering.",
    caption: "A hug that says more than words ever could",
    note: "HER PEOPLE",
  },
  {
    id: "traditional-portrait",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(18).jpg",
    alt: "Ritika posing in an embroidered traditional outfit.",
    caption: "Tradition, elegance and a little bit of magic",
    note: "TIMELESSLY HER",
  },
  {
    id: "traditional-evening",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(20).jpg",
    alt: "Ritika and a friend posing together in traditional outfits.",
    caption: "Two lovely souls, one lovely frame",
    note: "THE COMPANY SHE KEEPS",
  },
  {
    id: "lockscreen-portrait",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(25).jpg",
    alt: "A portrait of Ritika displayed on a phone lock screen.",
    caption: "Understandable choice for a favourite picture",
    note: "WORTH THE WALLPAPER",
  },
  {
    id: "best-friend-hug",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(27).jpg",
    alt: "Ritika embracing a female friend at a colourful gathering.",
    caption: "Some friendships deserve their own little corner of the world",
    note: "A LITTLE FOREVER",
  },
  {
    id: "three-of-us",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(29).jpg",
    alt: "Ritika standing between you and your friend in a group photograph.",
    caption: "A frame with some of her favourite people",
    note: "THE THREE OF US",
  },
  {
    id: "silly-filter-one",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(5).jpg",
    alt: "Ritika making a playful expression with a funny animal filter.",
    caption: "Proof that being adorable and ridiculous can coexist",
    note: "THE SILLY SIDE",
  },
  {
    id: "silly-filter-two",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(7).jpg",
    alt: "Ritika making a funny face with an animal filter.",
    caption: "Elegance has its days off too",
    note: "UNFILTERED CHAOS",
  },
  {
    id: "microphone-selfie",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-31(9).jpg",
    alt: "Ritika posing playfully beside a microphone.",
    caption: "A little mischief, a lot of personality",
    note: "NEVER BORING",
  },
  {
    id: "burgundy-dress",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(10).jpg",
    alt: "Ritika in a burgundy dress posing in front of a dressing-room mirror.",
    caption: "A look that deserves its own magazine cover",
    note: "THE GIRL",
  },
  {
    id: "two-girls",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(1).jpg",
    alt: "Ritika posing closely with a female friend.",
    caption: "A little friendship, a lot of lovely energy",
    note: "SIDE BY SIDE",
  },
  {
    id: "friendship-selfie",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(11).jpg",
    alt: "Ritika smiling in a close selfie with a female friend.",
    caption: "The kind of smiles that make memories",
    note: "HER HAPPY PLACE",
  },
  {
    id: "traditional-friends",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(12).jpg",
    alt: "Ritika standing with a female friend in colourful traditional outfits.",
    caption: "A beautiful frame made better by friendship",
    note: "MEMORIES IN COLOUR",
  },
  {
    id: "car-selfie",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(13).jpg",
    alt: "Ritika taking a car selfie with you.",
    caption: "Just another reason to love the little moments",
    note: "A LITTLE US",
  },
  {
    id: "greenery-portrait",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(15).jpg",
    alt: "Ritika posing in a dark outfit among lush green plants.",
    caption: "A whole aesthetic without even trying",
    note: "EFFORTLESSLY HER",
  },
  {
    id: "greenery-full-length",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(16).jpg",
    alt: "Ritika standing in a dark outfit against a backdrop of lush green plants.",
    caption: "If elegance had a favourite photograph",
    note: "THE EDITORIAL MOMENT",
  },
  {
    id: "ice-cream-detour",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(17).jpg",
    alt: "Ritika enjoying an ice cream cone at a table.",
    caption: "Because the little joys are the sweetest",
    note: "SWEET LITTLE THINGS",
  },
  {
    id: "garden-moment",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(20).jpg",
    alt: "Ritika posing among tropical greenery during an outing.",
    caption: "A little sunshine in a world of her own",
    note: "IN HER ELEMENT",
  },
  {
    id: "burgundy-closeup",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(3).jpg",
    alt: "A close-up portrait of Ritika in a burgundy outfit.",
    caption: "There is something about this smile",
    note: "THE LITTLE DETAILS",
  },
  {
    id: "burgundy-full-length",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32(7).jpg",
    alt: "Ritika posing in a burgundy dress in front of a mirror.",
    caption: "She really does make an entrance",
    note: "DRESSED TO BE REMEMBERED",
  },
  {
    id: "green-outfit",
    image: "/photos/Ritika/PHOTO-2026-11-26-00-18-32.jpg",
    alt: "Ritika in a green traditional outfit, smiling at the camera.",
    caption: "A little green, a little grace, entirely her. If I could keep one picture a little closer...",
    note: "A FAVOURITE OF MINE",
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
