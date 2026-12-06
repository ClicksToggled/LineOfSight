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
  <a href="../../releases">Download the APK</a> ·
  <a href="#how-it-works">How it works</a>
</p>

<p align="center">
  <img src="docs/screenshots/home.png" width="230" alt="Home screen with the save panel and saved places">
  &nbsp;
  <img src="docs/screenshots/guide.png" width="230" alt="Guide screen with the arrow, distance and height difference">
  &nbsp;
  <img src="docs/screenshots/edit.png" width="230" alt="Edit screen with name, icon picker, photos and note">
</p>

---

## What it does

Park the car, pitch the tent, drop a pin at the meeting point. Later, LineOfSight points you straight back to it.
You won't see a map or a route, just an arrow that turns as you turn, how far away the place is, and whether it's above or below you.

- **One-tap save:** averages your GPS fix for a few seconds so the point is as accurate as your phone allows.
- **Arrow guide:** a plain arrow points at the place, turning as you turn. A ring of dots lights up on the side you need to walk.
- **Distance and height:** shows metres or kilometres to go, and how far above or below you the place is.
- **Your places, your way:** rename a place, pick one of 21 icons or use your own image, add photos of landmarks, and write a reminder note.
- **Share as plain text:** send a place over any chat app. The other person pastes the text into LineOfSight and gets the same spot.
- **Offline first:** after the first visit the app runs with no connection. It uses only your phone's GPS and compass.
- **Private:** no account, no tracking, no server. Places are stored on your phone only.

## Screenshots

| Welcome | Home | Guide | Edit | Share |
|:---:|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/welcome.png" width="160" alt="First-run guide"> | <img src="docs/screenshots/home.png" width="160" alt="Home"> | <img src="docs/screenshots/guide.png" width="160" alt="Arrow guide"> | <img src="docs/screenshots/edit.png" width="160" alt="Edit a place"> | <img src="docs/screenshots/share.png" width="160" alt="Share a place"> |

<sub>Screenshots are taken from the built-in test mode at phone size (390 × 844), with the sample places loaded.</sub>

## How it works

1. **Save where you are.** Tap **Save my location**. The app collects GPS readings for about four seconds and averages them, giving more weight to the more accurate ones.
2. **Name it.** Give the place a name and an icon, add photos or a note, then tap **Done**. Nothing is stored until you tap Done. Back or Discard throws the place away.
3. **Follow the arrow.** Pick the place from your list and hold your phone flat. The arrow turns toward the place, and the distance counts down. When you're within a few metres it says **You're here**.

Under the hood: distance uses the haversine formula, direction comes from the initial great-circle bearing minus your compass heading, and the arrow always takes the shortest turn so it never spins the long way round. The full share-text format is in [`docs/share-format.md`](docs/share-format.md).

## Install

### Android (APK)
Download the latest `LineOfSight-x.y.z.apk` from [Releases](../../releases), open it on your phone, and allow installing from that source when Android asks.
Then give the app location permission when it first asks.

### Any phone (web app)
Open **https://clickstoggled.github.io/LineOfSight/** in Chrome (Android) or Safari (iPhone), then choose **Add to Home Screen**.
It installs like an app and works offline after the first open.

> **iPhone:** iOS asks for permission to use the compass the first time you tap. Tap **Allow**, or the arrow can't turn with you.

## Tips for an accurate arrow

- Save the place while standing still, with a clear view of the sky.
- Hold the phone flat, screen up, in front of you.
- If the arrow seems off, move the phone in a figure-of-eight once to recalibrate the compass.
- GPS is usually accurate to about 3–10 m outdoors. Inside buildings or between tall ones it gets worse.

## Project layout

```
index.html              the whole app: markup, styles and logic in one file
manifest.webmanifest    install details (name, icons, colours)
sw.js                   service worker that keeps the app working offline
icons/                  app icon (SVG source and PNG sizes)
docs/screenshots/       images used in this README
docs/share-format.md    the text format used to share places
```

## Run it locally

No build step. Serve the folder over http and open it:

```bash
npx serve .
# or
python -m http.server 8000
```

Location and compass need **https** or **localhost**. On a desktop with no GPS, the app switches to its test mode: a panel at the bottom lets you turn and walk without moving.

## Roadmap

- [x] Web app with offline support
- [ ] Android APK on the Releases page
- [ ] Bug fixes from real-world testing
- [ ] Optional backup and restore of saved places

## Credits

- Interface icons: [Untitled UI free icons](https://www.untitledui.com/free-icons)
- Typeface: [DM Sans](https://fonts.google.com/specimen/DM+Sans) (SIL Open Font License 1.1)

See [`NOTICE.md`](NOTICE.md) for details.

## License

[MIT](LICENSE) © 2026 ClicksToggled
