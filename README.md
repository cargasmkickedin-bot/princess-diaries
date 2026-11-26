# The Princess Diaries

A frontend-only birthday magazine for Ritika, built with React, Vite, Tailwind CSS, Motion for React, and Lucide.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it with `npm run preview`.

## Add your personal content

- **Photographs:** put image files in `public/photos/Ritika/`, then update the `photographs` list in `src/data/content.js` with paths such as `/photos/Ritika/portrait.jpg`, descriptive alt text, and captions. The gallery lazy-loads images; the lightbox keeps each image's original aspect ratio.
- **Visual references:** the 34 travel, flower, fashion, and interest images live in `public/photos/fav/` and are art-directed across all six chapters. Keep these originals; their smaller WebP derivatives live in `public/photos/fav/editorial/references/`, with chapter assignments in `aestheticArtDirection` in `src/data/content.js`.
- **Videos:** put video files in `public/photos/Ritika/` and add entries to the `videos` list in `src/data/content.js`. The film-strip uses native controls and does not autoplay or preload clips.
- **Songs:** put MP3s in `public/music/`, then add entries to the `songs` list in `src/data/content.js` with `id`, `title`, `artist`, `src`, and either a `photoId` matching one of the photographs or a `collection` name. The player associates each song with its photo or collection and never autoplays. You can also choose an MP3 from the player while the site is open.
- **Shayaris, quotes, and notes:** fill in the `letters` list in `src/data/content.js`. Until then, the cards show neutral placeholders.
- **Birthday letter:** fill in `birthdayLetter` in `src/data/content.js`.

For example, a song entry can look like:

```js
{ id: "song-01", title: "Song title", artist: "Artist", src: "/music/song-title.mp3", photoId: "portrait" }
```

The initial workspace did not include `PROJECT_CONTEXT.md` or personal media; the existing `context.md` supplied the project details and visual direction.
