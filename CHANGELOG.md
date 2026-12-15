# Changelog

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
