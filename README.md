<p align="center">
  <img src="icons/icon-512.png" width="112" alt="LineOfSight app icon">
</p>

<h1 align="center">LineOfSight</h1>

<p align="center">
  <b>Save the exact spot you're standing on. Follow one arrow back to it.</b><br>
  Works offline · GPS only · No account · Nothing leaves your phone
</p>

<p align="center">
  <a href="https://clickstoggled.github.io/LineOfSight/"><b>Open the web app</b></a> ·
  <a href="../../releases">Download the Android APK</a> ·
  <a href="#how-it-works">How it works</a>
</p>

<p align="center">
  <img src="docs/screenshots/home.png" width="230" alt="Home screen with the position card, quick actions and saved places">
  &nbsp;
  <img src="docs/screenshots/guide.png" width="230" alt="Guide screen with the arrow, distance and a closer/farther chart">
  &nbsp;
  <img src="docs/screenshots/edit.png" width="230" alt="Edit screen with name, icon picker, photos and note">
</p>

<p align="center">
  <a href="docs/video/lineofsight-launch.mp4"><img src="docs/video/lineofsight-launch.jpg" width="720" alt="LineOfSight launch video: tap to watch (20 seconds)"></a><br>
  <sub>▶ <a href="docs/video/lineofsight-launch.mp4">Watch the 20-second video</a></sub>
</p>

---

## What it does

Park the car, pitch the tent, drop a pin at the meeting point. Later, LineOfSight points you straight back to it.
You won't see a map or a route, just an arrow that turns as you turn, how far away the place is, and whether it's above or below you.

The app's mascot is **Pip**: the guide arrow, pointing up, with eyes. Pip is the app icon, keeps you company on an empty list, searches while a place is being saved, looks sleepy when location is off, and smiles when you arrive.

The look is pure black (easy on AMOLED screens and the battery) with red, crimson and yellow.

### Saving
- **One tap, saved:** tap **Save my location** and the place is stored straight away. **Undo** and **Add details** appear at the bottom, so naming it is optional.
- **Precise save:** averages a fresh GPS fix every second for 5–10 seconds and drops stray readings, so the point is as accurate as your phone allows.
- **A steady reading:** the home card shows how precise a save would be right now, in whole metres, with a signal-strength badge and a line of GPS quality over the last minute. It doesn't flicker while you stand still.

### Finding your way back
- **Arrow guide:** a plain arrow points at the place, turning as you turn. A ring of dots lights up on the side you need to walk.
- **Distance and height:** metres or kilometres to go, and how far above or below you the place is.
- **Closer or farther:** a hint shows whether you're getting closer, a rough walking time, and a chart of your distance over the last 2 minutes.
- **Feel the way:** the phone gives a double tick when you face the place, then ticks faster as you get close, so you can keep it in your pocket.
- **Screen stays on** while the guide is showing.
- **The last few metres:** when you arrive, the place's photos and note fill the screen so you can spot it.

### Your places
- **Quick actions:** jump to the nearest place or the last one you saved, add a place someone shared, or open Settings.
- **Swipe a place:** right to start guiding, left to delete (with Undo).
- **Make them yours:** rename a place, pick one of 21 icons or use your own image, add photos of landmarks, and write a reminder note.
- **Share as plain text:** send a place over any chat app. The other person pastes the text into LineOfSight and gets the same spot.

### Built to be simple
- **Offline first:** after the first visit the app runs with no connection. It uses only your phone's GPS and compass.
- **Private:** no account, no tracking, no server. Places are stored on your phone only.
- **Your choice:** vibration and keep-screen-on can each be turned off in Settings.

## Screenshots

| Welcome | Home | Guide | Edit | Share |
|:---:|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/welcome.png" width="160" alt="First-run guide"> | <img src="docs/screenshots/home.png" width="160" alt="Home"> | <img src="docs/screenshots/guide.png" width="160" alt="Arrow guide"> | <img src="docs/screenshots/edit.png" width="160" alt="Edit a place"> | <img src="docs/screenshots/share.png" width="160" alt="Share a place"> |

<sub>Screenshots are taken at phone size (390 × 844) with a few example places saved.</sub>

## How it works

1. **Save where you are.** Tap **Save my location** and hold still. The app reads the GPS every second and averages the readings, giving more weight to the more accurate ones and leaving out any that stray far from the rest. It stops once the position has settled, usually after 5 seconds and never more than 10. Tapping the button again saves straight away.
2. **Name it, or don't.** The place is saved as soon as the reading finishes. Tap **Add details** to give it a name and an icon, photos or a note, or **Undo** if you didn't mean to save it.
3. **Follow the arrow.** Pick the place from your list (or swipe it right) and hold your phone flat. The arrow turns toward the place, the distance counts down, and the phone ticks when you face the right way. When you're within a few metres it says **You're here** and shows the place's photos.

