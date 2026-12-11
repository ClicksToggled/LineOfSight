# Changelog

All notable changes to LineOfSight are listed here. Versions follow [Semantic Versioning](https://semver.org).

## [0.4.0] - 2026-12-11

The new look and guiding features from the 0.4.0 betas, now the main release.

- Pure black (AMOLED) background with red, crimson and yellow, and a new app icon.
- New home screen: position card with a steady precision reading, quick actions, swipe actions, and a bottom bar with Home and Guide.
- Instant save with Undo and Add details.
- Guiding by vibration, keep-screen-on, a closer/farther hint with walking time and a distance chart, and photos in the last few metres.

## [0.4.0-beta.2] - 2026-12-11 (beta)

### Changed
- The bottom bar has just **Home** and **Guide**. Settings is still on the gear at the top right and in the quick actions.

## [0.4.0-beta.1] - 2026-12-11 (beta)

### Changed
- **New look:** pure black (AMOLED) background with a red, crimson and yellow palette, and a new app icon (black Pip with yellow eyes on red).
- **Home screen:** a greeting, a red "Your position" card showing how precise a save would be, quick actions (Nearest, Last saved, Add shared, Settings), simpler saved-place rows, and a bottom tab bar (Home, Guide, Settings).
- **Saving is instant:** the place saves straight away, with **Undo** and **Add details** at the bottom. Naming and photos are optional.
- Smoother motion: every tap shows a press, cards fold away and slide in, and the distance rolls to each new value.

### Added
- **Swipe a saved place:** right to start guiding, left to delete (with Undo).
- **Vibration guidance:** a double tick when you face the place, then ticks that speed up as you get closer.
- **Screen stays on** while the guide is showing. Both can be switched off in Settings.
- **On the guide screen:** a closer/farther hint, a rough walking time, and a chart of your distance over the last 2 minutes.
- **Last few metres:** when you arrive, the place's photo and note fill the screen.

## [0.3.2-beta.1] - 2026-12-11 (beta)

### Fixed
- Pip was cut off at the bottom wherever it appeared in the app (next to "Hold still", on the location card, on the empty list and on arrival). Pip's frame now fits the whole drawing.

## [0.3.1] - 2026-12-11

### Fixed
- The 0.3.0 release was tagged on the wrong commit, so its source download had no Pip. 0.3.1 is the same app, released from the right code: Pip, plus the styles and scripts moved into `app.css` and `app.js`.

## [0.3.0] - 2026-12-11

### Added
- **Pip, the app's mascot:** the guide arrow pointing up, with eyes. Pip shows on an empty Saved places list, searches next to "Hold still" while a place is being saved, looks sleepy or curious on the location card, and smiles in place of the arrow when you arrive.

### Changed
- New app icon: Pip on an orange tile, on Android (including the themed single-colour icon and the launch screen) and for the web app.

## [0.2.1] - 2026-12-06

### Fixed
- The distance kept changing while the phone sat still. Phone GPS wanders by a few metres even when nothing moves, and the live position followed it. The app now uses the motion sensor: while the phone is still, the position settles and then holds, and it follows you again as soon as you move.
- Right after saving, the guide could open a few metres "away" from the spot you'd just saved. It now starts at the saved spot.
- The distance no longer flicks between neighbouring numbers; it changes only when you've moved a metre or more.

### Changed
- Saving takes 5–10 seconds instead of 12–30.

## [0.2.0] - 2026-12-06

### Changed
- **More accurate saves.** On Android the app now gets a GPS reading every second. Before, Android sent one only every 5–20 seconds, so a save often used a single reading.
- Saving averages fresh readings for 12–30 seconds, leaves out stray ones, and stops once the position settles. The button shows the accuracy as it improves; tap it again to save right away.
- The accuracy stored with a place is now an honest estimate for the averaged point, not the best single reading.
- The live position in the guide is smoothed, so the distance and arrow stay steady when you stand still.

## [0.1.1] - 2026-12-06

### Fixed
- The Saved places section flickered over and over when you had no saved places yet. It now draws once.

## [0.1.0] - 2026-12-06
First public version: a web app, and an Android test build (APK).

### Added
- Save your current position with a 4-second averaged GPS fix.
- Arrow guide with distance, turn hint, GPS accuracy and height difference.
- Dotted ring around the arrow that lights up on the side you need to walk.
- Saved places list sorted by distance, with the nearest place highlighted.
- Edit screen: name, 21 built-in icons, your own icon, landmark photos and a reminder note.
- A place is stored only when you tap Done. Back or Discard keeps nothing.
- Share a place as plain text, and import a shared place by pasting the text.
- Offline support through a service worker, and an install manifest.
- Dark "ember" theme: near-black surfaces with one orange accent.
- First-run guide for new users, which you can reopen from Settings.
- Android app (APK) built with Capacitor: asks for precise location the first time, works with no internet permission, and the back button steps back a screen.
- Location card on the home screen that explains what to do when location is not allowed yet, only approximate, blocked or switched off.
- DM Sans is bundled with the app, so nothing is downloaded from Google Fonts.
- Layout keeps clear of the status bar and gesture bar on phones with edge-to-edge screens.
