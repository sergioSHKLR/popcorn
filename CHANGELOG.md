# Changelog

## v1.0.0 — 2026-12-14

First numbered release.

- Trailers: Refresh fills in missing trailer ids for cached movie details (looking the movie up again when the saved details have no TMDb id). Movies with a year but no trailer id show a Trailer button that searches YouTube, so trailers work without a TMDb key. When a TMDb key is saved but no movie has a trailer yet, a one-time hint says "Press Refresh to fetch trailers."
- Controller and keyboard: the D-pad, left stick and arrow keys move a visible focus ring between the controls on the details view and inside dialogs (Settings, help and controller map, catalog format, refresh, trailer). A activates the focused control, B closes. Focus starts on Play when details open and returns to the movie card on close.
- Version number shown in the header, the help panel and the page title.
- Installable app (PWA): manifest, icons, and a service worker that caches only the app shell for offline reloads on http(s). An "Install app" button appears under More options when the browser offers installation, and an "Update available, reload" notice appears when a new version is ready. Refresh reuses the remembered stick without asking to pick it again while access is still granted.
- Earlier today: one-step MovieStick folder pick, poster matching in `posters/`, visual controller map, Play trailer button.
