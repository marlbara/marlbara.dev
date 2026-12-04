# marlbara.dev

**English** · [Русский](README.md)

<div align="center">
  <img src="marlbara.png" width="128" height="128" alt="marlbara.dev logo" />
  <p><strong>Lightweight desktop Discord game activity spoofer & badge booster</strong></p>
  <p>Boost your Discord profile <b>Game Variety (Универсал)</b> and <b>Game Time (Время в играх)</b> badges natively on Windows & Linux.</p>
  <br />
  <img src="proof.png" width="300" alt="Mythic Game Variety Badge Proof (9,837 games)" />
  <p><sub>Mythic «Универсал» badge unlocked with 9,837 games via the original Mimic</sub></p>
</div>

---

Based on [Mimic](https://github.com/Timon2306/mimic-discord). Find Discord and the support address under **Contact & support**.

<a id="download"></a>

## Download for Windows

**[Download marlbara.dev 1.3.6 (Windows x64)](https://github.com/cdhunner/marlbara.dev/releases/download/v1.3.6/marlbara_1.3.6_x64_portable.exe)** · [All releases](https://github.com/cdhunner/marlbara.dev/releases)

Download and run `marlbara_1.3.6_x64_portable.exe`. No installation, Node.js, or Rust is required. Start the Discord desktop app first.

If the Registered Games tab freezes, see [the recovery instructions](#registered-games). See [limitations](#limitations) for platform and anti-cheat compatibility.

---

## ✨ Features

- **🏆 Game Variety Badge Booster**: Rapidly cycles through verified Discord titles in parallel batches (e.g. 8 games with 15s hold). Tested and proven to unlock the Mythic **Универсал** badge (9,800+ games).
- **⏳ Hour Farm**: A dedicated tab for farming **Game Time** and Activity marathons in the background without launching heavy games. Because Discord patched multi-game hour multiplication on the server, selected games run one at a time (rotating every 30 min when multiple are picked).
- **🐧 Multiplatform Support**: Runs natively on both **Windows** (Win32 dummy process window emulation) and **Linux** (`prctl`/`/proc/self/comm` emulation). Note: Discord's database is heavily Windows-oriented — on Linux only **8** games have a native executable, see [Known Limitations](#limitations).
- **🛡️ 100% Safe & Native**: Zero token extraction, zero memory injection, zero Discord client modifications. Discord naturally detects running games via official OS process inspection APIs.
- **⚡ Background Process Emulation**: Lightweight dummy engine creating legitimate application processes without stealing focus or interrupting your work.
- **🧹 Zero Residual Disk Footprint**: Instant per-batch cleanup ensuring temporary files are immediately removed from disk, preventing Discord settings cache bloat.
- **💾 Smart History & State**: Persistent cache (`history.json`) skips already spoofed games across sessions so you never repeat entries.

---

## 🎮 How It Works

Discord tracks two badges for desktop gamers:

1. **Game Variety (Разные игры — Универсал)**:
   - Tracks unique PC titles played over time.
   - Cycles through Discord's official database of 10,000+ detectable applications.
   - Recommended setting: **Batch Size: 8**, **Hold Duration: 15s**.
   - *Note: Discord servers process badge telemetry in batch intervals (up to 24h delay).*

2. **Game Time (Время в играх)**:
   - Tracks total playtime hours.
   - Use the **Hour farm** tab: pick one game or several (they rotate one by one every 30 minutes) until you stop the farm or the timer ends.
   - *Note: Discord patched simultaneous hour multiplication on the server — only 1 hour per real hour is credited regardless of how many games run at once.*

---

## 🛠️ Tech Stack

- **Backend**: Rust, [Tauri v2](https://v2.tauri.app/), Tokio, Reqwest, Windows API (`windows-sys`), Linux (`libc`)
- **Frontend**: React, TypeScript, Vite, Tailwind CSS

---

<a id="build"></a>

## 🧑‍💻 Building from source

> Only for developers. If you just want to use the app, [download it](#download) instead.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Rust](https://rustup.rs/) (v1.75+)
- [Discord Desktop Client](https://discord.com/)

### Installation & Run

```bash
# Clone the repository
git clone https://github.com/cdhunner/marlbara.dev.git
cd marlbara.dev

# Install dependencies
npm install

# Run in development mode
npm run tauri dev
```

### Production Build

```bash
# Build standalone installer & executable
npm run tauri build
```

Compiled standalone binaries:
- Windows: `src-tauri/target/release/bundle/nsis/` & `src-tauri/target/release/marlbara.exe`
- Linux: `src-tauri/target/release/bundle/appimage/` & `src-tauri/target/release/bundle/deb/`

### Release assets

The Windows portable app requires WebView2. Linux packages can be built from source.

---

<a id="registered-games"></a>

## 🧊 "Registered Games" tab freezes

Discord remembers every game it has detected and keeps that list on your PC. After marlbara.dev the list holds thousands of games, and **Settings → Registered Games** tries to render all of them at once, so it freezes. The mobile app has no such tab, which is why it opens there.

To clear the list:

1. Fully quit Discord (right-click the tray icon → **Quit Discord**).
2. Press **Win + R**, paste `%APPDATA%\discord` and press **Enter**.
3. Delete the `Local Storage` folder.
4. Start Discord and log in again.

Only local client settings are reset and you will have to log in again (with 2FA if enabled). Servers, messages, badges and game hours are stored on Discord's servers and are not affected.

---

<a id="limitations"></a>

## ⚠️ Disclaimer & Known Limitations

- **Badge results are not guaranteed.** Discord decides what counts, so going past the verified numbers below may not progress the badge any further.
- **Tested on Windows only**, with Discord games tracked up to **~10,000 games in the badge** (Mythic «Универсал»).
- **Linux: native mode covers only 8 games.** Discord's public detectable database contains just eight Linux executables — Hearts of Iron IV, Factorio, Throne of Lies, VA-11 HALL-A, Fields of Mistria, CS:GO, Move or Die and Terraria — so process-based spoofing cannot go past them. Wine/Proton does not help: those Windows titles exist only as `win32` entries, and the Linux Discord client does not match their processes. The remaining ~24,900 titles are available only through the beta Discord RPC mode, which Discord may not credit to your profile at all.
- A target of **24,000 games is unverified** — it may work, may be throttled, or may have no effect at all.
- **Do not run marlbara.dev at the same time as games with anti-cheat** (EAC, BattlEye, Vanguard, VAC, etc.). marlbara.dev never injects into games or reads their memory, but it does start processes named after games, and we cannot guarantee how an anti-cheat will react to that.
- Game activity spoofing is not officially supported by Discord. Use it at your own risk.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
