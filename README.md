# Popcorn

Current version: **v1.0.5** (see [CHANGELOG.md](CHANGELOG.md)). The version is defined once as `APP_VERSION` in `index.html`, and `SW_VERSION` in `sw.js` must match it. It is bumped with every push.

Popcorn is a single-page offline movie player. Copy this repository to a USB stick and open `index.html` directly from the stick (`file://`). No server and no network are needed to browse and play.

## Stick layout

```
USB stick/
├── index.html            this app
├── favicon.svg
├── catalog.js            written by Refresh library (not stored in this repo)
├── Movies/
│   ├── Big Buck Bunny (2008)/
│   │   ├── bbb.mp4
│   │   └── bbb.srt       English subtitles beside the video
│   └── Sintel (2010)/
│       ├── sintel.mp4
│       └── Subs/         optional extra subtitle files
└── posters/
    ├── Big Buck Bunny (2008).jpg    (or .jpeg, .png, .webp; the name matches the movie folder, any letter case)
    └── Big Buck Bunny (2008).json   cached details (runtime, synopsis)
```

Folder names use the form `Title (Year)`, optionally followed by tags such as `[1080p]`. A poster left inside a movie folder as `poster.jpeg`, `poster.jpg` or `folder.jpg` (the older layout) is still used. A folder with no year is treated as a home video and is not looked up online.

`catalog.js` is generated on the stick and is listed in `.gitignore`, so it stays local.

## One step to fill an empty library

When the library is empty, press **Choose your MovieStick folder** and pick the stick's top folder, the one that holds `Movies/` and `posters/`. That one pick finds every movie, its poster and its subtitles, and writes `catalog.js`. **Refresh library** in the header does the same. The browser remembers the folder, so later refreshes are one click (or **Reconnect stick** if the browser asks for permission again).

Other pickers (**Add Movies Folder**, **Add Posters Folder**, **Select Files (Android)**) are in the **More** menu (three dots) in the top bar. If you pick `Movies/` itself by mistake, the movies and subtitles still load, and a hint says to pick the stick's top folder (MovieStick) to include posters. In browsers without folder access for writing, choosing the root folder still loads movies, posters and subtitles together, but cannot save `catalog.js`.

## Refresh library (built into the page)

There is no separate script to run. Use a Chromium browser such as Chrome or Edge.

1. Put videos in `Movies/Title (Year)/`.
2. Open `index.html`, either from the stick or from the GitHub Pages copy of this app.
3. Press **Refresh library** and choose the top folder of the stick, the one that contains `Movies/`. Allow read and write access when the browser asks.
4. The page then:
   - scans `Movies/` and picks the best video in each folder (MP4 preferred, then M4V, WebM, MOV, MKV);
   - finds the best English subtitle beside the video or in a `Subs/` folder, ignores files named for other languages, and treats a track with 80 or more cues as complete;
   - copies a fuller subtitle from `Subs/` to `<video name>.srt` beside the video when the file there is missing or short;
   - removes ASS positioning tags and stray `an8` markers from `.srt` files;
   - if a TMDb key is saved in Settings, looks up runtime, synopsis, a poster and a YouTube trailer id, caches the details as `posters/<folder>.json`, and saves the poster as `posters/<folder>.jpg`;
   - uses posters already in `posters/`, even without a TMDb key, and never deletes poster images; only cached `<folder>.json` details whose movie folder is gone are removed;
   - writes `catalog.js` at the stick root and reloads the shelf.

The stick is remembered in the browser. On a later visit, if the browser wants permission again, press **Reconnect stick** or **Refresh library** to allow it.

Without any keys, scanning, subtitle matching, cleanup and `catalog.js` writing still work.

## Top bar

The top bar is one row. On the left is the Popcorn wordmark with the popcorn icon and the version. Search is in the middle. On the right are a small online/offline icon, **Refresh** (icon only on narrow screens) and the **More** menu (three dots) with **Choose your MovieStick folder**, **Add Movies Folder**, **Add Posters Folder**, **Select Files (Android)**, **Settings**, **Help and controller map**, **catalog.js Format**, **Install app** and **Clear Library**. The All / Unwatched / Resume filters are chips on the row below. In the More menu, the arrow keys or the D-pad move between items, Enter or A opens one, and Esc or B closes the menu.

## Settings

Open **Settings** to enter your own keys. They are stored only in this browser (`localStorage`), never on the stick and never in this repository.

- **TMDb**: an API key (v3) or read access token (v4), from your TMDb account's API settings: https://www.themoviedb.org/settings/api
- **OpenSubtitles**: an API key, plus optional username and password, from https://www.opensubtitles.com/en/consumers. Downloading missing English subtitles is optional and off by default. Downloaded files are saved as `<video name>.en.srt` beside the video.


