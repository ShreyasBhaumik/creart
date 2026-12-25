# Creart v0.2 — Short-form + Long-form Creative Feed

Creart is a frontend prototype for a creative community where artists, musicians, filmmakers, photographers and writers can publish both quick creative moments and complete works.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

Production build:
```bash
npm run build
```

## Included in this prototype
- Discover, Explore and Following feed modes (Following currently uses sample/demo data).
- All formats, Short-form and Long-form filters.
- Medium filters for Art, Music, Video, Writing and Photography.
- Search across creator names, titles, descriptions and media.
- Like and save interactions.
- Creator Studio publishing modal with medium and format selection.
- Local file selection for image, audio and video files.
- In-memory post publishing.

## Prototype limitations
This is a frontend prototype. Selected files are previewed locally and posts/interactions are stored only in React state; refresh clears them. The feed currently uses a shared image-style preview surface for sample media. Real audio/video playback, transcoding, persistent storage, authentication, comments, messaging, producer discovery and backend APIs are not implemented yet.

## Project map
- `src/main.tsx`: React entry point.
- `src/App.tsx`: data model, feed filters, interactions and publishing state.
- `src/styles.css`: responsive dark editorial UI.
- `index.html`: document metadata and mount point.

## Next milestones
1. Split App into reusable components.
2. Add proper media-specific players and long-form readers.
3. Add FastAPI backend, PostgreSQL and authentication.
4. Add object storage and media processing.
5. Add creator portfolios, collaboration and producer discovery.
