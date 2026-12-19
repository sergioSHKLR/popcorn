# Changelog

## v1.0.7 — 2026-12-19

- "Save to stick" in the Different subtitle picker (and "Save timing into the .srt") now works when the remembered folder is the Movies folder or the movie's own folder, not only the stick's top folder. Popcorn tries the movie's path and each shorter ending of it, and only accepts a shorter match when that folder actually holds the movie. If the paths are missing, it searches the granted folder for the subtitle file, the video file, or the movie folder named title (year). Absolute file:// paths in catalog.js are understood too.
- The Current tag in the picker follows the subtitle file that is actually on the stick. A remembered earlier pick no longer marks a different row, and when the current subtitle can't be matched to a row, no row is marked Current. The v1.0.6 rule that singled out the 720p YTS.AG release is removed.

## v1.0.6 — 2026-12-15

- Fix subtitle save failing with "Could not work out where this movie lives on the stick". `subResolveTarget` now falls back to resolving via `stickFileFromUrl` on the video URL, then scans `Movies/` for a folder matching the title (year) or the video filename stem when relative paths and handles are missing (common under `file://`).
- Current tag in the OpenSubtitles picker now also marks the row that name-matches the local video and is the 720p YTS.AG release, so it lands on the correct row instead of a loose previous-pick match.
- Version bumped; service worker cache key updated.

## v1.0.5 — 2026-12-15

- Subtitle sync nudge during playback. The subtitles can be moved earlier or later while the movie plays, in steps of 0.25 s or 1 s.
  - Keyboard: **G** (or **[**) moves them earlier, **H** (or **]**) later, 0.25 s per press. Hold **Shift** for 1 s steps. **R** resets. **S** opens the timing panel.
  - Controller: **LB** earlier and **RB** later by 0.25 s, right stick left or right by 1 s, pressing the right stick resets, and **View** opens the timing panel.
  - An on-screen message shows the result, for example "Subtitles +1.25 s (later)". The offset is saved per movie in this browser and applied again the next time the movie plays.
  - The timing panel is docked at the top right of the player and has Earlier/Later buttons, Reset, **Save timing into the .srt** and **Different subtitle…**. The video stays visible while nudging.
  - **Save timing into the .srt** rewrites the movie's subtitle file on the stick with the offset built in and keeps the old file as a backup next to it (a name ending in .srt.bak, then .bak.2, and so on). It needs write access to the stick.
  - The help page and the controller map list the new keys and buttons. LB and RB had no function during playback before, so nothing moved.
- Different subtitle picker, opened with **Different subtitle** on the details page, or with **D** or the timing panel in the player. It searches OpenSubtitles for English subtitles by the movie's TMDb id, or by title and year, and uses the key from Settings or the OpenSubtitles key file on the stick.
  - Each row shows the release name, download count, uploader, Trusted and HI flags and fps. Rows are highlighted when OpenSubtitles matched the video file exactly (movie hash) or the release name matches the video file name. The subtitle in use is marked **Current**.
  - Picking a row downloads it, replaces the movie's subtitle file on the stick (the old file is kept as a backup ending in .srt.bak), and reloads the track at once, keeping the playback position. If the movie had no subtitle file, a new one named after the video with .en.srt is created and catalog.js is updated.
  - Without write access to the stick the subtitle is loaded for this session only, and **Save to stick** offers to save it after the stick folder is chosen.
  - The list can be used with the controller. Missing key, offline, network failure, rejected key (401), download limit (406), rate limit (429) and server errors each show a clear message in the picker.
- Top bar redesigned into one clean row: the Popcorn wordmark in Martian Mono (condensed) with the white-on-red popcorn icon and a small version tag on the left, search in the middle, and a compact cluster on the right with a small online/offline icon, the Refresh button and a **More** menu (three dots). The More menu holds the folder picks, Settings, Help and controller map, catalog.js Format, Install app and Clear Library. The All / Unwatched / Resume filters are chips on their own row below. Buttons share one height, there is no wrapping at tablet widths, and the More menu can be used with the keyboard and the controller. Enter on a top bar control no longer also opens a movie.
- The wordmark font is a small embedded subset of Martian Mono (SIL Open Font License 1.1), so the brand font works offline and from the stick.

## v1.0.4 — 2026-12-15

