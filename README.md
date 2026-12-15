# Prism

> [!WARNING]
> **This app is vibe coded.** It was built mostly by chatting with an AI coding assistant, not written
> line by line by an experienced developer. It works, but expect rough edges and bugs.
> **Keep backups of your music:** the Export button on Home saves your whole library to files.

**Your own music, on every device.** Prism is a music player for the songs you already have.
There are no accounts, subscriptions or ads. Add your music files, build playlists, and take your whole
library from your PC to your phone over Wi-Fi.

It runs on **Windows**, **Linux** and **Android**, with the same app and features on each.

## Download

Get the latest version from the [Releases page](https://github.com/ForsakenBlank/Prism/releases/latest):

| Device  | File                       | How to install |
|---------|----------------------------|----------------|
| Windows | `Prism-windows-x64.zip`    | Unzip anywhere and run `Prism.exe`. |
| Linux   | `Prism-linux-x64.tar.gz`   | Extract it and run `Prism` (or run `install-linux.sh` from a source checkout to add it to your app launcher). |
| Android | `Prism-android.apk`        | Open the file on your phone and allow installing from that source. |

**Settings → General → App updates** lists every version with what changed. On Windows and Linux it updates (or goes
back to an older version) and restarts by itself. On Android it downloads the new APK and opens the installer; Android
can't install an older version over a newer one, so going back there means uninstalling first.

## What it does

**Your library**
- Add songs from files (drag and drop works on desktop). Titles, artists and covers are read from the files.
- Playlists with custom covers, pinning and sorting, plus Liked Songs, star ratings and search.
- Import songs from YouTube (desktop and Android).
- Trim songs, edit and crop covers, find duplicates, and undo deletes from Recently deleted.

**Listening**
- Crossfade, playback speed (with or without keeping the pitch), sound presets, a volume leveller and a sleep timer.
- **Sound for one song:** any song's ⋯ menu → Sound for this song gives it its own speed, bass, mid, treble,
  reverb and balance (with quick looks like Slowed and Sped up). Only that song changes, the file is never touched,
  and it goes back to normal when Prism closes unless you tick "Remember for this song".
- Queue with drag and drop, shuffle, repeat, and an up-next reminder.
- A DJ mode with two decks.
- Lock-screen and notification controls on Android, plus Android Auto.
- On desktop: a mini player that stays on top, and a tray icon so the music keeps playing with the window closed.

**Stats**
- Play counts and listening time per song and artist, with a week / month / year / all-time chart.
- A "when you listen" clock, streaks, milestones, most-skipped songs, song of the day, and a yearly Wrapped.

**Make it yours** (Settings: pages for Playback, Sound, Layout, Theme, Fonts & text, Background, Motion &
visualizer, Home & lists, Performance, Quiet mode, Library & stats and General, with a search across all of them.
On a phone they open as a list, like a phone's own settings app.)
- **Layout:** eight built-in layouts, each with a little drawing so you can see what you get. Studio (the default)
  floats the sidebar, page, queue and player as rounded panels; Classic is the old edge-to-edge look; Modern puts
  the navigation in a top bar; Focus is an icon rail with a floating player "island"; Half fits a half-width
  window. Pocket, Stream and Vinyl change the whole app, phone included: Pocket has a big title, a frosted tab bar
  and a floating mini player card; Stream has compact playlist tiles, a tab bar that fades into the page and an
  art-coloured mini player; Vinyl drops the tab bar for a floating pill of icons, with round covers and a spinning
  record in the mini player. Make your own from any of them: navigation, sidebar width, how panels sit and the
  space between them, the player (bar, floating, island), the queue, the Now playing view (big cover, split with
  the queue, minimal), Home (grid, list, shelves), cover art shape, headings, spacing, corner rounding and the
  phone style (Classic, Pocket, Stream, Deck). Reset to built-in and Duplicate are in the layout editor.
- **Dock spacing:** how far a floating player or phone bar sits from the bottom, the space above it, and the gap
  between the phone's bar and mini player. The "selected songs" bar, buttons, toasts and the end of every list
  keep clear of it.
- **Theme:** 13 built-in themes (Prism, Violet Dusk, Midnight, Graphite, Nord, Ember, Sunset, Forest, Neon, Cloud,
  Peach, Mint, Paper), each with its own moving background, and a theme editor: colours, colour dots, pictures,
  effects, Shape (corner roundness, see-through panels, borders, shadow strength), Typography (heading and body
  fonts, heading weight, letter spacing, text size), Motion (speed, lift on hover, page change), and a Moving
  background (Aurora flow, Mesh drift, Waves, Bokeh, Starfield, Album art blur; speed, intensity, colours from the
  theme or the song cover, and an option to pulse with the bass). It can start from the song cover, "Surprise me"
  always picks readable colours, a contrast check flags hard-to-read text with a one-tap fix, and a theme can be a
  light and dark pair that follows your system. Theme codes carry all of it, and older codes still open.
- **Fonts & text:** 26 fonts in six kinds: clean (Poppins, Inter, Plus Jakarta Sans, Manrope, DM Sans, Outfit,
  Sora, Lexend), rounded (Nunito, Quicksand, Rubik), display (Space Grotesk, Bricolage Grotesque, Syne, Unbounded),
  serif (Fraunces, Playfair Display, DM Serif Display, Lora, Libre Baskerville), condensed (Oswald, Barlow
  Condensed, Bebas Neue) and mono (JetBrains Mono, Space Mono, IBM Plex Mono), plus your system font. Pairings set
  the whole app in one tap (Editorial, Magazine, Book, Friendly, Poster, Arena, Terminal and more), then each part
  can have its own font: headings, song titles, artists and details (song counts, dates, lengths), labels and
  buttons (sort buttons, small headings, times) and everything else, with a live preview and a text size slider.
  Every font ships with the app (`fonts/`), so nothing is fetched from the internet.
- **Background:** pick one moving background for every theme or let each theme choose, or turn it off. Each
  animation has its own settings, kept whichever theme you use: colours (the theme's, the song cover's, both, or
  up to four of your own), speed, strength, reacting to the music, and "Always moving". It keeps moving behind
  Settings and pop-ups unless you ask it to pause there, and stops while Prism is hidden or minimised.
- **Visualizer:** Bars, Wave or Line, drawn from a finer analysis of the music with smooth rises and falls, so it
  no longer steps or stutters. Reduce motion (or your system's own setting) turns every animation off.
- **Performance mode** (Settings → Performance, or the bolt on Home): turns the heavy parts off for real, not just
  out of sight: the moving background, the visualizer, colours from covers, glass blur, animations and Home's
  shelves, song of the day and chart. Tick the ones to keep. Playback, sound, stats and sync carry on as normal.
- **Desktop window:** Prism draws its own title bar in your theme's colours (double-click it to maximise). On a
  tiling window manager, Display → "Use the system title bar" switches back to the system frame.
- A bars app icon in four colours (Dark, Light, Mono, Spectrum): Settings → Appearance → Icon changes the icon on
  your home screen, taskbar and tray. Reset appearance puts the look back to the start and keeps your own themes
  and layouts.

**Between devices**
- **Wi-Fi sync:** the PC hosts, and the phone connects with a 6-digit code. Only what changed since you last
  synced goes across: new songs and covers, likes, ratings, renames, settings, themes and listening time.
  Listening time adds up, so 10 minutes on the PC plus 5 on the phone shows 15 on both.
  You choose each change before it's applied.
- **Export / import:** back up everything to files, or move it to another device.

All of your music and data stays on your own devices.

## Building it yourself

You need [Node.js](https://nodejs.org) (22 or newer). For the Android app you also need Java 21 and the Android SDK
(Android Studio includes both).

```bash
git clone https://github.com/ForsakenBlank/Prism.git
cd Prism
npm install
```

| Command                 | What it does |
|-------------------------|--------------|
| `npm start`             | Run the desktop app from source. |
| `npm run build-linux`   | Build the Linux app into `dist/Prism-linux-x64`. |
| `npm run build-exe`     | Build the Windows app into `dist/Prism-win32-x64`. |
| `npm run build-apk`     | Build a debug APK (Linux/macOS). Use `build-apk-win` on Windows. |
| `npm run sync-android`  | Copy the web files into the Android project (then open it with `npm run open-android`). |

### Where the code lives

- `app.v2.js`, `index.html`, `style.css`, `sync.js`, `themes.js`, `dj.js`, `tags.js`, `mini.html`: the app itself,
  shared by every platform. Edit these in the project root. Builds copy them into `www/` for you
  (`npm run copy-web`), along with `fonts/` (the bundled woff2 fonts and their licences).
- `main.js`, `preload.js`: the desktop (Electron) side: windows, tray, file saving, Wi-Fi sync hosting, updates, YouTube downloads.
- `www/main.js`: the Android-only start-up script.
- `android/`: the Android project (Capacitor), including the native background-audio and sync code.

### Releases

Pushing a version tag builds all three apps on GitHub and publishes them as a release:

```bash
git tag v1.2.0
git push origin v1.2.0
```

APKs are signed with a key kept in the repo's Actions secrets. To set it up once, run
`scripts/setup-android-signing.sh`. Keep a backup of the key, because every update has to be signed with the same one.

> Your data folder is still called `spootify`. That was the app's name before it became Prism, and keeping the
> folder means existing libraries carry over.