### Keys from files on the stick

Instead of typing keys, you can put them in text files in the stick's top folder, next to `index.html`:

- **TMDb**: `tmdb.txt`, `tmdb.key` or `tmdb.env`
- **OpenSubtitles**: `open-subtitle.txt`, `opensubtitles.txt`, `open-subtitles.txt`, `open-subtitle.env` (or `opensubtitles.env`, `open-subtitles.env`)

File names are matched without regard to case. The app looks for them whenever it has the stick's top folder: Refresh, **Choose your MovieStick folder**, a remembered stick, Reconnect, or a folder pick of the top folder in browsers without the folder picker.

Accepted formats:

- A bare key on one line: `0123abcd...`
- `NAME=value` lines, for example `TMDB_API_KEY=...`, `TMDB_TOKEN=...`, `API_KEY=...`, `OPENSUBTITLES_API_KEY=...`, `OS_API_KEY=...`, `USERNAME=...`, `PASSWORD=...`. A leading `export` is ignored.
- Labeled lines such as `api key: ...` or `user: ...`
- JSON, for example `{"api_key": "...", "username": "...", "password": "..."}` (nested objects are fine)

Whitespace, surrounding quotes, a byte order mark and `#` comment lines are ignored. A TMDb value that starts with `eyJ` is treated as a v4 read access token; otherwise it is used as a v3 API key.

Keys from the stick fill Settings when a field is empty or was filled from the stick earlier. A key you typed yourself is never overwritten. Settings shows a **from stick** badge with only the last 4 characters of each value. If OpenSubtitles keys are found, subtitle download is turned on unless you have switched it off yourself. The keys are never written into `catalog.js` or printed to the console. These file names are listed in `.gitignore` so they cannot be committed by accident.

**Privacy:** these files are plain text. Anyone who has the stick, or a copy of it, can read the keys.

## Trailers

When a TMDb key is set, **Refresh library** also asks TMDb for the movie's videos and stores the best YouTube trailer id as `trailerKey` in `posters/<folder>.json` and in `catalog.js`. It prefers an official Trailer, then any Trailer, then a Teaser, with English videos first. Details cached by an older refresh get the trailer id added on the next refresh. Catalogs without `trailerKey` still work.

When the movie has a `trailerKey`, the details page shows a **Trailer** button that plays it. Over `http://` or `https://` (for example GitHub Pages) it opens a player with a youtube-nocookie.com embed, and closing it stops playback. When `index.html` is opened directly as `file://`, YouTube refuses embedded playback, so the button opens `trailer.html` on GitHub Pages in a popup, which embeds the trailer from an https origin (needs internet). Without an internet connection the button is disabled and its tooltip says "Trailer needs internet".

If a movie has a trailer id, **Trailer** plays it. If it has no trailer id, **Trailer** looks it up on TMDb right away when a TMDb key is loaded, so you do not need to press Refresh first. It uses the movie's TMDb id when known, otherwise it searches by title and year. Under `file://`, the trailer window opens immediately and shows "Looking up the trailer…" until the trailer is found. A trailer found this way is remembered, and saved to `catalog.js` when Popcorn has write access to the stick.

If no TMDb key is loaded, **Trailer** shows a dialog. Under `file://`, when the MovieStick folder has not been picked yet, it says: "To use the TMDb key in tmdb.txt, pick your MovieStick folder once (Choose your MovieStick folder)." The dialog has a **Choose your MovieStick folder** button. It also offers **Open Settings**, **Search YouTube anyway** and **Close**. If the lookup fails, a toast explains why (no TMDb match, a TMDb error with its status, no trailer found, or a blocked pop-up). Home videos without a year get no button.

## Subtitles during playback

`catalog.js` stores only the subtitle path (`subtitleUrl`) and file name (`subtitleName`). When a movie plays, the page reads the subtitle file in this order:

1. subtitle text embedded in an older `catalog.js`, if present;
2. a file chosen with **Add Movies Folder** or **Select Files**;
3. the remembered stick folder, if access was granted;
4. a normal request, when the page is served over `http://` or `https://`.

Chrome does not let a `file://` page read neighbouring files directly. If `index.html` is opened as `file://` and none of the first three sources is available, the movie still plays and a message says subtitles are unavailable and suggests the folder picker. Using **Refresh library** once grants the remembered stick access, so subtitles then load on later `file://` visits.

## Subtitle sync and a different subtitle

**Sync during playback.** If the subtitles are early or late, move them while the movie plays:

