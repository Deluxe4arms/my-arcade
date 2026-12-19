# ps4.arcade — PlayStation-Style Multi-Console Web Emulator & Arcade

A PlayStation 4 styled multi-console web emulator and arcade hub built for **GitHub Pages** (100% static HTML, CSS, and JavaScript — no backend server required).

## Features

- **24+ Supported Systems via [EmulatorJS](https://emulatorjs.org/)** (WebAssembly / RetroArch):
  - **PlayStation:** PS1 (`.chd`, `.pbp`, `.bin`, `.cue`, `.iso`), PSP (`.cso`, `.iso`, `.pbp`)
  - **Nintendo:** N64, Nintendo DS, GBA, GBC, GB, SNES, NES, Virtual Boy
  - **Sega:** Genesis / Mega Drive, Sega Saturn, Sega CD, Sega 32X, Master System, Game Gear
  - **Arcade & Retro:** FinalBurn Neo Arcade, MAME 2003, PC Engine / TurboGrafx-16, Atari 2600 / 7800 / Lynx / Jaguar, Neo Geo Pocket, WonderSwan
- **3 Built-In Instant-Play HTML5 Arcade Games:** Neon Starfighter, Cyber Blocks DX, and Hyper Breaker (playable immediately with zero downloads).
- **Private Local Game Library (IndexedDB):** Save your own legally dumped ROMs/ISOs inside your browser for 1-click launching — files are never uploaded to GitHub or any server.
- **Gamepad / Xbox / PS4 / PS3 Controller Fix & Wii Hub:** Auto-detects **Xbox (360/One/Series)**, **PS4 DualShock 4**, and **PS3 DualShock 3** controllers (including PS3 legacy axis/button normalization), configures `EJS_defaultControls` automatically, includes a live **Wii Remote + Nunchuk Simulator** (Right Stick IR pointer + Shake button), and generates 1-click downloadable **Dolphin Wii `.ini` profiles** (`Wii_PS4_DualShock4.ini`, `Wii_PS3_DualShock3.ini`, `Wii_Xbox_Controller.ini`).
- **GitHub Pages Multi-Threading (`coi-serviceworker.js`):** Automatically enables `SharedArrayBuffer` over HTTPS so multi-threaded cores like **PSP (PPSSPP)** work on GitHub Pages.

> **Note on Native PS4 / PS5 Games:** Web browsers cannot natively emulate PS4 hardware (x86-64 + AMD GCN + 8 GB unified memory). For playing real PS4 games remotely, see the built-in **PS4 Streaming** tab for PS Remote Play, Chiaki-ng, PlayStation Plus Premium, or PC `shadPS4` + Sunshine/Moonlight.

---

## Publish `ps4.arcade` to GitHub Pages

1. On [GitHub](https://github.com/new), create a new **Public** repository named **`ps4.arcade`**.
2. Upload all files from this folder (`index.html`, `player.html`, `styles.css`, `app.js`, `arcade.js`, `coi-serviceworker.js`, `README.md`) — or push via Git:
   ```bash
   cd /home/deck/.gemini/antigravity/scratch/ps4.arcade
   git add .
   git commit -m "Initial commit: ps4.arcade"
   git remote add origin https://github.com/Deluxe4arms/ps4.arcade.git
   git push -u origin main
   ```
3. In your repository on GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
5. Wait ~1 minute and visit:
   `https://deluxe4arms.github.io/ps4.arcade/`

*(Tip: If you ever purchase the custom domain `ps4.arcade`, you can also bind it right under **Settings → Pages → Custom domain**!)*
