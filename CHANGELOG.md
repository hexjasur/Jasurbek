# Changelog

## [Unreleased]

### Added

- Projects: three-buta, a procedural bush library for Three.js, and Forest, a browser 3D game.
- `Ctrl` + `K` palette: jump to any page, tool or project, switch the theme or open the email dialog, next to article search.
- Home page: section counters, selected projects and the latest articles.
- Articles: reading progress bar, contents list beside the text on wide screens, related articles, copy link and Telegram buttons.
- Blog: filter by language (English or Uzbek).
- Image viewer for article images and project screenshots.
- New tool: Image Compressor & WebP Converter, which works without uploading files.
- Web app manifest, Apple touch icon and print styles.

### Changed

- Decorative and project images are served in the size the screen needs. Three animated images in the Maple article are now videos.
- Page changes use a short fade of the content.
- The email window is a native dialog.
- Internal links end with a slash, which saves a redirect on every page load.

### Removed

- AI Background Remover and its remove.bg and poof.bg API keys. The privacy policy and web tools disclaimer are updated to match.

### Fixed

- The custom cursor turned into the system arrow, and clicks were ignored, for about 0.8 seconds after every page change.
- The Back button changed the address but kept showing the article.
- Krossvord generator did not work when it was opened a second time.
- Changing the theme and scrolling long pages stuttered because of a full-page noise filter.
- Tables, chips and scripts overflowed on phones.
- Uzbek articles were marked as English for screen readers.
- Articles published on the same day could swap places between builds.
- Missing input labels, repeated `h1` headings and wrong social preview images on several pages.

## [3.7.1] - 2026-11-16

- Renamed the manual update button to "Check update".
- Update prompt buttons are now "Update now" and "Later".
- Update window title is now "Jasurdev.uz Update".
- Fixed "plugin:updater|check not allowed by ACL" error: the main window can now check for updates.
- Set a minimum window size for the main window (360x640) so it does not shrink below mobile width.
- The window size and position are now remembered between launches.
- Fixed Android build errors: updater permissions and the update window are desktop-only.

## [3.7.0] - 2026-11-16

- Desktop app: automatic update check on launch, with a confirmation prompt and a separate update window.
- Desktop app: installs are protected from closing, reloading, and the context menu while they run.
- Release pipeline: Windows installer, signed updater manifest, and Android APK attached to a GitHub Release.
- Updater public key configured in `tauri.conf.json`.
- Version check script ensures package.json, tauri.conf.json, Cargo.toml and CHANGELOG agree.