| Action | Keyboard | Controller |
| --- | --- | --- |
| Earlier by 0.25 s | **G** or **[** | **LB** |
| Later by 0.25 s | **H** or **]** | **RB** |
| Earlier / later by 1 s | **Shift+G** or **Shift+[** / **Shift+H** or **Shift+]** | Right stick left / right |
| Reset to 0 | **R** | Press the right stick |
| Timing panel (buttons, Reset, save to file) | **S** | **View** |
| Different subtitle | **D** | Timing panel, then **Different subtitle…** |

An on-screen message shows the offset, for example "Subtitles +1.25 s (later)". "Later" means the subtitles appear later on screen. The offset is saved per movie in this browser and applied again the next time the movie plays. The timing panel is docked at the top right and does not cover the picture. **Save timing into the .srt** writes the offset into the subtitle file on the stick and keeps the old file as a backup next to it, with a name ending in .srt.bak. It needs write access to the stick.

**Different subtitle.** Press **Different subtitle** on the details page, or **D** in the player. Popcorn lists English subtitles from OpenSubtitles (it needs the OpenSubtitles key from Settings or the key file on the stick, and the internet). Each row shows the release name, download count, uploader, Trusted and HI flags and fps. Green rows match your video file, and the one in use is marked **Current**. Pick a row with the mouse, Enter or controller **A**. The download replaces the movie's subtitle file on the stick, the old file is kept as a backup ending in .srt.bak, and the track reloads at the same playback position. If the stick is not writable, the subtitle is loaded for this session only and **Save to stick** lets you choose the stick folder to keep it. Missing key, offline, network failure, rejected key, download limit (406) and rate limit (429) each show a message in the picker.

## Controller (Xbox / standard gamepad)

| Where | Control | Action |
| --- | --- | --- |
| Library | D-pad or left stick | Move the focus ring across cards, tabs, search and buttons |
| Library | A | Open details (or press the focused button) |
| Library | B | Back: clear search or filters |
| Library | X | Toggle Watched on the focused card |
| Library | Y | Jump to search |
| Library | LB / RB | Previous / next tab (All, Unwatched, Resume) |
| Library | View | Open Settings |
| Details | A | Play or Resume |
| Details | B | Back |
| Details | X | Toggle Watched |
| Details | Y | Play the trailer (if the movie has one) |
| Trailer | B, A, Y or Start | Close the trailer |
| Player | A or Start | Play / pause |
| Player | D-pad left / right | Seek -10 s / +10 s |
| Player | LT / RT | Seek -30 s / +30 s |
| Player | D-pad up / down, right stick up / down | Volume +5% / -5% |
| Player | Y | Toggle captions |
| Player | X | Toggle mute |
| Player | B | Exit the player and save the resume point |
| Player | LB / RB | Subtitles earlier / later by 0.25 s |
| Player | Right stick left / right | Subtitles earlier / later by 1 s |
| Player | Press the right stick | Reset subtitle timing |
| Player | View | Open the subtitle timing panel |
| Subtitle picker | D-pad, A, B | Move through the list, pick, close |

## Keyboard

Arrow keys move, Enter opens details and plays, Esc goes back, Space pauses, Left/Right skip 10 seconds, C toggles captions, F toggles fullscreen. In the player: **G** or **[** and **H** or **]** move the subtitles earlier and later (0.25 s, or 1 s with Shift), **R** resets the timing, **S** opens the timing panel and **D** opens the different subtitle picker.

## Publishing

The app is static. GitHub Pages can serve `index.html`, but the movies stay on the stick, so use **Refresh library** or the folder pickers to give the page access to the stick.

## Keyboard and controller in details and dialogs

On the details page and in dialogs, arrow keys, the D-pad and the left stick move the focus ring between buttons and fields. Enter or A activates the focused control. Esc or B goes back or closes.

## Install as an app (PWA)

Over `http://` or `https://` (for example GitHub Pages), the app can be installed. `manifest.webmanifest` and `sw.js` are included, and the service worker caches only the app shell (`index.html`, icons, manifest, favicon), never movies, posters, subtitles or `catalog.js`. `index.html` is fetched network-first so updates arrive, and a notice offers a reload when an update is ready. The service worker is not registered when `index.html` is opened from the stick as `file://`.

## Credits

The app icon is the [Lucide](https://lucide.dev/icons/popcorn) "popcorn" icon, used under the ISC license (Copyright (c) Lucide Icons and Contributors). The other toolbar and menu icons are also Lucide icons (ISC license).

The Popcorn wordmark uses [Martian Mono](https://github.com/evilmartians/mono), Copyright 2020 The Martian Mono Project Authors, under the SIL Open Font License, Version 1.1 (http://scripts.sil.org/OFL). A subset of the font, limited to the letters of the wordmark, is embedded in the app file.
