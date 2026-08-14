# Nostalgia Radio

This version is intentionally a listener-facing destination, not a YouTube utility.

Configure one public YouTube playlist in `src/main.jsx`:

`const PLAYLIST_ID = "YOUR_PLAYLIST_ID_HERE";`

For `https://www.youtube.com/playlist?list=PL123`, use `PL123`.

Visitors never paste a URL. They arrive, see the station identity, and press play.

Run:
`npm install`
`npm run dev`

Build:
`npm run build`

The YouTube IFrame Player API handles playback; the app does not download YouTube audio.
