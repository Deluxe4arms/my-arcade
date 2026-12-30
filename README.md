# My Arcade — Multi-Console Web Emulator & Arcade

A fast, space-arcade multi-console web emulator and arcade hub built for **GitHub Pages** (100% static HTML, CSS, and JavaScript).

- **Live Site:** https://deluxe4arms.github.io/my-arcade/
- **Companion GameCube / Wii Player:** https://gamecubeonline.vercel.app/#play

## Features

- **Two-Column Player Bay & Instant Fullscreen:** Drop or select any local ROM/ISO to launch immediately into fullscreen, and press `Esc` or `Exit` to collapse seamlessly back into the inline Player Bay without stopping your game.
- **Standalone PPSSPP WebAssembly for PSP (powered by [ppsspp-web](https://github.com/root-hunter/ppsspp-web), GPL-2.0-or-later):** Runs the full standalone PPSSPP WebAssembly engine (`PPSSPPSDL.js` + `PPSSPPSDL.wasm` + `PPSSPPSDL.data`) with `AudioWorklet` audio shim, persistent Memory Stick saves (`PSP/SAVEDATA`, `PSP/PPSSPP_STATE`, `PSP/SYSTEM`), 2×/3× internal HD rendering, and `F5`/`F7` save-slot support.
- **26 Playable Browser Consoles:** Standalone PPSSPP for PSP plus [EmulatorJS](https://emulatorjs.org/) cores for PS1 (PCSX-ReARMed & Beetle PSX HW), N64 (Mupen64Plus & Parallel-N64), NDS, GBA, GBC/GB, SNES, NES, Virtual Boy, Sega Genesis, Saturn, Sega CD, 32X, Master System, Game Gear, Arcade (FBNeo & MAME 2003 Plus), PC Engine, Atari 2600/7800/Lynx/Jaguar, Neo Geo Pocket, and WonderSwan.
- **3 Timestamped Save Slots (`F5` / `F7`) + Auto-SRAM:** Save and load up to 3 independent states per game in local IndexedDB (`PS4ArcadeSavesDB`), plus automatic in-game battery/memory-card flushing.
- **HD Shaders & Live Aspect Ratio Switcher:** Switch between **Dolphin HD**, **Smooth HD**, **Realism HD**, **SABR Smooth**, **Bicubic 3D**, **2xScaleHQ**, and **Off (Safe)**, plus instant `Auto` / `4:3` / `16:9` / `Fill` aspect switching.
- **DirectGamepad 60 FPS Driver (Xbox / PS4 / PS5 / PS3 / Steam Deck):** Filters Linux ghost devices (touchpad/motion/audio), normalizes raw Linux PS3 DualShock 3 layouts, and mirrors Left Stick to D-Pad on 2D consoles.
- **3 Built-In Instant Games:** Neon Starfighter, Cyber Blocks DX, and Hyper Breaker (playable immediately with keyboard or controller).
- **GitHub Pages Multi-Threading (`coi-serviceworker.js`):** Uses `?runtime-isolation=<timestamp>` cache-busted service-worker isolation to reliably enable `SharedArrayBuffer` on GitHub Pages for standalone PPSSPP without interfering with cross-origin EmulatorJS CDN assets.
