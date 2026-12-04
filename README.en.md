# marlbara.dev

[Русский](README.md) · **English**

<img src="marlbara.png" width="96" height="96" alt="marlbara.dev app icon" />

marlbara.dev is a desktop app for customizing Discord game activity. Pick a game for your status, add custom text, or set a session duration.

## Download for Windows

**[marlbara.dev 1.3.6 for Windows x64](https://github.com/cdhunner/marlbara.dev/releases/download/v1.3.6/marlbara_1.3.6_x64_portable.exe)** · [All releases](https://github.com/cdhunner/marlbara.dev/releases)

Start the Discord desktop app, then run `marlbara_1.3.6_x64_portable.exe`. No installation is required.

## Using the app

- **Fake status.** Choose a game, optionally add text, and select **Show status**.
- **Hour farm.** Choose one or more games. The app rotates through multiple selections one at a time.
- **Dashboard.** Run games in batches and check session progress and recent events.
- **Game database and settings.** Browse the game list and manage your launch history.

To share game activity with friends, enable **Share my activity** in Discord. Discord decides whether play time and badges count. Game availability varies by platform.

## Contact and support

Discord — `@marlbaragold`. Copy the username or support address in the app’s **Contact & support** menu.

## Building from source

You’ll need Node.js, Rust, and the [Tauri prerequisites for your platform](https://v2.tauri.app/start/prerequisites/).

```bash
git clone https://github.com/cdhunner/marlbara.dev.git
cd marlbara.dev
npm ci
npm run tauri dev
```

Build a portable `.exe` on Windows:

```bash
npm run tauri build -- --no-bundle
```

The executable is written to `src-tauri/target/release/marlbara.exe`.

## License

[MIT](LICENSE)