Under the hood: while you follow the arrow, the position is smoothed with a small Kalman filter. The motion sensor tells it whether the phone is moving: while it's still, the position settles and then holds, so GPS drift can't change the distance on a phone lying untouched. Distance uses the haversine formula, direction comes from the initial great-circle bearing minus your compass heading, and the arrow always takes the shortest turn so it never spins the long way round. The full share-text format is in [`docs/share-format.md`](docs/share-format.md).

## Install

### Android (APK)
1. Download the latest `LineOfSight-x.y.z.apk` from [Releases](../../releases) on your phone.
2. Open it. If Android says installs from this source aren't allowed, tap **Settings**, turn on **Allow from this source**, and go back.
3. Tap **Install**. Play Protect may warn that it doesn't recognise the developer, because the app isn't on the Play Store. Tap **More details › Install anyway**.
4. Open LineOfSight, read the short guide and tap **Got it**. Android asks for location: choose **Precise** and **While using the app**.

Needs Android 8.0 or newer.

#### Permissions

| Permission | Why |
|---|---|
| Precise location | Saves the exact spot and measures distance and direction to it. Asked the first time you open the app. |
| Approximate location | Android asks for it together with precise location. If you only allow approximate, the app tells you the arrow could be far off and lets you switch to precise. |
| Vibration | A short buzz when you save a place, and ticks that guide you while you follow the arrow. Granted automatically; you can turn the guiding ticks off in Settings. |

The app has **no internet permission**, so it can't send anything anywhere. It needs no storage permission either: photos are picked with Android's own photo picker, and places are stored inside the app.
If you tap **Don't allow** twice, Android stops asking. The app then shows where to turn location back on: **Settings › Apps › LineOfSight › Permissions › Location**.

### Any phone (web app)
Open **https://clickstoggled.github.io/LineOfSight/** in Chrome (Android) or Safari (iPhone), then choose **Add to Home Screen**.
It installs like an app and works offline after the first open.

> **iPhone:** iOS asks for permission to use the compass the first time you tap. Tap **Allow**, or the arrow can't turn with you.

## Tips for an accurate arrow

- Save the place while standing still, with a clear view of the sky, and let the save run its full time (up to 10 seconds).
- Hold the phone flat, screen up, in front of you.
- If the arrow seems off, move the phone in a figure-of-eight once to recalibrate the compass.
- GPS is usually accurate to about 3–10 m outdoors. Inside buildings or between tall ones it gets worse.

## Project layout

```
index.html              the app's markup
app.css                 styles
app.js                  logic: GPS, compass, saved places
manifest.webmanifest    install details (name, icons, colours)
sw.js                   service worker that keeps the app working offline
icons/                  app icon (SVG source and PNG sizes)
docs/screenshots/       images used in this README
docs/video/             the 20-second launch video and its poster
docs/share-format.md    the text format used to share places
fonts/                  DM Sans, bundled so the app needs no connection
android/                Android project (Capacitor) that wraps the web app into the APK
capacitor.config.json   app id, name and colours for the Android build
scripts/copy-web.mjs    copies the web files into www/ for the Android build
```

## Run it locally

No build step. Serve the folder over http and open it:

```bash
npx serve .
# or
python -m http.server 8000
```

Location and compass need **https** or **localhost**. A desktop usually has no GPS or compass, so test the guide on a phone.

## Build the APK

Needs Node 22+, and Android Studio (for its Android SDK and bundled Java).

```bash
npm install
npm run sync                 # copy the web files into www/ and into the Android project
cd android
./gradlew assembleDebug      # APK lands in android/app/build/outputs/apk/debug/
```

If Gradle can't find Java or the SDK, set `JAVA_HOME` to Android Studio's `jbr` folder and `ANDROID_HOME` to your Android SDK folder.

## Roadmap

- [x] Web app with offline support
- [x] Android APK on the Releases page (test build)
- [x] New look: AMOLED black, quick actions, swipe actions
- [x] Guiding by vibration, closer/farther chart, keep screen on
- [ ] Bug fixes from real-world testing
- [ ] Optional backup and restore of saved places

## Credits

- Interface icons: [Untitled UI free icons](https://www.untitledui.com/free-icons)
- Typeface: [DM Sans](https://fonts.google.com/specimen/DM+Sans), bundled in `fonts/` (SIL Open Font License 1.1)
- Android wrapper: [Capacitor](https://capacitorjs.com) (MIT)

See [`NOTICE.md`](NOTICE.md) for details.

## License

[MIT](LICENSE) © 2026 ClicksToggled
