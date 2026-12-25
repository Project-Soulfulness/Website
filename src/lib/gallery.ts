/* Photos and videos from past events, shown on /gallery. Newest event first.
   To add an event: put its files in public/gallery/<folder>/ and add an album here.
   Each photo needs <file>.jpg (full size) and <file>-thumb.jpg (about 640px wide);
   each video needs <file>.mp4 and <file>-poster.jpg. */
export type GalleryPhoto = { file: string; caption: string; width: number; height: number };
export type GalleryVideo = { file: string; caption: string; width: number; height: number };
export type GalleryAlbum = {
  folder: string;
  title:  string;
  date:   string;
  place:  string;
  intro:  string;
  photos: GalleryPhoto[];
  videos: GalleryVideo[];
};

export const galleryAlbums: GalleryAlbum[] = [
  {
    folder: "christmas-2026",
    title:  "Christmas Celebrations",
    date:   "Saturday, 19 December 2026",
    place:  "White Teak Coffee Roasters, Mysuru",
    intro:  "Puppies, live music, games and a garden full of new friends.",
    photos: [
      { file: "group-photo", caption: "Everyone together at the end of the night", width: 1280, height: 960 },
      { file: "puppy-cuddles", caption: "Puppy cuddles", width: 960, height: 1280 },
      { file: "live-music", caption: "Live music under the lights", width: 960, height: 1280 },
      { file: "full-house", caption: "A full house", width: 960, height: 1280 },
      { file: "host-smiling", caption: "Our host for the evening", width: 960, height: 1280 },
      { file: "singing-along", caption: "Songs with the crowd", width: 960, height: 1280 },
      { file: "on-the-mic", caption: "On the mic", width: 960, height: 1280 },
      { file: "selfie", caption: "Selfie time", width: 1280, height: 960 },
      { file: "garden-ready", caption: "The garden, ready for guests", width: 960, height: 1280 },
      { file: "guitar-set", caption: "An acoustic set", width: 720, height: 1280 },
      { file: "hosting", caption: "Setting the mood", width: 960, height: 1280 },
      { file: "drinks-table", caption: "Coffee and coolers", width: 900, height: 1600 },
      { file: "the-team", caption: "The team behind the evening", width: 1280, height: 960 },
      { file: "decorated-tree", caption: "Christmas on the old tree", width: 960, height: 1280 },
      { file: "audience", caption: "All ears", width: 960, height: 1280 },
      { file: "host-portrait", caption: "A quiet moment", width: 1200, height: 1600 },
      { file: "welcome-poster", caption: "Welcome to Christmas Celebrations", width: 960, height: 1280 },
      { file: "on-stage", caption: "Stories on stage", width: 960, height: 1280 },
      { file: "festive-chairs", caption: "Ribbons on every row", width: 960, height: 1280 },
    ],
    videos: [
      { file: "one-beautiful-vibe", caption: "Different voices, one beautiful vibe", width: 576, height: 1024 },
      { file: "no-serious-faces",   caption: "Serious faces? Not allowed here!",     width: 576, height: 1024 },
    ],
  },
];