- The library now opens on the Unwatched filter on first load and after every reload. The app does not remember the last filter picked, so Unwatched is always the starting filter. The Unwatched tab is highlighted at start, and LB/RB on the controller move on from it.
- The header badge "100% Offline" is now a live connection indicator: "Online" with the Lucide wifi icon in green, or "Offline" with the Lucide wifi-off icon in gray. It updates when the connection goes up or down and announces changes to screen readers. The page title is now just "Popcorn".
- Trailers play on demand: pressing Trailer on a movie without a saved trailer id looks the trailer up on TMDb right away, so no Refresh is needed. It uses the movie's TMDb id when known (from `catalog.js` or `posters/<folder>.json`), otherwise it searches by title and year. Under `file://` the trailer window opens immediately, inside the click, so the pop-up blocker allows it, and switches to the trailer once found. Found trailer ids are kept in memory and, when the stick is writable, saved to `catalog.js` and the movie's `posters/<folder>.json`. Refresh now also stores each movie's TMDb id in `catalog.js`.
- Trailer failures show a toast: no TMDb key, no TMDb match, a TMDb error with its HTTP status (including a rejected key, 401), no trailer on TMDb, or a blocked pop-up.
- Keys from `tmdb.txt`: under `file://`, when no TMDb key is loaded and the MovieStick folder has not been picked, Trailer shows "To use the TMDb key in tmdb.txt, pick your MovieStick folder once (Choose your MovieStick folder)." and a dialog with a **Choose your MovieStick folder** button. A remembered stick is read on load. If its permission has lapsed, the first Trailer click asks for access and then continues into the trailer. Key files also accept a leading "Bearer " and Windows (CRLF) line endings. A v4 token is sent as `Authorization: Bearer`; a v3 key is sent as `api_key`.
- The `trailer.html` loading page shows "Looking up the trailer…" while the trailer id is being fetched.

## v1.0.3 — 2026-12-15

- Renamed the app from USB Cinema to Popcorn in the page title, header, manifest, trailer page and README. Internal storage names are unchanged, so saved progress, settings and the remembered stick carry over.
- New icon: the Lucide "popcorn" icon as a white outline on the app's red (#e50914), used for the favicon, the header logo, the app icons (192, 512, maskable) and the Apple touch icon.

## v1.0.2 — 2026-12-14

- API keys from the stick: the app reads `tmdb.txt` and `open-subtitle.txt` (and name variants) from the stick's top folder, in several formats (bare key, `NAME=value`, labeled lines, JSON). Found keys fill empty Settings fields or fields previously filled from the stick, never keys typed by hand. Settings shows masked "from stick" badges. OpenSubtitles keys turn on subtitle download unless it was switched off by hand. Keys are never logged or written to `catalog.js`. Key file names added to `.gitignore`.

## v1.0.1 — 2026-12-14

- Trailers from `file://`: when a movie has a trailer id, Trailer opens the hosted page `trailer.html` on GitHub Pages in a popup. That page has a real https origin, so the YouTube embed plays in Chrome instead of failing with error 153 or being handed to the YouTube Android app. Esc, the Close button, or B on the controller closes the popup.
- Movies without a trailer id: Trailer now shows a dialog, "Trailer not fetched yet. Add a free TMDb key in Settings and press Refresh to play trailers here.", with Open Settings, Search YouTube anyway, and Close. The controller and arrow keys move between these buttons. The YouTube search may still open the YouTube app on a Chromebook.
- Over http(s) and in the installed app, trailers still play in the in-page player.

## v1.0.0 — 2026-12-14

First numbered release.

- Trailers: Refresh fills in missing trailer ids for cached movie details (looking the movie up again when the saved details have no TMDb id). Movies with a year but no trailer id show a Trailer button that searches YouTube, so trailers work without a TMDb key. When a TMDb key is saved but no movie has a trailer yet, a one-time hint says "Press Refresh to fetch trailers."
- Controller and keyboard: the D-pad, left stick and arrow keys move a visible focus ring between the controls on the details view and inside dialogs (Settings, help and controller map, catalog format, refresh, trailer). A activates the focused control, B closes. Focus starts on Play when details open and returns to the movie card on close.
- Version number shown in the header, the help panel and the page title.
- Installable app (PWA): manifest, icons, and a service worker that caches only the app shell for offline reloads on http(s). An "Install app" button appears under More options when the browser offers installation, and an "Update available, reload" notice appears when a new version is ready. Refresh reuses the remembered stick without asking to pick it again while access is still granted.
- Earlier today: one-step MovieStick folder pick, poster matching in `posters/`, visual controller map, Play trailer button.
