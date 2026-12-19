# ps4.arcade — Clean Multi-Console Web Emulator & Arcade

A clean, fast, PlayStation-styled multi-console web emulator and arcade hub built for **GitHub Pages** (100% static HTML, CSS, and JavaScript).

## Features

- **24 Playable Browser Consoles via [EmulatorJS](https://emulatorjs.org/):** PS1, PSP, N64, NDS, GBA, GBC/GB, SNES, NES, Sega Genesis, Saturn, Sega CD, 32X, Master System, Game Gear, Arcade (FBNeo / MAME 2003), PC Engine, Atari 2600/7800/Lynx/Jaguar, Neo Geo Pocket, WonderSwan, Virtual Boy.
- **3 Built-In Instant Games:** Neon Starfighter, Cyber Blocks DX, and Hyper Breaker (playable immediately with keyboard or controller).
- **Xbox / PS4 / PS3 Controller Fix:** Auto-detects Xbox, PS4 DualShock 4, and PS3 DualShock 3 controllers (including Linux USB `hid-sony` legacy button normalization) with a live input tester and pre-configured `EJS_defaultControls`.
- **Private Local Saved Games (IndexedDB):** Save your own ROMs/ISOs locally in your browser for 1-click launching without uploading anything.
- **GitHub Pages Multi-Threading (`coi-serviceworker.js`):** Automatically enables `SharedArrayBuffer` on HTTPS so PSP runs smoothly.
