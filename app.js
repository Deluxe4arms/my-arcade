/* My Arcade — Multi-Console Browser Emulator (GameCubeOnline Play Flow Edition) */
(() => {
  'use strict';

  const CONSOLES = [
    { id: 'psx', name: 'PlayStation 1', short: 'PS1', maker: 'Sony', cat: 'playstation', icon: '🎮', color: '#0050b8', exts: ['.chd', '.pbp', '.bin', '.cue', '.iso', '.img'], biosHint: 'Optional PS1 BIOS improves compatibility.', popular: true },
    { id: 'mednafen_psx_hw', name: 'PlayStation 1 HD (Beetle 4x)', short: 'PS1-HD', maker: 'Sony', cat: 'playstation', icon: '💎', color: '#00388c', exts: ['.chd', '.pbp', '.cue', '.iso'], biosHint: 'True 2x/4x internal 3D resolution for PS1 (requires PS1 BIOS like scph5501.bin).' },
    { id: 'psp', name: 'PlayStation Portable (Standalone PPSSPP)', short: 'PSP', maker: 'Sony', cat: 'playstation', icon: '🕹️', color: '#1b5fd1', exts: ['.iso', '.cso', '.chd', '.pbp', '.elf', '.prx'], biosHint: 'Standalone PPSSPP WebAssembly engine (powered by ppsspp-web — fast multi-threaded HD, no BIOS required).', popular: true },
    { id: 'n64', name: 'Nintendo 64', short: 'N64', maker: 'Nintendo', cat: 'nintendo', icon: '⭐', color: '#217346', exts: ['.z64', '.n64', '.v64'], biosHint: 'No BIOS required.', popular: true },
    { id: 'parallel-n64', name: 'Nintendo 64 (Alt Core)', short: 'N64-ALT', maker: 'Nintendo', cat: 'nintendo', icon: '🌟', color: '#1b5e20', exts: ['.z64', '.n64', '.v64'], biosHint: 'Alternative N64 core (parallel-n64) if a game glitches in standard N64.' },
    { id: 'nds', name: 'Nintendo DS', short: 'NDS', maker: 'Nintendo', cat: 'nintendo', icon: '📱', color: '#3f51b5', exts: ['.nds'], biosHint: 'Touch screen works with mouse or touch.', popular: true },
    { id: 'gba', name: 'Game Boy Advance', short: 'GBA', maker: 'Nintendo', cat: 'nintendo', icon: '👾', color: '#6a1b9a', exts: ['.gba'], biosHint: 'No BIOS required.', popular: true },
    { id: 'snes', name: 'Super Nintendo', short: 'SNES', maker: 'Nintendo', cat: 'nintendo', icon: '🍄', color: '#5e35b1', exts: ['.sfc', '.smc'], biosHint: 'No BIOS required.', popular: true },
    { id: 'nes', name: 'NES', short: 'NES', maker: 'Nintendo', cat: 'nintendo', icon: '🎯', color: '#c62828', exts: ['.nes', '.fds'], biosHint: 'No BIOS required.', popular: true },
    { id: 'gb', name: 'Game Boy / Color', short: 'GBC', maker: 'Nintendo', cat: 'nintendo', icon: '🔋', color: '#00796b', exts: ['.gbc', '.gb'], biosHint: 'Supports GB & GBC.' },
    { id: 'virtualboy', name: 'Virtual Boy', short: 'VB', maker: 'Nintendo', cat: 'nintendo', icon: '🥽', color: '#ad1457', exts: ['.vb', '.vboy'], biosHint: 'No BIOS required.' },
    { id: 'segaMD', name: 'Sega Genesis', short: 'GENESIS', maker: 'Sega', cat: 'sega', icon: '💨', color: '#1565c0', exts: ['.md', '.gen', '.smd'], biosHint: 'No BIOS required.', popular: true },
    { id: 'segaSaturn', name: 'Sega Saturn', short: 'SATURN', maker: 'Sega', cat: 'sega', icon: '🪐', color: '#283593', exts: ['.chd', '.cue', '.iso'], biosHint: 'Saturn BIOS recommended.' },
    { id: 'segaCD', name: 'Sega CD', short: 'SEGA CD', maker: 'Sega', cat: 'sega', icon: '💿', color: '#00695c', exts: ['.chd', '.cue', '.iso'], biosHint: 'Sega CD BIOS typically required.' },
    { id: 'sega32x', name: 'Sega 32X', short: '32X', maker: 'Sega', cat: 'sega', icon: '⚡', color: '#455a64', exts: ['.32x'], biosHint: 'No BIOS required.' },
    { id: 'segaMS', name: 'Master System', short: 'SMS', maker: 'Sega', cat: 'sega', icon: '📺', color: '#1976d2', exts: ['.sms'], biosHint: 'No BIOS required.' },
    { id: 'segaGG', name: 'Game Gear', short: 'GG', maker: 'Sega', cat: 'sega', icon: '🎛️', color: '#546e7a', exts: ['.gg'], biosHint: 'No BIOS required.' },
    { id: 'arcade', name: 'Arcade (FBNeo)', short: 'ARCADE', maker: 'Arcade', cat: 'arcade', icon: '🕹️', color: '#e65100', exts: ['.zip'], biosHint: 'Neo Geo, CPS1/2/3 & arcade ZIP ROMsets.', popular: true },
    { id: 'mame2003_plus', name: 'MAME 2003 Plus', short: 'MAME', maker: 'Arcade', cat: 'arcade', icon: '👾', color: '#d84315', exts: ['.zip'], biosHint: 'MAME 2003-Plus arcade ZIP ROMsets.' },
    { id: 'pce', name: 'PC Engine / TG-16', short: 'PCE', maker: 'NEC', cat: 'retro', icon: '🚀', color: '#4527a0', exts: ['.pce', '.sgx'], biosHint: 'No BIOS required.' },
    { id: 'atari2600', name: 'Atari 2600', short: '2600', maker: 'Atari', cat: 'retro', icon: '🛸', color: '#6d4c41', exts: ['.a26'], biosHint: 'No BIOS required.' },
    { id: 'atari7800', name: 'Atari 7800', short: '7800', maker: 'Atari', cat: 'retro', icon: '☄️', color: '#5d4037', exts: ['.a78'], biosHint: 'No BIOS required.' },
    { id: 'atarilynx', name: 'Atari Lynx', short: 'LYNX', maker: 'Atari', cat: 'retro', icon: '🐱', color: '#424242', exts: ['.lnx'], biosHint: 'Optional lynxboot.img BIOS.' },
    { id: 'atarijaguar', name: 'Atari Jaguar', short: 'JAGUAR', maker: 'Atari', cat: 'retro', icon: '🐆', color: '#b71c1c', exts: ['.j64', '.jag'], biosHint: 'No BIOS required.' },
    { id: 'ngp', name: 'Neo Geo Pocket', short: 'NGP', maker: 'SNK', cat: 'retro', icon: '💎', color: '#00838f', exts: ['.ngp', '.ngc'], biosHint: 'No BIOS required.' },
    { id: 'mednafen_wswan', name: 'WonderSwan', short: 'WS', maker: 'Bandai', cat: 'retro', icon: '🦢', color: '#0277bd', exts: ['.ws', '.wsc'], biosHint: 'No BIOS required.' },
  ];

  const EXT_MAP = {
    '.cso': 'psp', '.elf': 'psp', '.prx': 'psp', '.pbp': 'psx', '.chd': 'psx', '.iso': 'psx', '.cue': 'psx', '.img': 'psx',
    '.z64': 'n64', '.n64': 'n64', '.v64': 'n64', '.nds': 'nds', '.gba': 'gba', '.gbc': 'gb', '.gb': 'gb',
    '.sfc': 'snes', '.smc': 'snes', '.nes': 'nes', '.fds': 'nes', '.vb': 'virtualboy', '.vboy': 'virtualboy',
    '.md': 'segaMD', '.gen': 'segaMD', '.smd': 'segaMD', '.32x': 'sega32x', '.sms': 'segaMS', '.gg': 'segaGG',
    '.zip': 'arcade', '.7z': 'arcade', '.pce': 'pce', '.a26': 'atari2600', '.a78': 'atari7800', '.lnx': 'atarilynx',
    '.j64': 'atarijaguar', '.jag': 'atarijaguar', '.ngp': 'ngp', '.ngc': 'ngp', '.ws': 'mednafen_wswan', '.wsc': 'mednafen_wswan',
  };

  /* IndexedDB Local Library */
  const DB_NAME = 'PS4ArcadeLibraryDB';
  const STORE_NAME = 'games';

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGetAll() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const req = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbPut(record) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function dbDelete(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function dbClear() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  /* IndexedDB Save States & SRAM Backup Store (PS4ArcadeSavesDB) */
  const SAVE_DB_NAME = 'PS4ArcadeSavesDB';
  const SAVE_STORE = 'states';

  function openSaveDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(SAVE_DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(SAVE_STORE)) {
          req.result.createObjectStore(SAVE_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveDbGetAll() {
    const db = await openSaveDB();
    return new Promise((resolve, reject) => {
      const req = db.transaction(SAVE_STORE, 'readonly').objectStore(SAVE_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveDbPut(record) {
    const db = await openSaveDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(SAVE_STORE, 'readwrite');
      tx.objectStore(SAVE_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  /* PSP Standalone Memory Stick Saves Store (MyArcadePspMemstickDB) */
  const PSP_MEMSTICK_DB = 'MyArcadePspMemstickDB';
  const PSP_MEMSTICK_STORE = 'files';

  function openPspMemstickDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(PSP_MEMSTICK_DB, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(PSP_MEMSTICK_STORE)) {
          req.result.createObjectStore(PSP_MEMSTICK_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function pspMemstickGetAll() {
    try {
      const db = await openPspMemstickDB();
      const out = await new Promise((resolve, reject) => {
        const list = [];
        const tx = db.transaction(PSP_MEMSTICK_STORE, 'readonly');
        const req = tx.objectStore(PSP_MEMSTICK_STORE).openCursor();
        req.onsuccess = () => {
          const cur = req.result;
          if (!cur) return;
          list.push({ path: cur.key, data: cur.value });
          cur.continue();
        };
        tx.oncomplete = () => resolve(list);
        tx.onerror = () => reject(tx.error);
      });
      db.close();
      return out;
    } catch (_) {
      return [];
    }
  }

  async function pspMemstickPut(path, data) {
    const db = await openPspMemstickDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(PSP_MEMSTICK_STORE, 'readwrite');
      tx.objectStore(PSP_MEMSTICK_STORE).put(data, path);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  }

  function bytesToBase64(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < arr.length; i += chunk) {
      bin += String.fromCharCode.apply(null, arr.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  /* DOM References */
  const el = {
    brandHomeLink: document.getElementById('brand-home-link'),
    tabs: document.querySelectorAll('.tab-btn'),
    views: document.querySelectorAll('.view'),
    tvDockGrid: document.getElementById('tv-dock-grid'),
    tvShelfBackdrop: document.getElementById('tv-shelf-backdrop'),
    tvShelfBadge: document.getElementById('tv-shelf-badge'),
    tvShelfExts: document.getElementById('tv-shelf-exts'),
    tvShelfTitle: document.getElementById('tv-shelf-title'),
    tvShelfDesc: document.getElementById('tv-shelf-desc'),
    tvShelfEmblem: document.getElementById('tv-shelf-emblem'),
    tvSettingsDrawerBtn: document.getElementById('tv-settings-drawer-btn'),
    tvSettingsDrawer: document.getElementById('tv-settings-drawer'),
    tvThemeToggle: document.getElementById('tv-theme-toggle'),
    tvClock: document.getElementById('tv-clock'),
    tvFolderOverlay: document.getElementById('tv-folder-overlay'),
    tvFolderTitle: document.getElementById('tv-folder-title'),
    tvFolderGrid: document.getElementById('tv-folder-grid'),
    tvFolderCloseBtn: document.getElementById('tv-folder-close-btn'),
    tvFolderAddBtn: document.getElementById('tv-folder-add-btn'),
    popularGrid: document.getElementById('popular-grid'),
    homeArcadeGrid: document.getElementById('home-arcade-grid'),
    homeSavedWrap: document.getElementById('home-saved-wrap'),
    homeSavedRow: document.getElementById('home-saved-row'),
    consoleGrid: document.getElementById('console-grid'),
    consoleSearch: document.getElementById('console-search'),
    categoryPills: document.querySelectorAll('#category-pills .pill'),
    consoleCountBadge: document.getElementById('console-count-badge'),
    arcadeGrid: document.getElementById('arcade-grid'),
    libraryGrid: document.getElementById('library-grid'),
    libraryCountBadge: document.getElementById('library-count-badge'),
    dropOverlay: document.getElementById('drop-overlay'),
    instantFileInput: document.getElementById('instant-file-input'),
    emuBiosInput: document.getElementById('emu-bios-input'),
    libraryAddBtn: document.getElementById('library-add-btn'),
    libraryClearBtn: document.getElementById('library-clear-btn'),
    exportSavesBtn: document.getElementById('export-saves-btn'),
    importSavesBtn: document.getElementById('import-saves-btn'),
    importSavesInput: document.getElementById('import-saves-input'),
    storageQuotaText: document.getElementById('storage-quota-text'),
    storageSavesCount: document.getElementById('storage-saves-count'),
    storagePersistStatus: document.getElementById('storage-persist-status'),
    sabPill: document.getElementById('sab-pill'),
    sabText: document.getElementById('sab-text'),
    gamepadPill: document.getElementById('gamepad-pill'),
    gamepadText: document.getElementById('gamepad-text'),

    // Player Bay + Stage Bar + Fullscreen HUD + Sidebar
    stageDot: document.getElementById('stage-dot'),
    stageTitle: document.getElementById('stage-title'),
    stageResumeFsBtn: document.getElementById('stage-resume-fs-btn'),
    stageSlotSelect: document.getElementById('stage-slot-select'),
    stageSaveBtn: document.getElementById('stage-save-btn'),
    stageLoadBtn: document.getElementById('stage-load-btn'),
    stageLoadRomBtn: document.getElementById('stage-load-rom-btn'),
    stageResetBtn: document.getElementById('stage-reset-btn'),
    stageStopBtn: document.getElementById('stage-stop-btn'),
    playerStage: document.getElementById('player-stage'),
    playerPlaceholder: document.getElementById('player-placeholder'),
    emuIframeHost: document.getElementById('emu-iframe-host'),
    baySelectBtn: document.getElementById('bay-select-btn'),
    bayDemoBtn: document.getElementById('bay-demo-btn'),
    bayStatusLine: document.getElementById('bay-status-line'),

    fsHud: document.getElementById('fs-hud'),
    fsMenuToggle: document.getElementById('fs-menu-toggle'),
    fsCoreBadge: document.getElementById('fs-core-badge'),
    fsGameTitle: document.getElementById('fs-game-title'),
    fsVideoSelect: document.getElementById('fs-video-select'),
    fsSlotSelect: document.getElementById('fs-slot-select'),
    fsSaveBtn: document.getElementById('fs-save-btn'),
    fsLoadBtn: document.getElementById('fs-load-btn'),
    fsAspectBtn: document.getElementById('fs-aspect-btn'),
    fsPadBtn: document.getElementById('fs-pad-btn'),
    fsKeysBtn: document.getElementById('fs-keys-btn'),
    fsKeysBar: document.getElementById('fs-keys-bar'),
    fsNativeBtn: document.getElementById('fs-native-btn'),
    fsExitBtn: document.getElementById('fs-exit-btn'),

    infoModeBadge: document.getElementById('info-mode-badge'),
    infoGameTitle: document.getElementById('info-game-title'),
    infoGameSub: document.getElementById('info-game-sub'),
    specPlatform: document.getElementById('spec-platform'),
    specFiletypes: document.getElementById('spec-filetypes'),
    specInput: document.getElementById('spec-input'),
    emuDisplaySwitch: document.getElementById('emu-display-switch'),
    emuCoreSwitch: document.getElementById('emu-core-switch'),
    sidebarAspectSelect: document.getElementById('sidebar-aspect-select'),
    sidebarPrimaryBtn: document.getElementById('sidebar-primary-btn'),
    sidebarPrimaryLabel: document.getElementById('sidebar-primary-label'),
    emuSaveLibBtn: document.getElementById('emu-save-lib-btn'),
    emuBiosBtn: document.getElementById('emu-bios-btn'),
    heroAdvancedLauncher: document.getElementById('hero-advanced-launcher'),
    sidebarStatusNote: document.getElementById('sidebar-status-note'),

    // Launcher Modal
    launcherModal: document.getElementById('launcher-modal'),
    launcherTitle: document.getElementById('launcher-title'),
    launcherEyebrow: document.getElementById('launcher-eyebrow'),
    coreSelect: document.getElementById('core-select'),
    coreHint: document.getElementById('core-hint'),
    romFileInput: document.getElementById('rom-file-input'),
    romFileLabel: document.getElementById('rom-file-label'),
    romFileMeta: document.getElementById('rom-file-meta'),
    biosFileInput: document.getElementById('bios-file-input'),
    biosFileLabel: document.getElementById('bios-file-label'),
    saveToLibraryCheck: document.getElementById('save-to-library-check'),
    launcherCtrlSelect: document.getElementById('launcher-ctrl-select'),
    launchGameBtn: document.getElementById('launch-game-btn'),

    // Controllers & WebGPU
    ctrlProfilePills: document.querySelectorAll('#ctrl-profile-pills .pill'),
    ctrlDetectedInfo: document.getElementById('ctrl-detected-info'),
    ctrlProfileNote: document.getElementById('ctrl-profile-note'),
    simTypeBadge: document.getElementById('sim-type-badge'),
    wiiMapHeading: document.getElementById('wii-map-heading'),
    wiiMapTable: document.getElementById('wii-map-table'),
    wiiIrBox: document.getElementById('wii-ir-box'),
    wiiIrCursor: document.getElementById('wii-ir-cursor'),
    wiiShakeBanner: document.getElementById('wii-shake-banner'),
    webgpuStatusBadge: document.getElementById('webgpu-status-badge'),
    webgpuStatusDesc: document.getElementById('webgpu-status-desc'),
    linuxWebgpuFix: document.getElementById('linux-webgpu-fix'),
    recheckWebgpuBtn: document.getElementById('recheck-webgpu-btn'),

    // Built-In Arcade Overlay
    arcadeOverlay: document.getElementById('arcade-overlay'),
    arcadeGameTitle: document.getElementById('arcade-game-title'),
    arcadeScorePill: document.getElementById('arcade-score-pill'),
    arcadeBestPill: document.getElementById('arcade-best-pill'),
    arcadeCanvas: document.getElementById('arcade-canvas'),
    arcadeControlsHint: document.getElementById('arcade-controls-hint'),
    arcadeRestartBtn: document.getElementById('arcade-restart-btn'),
    arcadeExitBtn: document.getElementById('arcade-exit-btn'),
    arcadeTouchPad: document.getElementById('arcade-touch-pad'),
    toast: document.getElementById('toast'),
  };

  const IS_IOS_DEVICE = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_ANDROID_DEVICE = /Android/i.test(navigator.userAgent);
  const IS_TOUCH_DEVICE = IS_IOS_DEVICE || IS_ANDROID_DEVICE ||
    navigator.maxTouchPoints > 0 ||
    (typeof matchMedia === 'function' && matchMedia('(any-pointer:coarse)').matches);
  if (IS_TOUCH_DEVICE) {
    document.documentElement.classList.add('has-touch');
  }
  if (IS_IOS_DEVICE && el.fsNativeBtn && !document.fullscreenEnabled) {
    el.fsNativeBtn.classList.add('hidden');
  }

  let activeCategory = 'all';
  let pendingInstantCore = null;
  let activeSession = null;
  let isStageFullscreen = false;
  let selectedSlot = 1;
  let selectedAspect = localStorage.getItem('my_arcade_aspect') || 'auto';
  let selectedRomFile = null;
  let selectedBiosFile = null;
  let activeBlobUrls = [];
  let activeArcadeId = null;
  let toastTimer = null;
  let wakeLockSentinel = null;

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 3200);
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    let i = 0, n = bytes;
    while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
    return `${n.toFixed(i >= 2 ? 1 : 0)} ${units[i]}`;
  }

  function formatShortTime(ts) {
    if (!ts) return 'Empty';
    try {
      const d = new Date(ts);
      return d.toLocaleString(undefined, { month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    } catch (_) {
      return 'Saved';
    }
  }

  function getConsoleById(id) {
    return CONSOLES.find((c) => c.id === id) || CONSOLES[0];
  }

  function isWiiOrGameCubeFile(filename) {
    const lower = (filename || '').toLowerCase();
    return ['.wbfs', '.rvz', '.gcm', '.ciso', '.wad'].some((ext) => lower.endsWith(ext));
  }

  function detectCoreFromFilename(filename) {
    const lower = (filename || '').toLowerCase();
    const dot = lower.lastIndexOf('.');
    const ext = dot === -1 ? '' : lower.slice(dot);
    if (ext === '.iso' && (lower.includes('psp') || lower.includes('portable'))) {
      return 'psp';
    }
    return EXT_MAP[ext] || null;
  }

  async function detectCoreAsync(file) {
    if (!file) return 'psx';
    const lower = (file.name || '').toLowerCase();
    const dot = lower.lastIndexOf('.');
    const ext = dot === -1 ? '' : lower.slice(dot);

    if (isWiiOrGameCubeFile(lower)) return 'wii_gc';

    if (['.iso', '.bin', '.img', '.cso', '.pbp', ''].includes(ext)) {
      try {
        const buf = await file.slice(0, 65536).arrayBuffer();
        const bytes = new Uint8Array(buf);

        if (bytes.length >= 32) {
          if (bytes[0x18] === 0x5d && bytes[0x19] === 0x1c && bytes[0x1a] === 0x9e && bytes[0x1b] === 0xa3) {
            return 'wii_gc';
          }
          if (bytes[0x1c] === 0xc2 && bytes[0x1d] === 0x33 && bytes[0x1e] === 0x9f && bytes[0x1f] === 0x3d) {
            return 'wii_gc';
          }
        }

        if (bytes.length >= 4 && bytes[0] === 0x43 && bytes[1] === 0x49 && bytes[2] === 0x53 && bytes[3] === 0x4f) {
          return 'psp';
        }

        let ascii = '';
        for (let i = 0; i < bytes.length; i++) {
          const b = bytes[i];
          ascii += b >= 32 && b <= 126 ? String.fromCharCode(b) : ' ';
        }

        if (ascii.includes('PSP GAME') || ascii.includes('PSP_GAME') || ascii.includes('UMD_DATA.BIN')) {
          return 'psp';
        }
        if (ascii.includes('SEGA SEGASATURN')) {
          return 'segaSaturn';
        }
        if (ascii.includes('SEGADISCSYSTEM') || ascii.includes('SEGA MEGA-CD')) {
          return 'segaCD';
        }
        if (ascii.includes('PLAYSTATION') || ascii.includes('BOOT = cdrom:') || ascii.includes('BOOT=cdrom:')) {
          return 'psx';
        }
      } catch (err) {
        console.warn('[My Arcade] Header scan skipped:', err);
      }
    }

    return detectCoreFromFilename(file.name) || 'psx';
  }

  /* Keep-Awake & Storage Persistence + Quota Meter */
  async function refreshStorageSummary() {
    try {
      const [saves, pspFiles] = await Promise.all([saveDbGetAll(), pspMemstickGetAll()]);
      const pspSaves = pspFiles.filter((f) => /\/PSP\/(SAVEDATA|PPSSPP_STATE)\//.test(f.path || ''));
      if (el.storageSavesCount) {
        const ejsBytes = saves.reduce((sum, r) => sum + (r.bytes ? r.bytes.byteLength : 0), 0);
        const pspBytes = pspSaves.reduce((sum, f) => sum + (f.data?.size || f.data?.bytes?.byteLength || 0), 0);
        const totalCount = saves.length + pspSaves.length;
        el.storageSavesCount.textContent = `${totalCount} file${totalCount === 1 ? '' : 's'} (${formatBytes(ejsBytes + pspBytes)})`;
      }
      if (el.storageQuotaText && navigator.storage && navigator.storage.estimate) {
        const est = await navigator.storage.estimate();
        el.storageQuotaText.textContent = `${formatBytes(est.usage || 0)} used of ${formatBytes(est.quota || 0)}`;
      }
      if (el.storagePersistStatus && navigator.storage && navigator.storage.persisted) {
        const persisted = await navigator.storage.persisted();
        el.storagePersistStatus.textContent = persisted ? 'Protected (Persistent)' : 'Standard Browser Cache';
      }
    } catch (_) {}
  }

  async function requestPersistentStorage() {
    try {
      if (navigator.storage && navigator.storage.persist) {
        await navigator.storage.persist();
      }
    } catch (_) {}
    refreshStorageSummary();
  }

  async function acquireWakeLock() {
    try {
      if (navigator.wakeLock && !wakeLockSentinel) {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => { wakeLockSentinel = null; });
      }
    } catch (_) {}
  }

  function releaseWakeLock() {
    try {
      if (wakeLockSentinel) {
        wakeLockSentinel.release();
        wakeLockSentinel = null;
      }
    } catch (_) {}
  }

  /* Navigation */
  function switchTab(tabId) {
    el.tabs.forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    el.views.forEach((view) => view.classList.toggle('active', view.id === `view-${tabId}`));
    if (tabId === 'library') renderLibrary();
    if (tabId === 'arcade') renderArcadeCards();
  }

  if (el.brandHomeLink) {
    el.brandHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  el.tabs.forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
  });

  /* Authentic Apple TV (tvOS) App Box Gradients + Distinct Console Logo SVGs for EVERY System */
  const CONSOLE_ART = {
    psp: {
      bg: 'linear-gradient(145deg, #2563eb 0%, #1d4ed8 48%, #0b1433 100%)',
      glow: ['rgba(37, 99, 235, 0.54)', 'rgba(14, 165, 233, 0.3)'],
      pill: 'PPSSPP 1.20',
      label: 'PSP',
      svg: '<svg viewBox="0 0 64 40" fill="none"><rect x="3" y="7" width="58" height="26" rx="13" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.6"/><rect x="17" y="11" width="30" height="18" rx="3" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="2"/><path d="M10 17v6M7 20h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="54" cy="17" r="1.6" fill="#34d399"/><circle cx="54" cy="23" r="1.6" fill="#60a5fa"/><circle cx="51" cy="20" r="1.6" fill="#f472b6"/><circle cx="57" cy="20" r="1.6" fill="#f87171"/></svg>',
    },
    psx: {
      bg: 'linear-gradient(145deg, #334155 0%, #1e293b 52%, #090d16 100%)',
      glow: ['rgba(59, 130, 246, 0.44)', 'rgba(239, 68, 68, 0.24)'],
      pill: 'SONY',
      label: 'PlayStation',
      svg: '<svg viewBox="0 0 56 44" fill="none"><path d="M25 6v28" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round"/><path d="M25 9c8 0 11 4 11 9s-3 8-11 8" stroke="#facc15" stroke-width="3.6" stroke-linecap="round" fill="none"/><path d="M8 31c6-4 17-5 24-2 6 2 14 1 16-2" stroke="#38bdf8" stroke-width="3.4" stroke-linecap="round"/><path d="M10 36c7-3 18-3 26 0" stroke="#34d399" stroke-width="2.8" stroke-linecap="round"/></svg>',
    },
    mednafen_psx_hw: {
      bg: 'linear-gradient(145deg, #1d4ed8 0%, #1e3a8a 55%, #09122c 100%)',
      glow: ['rgba(30, 64, 175, 0.52)', 'rgba(56, 189, 248, 0.3)'],
      pill: '4× HD',
      label: 'PS1 HD',
      svg: '<svg viewBox="0 0 56 44" fill="none"><circle cx="28" cy="22" r="16" stroke="currentColor" stroke-width="2.8" fill="currentColor" fill-opacity="0.14"/><circle cx="28" cy="22" r="5" fill="#38bdf8"/><path d="M19 13l18 18" stroke="#facc15" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/></svg>',
    },
    n64: {
      bg: 'linear-gradient(145deg, #10b981 0%, #059669 52%, #064e3b 100%)',
      glow: ['rgba(16, 185, 129, 0.5)', 'rgba(250, 204, 21, 0.28)'],
      pill: '64-BIT',
      label: 'N64',
      svg: '<svg viewBox="0 0 48 48" fill="none"><path d="M10 38V12l7-4v30l-7 0z" fill="#22c55e"/><path d="M31 38V8l7 4v26h-7z" fill="#ef4444"/><path d="M17 8l14 18v12L17 20V8z" fill="#facc15"/><path d="M10 12l7-4 14 18 7-14" stroke="#38bdf8" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    },
    'parallel-n64': {
      bg: 'linear-gradient(145deg, #047857 0%, #065f46 55%, #022c22 100%)',
      glow: ['rgba(5, 150, 105, 0.48)', 'rgba(56, 189, 248, 0.26)'],
      pill: 'ALT CORE',
      label: 'N64 Alt',
      svg: '<svg viewBox="0 0 48 48" fill="none"><polygon points="24,6 42,16 42,32 24,42 6,32 6,16" fill="currentColor" fill-opacity="0.16" stroke="#facc15" stroke-width="2.8"/><path d="M16 31V17l16 14V17" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    nds: {
      bg: 'linear-gradient(145deg, #38bdf8 0%, #0284c7 55%, #0c4a6e 100%)',
      glow: ['rgba(56, 189, 248, 0.48)', 'rgba(59, 130, 246, 0.3)'],
      pill: 'DUAL SCREEN',
      label: 'Nintendo DS',
      svg: '<svg viewBox="0 0 54 44" fill="none"><rect x="7" y="6" width="26" height="17" rx="3.5" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="2.8"/><rect x="21" y="21" width="26" height="17" rx="3.5" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.8"/></svg>',
    },
    gba: {
      bg: 'linear-gradient(145deg, #8b5cf6 0%, #6d28d9 55%, #3b0764 100%)',
      glow: ['rgba(139, 92, 246, 0.52)', 'rgba(192, 132, 252, 0.28)'],
      pill: '32-BIT',
      label: 'Game Boy Adv',
      svg: '<svg viewBox="0 0 64 40" fill="none"><path d="M12 9h40c5 0 9 5 9 11s-4 11-9 11H12c-5 0-9-5-9-11s4-11 9-11z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.6"/><rect x="19" y="13" width="26" height="14" rx="2.5" fill="#0f172a" fill-opacity="0.55" stroke="currentColor" stroke-width="2"/><path d="M11 17v6M8 20h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="21" r="2" fill="#e9d5ff"/><circle cx="56" cy="18" r="2" fill="#ffffff"/></svg>',
    },
    snes: {
      bg: 'linear-gradient(145deg, #6366f1 0%, #4338ca 55%, #1e1b4b 100%)',
      glow: ['rgba(99, 102, 241, 0.5)', 'rgba(167, 139, 250, 0.3)'],
      pill: '16-BIT',
      label: 'SNES',
      svg: '<svg viewBox="0 0 56 44" fill="none"><circle cx="20" cy="16" r="6" fill="#3b82f6"/><circle cx="34" cy="12" r="6" fill="#22c55e"/><circle cx="24" cy="30" r="6" fill="#facc15"/><circle cx="38" cy="26" r="6" fill="#ef4444"/></svg>',
    },
    nes: {
      bg: 'linear-gradient(145deg, #ef4444 0%, #dc2626 55%, #7f1d1d 100%)',
      glow: ['rgba(239, 68, 68, 0.5)', 'rgba(249, 115, 22, 0.26)'],
      pill: '8-BIT',
      label: 'NES',
      svg: '<svg viewBox="0 0 64 40" fill="none"><rect x="4" y="8" width="56" height="24" rx="4" fill="#1e293b" fill-opacity="0.55" stroke="currentColor" stroke-width="2.6"/><path d="M15 15v10M10 20h10" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/><rect x="26" y="22" width="5" height="2.4" rx="1" fill="#cbd5e1"/><rect x="33" y="22" width="5" height="2.4" rx="1" fill="#cbd5e1"/><circle cx="46" cy="22" r="3.4" fill="#ff5555" stroke="#fff" stroke-width="1.5"/><circle cx="54" cy="22" r="3.4" fill="#ff5555" stroke="#fff" stroke-width="1.5"/></svg>',
    },
    gb: {
      bg: 'linear-gradient(145deg, #14b8a6 0%, #0f766e 55%, #042f2e 100%)',
      glow: ['rgba(20, 184, 166, 0.48)', 'rgba(163, 230, 53, 0.28)'],
      pill: 'POCKET',
      label: 'Game Boy',
      svg: '<svg viewBox="0 0 44 48" fill="none"><rect x="9" y="4" width="26" height="40" rx="5" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.6"/><rect x="13" y="8" width="18" height="14" rx="2" fill="#a3e635" fill-opacity="0.72" stroke="currentColor" stroke-width="1.8"/><path d="M16 28v6M13 31h6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="26" cy="33" r="2" fill="#f43f5e"/><circle cx="30" cy="30" r="2" fill="#f43f5e"/></svg>',
    },
    virtualboy: {
      bg: 'linear-gradient(145deg, #be123c 0%, #881337 55%, #310615 100%)',
      glow: ['rgba(225, 29, 72, 0.5)', 'rgba(239, 68, 68, 0.3)'],
      pill: '3D RED',
      label: 'Virtual Boy',
      svg: '<svg viewBox="0 0 60 40" fill="none"><rect x="6" y="10" width="48" height="20" rx="8" fill="#000" fill-opacity="0.4" stroke="#fb7185" stroke-width="2.8"/><circle cx="21" cy="20" r="5.5" stroke="#ff2d55" stroke-width="2.8"/><circle cx="39" cy="20" r="5.5" stroke="#ff2d55" stroke-width="2.8"/></svg>',
    },
    segaMD: {
      bg: 'linear-gradient(145deg, #0ea5e9 0%, #1d4ed8 58%, #0b1433 100%)',
      glow: ['rgba(14, 165, 233, 0.5)', 'rgba(29, 78, 216, 0.34)'],
      pill: '16-BIT',
      label: 'Genesis',
      svg: '<svg viewBox="0 0 64 40" fill="none"><rect x="5" y="10" width="54" height="20" rx="10" fill="currentColor" fill-opacity="0.14" stroke="#7dd3fc" stroke-width="2.6"/><path d="M14 20h36" stroke="#ffffff" stroke-width="2.4" stroke-dasharray="6 3"/><circle cx="20" cy="20" r="4" fill="#38bdf8"/><circle cx="44" cy="20" r="4" fill="#facc15"/></svg>',
    },
    segaSaturn: {
      bg: 'linear-gradient(145deg, #3b82f6 0%, #283593 55%, #11183b 100%)',
      glow: ['rgba(59, 130, 246, 0.48)', 'rgba(99, 102, 241, 0.32)'],
      pill: '32-BIT',
      label: 'Saturn',
      svg: '<svg viewBox="0 0 60 44" fill="none"><circle cx="30" cy="22" r="11" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2.6"/><ellipse cx="30" cy="22" rx="24" ry="7" transform="rotate(-18 30 22)" stroke="#7dd3fc" stroke-width="2.8"/></svg>',
    },
    segaCD: {
      bg: 'linear-gradient(145deg, #0d9488 0%, #0f766e 55%, #042f2e 100%)',
      glow: ['rgba(13, 148, 136, 0.48)', 'rgba(45, 212, 191, 0.28)'],
      pill: 'DISC',
      label: 'Sega CD',
      svg: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="17" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.8"/><circle cx="24" cy="24" r="6" fill="#0f172a" stroke="#5eead4" stroke-width="2.4"/><path d="M12 16l8 5M28 27l8 5" stroke="#5eead4" stroke-width="2.2" stroke-linecap="round"/></svg>',
    },
    sega32x: {
      bg: 'linear-gradient(145deg, #475569 0%, #334155 55%, #0f172a 100%)',
      glow: ['rgba(100, 116, 139, 0.45)', 'rgba(250, 204, 21, 0.28)'],
      pill: 'ADD-ON',
      label: 'Sega 32X',
      svg: '<svg viewBox="0 0 56 44" fill="none"><path d="M14 10l12 12-12 12M30 10l12 12-12 12" stroke="#facc15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    segaMS: {
      bg: 'linear-gradient(145deg, #2563eb 0%, #1e40af 55%, #0c1738 100%)',
      glow: ['rgba(37, 99, 235, 0.48)', 'rgba(239, 68, 68, 0.24)'],
      pill: '8-BIT',
      label: 'Master Sys',
      svg: '<svg viewBox="0 0 56 44" fill="none"><rect x="8" y="8" width="40" height="28" rx="4" stroke="currentColor" stroke-width="2.6"/><path d="M8 22h40M28 8v28" stroke="currentColor" stroke-width="1.8" opacity="0.5"/><path d="M12 32L44 12" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/></svg>',
    },
    segaGG: {
      bg: 'linear-gradient(145deg, #475569 0%, #1e293b 55%, #090d16 100%)',
      glow: ['rgba(59, 130, 246, 0.42)', 'rgba(34, 197, 94, 0.28)'],
      pill: 'COLOR',
      label: 'Game Gear',
      svg: '<svg viewBox="0 0 60 40" fill="none"><ellipse cx="18" cy="20" rx="5.5" ry="12" transform="rotate(18 18 20)" fill="#ef4444"/><ellipse cx="30" cy="20" rx="5.5" ry="12" transform="rotate(18 30 20)" fill="#22c55e"/><ellipse cx="42" cy="20" rx="5.5" ry="12" transform="rotate(18 42 20)" fill="#3b82f6"/></svg>',
    },
    arcade: {
      bg: 'linear-gradient(145deg, #f97316 0%, #ea580c 55%, #7c2d12 100%)',
      glow: ['rgba(249, 115, 22, 0.5)', 'rgba(244, 63, 94, 0.28)'],
      pill: 'FBNEO',
      label: 'Arcade',
      svg: '<svg viewBox="0 0 56 44" fill="none"><rect x="8" y="28" width="40" height="10" rx="4" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.6"/><line x1="22" y1="28" x2="22" y2="14" stroke="currentColor" stroke-width="3.2"/><circle cx="22" cy="11" r="6" fill="#ff3b30" stroke="#ffffff" stroke-width="2"/><circle cx="36" cy="24" r="3" fill="#facc15"/><circle cx="43" cy="24" r="3" fill="#38bdf8"/></svg>',
    },
    mame2003_plus: {
      bg: 'linear-gradient(145deg, #ea580c 0%, #b91c1c 55%, #450a0a 100%)',
      glow: ['rgba(234, 88, 12, 0.5)', 'rgba(250, 204, 21, 0.28)'],
      pill: 'CABINET',
      label: 'MAME',
      svg: '<svg viewBox="0 0 56 44" fill="none"><path d="M8 34L17 10l11 16 11-16 9 24" stroke="#38bdf8" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    pce: {
      bg: 'linear-gradient(145deg, #7c3aed 0%, #4c1d95 55%, #1e1038 100%)',
      glow: ['rgba(124, 58, 237, 0.5)', 'rgba(249, 115, 22, 0.26)'],
      pill: 'TURBO',
      label: 'PC Engine',
      svg: '<svg viewBox="0 0 56 44" fill="none"><rect x="10" y="9" width="36" height="26" rx="4" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.6"/><path d="M18 22h20M28 14l8 8-8 8" stroke="#fb923c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    atari2600: {
      bg: 'linear-gradient(145deg, #b45309 0%, #78350f 55%, #2b1305 100%)',
      glow: ['rgba(217, 119, 6, 0.48)', 'rgba(239, 68, 68, 0.28)'],
      pill: 'ATARI',
      label: 'Atari 2600',
      svg: '<svg viewBox="0 0 56 44" fill="none"><line x1="28" y1="8" x2="28" y2="36" stroke="#facc15" stroke-width="4" stroke-linecap="round"/><path d="M21 8c0 14-4 22-11 28" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><path d="M35 8c0 14 4 22 11 28" stroke="#f97316" stroke-width="4" stroke-linecap="round"/></svg>',
    },
    atari7800: {
      bg: 'linear-gradient(145deg, #92400e 0%, #57250b 55%, #1c0c04 100%)',
      glow: ['rgba(180, 83, 9, 0.46)', 'rgba(250, 204, 21, 0.26)'],
      pill: 'PROSYSTEM',
      label: 'Atari 7800',
      svg: '<svg viewBox="0 0 56 44" fill="none"><line x1="28" y1="8" x2="28" y2="36" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/><path d="M21 8c0 14-4 22-11 28" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/><path d="M35 8c0 14 4 22 11 28" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/></svg>',
    },
    atarilynx: {
      bg: 'linear-gradient(145deg, #3f3f46 0%, #27272a 55%, #09090b 100%)',
      glow: ['rgba(249, 115, 22, 0.42)', 'rgba(161, 161, 170, 0.3)'],
      pill: 'HANDHELD',
      label: 'Atari Lynx',
      svg: '<svg viewBox="0 0 56 44" fill="none"><path d="M8 22c6-9 14-12 20-12s14 3 20 12c-6 9-14 12-20 12S14 31 8 22z" stroke="#f97316" stroke-width="3" fill="currentColor" fill-opacity="0.14"/><ellipse cx="28" cy="22" rx="3" ry="8" fill="#facc15"/></svg>',
    },
    atarijaguar: {
      bg: 'linear-gradient(145deg, #dc2626 0%, #991b1b 55%, #3b0707 100%)',
      glow: ['rgba(220, 38, 38, 0.5)', 'rgba(250, 204, 21, 0.28)'],
      pill: '64-BIT',
      label: 'Jaguar',
      svg: '<svg viewBox="0 0 56 44" fill="none"><path d="M14 34L22 10M26 36L34 8M38 34L46 12" stroke="#facc15" stroke-width="4" stroke-linecap="round"/></svg>',
    },
    ngp: {
      bg: 'linear-gradient(145deg, #0891b2 0%, #0e7490 55%, #083344 100%)',
      glow: ['rgba(8, 145, 178, 0.5)', 'rgba(250, 204, 21, 0.26)'],
      pill: 'SNK',
      label: 'Neo Geo Pkt',
      svg: '<svg viewBox="0 0 56 44" fill="none"><polygon points="28,6 46,22 28,38 10,22" fill="currentColor" fill-opacity="0.18" stroke="#facc15" stroke-width="2.8"/><circle cx="28" cy="22" r="5" fill="#ffffff"/></svg>',
    },
    mednafen_wswan: {
      bg: 'linear-gradient(145deg, #0284c7 0%, #0369a1 55%, #082f49 100%)',
      glow: ['rgba(2, 132, 199, 0.5)', 'rgba(125, 211, 252, 0.3)'],
      pill: 'BANDAI',
      label: 'WonderSwan',
      svg: '<svg viewBox="0 0 56 44" fill="none"><path d="M12 31c6 2 24 2 32-5-4-9-14-14-20-16 2 6-2 11-12 21z" fill="currentColor" fill-opacity="0.22" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round"/></svg>',
    },
  };

  const TILE_GRADIENTS = [
    'linear-gradient(145deg, #2563eb 0%, #1e3a8a 100%)',
    'linear-gradient(145deg, #0ea5e9 0%, #0369a1 100%)',
    'linear-gradient(145deg, #f97316 0%, #c2410c 100%)',
    'linear-gradient(145deg, #10b981 0%, #047857 100%)',
    'linear-gradient(145deg, #8b5cf6 0%, #5b21b6 100%)',
    'linear-gradient(145deg, #f43f5e 0%, #be123c 100%)',
    'linear-gradient(145deg, #14b8a6 0%, #0f766e 100%)',
    'linear-gradient(145deg, #6366f1 0%, #3730a3 100%)',
  ];

  function artForConsole(c, idx = 0) {
    const preset = CONSOLE_ART[c.id];
    if (preset) return preset;
    return {
      bg: TILE_GRADIENTS[idx % TILE_GRADIENTS.length],
      glow: ['rgba(59, 130, 246, 0.4)', 'rgba(139, 92, 246, 0.26)'],
      pill: c.maker,
      label: c.short,
    };
  }

  /* Dynamic Apple TV Top Shelf Preview + Ambient Wallpaper Shift */
  let topShelfSelectedCore = 'psp';

  function updateTopShelfPreview({ title, badge, desc, exts, bg, glow, emblemHtml, coreId }) {
    if (activeSession) return;
    if (coreId !== undefined) topShelfSelectedCore = coreId;
    if (el.tvShelfTitle && title) el.tvShelfTitle.textContent = title;
    if (el.tvShelfBadge && badge) el.tvShelfBadge.textContent = badge;
    if (el.tvShelfDesc && desc) el.tvShelfDesc.textContent = desc;
    if (el.tvShelfExts && exts) el.tvShelfExts.textContent = exts;
    if (el.tvShelfBackdrop && bg) el.tvShelfBackdrop.style.background = bg;
    if (el.tvShelfEmblem && emblemHtml) el.tvShelfEmblem.innerHTML = emblemHtml;
    if (glow && glow.length === 2) {
      document.documentElement.style.setProperty('--tv-glow-a', glow[0]);
      document.documentElement.style.setProperty('--tv-glow-b', glow[1]);
    }
  }

  /* Authentic Apple TV 3D Parallax Tilt + Specular Glass Glare */
  function attachTvosParallax(btn, previewData) {
    const tile = btn.querySelector('.tvos-tile');
    if (!tile) return;

    const triggerPreview = () => {
      if (previewData) updateTopShelfPreview(previewData);
    };

    btn.addEventListener('pointerenter', triggerPreview);
    btn.addEventListener('focus', triggerPreview);

    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = tile.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      const rx = ((0.5 - ny) * 14).toFixed(2);
      const ry = ((nx - 0.5) * 16).toFixed(2);
      const px = ((nx - 0.5) * 10).toFixed(2);
      const py = ((ny - 0.5) * 8).toFixed(2);
      tile.style.setProperty('--rx', `${rx}deg`);
      tile.style.setProperty('--ry', `${ry}deg`);
      tile.style.setProperty('--px', `${px}px`);
      tile.style.setProperty('--py', `${py}px`);
      tile.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`);
      tile.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`);
    });

    const resetTilt = () => {
      tile.style.setProperty('--rx', '0deg');
      tile.style.setProperty('--ry', '0deg');
      tile.style.setProperty('--px', '0px');
      tile.style.setProperty('--py', '0px');
      tile.style.setProperty('--gx', '50%');
      tile.style.setProperty('--gy', '20%');
    };
    btn.addEventListener('pointerleave', resetTilt);
    btn.addEventListener('blur', resetTilt);
  }

  /* Real Hardware Console Photos (all 27 bundled locally as clean transparent PNG cutouts!) */
  const CONSOLE_PHOTOS = {
    gamecube: { src: './assets/consoles/gamecube.png', mode: 'cutout' },
    psp: { src: './assets/consoles/psp.png', mode: 'cutout' },
    psx: { src: './assets/consoles/psx.png', mode: 'cutout' },
    mednafen_psx_hw: { src: './assets/consoles/mednafen_psx_hw.png', mode: 'cutout' },
    n64: { src: './assets/consoles/n64.png', mode: 'cutout' },
    'parallel-n64': { src: './assets/consoles/parallel-n64.png', mode: 'cutout' },
    nds: { src: './assets/consoles/nds.png', mode: 'cutout' },
    gba: { src: './assets/consoles/gba.png', mode: 'cutout' },
    snes: { src: './assets/consoles/snes.png', mode: 'cutout' },
    nes: { src: './assets/consoles/nes.png', mode: 'cutout' },
    gb: { src: './assets/consoles/gb.png', mode: 'cutout' },
    virtualboy: { src: './assets/consoles/virtualboy.png', mode: 'cutout' },
    segaMD: { src: './assets/consoles/segaMD.png', mode: 'cutout' },
    segaSaturn: { src: './assets/consoles/segaSaturn.png', mode: 'cutout' },
    segaCD: { src: './assets/consoles/segaCD.png', mode: 'cutout' },
    sega32x: { src: './assets/consoles/sega32x.png', mode: 'cutout' },
    segaMS: { src: './assets/consoles/segaMS.png', mode: 'cutout' },
    segaGG: { src: './assets/consoles/segaGG.png', mode: 'cutout' },
    arcade: { src: './assets/consoles/arcade.png', mode: 'cutout' },
    mame2003_plus: { src: './assets/consoles/mame2003_plus.png', mode: 'cutout' },
    pce: { src: './assets/consoles/pce.png', mode: 'cutout' },
    atari2600: { src: './assets/consoles/atari2600.png', mode: 'cutout' },
    atari7800: { src: './assets/consoles/atari7800.png', mode: 'cutout' },
    atarilynx: { src: './assets/consoles/atarilynx.png', mode: 'cutout' },
    atarijaguar: { src: './assets/consoles/atarijaguar.png', mode: 'cutout' },
    ngp: { src: './assets/consoles/ngp.png', mode: 'cutout' },
    mednafen_wswan: { src: './assets/consoles/mednafen_wswan.png', mode: 'cutout' },
  };

  function consoleEmblemHtml(id, fallbackHtml) {
    const photo = CONSOLE_PHOTOS[id];
    if (!photo) return fallbackHtml;
    if (photo.mode === 'full') {
      return `<img class="tv-shelf-emblem-img" src="${photo.src}" alt="">`;
    }
    return `<img class="tv-shelf-emblem-console${photo.mode === 'studio' ? ' studio-jpg' : ''}" src="${photo.src}" alt="">`;
  }

  function createConsoleBox(c, idx, extraClass = 'pop-card') {
    const art = artForConsole(c, idx);
    const photo = CONSOLE_PHOTOS[c.id];
    const btn = document.createElement('button');
    btn.className = `${extraClass} tvos-tile-btn`;
    btn.type = 'button';
    btn.dataset.tvFocusable = '1';

    if (photo && photo.mode === 'full') {
      btn.innerHTML = `
        <span class="tvos-tile tvos-tile-has-cover" style="background:${art.bg}">
          <img class="tvos-console-photo-full" src="${photo.src}" alt="${c.name}" loading="lazy">
          <span class="tvos-tile-glare"></span>
          <span class="tvos-tile-inner">
            <span class="tvos-console-badge-bar">${art.label || c.short}</span>
          </span>
        </span>
        <span class="tvos-tile-caption">${c.name.replace(' (Standalone PPSSPP)', '')}</span>
      `;
    } else if (photo) {
      const isStudio = photo.mode === 'studio';
      btn.innerHTML = `
        <span class="tvos-tile tvos-tile-console${isStudio ? ' tvos-tile-console-studio' : ''}" style="background:${art.bg}">
          <span class="tvos-tile-glare"></span>
          <span class="tvos-console-photo-wrap">
            <img class="tvos-console-photo" src="${photo.src}" alt="${c.name}" loading="lazy">
          </span>
          <span class="tvos-console-badge-bar">${art.label || c.short}${c.id === 'psp' ? ' · PPSSPP' : ''}</span>
        </span>
        <span class="tvos-tile-caption">${c.name.replace(' (Standalone PPSSPP)', '')}</span>
      `;
    } else {
      btn.innerHTML = `
        <span class="tvos-tile" style="background:${art.bg}">
          <span class="tvos-tile-glare"></span>
          <span class="tvos-tile-inner">
            ${art.pill ? `<span class="tvos-tile-pill">${art.pill}</span>` : ''}
            ${art.svg ? `<span class="tvos-tile-svg">${art.svg}</span>` : `<span class="tvos-tile-icon">${c.icon}</span>`}
            <span class="tvos-tile-wordmark">${art.label || c.short}</span>
          </span>
        </span>
        <span class="tvos-tile-caption">${c.name.replace(' (Standalone PPSSPP)', '')}</span>
      `;
    }

    attachTvosParallax(btn, {
      title: c.name,
      badge: c.id === 'psp' ? 'STANDALONE PPSSPP 1.20.4' : `${c.maker.toUpperCase()} · ${c.short}`,
      desc: c.biosHint,
      exts: c.exts.join(' · ').toUpperCase(),
      bg: art.bg,
      glow: art.glow,
      emblemHtml: consoleEmblemHtml(c.id, `${art.svg || `<span>${c.icon}</span>`}<span>${art.label || c.short}</span>`),
      coreId: c.id,
    });
    btn.addEventListener('click', () => triggerInstantPicker(c.id));
    return btn;
  }

  function createGameCubeBox() {
    const gcLink = document.createElement('a');
    gcLink.className = 'pop-card tvos-tile-btn';
    gcLink.href = 'https://gamecubeonline.vercel.app/#play';
    gcLink.target = '_blank';
    gcLink.rel = 'noopener noreferrer';
    gcLink.dataset.tvFocusable = '1';
    gcLink.innerHTML = `
      <span class="tvos-tile tvos-tile-console" style="background:linear-gradient(145deg, #6366f1 0%, #4338ca 52%, #1e1b4b 100%)">
        <span class="tvos-tile-glare"></span>
        <span class="tvos-console-photo-wrap">
          <img class="tvos-console-photo" src="./assets/consoles/gamecube.png" alt="Nintendo GameCube" loading="lazy">
        </span>
        <span class="tvos-console-badge-bar">GameCube · WebGPU</span>
      </span>
      <span class="tvos-tile-caption">GameCube Arcade</span>
    `;
    attachTvosParallax(gcLink, {
      title: 'GameCube Arcade',
      badge: 'DOLPHIN WEBGPU · 2×/4× HD',
      desc: 'Launch your companion GameCube & Wii WebGPU Dolphin player with 3 save slots, universal controllers, and zero server lag.',
      exts: '.ISO · .GCM · .RVZ · .CISO · .NKIT',
      bg: 'linear-gradient(135deg, #4f46e5 0%, #312e81 55%, #0b1024 100%)',
      glow: ['rgba(99, 102, 241, 0.55)', 'rgba(139, 92, 246, 0.34)'],
      emblemHtml: consoleEmblemHtml('gamecube', '<span>GameCube</span>'),
      coreId: null,
    });
    return gcLink;
  }

  /* Rendering — Iconic Apple TV Frosted-Glass Dock + 6-Column Apple TV Box Rows */
  function renderPopular() {
    const DOCK_IDS = ['psp', 'psx', 'n64', 'gba', 'snes'];
    if (el.tvDockGrid) {
      el.tvDockGrid.innerHTML = '';
      DOCK_IDS.forEach((id, idx) => {
        const c = getConsoleById(id);
        if (c) el.tvDockGrid.appendChild(createConsoleBox(c, idx, 'pop-card'));
      });
      // 6th Dock slot: Companion GameCube Arcade Apple TV Box!
      el.tvDockGrid.appendChild(createGameCubeBox());
    }

    el.popularGrid.innerHTML = '';
    const shelfConsoles = CONSOLES.filter((c) => c.popular && !DOCK_IDS.includes(c.id));
    shelfConsoles.forEach((c, idx) => {
      el.popularGrid.appendChild(createConsoleBox(c, idx + 2, 'pop-card'));
    });

    // Add extra favorite systems so the row fills a crisp 6-column Apple TV grid cleanly
    const extras = ['mednafen_psx_hw', 'segaSaturn', 'gb'];
    extras.forEach((id, i) => {
      const c = getConsoleById(id);
      if (c && !shelfConsoles.some((x) => x.id === id)) {
        el.popularGrid.appendChild(createConsoleBox(c, i + 4, 'pop-card'));
      }
    });

    // Apple TV Games Folder Box (shows live 3×2 mini preview of all played games!)
    const folderBox = document.createElement('button');
    folderBox.className = 'pop-card tvos-tile-btn';
    folderBox.id = 'tv-games-folder-box';
    folderBox.type = 'button';
    folderBox.dataset.tvFocusable = '1';
    folderBox.innerHTML = `
      <span class="tvos-tile tvos-tile-folder">
        <span class="tvos-tile-glare"></span>
        <span class="tv-folder-count-badge hidden" id="tv-folder-count">0</span>
        <span class="tv-folder-mini-grid" id="tv-folder-mini-grid">
          <span class="tv-folder-mini-cell empty"></span>
          <span class="tv-folder-mini-cell empty"></span>
          <span class="tv-folder-mini-cell empty"></span>
          <span class="tv-folder-mini-cell empty"></span>
          <span class="tv-folder-mini-cell empty"></span>
          <span class="tv-folder-mini-cell empty"></span>
        </span>
      </span>
      <span class="tvos-tile-caption">Games Folder</span>
    `;
    attachTvosParallax(folderBox, {
      title: 'Games Folder',
      badge: 'APPLE TV GAMES FOLDER',
      desc: 'All your played and saved games organized inside one Apple TV folder for instant 1-click launching.',
      exts: 'AUTO-SAVED PLAYED GAME BLOCKS',
      bg: 'linear-gradient(135deg, #334155 0%, #1e293b 55%, #090d16 100%)',
      glow: ['rgba(59, 130, 246, 0.48)', 'rgba(139, 92, 246, 0.3)'],
      emblemHtml: '<span>Games</span>',
      coreId: null,
    });
    folderBox.addEventListener('click', () => openGamesFolder());
    el.popularGrid.appendChild(folderBox);

    // "All 26 Consoles" Apple TV Box
    const allBox = document.createElement('button');
    allBox.className = 'pop-card tvos-tile-btn';
    allBox.type = 'button';
    allBox.dataset.tvFocusable = '1';
    allBox.innerHTML = `
      <span class="tvos-tile" style="background:linear-gradient(145deg, #334155 0%, #0f172a 100%)">
        <span class="tvos-tile-glare"></span>
        <span class="tvos-tile-inner">
          <span class="tvos-tile-pill">26 SYSTEMS</span>
          <span class="tvos-tile-wordmark">All Consoles</span>
          <span class="tvos-tile-sub">Browse Library →</span>
        </span>
      </span>
      <span class="tvos-tile-caption">Browse All 26</span>
    `;
    attachTvosParallax(allBox, {
      title: 'All 26 Retro & 3D Consoles',
      badge: 'COMPLETE SYSTEM LIBRARY',
      desc: 'PlayStation, Nintendo, Sega, Arcade, Atari, PC Engine, Neo Geo Pocket, and WonderSwan — all ready in one Apple TV grid.',
      exts: '26 PLAYABLE CORES · INSTANT FULLSCREEN',
      bg: 'linear-gradient(135deg, #334155 0%, #1e293b 55%, #090d16 100%)',
      glow: ['rgba(100, 116, 139, 0.45)', 'rgba(59, 130, 246, 0.3)'],
      emblemHtml: '<span>26</span>',
      coreId: null,
    });
    allBox.addEventListener('click', () => switchTab('consoles'));
    el.popularGrid.appendChild(allBox);

    // Initialize Top Shelf with PSP (Standalone PPSSPP) highlight
    const psp = getConsoleById('psp');
    const pspArt = artForConsole(psp, 0);
    updateTopShelfPreview({
      title: 'PlayStation Portable',
      badge: 'STANDALONE PPSSPP 1.20.4',
      desc: 'Powered by standalone PPSSPP WebAssembly with 2×/3× HD rendering, AudioWorklet sound, persistent Memory Stick saves, and instant fullscreen.',
      exts: '.ISO · .CSO · .CHD · .PBP · .ELF · .PRX',
      bg: pspArt.bg,
      glow: pspArt.glow,
      emblemHtml: consoleEmblemHtml('psp', `${pspArt.svg}<span>PSP</span>`),
      coreId: 'psp',
    });
  }

  function renderConsoles() {
    const q = (el.consoleSearch.value || '').trim().toLowerCase();
    const list = CONSOLES.filter((c) => {
      const catOk = activeCategory === 'all' || c.cat === activeCategory;
      const qOk =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.short.toLowerCase().includes(q) ||
        c.maker.toLowerCase().includes(q) ||
        c.exts.some((ext) => ext.includes(q));
      return catOk && qOk;
    });

    el.consoleCountBadge.textContent = String(CONSOLES.length);
    el.consoleGrid.innerHTML = '';

    if (!list.length) {
      el.consoleGrid.innerHTML = `<div class="empty-state"><h3>No matching consoles</h3><p>Try PSP, PS1, N64, GBA, SNES, Genesis, or Arcade.</p></div>`;
      return;
    }

    list.forEach((c, idx) => {
      el.consoleGrid.appendChild(createConsoleBox(c, idx, 'console-card'));
    });
  }

  function buildArcadeCard(g, idx = 0) {
    const best = window.PSOmniArcade.getBest(g.id);
    const card = document.createElement('article');
    card.className = 'arcade-card tvos-arcade-wrap';
    card.innerHTML = `
      <button type="button" class="tvos-tile-btn" data-play-arcade="${g.id}" data-tv-focusable="1">
        <span class="tvos-tile" style="background:${g.gradient}">
          <span class="tvos-tile-glare"></span>
          <span class="tvos-tile-inner">
            <span class="tvos-tile-pill">${g.tag}</span>
            <span class="tvos-tile-icon">${g.icon}</span>
            <span class="tvos-tile-wordmark">${g.title}</span>
            <span class="tvos-tile-sub">Best: ${best} · Instant Play</span>
          </span>
        </span>
        <span class="tvos-tile-caption">${g.title}</span>
      </button>
    `;
    const btn = card.querySelector('[data-play-arcade]');
    attachTvosParallax(btn, {
      title: g.title,
      badge: `APPLE ARCADE · ${g.tag}`,
      desc: g.desc || 'Built-in instant play arcade game — jump right in with keyboard, touch, or controller.',
      exts: `BEST SCORE: ${best} · NO ROM REQUIRED`,
      bg: g.gradient,
      glow: ['rgba(168, 85, 247, 0.45)', 'rgba(56, 189, 248, 0.3)'],
      emblemHtml: `<span style="font-size:44px;">${g.icon}</span><span>${g.title.split(' ')[0]}</span>`,
      coreId: null,
    });
    btn.addEventListener('click', () => launchArcadeGame(g.id));
    return card;
  }

  function renderArcadeCards() {
    el.arcadeGrid.innerHTML = '';
    el.homeArcadeGrid.innerHTML = '';
    window.PSOmniArcade.GAMES.forEach((g, idx) => {
      el.arcadeGrid.appendChild(buildArcadeCard(g, idx));
      el.homeArcadeGrid.appendChild(buildArcadeCard(g, idx));
    });
  }

  function gameBlockGradient(title, core) {
    const palettes = [
      'linear-gradient(145deg, #2563eb 0%, #1d4ed8 48%, #0f172a 100%)',
      'linear-gradient(145deg, #7c3aed 0%, #5b21b6 50%, #1e1b4b 100%)',
      'linear-gradient(145deg, #059669 0%, #047857 50%, #064e3b 100%)',
      'linear-gradient(145deg, #ea580c 0%, #c2410c 50%, #431407 100%)',
      'linear-gradient(145deg, #e11d48 0%, #be123c 50%, #4c0519 100%)',
      'linear-gradient(145deg, #0284c7 0%, #0369a1 50%, #082f49 100%)',
      'linear-gradient(145deg, #d97706 0%, #b45309 50%, #451a03 100%)',
      'linear-gradient(145deg, #0d9488 0%, #0f766e 50%, #042f2e 100%)',
    ];
    let hash = 0;
    const key = `${core || ''}:${title || ''}`;
    for (let i = 0; i < key.length; i++) hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0;
    return palettes[Math.abs(hash) % palettes.length];
  }

  const LIBRETRO_REPO_MAP = {
    psp: 'Sony_-_PlayStation_Portable',
    psx: 'Sony_-_PlayStation',
    mednafen_psx_hw: 'Sony_-_PlayStation',
    n64: 'Nintendo_-_Nintendo_64',
    'parallel-n64': 'Nintendo_-_Nintendo_64',
    nds: 'Nintendo_-_Nintendo_DS',
    gba: 'Nintendo_-_Game_Boy_Advance',
    snes: 'Nintendo_-_Super_Nintendo_Entertainment_System',
    nes: 'Nintendo_-_Nintendo_Entertainment_System',
    gb: 'Nintendo_-_Game_Boy_Color',
    virtualboy: 'Nintendo_-_Virtual_Boy',
    segaMD: 'Sega_-_Mega_Drive_-_Genesis',
    segaSaturn: 'Sega_-_Saturn',
    segaCD: 'Sega_-_Mega-CD_-_Sega_CD',
    sega32x: 'Sega_-_32X',
    segaMS: 'Sega_-_Master_System_-_Mark_III',
    segaGG: 'Sega_-_Game_Gear',
    arcade: 'FBNeo_-_Arcade_Games',
    mame2003_plus: 'MAME',
    pce: 'NEC_-_PC_Engine_-_TurboGrafx_16',
    atari2600: 'Atari_-_2600',
    atari7800: 'Atari_-_7800',
    atarilynx: 'Atari_-_Lynx',
    atarijaguar: 'Atari_-_Jaguar',
    ngp: 'SNK_-_Neo_Geo_Pocket_Color',
    mednafen_wswan: 'Bandai_-_WonderSwan_Color',
  };

  function probeCoverImage(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(url);
      img.onerror = () => resolve('');
      img.src = url;
    });
  }

  const COVER_MATCH_VERSION = 2;
  const ROM_EXT_RE = /(\.nkit)?\.(iso|gcm|rvz|gcz|ciso|wia|wbfs|dol|elf|cso|chd|pbp|bin|cue|img|mdf|z64|n64|v64|nds|gba|gb|gbc|sfc|smc|nes|md|gen|smd|sms|gg|32x|pce|a26|a78|lnx|j64|ngp|ngc|ws|wsc|vb|zip|7z|rar)$/i;
  const COVER_STOPWORDS = new Set(['the', 'of', 'and', 'a', 'an', 'in', 'on', 'to', 'for', 'with', 'at', 'by', 'from', 'no', 'de', 'la', 'le']);
  const COVER_PUBLISHER_PREFIXES = new Set(['ea', 'sports', 'disney', 'disneys', 'dreamworks', 'tom', 'clancys', 'sid', 'meiers', 'nintendo', 'sega', 'sony', 'namco', 'capcom', 'konami', 'atari', 'activision']);
  const COVER_ROMAN_NUMS = new Set(['ii', 'iii', 'iv', 'vi', 'vii', 'viii', 'ix', 'x']);

  function isCoverNumTok(t) {
    return /^\d+$/.test(t) || COVER_ROMAN_NUMS.has(t);
  }

  function coverTokMatch(tok, et) {
    if (tok === et) return 1.0;
    if (tok.length >= 4 && et.length >= 4 && (et.startsWith(tok) || tok.startsWith(et))) {
      const ratio = Math.min(tok.length, et.length) / Math.max(tok.length, et.length);
      if (ratio >= 0.72) return 0.85;
    }
    return 0;
  }

  function coverVariantBonus(raw, qRawLower) {
    const r = String(raw || '').toLowerCase();
    let b = 0;
    if (r.includes('(usa') || r.includes('(world')) b += 0.04;
    else if (r.includes('(europe')) b += 0.015;
    else if (r.includes('(japan') || r.includes('(asia') || r.includes('(korea')) b -= 0.02;
    for (const bad of ['bonus disc', 'demo', 'proto', 'beta', 'sample', 'promo', 'action replay', 'gameshark', '(unl)']) {
      if (r.includes(bad) && !qRawLower.includes(bad)) b -= 0.22;
    }
    return b;
  }

  const COVER_INDEX_CACHE = new Map();
  const COVER_INDEX_KEY = {
    mednafen_psx_hw: 'psx',
    'parallel-n64': 'n64',
    mame2003_plus: 'arcade',
  };

  function normalizeCoverQuery(str) {
    return String(str || '')
      .replace(ROM_EXT_RE, '')
      .replace(/\s*\([^)]*\)/g, ' ')
      .replace(/\s*\[[^\]]*\]/g, ' ')
      .replace(/['’]/g, '')
      .replace(/\b(usa|eur|europe|jpn|japan|world|canada|uk|australia|korea|asia|unl|en|fr|de|es|it|ja|rev\s*\d+|v\d+(\.\d+)?|nkit|disc\s*\d+)\b/gi, ' ')
      .replace(/\bgta\b/gi, 'grand theft auto')
      .replace(/\bgow\b/gi, 'god of war')
      .replace(/\bssx3\b/gi, 'ssx 3')
      .replace(/\bssbm\b/gi, 'super smash bros melee')
      .replace(/\bmkdd\b/gi, 'mario kart double dash')
      .replace(/\blsw\b/gi, 'lego star wars')
      .replace(/\bsm64\b/gi, 'super mario 64')
      .replace(/\bmk64\b/gi, 'mario kart 64')
      .replace(/\bthps3\b/gi, 'tony hawks pro skater 3')
      .replace(/\bthps4\b/gi, 'tony hawks pro skater 4')
      .replace(/[^a-z0-9]+/gi, ' ')
      .toLowerCase()
      .trim();
  }

  async function loadCoverIndexForCore(core) {
    const key = COVER_INDEX_KEY[core] || core;
    if (COVER_INDEX_CACHE.has(key)) return COVER_INDEX_CACHE.get(key);
    try {
      const res = await fetch(`./assets/covers/${key}.json`);
      if (!res.ok) { COVER_INDEX_CACHE.set(key, null); return null; }
      const data = await res.json();
      const entries = (data.titles || []).map((t) => ({
        raw: t,
        norm: normalizeCoverQuery(t),
      }));
      const packed = { repo: data.repo, entries };
      COVER_INDEX_CACHE.set(key, packed);
      return packed;
    } catch (_) {
      COVER_INDEX_CACHE.set(key, null);
      return null;
    }
  }

  function findBestCoverMatch(query, entries, exactOnly = false) {
    const q = normalizeCoverQuery(query);
    if (!q || !entries || !entries.length) return '';
    const qRawLower = String(query || '').toLowerCase();
    const qCompact = q.replace(/\s+/g, '');
    const qTokens = q.split(' ').filter(Boolean);
    const qNums = qTokens.filter(isCoverNumTok);
    const qAlphaAll = qTokens.filter((t) => /[a-z]/.test(t) && !COVER_STOPWORDS.has(t) && !isCoverNumTok(t));
    const qAlphaFiltered = qAlphaAll.filter((t) => !COVER_PUBLISHER_PREFIXES.has(t));
    const qAlpha = qAlphaFiltered.length ? qAlphaFiltered : qAlphaAll;

    let best = '';
    let bestScore = 0;

    for (const e of entries) {
      if (!e.norm) continue;
      const vb = coverVariantBonus(e.raw, qRawLower);
      if (e.norm === q || e.norm.replace(/\s+/g, '') === qCompact) {
        const sc = 2.0 + vb;
        if (sc > bestScore) { bestScore = sc; best = e.raw; }
        continue;
      }
      if (exactOnly || !qAlpha.length) continue;

      const eTokens = e.norm.split(' ').filter(Boolean);
      if (!eTokens.length) continue;
      const eNums = eTokens.filter(isCoverNumTok);

      // First significant alphabetic word MUST match (prevents SSX 3 ever matching Tony Hawk's Pro Skater 3)
      const firstAlpha = qAlpha[0];
      let firstHit = 0;
      for (const et of eTokens) {
        const m = coverTokMatch(firstAlpha, et);
        if (m > firstHit) firstHit = m;
      }
      if (firstHit === 0) continue;

      let alphaHits = 0;
      for (const tok of qAlpha) {
        let mBest = 0;
        for (const et of eTokens) {
          const m = coverTokMatch(tok, et);
          if (m > mBest) mBest = m;
        }
        alphaHits += mBest;
      }
      const alphaRecall = alphaHits / qAlpha.length;
      if (qAlpha.length <= 2 && alphaRecall < 0.92) continue;
      if (alphaRecall < 0.75) continue;

      let hits = 0;
      for (const tok of qTokens) {
        let mBest = 0;
        for (const et of eTokens) {
          const m = coverTokMatch(tok, et);
          if (m > mBest) mBest = m;
        }
        hits += mBest;
      }
      const recall = hits / qTokens.length;
      const precision = hits / eTokens.length;
      let score = (recall * 0.68) + (precision * 0.32) + vb;
      if (e.norm.startsWith(q) || q.startsWith(e.norm)) score += 0.14;

      if (qNums.length) {
        const matchedNums = qNums.filter((n) => eNums.includes(n)).length;
        if (matchedNums === 0) score -= 0.45;
        else if (matchedNums < qNums.length) score -= 0.22;
      } else if (eNums.length) {
        score -= 0.12;
      }

      if (score > bestScore) {
        bestScore = score;
        best = e.raw;
      }
    }
    return bestScore >= 0.68 ? best : '';
  }

  async function resolveOfficialConsoleCover(title, core) {
    if (!title) return '';
    // 1. Strict local match against this console's official box art index
    const idx = await loadCoverIndexForCore(core);
    if (idx && idx.repo && idx.entries.length) {
      const matched = findBestCoverMatch(title, idx.entries, false);
      if (matched) {
        const url = `https://cdn.jsdelivr.net/gh/libretro-thumbnails/${idx.repo}@master/Named_Boxarts/${encodeURIComponent(matched)}.png`;
        const ok = await probeCoverImage(url);
        if (ok) return ok;
      }
    }

    // 2. Direct exact probe on this console's libretro repo
    const repo = LIBRETRO_REPO_MAP[core];
    const clean = String(title)
      .replace(ROM_EXT_RE, '')
      .replace(/[&*/:`<>?\\|"]/g, '_')
      .replace(/\s+/g, ' ')
      .trim();
    const noTags = clean.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s*\[[^\]]*\]\s*/g, ' ').replace(/\s+/g, ' ').trim();
    const names = Array.from(new Set([clean, noTags ? `${noTags} (USA)` : '', noTags ? `${noTags} (USA, Europe)` : '', noTags].filter(Boolean)));
    if (repo) {
      const base = `https://cdn.jsdelivr.net/gh/libretro-thumbnails/${repo}@master`;
      for (const folder of ['Named_Boxarts', 'Named_Titles']) {
        for (const n of names) {
          const found = await probeCoverImage(`${base}/${folder}/${encodeURIComponent(n)}.png`);
          if (found) return found;
        }
      }
    }

    // 3. Exact-title-only cross-console fallback (e.g. if SSX 3 was saved under a console without SSX 3,
    //    match ONLY the exact same title from GBA or GameCube rather than showing a wrong game's art!)
    if (core !== 'gba') {
      const gbaIdx = await loadCoverIndexForCore('gba');
      if (gbaIdx && gbaIdx.repo && gbaIdx.entries.length) {
        const exact = findBestCoverMatch(title, gbaIdx.entries, true);
        if (exact) {
          const url = `https://cdn.jsdelivr.net/gh/libretro-thumbnails/${gbaIdx.repo}@master/Named_Boxarts/${encodeURIComponent(exact)}.png`;
          const ok = await probeCoverImage(url);
          if (ok) return ok;
        }
      }
    }
    if (noTags) {
      const gcBase = 'https://cdn.jsdelivr.net/gh/libretro-thumbnails/Nintendo_-_GameCube@master/Named_Boxarts';
      for (const gcName of [`${noTags} (USA)`, `${noTags} (USA, Canada)`]) {
        const found = await probeCoverImage(`${gcBase}/${encodeURIComponent(gcName)}.png`);
        if (found) return found;
      }
    }
    return '';
  }

  let backfilledCovers = false;
  async function backfillMissingConsoleCovers(games) {
    if (backfilledCovers || !games || !games.length) return;
    backfilledCovers = true;
    let updated = false;
    for (const g of games) {
      if (g.coverVersion === COVER_MATCH_VERSION && g.coverUrl && /^https?:\/\//i.test(g.coverUrl)) continue;
      const official = await resolveOfficialConsoleCover(g.fileName || g.name, g.core);
      if (official) {
        try {
          await dbPut({ ...g, coverUrl: official, coverVersion: COVER_MATCH_VERSION });
          updated = true;
        } catch (_) {}
      } else if (g.coverVersion !== COVER_MATCH_VERSION) {
        // Clear any stale v1 false-matched remote cover URL; preserve live data: screenshots
        const keepUrl = (g.coverUrl && /^data:/i.test(g.coverUrl)) ? g.coverUrl : '';
        try {
          await dbPut({ ...g, coverUrl: keepUrl, coverVersion: COVER_MATCH_VERSION });
          if (keepUrl !== g.coverUrl) updated = true;
        } catch (_) {}
      }
    }
    if (updated) renderLibrary();
  }

  let activePlayedBlockId = '';

  async function autoSavePlayedGameBlock(session) {
    if (!session || !session.name) return;
    const id = `${session.core}_${session.fileName || session.name}`;
    activePlayedBlockId = id;
    let existingCover = '';
    let hasVerifiedV2Cover = false;
    try {
      const existingAll = await dbGetAll();
      const prev = existingAll.find((x) => x.id === id);
      if (prev && prev.coverUrl) {
        if (prev.coverVersion === COVER_MATCH_VERSION && /^https?:\/\//i.test(prev.coverUrl)) {
          existingCover = prev.coverUrl;
          hasVerifiedV2Cover = true;
        } else if (/^data:/i.test(prev.coverUrl)) {
          existingCover = prev.coverUrl;
        }
      }
    } catch (_) {}

    const baseRecord = {
      id,
      name: session.name,
      fileName: session.fileName || session.name,
      core: session.core,
      size: (session.romBlob && session.romBlob.size) || 0,
      biosName: session.biosName || null,
      coverUrl: existingCover,
      coverVersion: hasVerifiedV2Cover ? COVER_MATCH_VERSION : 0,
      addedAt: Date.now(),
      lastPlayedAt: Date.now(),
    };
    const canStoreBlob = Boolean(session.romBlob && session.romBlob.size <= 120 * 1024 * 1024);
    try {
      await dbPut({
        ...baseRecord,
        romBlob: canStoreBlob ? session.romBlob : null,
        biosBlob: canStoreBlob ? (session.biosBlob || null) : null,
        storedInBrowser: canStoreBlob,
      });
    } catch (_) {
      try {
        await dbPut({
          ...baseRecord,
          romBlob: null,
          biosBlob: null,
          storedInBrowser: false,
        });
      } catch (_) {}
    }
    renderLibrary();

    if (!hasVerifiedV2Cover) {
      const official = await resolveOfficialConsoleCover(session.fileName || session.name, session.core);
      try {
        const all = await dbGetAll();
        const cur = all.find((x) => x.id === id);
        if (cur) {
          await dbPut({
            ...cur,
            coverUrl: official || (/^data:/i.test(cur.coverUrl || '') ? cur.coverUrl : ''),
            coverVersion: COVER_MATCH_VERSION,
          });
          renderLibrary();
        }
      } catch (_) {}
    }
  }

  window.__PS_OMNI_GAME_THUMB__ = async function (dataUrl) {
    if (!activePlayedBlockId || !dataUrl) return;
    try {
      const all = await dbGetAll();
      const cur = all.find((x) => x.id === activePlayedBlockId);
      if (!cur) return;
      if (cur.coverVersion === COVER_MATCH_VERSION && cur.coverUrl && /^https?:\/\//i.test(cur.coverUrl)) return;
      await dbPut({ ...cur, coverUrl: dataUrl });
      renderLibrary();
    } catch (_) {}
  };

  function buildSavedGameBox(item, idx, showDelete = false) {
    const c = getConsoleById(item.core);
    const art = artForConsole(c, idx);
    const bg = gameBlockGradient(item.name, item.core);
    const hasBlob = Boolean(item.romBlob);
    const coverSrc = item.coverUrl || '';
    const isRemote = /^https?:\/\//i.test(coverSrc);
    const cleanTitle = item.name.replace(/\.[^/.]+$/, '');
    const wrap = document.createElement('div');
    wrap.className = 'lib-card tvos-tile-btn';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'button');
    wrap.dataset.tvFocusable = '1';
    wrap.innerHTML = `
      ${showDelete ? `<button type="button" class="tv-lib-del" data-del-lib="${item.id}" title="Remove Block" aria-label="Remove ${cleanTitle}">✕</button>` : ''}
      <span class="tvos-tile${coverSrc ? ' tvos-tile-has-cover tvos-tile-pure-art' : ''}" style="background:${bg}">
        ${coverSrc ? `<img class="tvos-tile-cover-img" src="${coverSrc}"${isRemote ? ' crossorigin="anonymous"' : ''} alt="${cleanTitle}">` : ''}
        <span class="tvos-tile-glare"></span>
        ${coverSrc
          ? `<span class="tvos-cover-corner-pill">${c.short}</span>`
          : `<span class="tvos-tile-inner">
              <span class="tvos-tile-pill">${c.short}${hasBlob ? '' : ' · FILE'}</span>
              <span class="tvos-tile-wordmark">${cleanTitle.length > 22 ? cleanTitle.slice(0, 21) + '…' : cleanTitle}</span>
              <span class="tvos-tile-sub">${hasBlob ? 'Tap to Play' : 'Select Disc'} · ${item.size ? formatBytes(item.size) : c.short}</span>
            </span>`}
      </span>
      <span class="tvos-tile-caption">${cleanTitle}</span>
    `;
    attachTvosParallax(wrap, {
      title: cleanTitle,
      badge: `PLAYED · ${c.short}`,
      desc: hasBlob
        ? `Saved ${c.name} game block (${formatBytes(item.size)}). Tap to launch straight back into fullscreen.`
        : `Recently played ${c.name} game (${formatBytes(item.size)}). Tap to re-select its file and launch in fullscreen.`,
      exts: `${c.name.toUpperCase()} · ${item.lastPlayedAt ? 'PLAYED ' + formatShortTime(item.lastPlayedAt).toUpperCase() : 'SAVED BLOCK'}`,
      bg,
      glow: art.glow,
      emblemHtml: coverSrc
        ? `<img class="tv-shelf-emblem-img" src="${coverSrc}"${isRemote ? ' crossorigin="anonymous"' : ''} alt="">`
        : `${art.svg || `<span>${c.icon}</span>`}<span>${c.short}</span>`,
      coreId: item.core,
    });
    const launch = () => {
      if (!item.romBlob) {
        showToast(`Select "${item.fileName || cleanTitle}" to resume ${cleanTitle}`);
        triggerInstantPicker(item.core);
        return;
      }
      launchEmulatorSession({
        name: cleanTitle,
        fileName: item.fileName || item.name,
        core: item.core,
        romBlob: item.romBlob,
        biosBlob: item.biosBlob || null,
        biosName: item.biosName || null,
      });
    };
    wrap.addEventListener('click', (e) => {
      if (e.target.closest('[data-del-lib]')) return;
      launch();
    });
    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); launch(); }
    });
    const delBtn = wrap.querySelector('[data-del-lib]');
    if (delBtn) {
      delBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        await dbDelete(item.id);
        showToast(`Removed "${cleanTitle}"`);
        renderLibrary();
      });
    }
    return wrap;
  }

  let cachedPlayedGames = [];

  function updateGamesFolderPreview(games) {
    cachedPlayedGames = games || [];
    const miniGrid = document.getElementById('tv-folder-mini-grid');
    const countBadge = document.getElementById('tv-folder-count');
    if (countBadge) {
      countBadge.textContent = String(cachedPlayedGames.length);
      countBadge.classList.toggle('hidden', cachedPlayedGames.length === 0);
    }
    if (miniGrid) {
      miniGrid.innerHTML = '';
      for (let i = 0; i < 6; i++) {
        const g = cachedPlayedGames[i];
        const cell = document.createElement('span');
        if (g) {
          const c = getConsoleById(g.core);
          cell.className = 'tv-folder-mini-cell';
          cell.style.background = gameBlockGradient(g.name, g.core);
          if (g.coverUrl) {
            const img = document.createElement('img');
            img.className = 'tv-folder-mini-img';
            if (/^https?:\/\//i.test(g.coverUrl)) img.crossOrigin = 'anonymous';
            img.src = g.coverUrl;
            img.alt = g.name;
            cell.appendChild(img);
          } else {
            cell.textContent = c.short.slice(0, 4);
          }
        } else {
          cell.className = 'tv-folder-mini-cell empty';
        }
        miniGrid.appendChild(cell);
      }
    }
    if (el.tvFolderOverlay && !el.tvFolderOverlay.classList.contains('hidden')) {
      populateGamesFolderOverlay();
    }
  }

  function populateGamesFolderOverlay() {
    if (!el.tvFolderGrid) return;
    el.tvFolderGrid.innerHTML = '';
    if (el.tvFolderTitle) {
      el.tvFolderTitle.textContent = cachedPlayedGames.length
        ? `Games Folder (${cachedPlayedGames.length})`
        : 'Games Folder';
    }
    if (!cachedPlayedGames.length) {
      el.tvFolderGrid.innerHTML = `
        <div class="empty-state">
          <h3>Your Games Folder Is Empty</h3>
          <p>Play any game on PSP, PS1, N64, GBA, SNES, or any of the 26 consoles and it will automatically appear here as an Apple TV block.</p>
        </div>
      `;
      return;
    }
    cachedPlayedGames.forEach((item, idx) => {
      const box = buildSavedGameBox(item, idx, true);
      box.addEventListener('click', (e) => {
        if (!e.target.closest('[data-del-lib]')) closeGamesFolder();
      });
      el.tvFolderGrid.appendChild(box);
    });
  }

  function openGamesFolder() {
    if (!el.tvFolderOverlay) return;
    populateGamesFolderOverlay();
    el.tvFolderOverlay.classList.remove('hidden');
  }

  function closeGamesFolder() {
    if (!el.tvFolderOverlay) return;
    el.tvFolderOverlay.classList.add('hidden');
  }

  if (el.tvFolderCloseBtn) el.tvFolderCloseBtn.addEventListener('click', closeGamesFolder);
  if (el.tvFolderAddBtn) {
    el.tvFolderAddBtn.addEventListener('click', () => {
      closeGamesFolder();
      openLauncherModal('psp', true);
    });
  }
  if (el.tvFolderOverlay) {
    el.tvFolderOverlay.addEventListener('click', (e) => {
      if (e.target === el.tvFolderOverlay) closeGamesFolder();
    });
  }

  async function renderLibrary() {
    refreshStorageSummary();
    try {
      const games = await dbGetAll();
      games.sort((a, b) => (b.lastPlayedAt || b.addedAt || 0) - (a.lastPlayedAt || a.addedAt || 0));
      updateGamesFolderPreview(games);
      backfillMissingConsoleCovers(games);
      el.libraryCountBadge.textContent = String(games.length);
      el.libraryGrid.innerHTML = '';
      el.homeSavedRow.innerHTML = '';

      if (games.length) {
        el.homeSavedWrap.classList.remove('hidden');
        games.slice(0, 12).forEach((item, idx) => {
          el.homeSavedRow.appendChild(buildSavedGameBox(item, idx, true));
        });
      } else {
        el.homeSavedWrap.classList.add('hidden');
        el.libraryGrid.innerHTML = `
          <div class="empty-state">
            <h3>No Played Game Blocks Yet</h3>
            <p>Every game you play automatically saves right here and on your Apple TV Home Screen as a 1-click block.</p>
            <button class="btn tv-btn-white btn-sm" id="empty-add-btn">＋ Add a Game</button>
          </div>
        `;
        const btn = document.getElementById('empty-add-btn');
        if (btn) btn.addEventListener('click', () => openLauncherModal('psp', true));
        return;
      }

      games.forEach((item, idx) => {
        el.libraryGrid.appendChild(buildSavedGameBox(item, idx, true));
      });
    } catch (err) {
      console.error('Library error:', err);
    }
  }

  /* =====================================================================
     PLAYER BAY, FULLSCREEN / INLINE TOGGLE, 3 SAVE SLOTS & ASPECT RATIO
     ===================================================================== */
  function populateCoreSelect() {
    el.coreSelect.innerHTML = '';
    if (el.emuCoreSwitch) {
      el.emuCoreSwitch.innerHTML = '';
      const autoOpt = document.createElement('option');
      autoOpt.value = 'auto';
      autoOpt.textContent = 'Auto-Detect from File Header (Fastest)';
      el.emuCoreSwitch.appendChild(autoOpt);
    }
    CONSOLES.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.name} (${c.short}) — ${c.exts.join(', ')}`;
      el.coreSelect.appendChild(opt);

      if (el.emuCoreSwitch) {
        const sopt = document.createElement('option');
        sopt.value = c.id;
        sopt.textContent = `${c.name} (${c.short})`;
        el.emuCoreSwitch.appendChild(sopt);
      }
    });
  }

  function updateCoreHint() {
    const c = getConsoleById(el.coreSelect.value);
    el.coreHint.textContent = `${c.biosHint} Extensions: ${c.exts.join(', ')}`;
  }

  function getActiveIframe() {
    return el.emuIframeHost ? el.emuIframeHost.querySelector('iframe') : null;
  }

  function syncAspectUI() {
    if (el.sidebarAspectSelect) el.sidebarAspectSelect.value = selectedAspect;
    if (el.fsAspectBtn) {
      const labels = { auto: 'Auto', '4:3': '4:3', '16:9': '16:9', fill: 'Fill' };
      el.fsAspectBtn.textContent = labels[selectedAspect] || 'Auto';
    }
    const iframe = getActiveIframe();
    if (iframe && iframe.contentWindow && iframe.contentWindow.__SET_ASPECT_RATIO__) {
      iframe.contentWindow.__SET_ASPECT_RATIO__(selectedAspect);
    }
  }

  function setAspectRatio(ratio, notify = false) {
    selectedAspect = ratio;
    localStorage.setItem('my_arcade_aspect', ratio);
    syncAspectUI();
    if (notify) {
      const names = { auto: 'Auto (Native)', '4:3': '4:3 Classic', '16:9': '16:9 Widescreen', fill: 'Fill Screen' };
      showToast(`Aspect Ratio: ${names[ratio] || ratio}`);
    }
  }

  function cycleAspectRatio() {
    const order = ['auto', '4:3', '16:9', 'fill'];
    const next = order[(order.indexOf(selectedAspect) + 1) % order.length];
    setAspectRatio(next, true);
  }

  function syncSlotSelects(slotsMeta = null) {
    const opts = [1, 2, 3].map((num) => {
      const m = slotsMeta && slotsMeta.find((x) => x.slot === num);
      const suffix = m && m.updatedAt ? formatShortTime(m.updatedAt) : 'Empty';
      return { value: String(num), label: `Slot ${num} · ${suffix}` };
    });

    [el.stageSlotSelect, el.fsSlotSelect].forEach((sel) => {
      if (!sel) return;
      sel.innerHTML = '';
      opts.forEach((o) => {
        const opt = document.createElement('option');
        opt.value = o.value;
        opt.textContent = o.label;
        sel.appendChild(opt);
      });
      sel.value = String(selectedSlot);
    });
  }

  async function refreshSaveSlotLabels() {
    const iframe = getActiveIframe();
    if (!iframe || !iframe.contentWindow || !iframe.contentWindow.__LIST_SAVE_SLOTS__) {
      syncSlotSelects(null);
      return;
    }
    try {
      const list = await iframe.contentWindow.__LIST_SAVE_SLOTS__();
      syncSlotSelects(list);
    } catch (_) {
      syncSlotSelects(null);
    }
  }

  function enterStageFullscreen() {
    if (!activeSession) return;
    isStageFullscreen = true;
    el.playerStage.classList.add('is-fullscreen');
    document.body.classList.add('emulator-fullscreen');
    el.stageResumeFsBtn.classList.add('hidden');
    el.infoModeBadge.textContent = 'PLAYING FULLSCREEN';
    const iframe = getActiveIframe();
    if (iframe) {
      iframe.focus();
      try {
        if (iframe.contentWindow) {
          iframe.contentWindow.focus();
          if (iframe.contentWindow.__ON_STAGE_RESIZE__) {
            iframe.contentWindow.__ON_STAGE_RESIZE__(true);
          }
        }
      } catch (_) {}
    }
  }

  function exitStageFullscreen() {
    isStageFullscreen = false;
    el.playerStage.classList.remove('is-fullscreen');
    document.body.classList.remove('emulator-fullscreen');
    if (el.fsKeysBar) el.fsKeysBar.classList.remove('open');
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    const iframe = getActiveIframe();
    if (iframe && iframe.contentWindow) {
      try {
        if (iframe.contentWindow.__FLUSH_SAVES__) iframe.contentWindow.__FLUSH_SAVES__();
        if (iframe.contentWindow.__ON_STAGE_RESIZE__) iframe.contentWindow.__ON_STAGE_RESIZE__(false);
      } catch (_) {}
    }
    if (activeSession) {
      el.stageResumeFsBtn.classList.remove('hidden');
      el.infoModeBadge.textContent = 'PLAYING INLINE';
      el.sidebarPrimaryLabel.textContent = 'Resume Fullscreen';
    }
  }

  function updateSidebarAndStageUI() {
    if (!activeSession) {
      el.stageDot.classList.remove('booting', 'live');
      el.stageTitle.textContent = 'EMULATOR READY · INSTANT FULLSCREEN';
      el.stageResumeFsBtn.classList.add('hidden');
      el.stageSlotSelect.classList.add('hidden');
      el.stageSaveBtn.classList.add('hidden');
      el.stageLoadBtn.classList.add('hidden');
      el.stageStopBtn.classList.add('hidden');
      el.playerStage.classList.remove('is-playing-inline');
      el.playerPlaceholder.classList.remove('hidden');
      el.emuIframeHost.classList.add('hidden');

      el.infoModeBadge.textContent = 'FULLSCREEN';
      el.infoGameTitle.textContent = 'MULTI-SYSTEM BAY';
      el.infoGameSub.textContent = 'READY FOR LOCAL ROM / ISO';
      el.specPlatform.textContent = '26 RETRO & 3D CONSOLES';
      el.specFiletypes.textContent = 'ISO · CSO · CHD · Z64 · NDS · GBA · ZIP';
      el.sidebarPrimaryLabel.textContent = 'Play Fullscreen';
      el.emuSaveLibBtn.disabled = true;
      el.emuBiosBtn.disabled = true;
      return;
    }

    const c = getConsoleById(activeSession.core);
    el.stageTitle.textContent = `NOW PLAYING · ${activeSession.name}`;
    el.stageSlotSelect.classList.remove('hidden');
    el.stageSaveBtn.classList.remove('hidden');
    el.stageLoadBtn.classList.remove('hidden');
    el.stageStopBtn.classList.remove('hidden');
    el.playerStage.classList.add('is-playing-inline');
    el.playerPlaceholder.classList.remove('hidden');
    el.playerPlaceholder.classList.add('hidden');
    el.emuIframeHost.classList.remove('hidden');

    el.fsCoreBadge.textContent = c.short;
    el.fsCoreBadge.style.background = c.color;
    el.fsCoreBadge.style.color = '#fff';
    el.fsGameTitle.textContent = activeSession.name;

    el.infoGameTitle.textContent = activeSession.name;
    el.infoGameSub.textContent = `PLAYING IN BROWSER · ${c.short}`;
    el.specPlatform.textContent = `${c.name.toUpperCase()}`;
    el.specFiletypes.textContent = c.exts.join(' · ').toUpperCase();
    el.sidebarPrimaryLabel.textContent = 'Resume Fullscreen';
    el.emuSaveLibBtn.disabled = false;
    el.emuBiosBtn.disabled = false;
  }

  function revokeActiveUrls() {
    activeBlobUrls.forEach((u) => URL.revokeObjectURL(u));
    activeBlobUrls = [];
  }

  function launchEmulatorSession({ name, fileName, core, romBlob, biosBlob, biosName, smoothMode }) {
    switchTab('home');
    revokeActiveUrls();
    const c = getConsoleById(core);
    const savedSmooth = localStorage.getItem('my_arcade_smooth') || 'dolphin';
    const mode = smoothMode || (el.emuDisplaySwitch ? el.emuDisplaySwitch.value : savedSmooth) || 'dolphin';

    activeSession = {
      name,
      fileName: fileName || (romBlob && romBlob.name) || name,
      core,
      romBlob,
      biosBlob: biosBlob || null,
      biosName: biosName || (biosBlob && biosBlob.name) || null,
      smoothMode: mode,
    };

    window.__PS_OMNI_LAUNCH__ = {
      gameName: activeSession.name,
      fileName: activeSession.fileName,
      core: activeSession.core,
      coreLabel: c.name,
      romBlob: activeSession.romBlob,
      biosBlob: activeSession.biosBlob,
      biosName: activeSession.biosName,
      smoothMode: activeSession.smoothMode,
      aspectRatio: selectedAspect,
      isFullscreen: true,
    };

    if (el.emuCoreSwitch) el.emuCoreSwitch.value = core;
    if (el.emuDisplaySwitch) el.emuDisplaySwitch.value = mode;
    if (el.fsVideoSelect) el.fsVideoSelect.value = mode;
    el.stageDot.classList.remove('live');
    el.stageDot.classList.add('booting');
    updateSidebarAndStageUI();
    syncSlotSelects(null);
    syncAspectUI();

    el.emuIframeHost.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.src = core === 'psp' ? './psp-player/index.html?v=54' : './player.html?v=54';
    iframe.allow = 'fullscreen; gamepad; autoplay; screen-wake-lock';
    iframe.title = `${name} — ${c.name}`;
    iframe.addEventListener('load', () => {
      try {
        iframe.focus();
        if (iframe.contentWindow) iframe.contentWindow.focus();
      } catch (_) {}
    });
    el.emuIframeHost.appendChild(iframe);

    // Automatically save every played game as an Apple TV block on the Home Screen & Library
    autoSavePlayedGameBlock(activeSession);

    // Instant fullscreen expansion (just like gamecubeonline.vercel.app/#play!)
    enterStageFullscreen();
    acquireWakeLock();
  }

  async function stopEmulatorSession() {
    const iframe = getActiveIframe();
    if (iframe && iframe.contentWindow && iframe.contentWindow.__FLUSH_SAVES__) {
      iframe.contentWindow.__FLUSH_SAVES__();
      await new Promise((r) => setTimeout(r, 180));
    }
    exitStageFullscreen();
    el.emuIframeHost.innerHTML = '';
    window.__PS_OMNI_LAUNCH__ = null;
    activeSession = null;
    revokeActiveUrls();
    releaseWakeLock();
    if (el.emuCoreSwitch) el.emuCoreSwitch.value = 'auto';
    updateSidebarAndStageUI();
    showToast('Game stopped — saves flushed to browser storage');
  }

  async function quickSaveActiveSlot() {
    const iframe = getActiveIframe();
    if (!iframe || !iframe.contentWindow || !iframe.contentWindow.__QUICK_SAVE_STATE__) {
      showToast('Game is still booting — try saving in a moment!');
      return;
    }
    try {
      const res = await iframe.contentWindow.__QUICK_SAVE_STATE__(selectedSlot);
      await refreshSaveSlotLabels();
      showToast(`Saved Slot ${res.slot} (${formatBytes(res.bytesLength)})`);
    } catch (err) {
      showToast(err.message || 'Could not save state yet');
    }
  }

  async function quickLoadActiveSlot() {
    const iframe = getActiveIframe();
    if (!iframe || !iframe.contentWindow || !iframe.contentWindow.__QUICK_LOAD_STATE__) {
      showToast('Game is still booting — try loading in a moment!');
      return;
    }
    try {
      const res = await iframe.contentWindow.__QUICK_LOAD_STATE__(selectedSlot);
      showToast(`Loaded Slot ${res.slot} (${formatBytes(res.bytesLength)})`);
      if (iframe.contentWindow.__WAKE_GAMEPADS__) iframe.contentWindow.__WAKE_GAMEPADS__();
    } catch (err) {
      showToast(err.message || `Slot ${selectedSlot} is empty`);
    }
  }

  let lastSaveNoticeAt = 0;
  window.__PS_OMNI_SAVE_NOTICE__ = function (msg) {
    const now = Date.now();
    if (now - lastSaveNoticeAt > 3500) {
      lastSaveNoticeAt = now;
      showToast(`💾 ${msg || 'In-game save stored in browser'}`);
    }
    refreshStorageSummary();
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && activeSession) {
      const iframe = getActiveIframe();
      try { iframe?.contentWindow?.__FLUSH_SAVES__?.(); } catch (_) {}
    }
  });
  window.addEventListener('pagehide', () => {
    if (activeSession) {
      const iframe = getActiveIframe();
      try { iframe?.contentWindow?.__FLUSH_SAVES__?.(); } catch (_) {}
    }
  });

  // Callbacks invoked by player.html iframe
  window.__PS_OMNI_PLAYER_READY__ = function () {
    el.stageDot.classList.remove('booting');
    el.stageDot.classList.add('live');
    syncAspectUI();
    refreshSaveSlotLabels();
  };

  window.__PS_OMNI_SWITCH_CORE__ = function (newCore) {
    if (!activeSession || newCore === 'auto') return;
    showToast(`Switching to ${getConsoleById(newCore).name}…`);
    launchEmulatorSession({ ...activeSession, core: newCore });
  };

  window.__PS_OMNI_SET_VIDEO_MODE__ = function (mode) {
    const prevMode = activeSession ? activeSession.smoothMode : null;
    localStorage.setItem('my_arcade_smooth', mode);
    if (el.emuDisplaySwitch) el.emuDisplaySwitch.value = mode;
    if (el.fsVideoSelect) el.fsVideoSelect.value = mode;
    const lbl = el.emuDisplaySwitch ? el.emuDisplaySwitch.options[el.emuDisplaySwitch.selectedIndex].text : mode;
    if (!activeSession) {
      showToast(`Video Mode set to ${lbl}`);
      return;
    }
    const needsCoreResSwitch = prevMode === 'dolphin3x' || mode === 'dolphin3x';
    activeSession.smoothMode = mode;
    const iframe = getActiveIframe();
    if (!needsCoreResSwitch && iframe && iframe.contentWindow && iframe.contentWindow.__SET_VIDEO_MODE__) {
      // Instant 1-frame live switch between Dolphin 2x HD and Realism 2x HD (zero reboot!)
      iframe.contentWindow.__SET_VIDEO_MODE__(mode);
      showToast(`Live Video Mode: ${lbl}`);
      return;
    }
    showToast(`Applying ${lbl}…`);
    launchEmulatorSession({ ...activeSession, smoothMode: mode });
  };

  window.__PS_OMNI_HOTKEY__ = function (action) {
    if (action === 'save') quickSaveActiveSlot();
    else if (action === 'load') quickLoadActiveSlot();
    else if (action === 'escape' && isStageFullscreen) exitStageFullscreen();
  };

  window.__PS_OMNI_PAD_STATUS__ = function (label, activeNow) {
    if (el.fsPadBtn) {
      if (label) {
        el.fsPadBtn.textContent = `🎮 ${label}`;
        el.fsPadBtn.style.borderColor = activeNow ? '#73d18b' : 'rgba(115, 209, 139, 0.5)';
        el.fsPadBtn.style.color = '#d7fbe1';
      } else {
        el.fsPadBtn.textContent = '🎮 Pad';
        el.fsPadBtn.style.borderColor = '';
        el.fsPadBtn.style.color = '';
      }
    }
    if (el.specInput) {
      el.specInput.textContent = label ? `${label.toUpperCase()} + KEYBOARD` : 'KEYBOARD / GAMEPAD';
    }
  };

  /* Wire Player Bay, Stage Bar, Fullscreen HUD & Sidebar Events */
  [el.stageSlotSelect, el.fsSlotSelect].forEach((sel) => {
    if (!sel) return;
    sel.addEventListener('change', () => {
      selectedSlot = Number(sel.value) || 1;
      if (el.stageSlotSelect) el.stageSlotSelect.value = String(selectedSlot);
      if (el.fsSlotSelect) el.fsSlotSelect.value = String(selectedSlot);
    });
  });

  if (el.stageSaveBtn) el.stageSaveBtn.addEventListener('click', quickSaveActiveSlot);
  if (el.fsSaveBtn) el.fsSaveBtn.addEventListener('click', quickSaveActiveSlot);
  if (el.stageLoadBtn) el.stageLoadBtn.addEventListener('click', quickLoadActiveSlot);
  if (el.fsLoadBtn) el.fsLoadBtn.addEventListener('click', quickLoadActiveSlot);

  if (el.stageResumeFsBtn) el.stageResumeFsBtn.addEventListener('click', enterStageFullscreen);
  if (el.fsMenuToggle && el.fsHud) {
    el.fsMenuToggle.addEventListener('click', () => {
      const open = el.fsHud.classList.toggle('menu-open');
      el.fsMenuToggle.setAttribute('aria-expanded', String(open));
      el.fsMenuToggle.textContent = open ? '✕ Close' : '☰ Menu';
    });
  }
  if (el.fsExitBtn) {
    el.fsExitBtn.addEventListener('click', () => {
      if (el.fsHud) el.fsHud.classList.remove('menu-open');
      if (el.fsMenuToggle) { el.fsMenuToggle.setAttribute('aria-expanded', 'false'); el.fsMenuToggle.textContent = '☰ Menu'; }
      exitStageFullscreen();
    });
  }
  if (el.stageStopBtn) el.stageStopBtn.addEventListener('click', stopEmulatorSession);
  if (el.fsAspectBtn) el.fsAspectBtn.addEventListener('click', cycleAspectRatio);

  // Built-In Instant Arcade Touch Controls (iPhone, iPad & Android)
  if (el.arcadeTouchPad) {
    el.arcadeTouchPad.querySelectorAll('.touch-key[data-key]').forEach((btn) => {
      const code = btn.dataset.key;
      const key = code === 'Space' ? ' ' : code;
      const press = (e) => {
        e.preventDefault();
        btn.classList.add('active');
        try { btn.setPointerCapture(e.pointerId); } catch (_) {}
        window.dispatchEvent(new KeyboardEvent('keydown', { key, code, bubbles: true }));
      };
      const release = (e) => {
        if (e) e.preventDefault();
        if (!btn.classList.contains('active')) return;
        btn.classList.remove('active');
        window.dispatchEvent(new KeyboardEvent('keyup', { key, code, bubbles: true }));
      };
      btn.addEventListener('pointerdown', press);
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('lostpointercapture', release);
    });
  }

  if (el.sidebarAspectSelect) {
    el.sidebarAspectSelect.value = selectedAspect;
    el.sidebarAspectSelect.addEventListener('change', () => {
      setAspectRatio(el.sidebarAspectSelect.value, true);
    });
  }

  if (el.fsNativeBtn) {
    el.fsNativeBtn.addEventListener('click', () => {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (el.playerStage.requestFullscreen) {
          el.playerStage.requestFullscreen().catch(() => {});
        } else if (el.playerStage.webkitRequestFullscreen) {
          el.playerStage.webkitRequestFullscreen();
        }
      } catch (_) {}
    });
  }

  document.addEventListener('fullscreenchange', () => {
    const iframe = getActiveIframe();
    if (iframe && iframe.contentWindow && iframe.contentWindow.__ON_STAGE_RESIZE__) {
      try {
        iframe.contentWindow.__ON_STAGE_RESIZE__(Boolean(document.fullscreenElement || isStageFullscreen));
      } catch (_) {}
    }
  });

  if (el.fsKeysBtn && el.fsKeysBar) {
    el.fsKeysBtn.addEventListener('click', () => el.fsKeysBar.classList.toggle('open'));
  }

  if (el.fsPadBtn) {
    el.fsPadBtn.addEventListener('click', () => {
      const iframe = getActiveIframe();
      let found = '';
      if (iframe) {
        iframe.focus();
        try {
          if (iframe.contentWindow && iframe.contentWindow.__WAKE_GAMEPADS__) {
            found = iframe.contentWindow.__WAKE_GAMEPADS__() || '';
          }
        } catch (_) {}
      }
      showToast(
        found
          ? `${found} controller active and driving Player 1!`
          : 'Press any button on your Xbox / PS4 / PS3 / Steam Deck controller to activate!'
      );
    });
  }

  // Save-Safe Cache Reset (preserves PS4ArcadeSavesDB & PS4ArcadeLibraryDB!)
  if (el.stageResetBtn) {
    el.stageResetBtn.addEventListener('click', async () => {
      if (activeSession && !confirm('Reset browser cache & reload My Arcade? Your saved games and 3 save slots are preserved.')) {
        return;
      }
      try {
        if (activeSession) {
          const iframe = getActiveIframe();
          if (iframe && iframe.contentWindow && iframe.contentWindow.__FLUSH_SAVES__) {
            iframe.contentWindow.__FLUSH_SAVES__();
          }
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        showToast('Cache cleared safely (saves preserved) — reloading…');
        setTimeout(() => window.location.reload(), 350);
      } catch (_) {
        window.location.reload();
      }
    });
  }

  {
    const savedSmooth = localStorage.getItem('my_arcade_smooth');
    const validModes = ['dolphin', 'dolphin3x', 'realism'];
    const initialMode = savedSmooth && validModes.includes(savedSmooth) ? savedSmooth : 'dolphin';
    if (el.emuDisplaySwitch) {
      el.emuDisplaySwitch.value = initialMode;
      el.emuDisplaySwitch.addEventListener('change', () => window.__PS_OMNI_SET_VIDEO_MODE__(el.emuDisplaySwitch.value));
    }
    if (el.fsVideoSelect) {
      el.fsVideoSelect.value = initialMode;
      el.fsVideoSelect.addEventListener('change', () => window.__PS_OMNI_SET_VIDEO_MODE__(el.fsVideoSelect.value));
    }
  }

  if (el.emuCoreSwitch) {
    el.emuCoreSwitch.addEventListener('change', () => {
      const val = el.emuCoreSwitch.value;
      if (activeSession && val !== 'auto') {
        window.__PS_OMNI_SWITCH_CORE__(val);
      }
    });
  }

  if (el.sidebarPrimaryBtn) {
    el.sidebarPrimaryBtn.addEventListener('click', () => {
      if (activeSession) {
        enterStageFullscreen();
      } else {
        const chosen = el.emuCoreSwitch && el.emuCoreSwitch.value !== 'auto' ? el.emuCoreSwitch.value : null;
        triggerInstantPicker(chosen);
      }
    });
  }

  if (el.baySelectBtn) {
    el.baySelectBtn.addEventListener('click', () => {
      const chosen = el.emuCoreSwitch && el.emuCoreSwitch.value !== 'auto'
        ? el.emuCoreSwitch.value
        : null;
      triggerInstantPicker(chosen);
    });
  }

  /* Apple TV Settings Drawer, Theme Toggle, Live Clock & Spatial Box Navigation */
  if (el.tvSettingsDrawerBtn && el.tvSettingsDrawer) {
    el.tvSettingsDrawerBtn.addEventListener('click', () => {
      const hidden = el.tvSettingsDrawer.classList.toggle('hidden');
      el.tvSettingsDrawerBtn.setAttribute('aria-expanded', String(!hidden));
    });
  }

  function applyTvTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-tv-theme', t);
    localStorage.setItem('my_arcade_tv_theme', t);
    if (el.tvThemeToggle) {
      el.tvThemeToggle.textContent = t === 'dark' ? '☀️' : '🌙';
      el.tvThemeToggle.title = t === 'dark' ? 'Switch to Apple TV Light' : 'Switch to Apple TV Dark';
    }
  }
  applyTvTheme(localStorage.getItem('my_arcade_tv_theme') || 'dark');
  if (el.tvThemeToggle) {
    el.tvThemeToggle.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-tv-theme');
      applyTvTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  function updateTvClock() {
    if (!el.tvClock) return;
    const now = new Date();
    el.tvClock.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  updateTvClock();
  setInterval(updateTvClock, 15000);

  // Spatial Arrow-Key navigation across Apple TV boxes (tvOS focus feel)
  function moveTvBoxFocus(dir) {
    const activeView = document.querySelector('.view.active');
    if (!activeView) return;
    const boxes = Array.from(activeView.querySelectorAll('[data-tv-focusable="1"]'))
      .filter((n) => n.offsetParent !== null);
    if (!boxes.length) return;
    const cur = document.activeElement;
    if (!boxes.includes(cur)) {
      boxes[0].focus();
      boxes[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    const cr = cur.getBoundingClientRect();
    const cx = cr.left + cr.width / 2;
    const cy = cr.top + cr.height / 2;
    let best = null;
    let bestScore = Infinity;
    for (const b of boxes) {
      if (b === cur) continue;
      const br = b.getBoundingClientRect();
      const bx = br.left + br.width / 2;
      const by = br.top + br.height / 2;
      const dx = bx - cx;
      const dy = by - cy;
      if (dir === 'right' && dx <= 12) continue;
      if (dir === 'left' && dx >= -12) continue;
      if (dir === 'down' && dy <= 12) continue;
      if (dir === 'up' && dy >= -12) continue;
      const primary = (dir === 'left' || dir === 'right') ? Math.abs(dx) : Math.abs(dy);
      const secondary = (dir === 'left' || dir === 'right') ? Math.abs(dy) : Math.abs(dx);
      const score = primary + secondary * 2.6;
      if (score < bestScore) {
        bestScore = score;
        best = b;
      }
    }
    if (best) {
      best.focus();
      best.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  window.addEventListener('keydown', (e) => {
    if (activeSession || !el.launcherModal.classList.contains('hidden') || !el.arcadeOverlay.classList.contains('hidden')) return;
    if (document.activeElement && ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    const map = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };
    if (map[e.key]) {
      e.preventDefault();
      moveTvBoxFocus(map[e.key]);
    }
  });

  if (el.stageLoadRomBtn) {
    el.stageLoadRomBtn.addEventListener('click', () => {
      const chosen = el.emuCoreSwitch && el.emuCoreSwitch.value !== 'auto' ? el.emuCoreSwitch.value : null;
      triggerInstantPicker(chosen);
    });
  }

  if (el.bayDemoBtn) {
    el.bayDemoBtn.addEventListener('click', () => {
      launchArcadeGame(window.PSOmniArcade.GAMES[0].id);
    });
  }

  if (el.emuSaveLibBtn) {
    el.emuSaveLibBtn.addEventListener('click', async () => {
      if (!activeSession || !activeSession.romBlob) return;
      try {
        await dbPut({
          id: `${activeSession.core}_${activeSession.fileName}`,
          name: activeSession.name,
          fileName: activeSession.fileName,
          core: activeSession.core,
          size: activeSession.romBlob.size || 0,
          romBlob: activeSession.romBlob,
          biosBlob: activeSession.biosBlob || null,
          biosName: activeSession.biosName || null,
          addedAt: Date.now(),
        });
        renderLibrary();
        showToast(`Pinned "${activeSession.name}" to Saved Games!`);
      } catch (_) {
        showToast('Game is too large for browser local storage — still playable directly!');
      }
    });
  }

  if (el.emuBiosBtn && el.emuBiosInput) {
    el.emuBiosBtn.addEventListener('click', () => {
      el.emuBiosInput.value = '';
      el.emuBiosInput.click();
    });
    el.emuBiosInput.addEventListener('change', (e) => {
      const biosFile = e.target.files && e.target.files[0];
      if (!biosFile || !activeSession) return;
      showToast(`Loaded BIOS "${biosFile.name}" — rebooting game…`);
      launchEmulatorSession({ ...activeSession, biosBlob: biosFile, biosName: biosFile.name });
    });
  }

  /* Advanced Launcher Modal */
  function openLauncherModal(defaultCore = 'psx', checkSave = false, preloadedFile = null) {
    selectedRomFile = preloadedFile;
    selectedBiosFile = null;
    el.romFileInput.value = '';
    el.biosFileInput.value = '';
    el.biosFileLabel.textContent = 'Optional: Select BIOS file';
    el.saveToLibraryCheck.checked = checkSave;

    let chosenCore = defaultCore;
    if (preloadedFile) {
      const detected = detectCoreFromFilename(preloadedFile.name);
      if (detected) chosenCore = detected;
      el.romFileLabel.textContent = preloadedFile.name;
      el.romFileMeta.textContent = `${formatBytes(preloadedFile.size)} · Ready to play`;
      el.launchGameBtn.disabled = false;
    } else {
      el.romFileLabel.textContent = 'Click to choose a game file or drag it here';
      el.romFileMeta.textContent = 'Runs locally in browser memory — never uploaded';
      el.launchGameBtn.disabled = true;
    }

    el.coreSelect.value = chosenCore;
    if (el.launcherCtrlSelect && window.PS4ArcadeControllers) {
      el.launcherCtrlSelect.value = window.PS4ArcadeControllers.getActiveProfileId();
    }
    const c = getConsoleById(chosenCore);
    el.launcherEyebrow.textContent = `${c.maker.toUpperCase()} · ${c.short}`;
    el.launcherTitle.textContent = `Launch ${c.name}`;
    updateCoreHint();
    el.launcherModal.classList.remove('hidden');
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('hidden');
  }

  document.querySelectorAll('[data-close-modal]').forEach((node) => {
    node.addEventListener('click', () => closeModal(node.dataset.closeModal));
  });

  el.coreSelect.addEventListener('change', () => {
    const c = getConsoleById(el.coreSelect.value);
    el.launcherEyebrow.textContent = `${c.maker.toUpperCase()} · ${c.short}`;
    el.launcherTitle.textContent = `Launch ${c.name}`;
    updateCoreHint();
  });

  el.romFileInput.addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const detected = await detectCoreAsync(file);
    if (detected === 'wii_gc') {
      closeModal('launcher-modal');
      switchTab('controllers');
      showToast('GameCube / Wii discs run on GameCube Online (WebGPU) — link opened in Controllers & Help');
      return;
    }
    selectedRomFile = file;
    el.romFileLabel.textContent = file.name;
    el.romFileMeta.textContent = `${formatBytes(file.size)} · Ready to play`;
    el.launchGameBtn.disabled = false;

    if (detected) {
      el.coreSelect.value = detected;
      const c = getConsoleById(detected);
      el.launcherEyebrow.textContent = `${c.maker.toUpperCase()} · ${c.short}`;
      el.launcherTitle.textContent = `Launch ${c.name}`;
      updateCoreHint();
    }
  });

  el.biosFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    selectedBiosFile = file || null;
    el.biosFileLabel.textContent = file ? `BIOS: ${file.name}` : 'Optional: Select BIOS file';
  });

  el.launchGameBtn.addEventListener('click', async () => {
    if (!selectedRomFile) return;
    const core = el.coreSelect.value;
    const cleanName = selectedRomFile.name.replace(/\.[^/.]+$/, '');

    if (el.launcherCtrlSelect && window.PS4ArcadeControllers) {
      window.PS4ArcadeControllers.setActiveProfileId(el.launcherCtrlSelect.value);
      syncControllerUI();
    }

    if (el.saveToLibraryCheck.checked) {
      try {
        await dbPut({
          id: `${core}_${selectedRomFile.name}`,
          name: cleanName,
          fileName: selectedRomFile.name,
          core,
          size: selectedRomFile.size,
          romBlob: selectedRomFile,
          biosBlob: selectedBiosFile || null,
          biosName: selectedBiosFile ? selectedBiosFile.name : null,
          addedAt: Date.now(),
        });
        renderLibrary();
      } catch (_) {
        showToast('Launching directly (file exceeds browser storage quota)');
      }
    }

    closeModal('launcher-modal');
    launchEmulatorSession({
      name: cleanName,
      fileName: selectedRomFile.name,
      core,
      romBlob: selectedRomFile,
      biosBlob: selectedBiosFile,
      biosName: selectedBiosFile ? selectedBiosFile.name : null,
    });
  });

  /* Built-In Arcade Overlay */
  function launchArcadeGame(id) {
    const meta = window.PSOmniArcade.GAMES.find((g) => g.id === id);
    if (!meta) return;
    activeArcadeId = id;
    el.arcadeGameTitle.textContent = meta.title;
    el.arcadeControlsHint.textContent = meta.controls;
    el.arcadeOverlay.classList.remove('hidden');
    window.PSOmniArcade.start(id, el.arcadeCanvas, (score, best) => {
      el.arcadeScorePill.textContent = `Score: ${score}`;
      el.arcadeBestPill.textContent = `Best: ${best}`;
    });
  }

  function exitArcade() {
    window.PSOmniArcade.stop();
    activeArcadeId = null;
    el.arcadeOverlay.classList.add('hidden');
    renderArcadeCards();
  }

  el.arcadeExitBtn.addEventListener('click', exitArcade);
  el.arcadeRestartBtn.addEventListener('click', () => activeArcadeId && launchArcadeGame(activeArcadeId));

  /* Instant 1-Step Launch */
  async function instantBootFile(file, forcedCore = null) {
    if (!file) return;
    const lower = (file.name || '').toLowerCase();
    const dot = lower.lastIndexOf('.');
    const ext = dot === -1 ? '' : lower.slice(dot);
    if (lower.endsWith('.cue') && file.size < 65536) {
      showToast('A .cue file is only a tiny track sheet — choose the .chd, .pbp, .iso, or a .zip containing both .bin + .cue!');
      return;
    }
    const autoDetected = await detectCoreAsync(file);
    if (autoDetected === 'wii_gc') {
      showToast('GameCube / Wii disc detected — opening GameCube Arcade (WebGPU)…');
      window.open('https://gamecubeonline.vercel.app/#play', '_blank', 'noopener,noreferrer');
      return;
    }
    const ambiguousExt = ['.iso', '.bin', '.img', '.chd', '.pbp', '.zip', '.7z', ''].includes(ext);
    const core = (forcedCore && ambiguousExt) ? forcedCore : (autoDetected || forcedCore || 'psx');
    if (file.size > 850 * 1024 * 1024) {
      showToast(`Large disc (${formatBytes(file.size)}) — compressed .cso/.chd works best for browser RAM!`);
    }
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    launchEmulatorSession({
      name: cleanName,
      fileName: file.name,
      core,
      romBlob: file,
      biosBlob: null,
    });
  }

  function triggerInstantPicker(forcedCore = null) {
    pendingInstantCore = forcedCore;
    el.instantFileInput.value = '';
    el.instantFileInput.click();
  }

  el.instantFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    const forced = pendingInstantCore;
    pendingInstantCore = null;
    if (file) instantBootFile(file, forced);
  });

  if (el.heroAdvancedLauncher) {
    el.heroAdvancedLauncher.addEventListener('click', () => openLauncherModal('psx'));
  }
  el.libraryAddBtn.addEventListener('click', () => openLauncherModal('psx', true));
  el.libraryClearBtn.addEventListener('click', async () => {
    const items = await dbGetAll();
    if (items.length && confirm(`Clear all ${items.length} pinned ROM(s)? Your save states and SRAM saves are kept safe.`)) {
      await dbClear();
      showToast('Pinned ROMs cleared (save states preserved)');
      renderLibrary();
    }
  });

  if (el.exportSavesBtn) {
    el.exportSavesBtn.addEventListener('click', async () => {
      try {
        const [saves, pspFiles] = await Promise.all([saveDbGetAll(), pspMemstickGetAll()]);
        const pspSaves = pspFiles.filter((f) => /\/PSP\/(SAVEDATA|PPSSPP_STATE)\//.test(f.path || ''));
        if (!saves.length && !pspSaves.length) {
          showToast('No save states or in-game saves found yet — save a game first!');
          return;
        }
        const payload = {
          app: 'My Arcade',
          version: 2,
          exportedAt: new Date().toISOString(),
          settings: {
            smoothMode: localStorage.getItem('my_arcade_smooth') || 'dolphin',
            aspectRatio: localStorage.getItem('my_arcade_aspect') || 'auto',
          },
          saves: saves.map((r) => ({
            key: r.key,
            core: r.core || '',
            fileName: r.fileName || '',
            slot: r.slot || null,
            updatedAt: r.updatedAt || Date.now(),
            bytesBase64: r.bytes ? bytesToBase64(r.bytes) : '',
          })),
          pspMemstick: pspSaves.map((f) => {
            const rawBytes = f.data instanceof Uint8Array ? f.data : (f.data?.bytes || null);
            return {
              path: f.path,
              mtime: f.data?.mtime || Date.now(),
              bytesBase64: rawBytes ? bytesToBase64(rawBytes) : '',
            };
          }).filter((x) => x.bytesBase64),
        };
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `my-arcade-saves-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        const totalExported = saves.length + payload.pspMemstick.length;
        showToast(`Exported ${totalExported} browser save file(s) to backup!`);
      } catch (err) {
        showToast(`Export failed: ${err.message || err}`);
      }
    });
  }

  if (el.importSavesBtn && el.importSavesInput) {
    el.importSavesBtn.addEventListener('click', () => {
      el.importSavesInput.value = '';
      el.importSavesInput.click();
    });
    el.importSavesInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || (!Array.isArray(parsed.saves) && !Array.isArray(parsed.pspMemstick))) {
          throw new Error('Invalid My Arcade save backup file');
        }
        let restored = 0;
        for (const item of (parsed.saves || [])) {
          if (!item.key || !item.bytesBase64) continue;
          await saveDbPut({
            key: item.key,
            core: item.core || '',
            fileName: item.fileName || '',
            slot: item.slot || null,
            updatedAt: item.updatedAt || Date.now(),
            bytes: base64ToBytes(item.bytesBase64),
          });
          restored++;
        }
        for (const pf of (parsed.pspMemstick || [])) {
          if (!pf.path || !pf.bytesBase64) continue;
          const bytes = base64ToBytes(pf.bytesBase64);
          await pspMemstickPut(pf.path, { bytes, mtime: pf.mtime || Date.now(), size: bytes.byteLength });
          restored++;
        }
        if (parsed.settings) {
          if (parsed.settings.smoothMode) localStorage.setItem('my_arcade_smooth', parsed.settings.smoothMode);
          if (parsed.settings.aspectRatio) setAspectRatio(parsed.settings.aspectRatio, false);
        }
        refreshStorageSummary();
        showToast(`Restored ${restored} browser save file(s) from backup!`);
      } catch (err) {
        showToast(`Import failed: ${err.message || err}`);
      }
    });
  }

  /* Drag & Drop — Global + Player Stage Highlight */
  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    el.dropOverlay.classList.remove('hidden');
    el.playerStage.classList.add('dragging');
  });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      el.dropOverlay.classList.add('hidden');
      el.playerStage.classList.remove('dragging');
    }
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    el.dropOverlay.classList.add('hidden');
    el.playerStage.classList.remove('dragging');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) instantBootFile(file, null);
  });

  el.consoleSearch.addEventListener('input', renderConsoles);
  el.categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.cat;
      el.categoryPills.forEach((p) => p.classList.toggle('active', p === pill));
      renderConsoles();
    });
  });

  /* Global Keyboard Shortcuts (F5 Save, F7 Load, Esc Collapse Fullscreen) */
  window.addEventListener('keydown', (e) => {
    if (e.key === 'F5' && activeSession) {
      e.preventDefault();
      quickSaveActiveSlot();
    } else if (e.key === 'F7' && activeSession) {
      e.preventDefault();
      quickLoadActiveSlot();
    } else if (e.key === 'Escape') {
      if (el.tvFolderOverlay && !el.tvFolderOverlay.classList.contains('hidden')) {
        closeGamesFolder();
      } else if (!el.launcherModal.classList.contains('hidden')) {
        closeModal('launcher-modal');
      } else if (!el.arcadeOverlay.classList.contains('hidden')) {
        exitArcade();
      } else if (isStageFullscreen) {
        exitStageFullscreen();
      }
    }
  });

  /* Controllers & WebGPU Check */
  const ctrlApi = window.PS4ArcadeControllers;
  let irX = 50, irY = 50, lastDetectedId = '';

  function syncControllerUI(activePad = null) {
    if (!ctrlApi) return;
    const selected = ctrlApi.getActiveProfileId();
    const effective = ctrlApi.resolveEffectiveType(activePad);
    const prof = ctrlApi.PROFILES[effective] || ctrlApi.PROFILES.ps4;

    el.ctrlProfilePills.forEach((p) => p.classList.toggle('active', p.dataset.ctrlProfile === selected));
    if (el.launcherCtrlSelect) el.launcherCtrlSelect.value = selected;
    if (el.simTypeBadge) el.simTypeBadge.textContent = prof.short;
    if (el.wiiMapHeading) el.wiiMapHeading.textContent = `${prof.label} Mapping`;
    if (el.ctrlProfileNote) el.ctrlProfileNote.textContent = prof.notes;
    if (el.wiiMapTable && prof.wiiMap) {
      el.wiiMapTable.innerHTML = prof.wiiMap.map(([f, t]) => `<div class="map-row"><strong>${f}</strong><span>→ ${t}</span></div>`).join('');
    }
  }

  el.ctrlProfilePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      if (!ctrlApi) return;
      ctrlApi.setActiveProfileId(pill.dataset.ctrlProfile);
      syncControllerUI();
      showToast(`Controller profile: ${pill.textContent}`);
    });
  });

  if (el.wiiIrBox) {
    el.wiiIrBox.addEventListener('mousemove', (e) => {
      const r = el.wiiIrBox.getBoundingClientRect();
      irX = Math.max(5, Math.min(95, ((e.clientX - r.left) / r.width) * 100));
      irY = Math.max(8, Math.min(92, ((e.clientY - r.top) / r.height) * 100));
      el.wiiIrCursor.style.left = `${irX}%`;
      el.wiiIrCursor.style.top = `${irY}%`;
    });
  }

  function updateTester(state) {
    const setInd = (k, on) => {
      const n = document.querySelector(`[data-wii-ind="${k}"]`);
      if (n) n.classList.toggle('lit', Boolean(on));
    };
    if (!state) {
      ['a', 'b', 'z', 'c', 'one', 'two', 'plus', 'minus', 'shake', 'dpad', 'stick'].forEach((k) => setInd(k, false));
      el.wiiShakeBanner.classList.add('hidden');
      return;
    }
    if (Math.abs(state.rx) > 0 || Math.abs(state.ry) > 0) {
      irX = Math.max(5, Math.min(95, irX + state.rx * 2.2));
      irY = Math.max(8, Math.min(92, irY + state.ry * 2.2));
      el.wiiIrCursor.style.left = `${irX}%`;
      el.wiiIrCursor.style.top = `${irY}%`;
    }
    const shake = state.east || state.r1;
    el.wiiShakeBanner.classList.toggle('hidden', !shake);
    setInd('a', state.south);
    setInd('b', state.r2);
    setInd('z', state.l2);
    setInd('c', state.l1);
    setInd('one', state.west);
    setInd('two', state.north);
    setInd('plus', state.start);
    setInd('minus', state.select);
    setInd('shake', shake);
    setInd('dpad', state.up || state.down || state.left || state.right);
    setInd('stick', Math.abs(state.lx) > 0 || Math.abs(state.ly) > 0);
  }

  let lastTvPadNavAt = 0;
  let lastTvPadConfirm = false;

  function pollGamepad() {
    // Pause parent polling while EmulatorJS iframe is live so DirectGamepad has uninterrupted access
    if (activeSession) {
      requestAnimationFrame(pollGamepad);
      return;
    }
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad =
      pads &&
      Array.from(pads).find((p) => {
        if (!p || !p.connected || !p.buttons || p.buttons.length < 8) return false;
        const id = (p.id || '').toLowerCase();
        return !(
          id.includes('touchpad') ||
          id.includes('motion') ||
          id.includes('sensor') ||
          id.includes('headset') ||
          id.includes('audio')
        );
      });
    if (pad) {
      const st = ctrlApi ? ctrlApi.readNormalizedState(pad) : null;
      const lbl = st && st.type === 'ps3' ? 'PS3' : st && st.type === 'ps4' ? 'PS4' : st && st.type === 'xbox' ? 'Xbox' : 'Pad';
      el.gamepadPill.classList.add('ready');
      el.gamepadText.textContent = `${lbl} Ready`;
      if (pad.id !== lastDetectedId) { lastDetectedId = pad.id; syncControllerUI(pad); }
      if (el.ctrlDetectedInfo && st) el.ctrlDetectedInfo.textContent = `Connected: ${pad.id} (${lbl} · ${st.mapping})`;
      const inCtrlView = document.getElementById('view-controllers').classList.contains('active');
      if (inCtrlView) {
        updateTester(st);
      } else if (st && el.launcherModal.classList.contains('hidden') && el.arcadeOverlay.classList.contains('hidden')) {
        const now = performance.now();
        if (now - lastTvPadNavAt > 190) {
          if (st.left || st.lx < -0.55) { moveTvBoxFocus('left'); lastTvPadNavAt = now; }
          else if (st.right || st.lx > 0.55) { moveTvBoxFocus('right'); lastTvPadNavAt = now; }
          else if (st.up || st.ly < -0.55) { moveTvBoxFocus('up'); lastTvPadNavAt = now; }
          else if (st.down || st.ly > 0.55) { moveTvBoxFocus('down'); lastTvPadNavAt = now; }
        }
        if (st.south && !lastTvPadConfirm) {
          const cur = document.activeElement;
          if (cur && cur.dataset && cur.dataset.tvFocusable === '1') cur.click();
        }
        lastTvPadConfirm = Boolean(st.south);
      }
    } else {
      el.gamepadPill.classList.remove('ready');
      el.gamepadText.textContent = 'No Pad';
      if (lastDetectedId) { lastDetectedId = ''; updateTester(null); }
      lastTvPadConfirm = false;
    }
    requestAnimationFrame(pollGamepad);
  }

  function updateSidebarStatusNote(webgpuReady = null) {
    if (!el.sidebarStatusNote) return;
    const sabMsg = window.crossOriginIsolated
      ? '<strong>PSP Multi-Thread Active</strong> (SharedArrayBuffer OK).'
      : '<strong>Standard Mode</strong> — refresh once if PSP requests SharedArrayBuffer.';
    const gpuMsg =
      webgpuReady === true
        ? ' Hardware GPU (WebGPU / WebGL2) is ready for GameCube Online.'
        : webgpuReady === false
          ? ' Touch & controller play ready; GameCube Online auto-selects the best renderer for this device.'
          : '';
    el.sidebarStatusNote.innerHTML = `${sabMsg}${gpuMsg}`;
  }

  function hasHardwareWebGL2() {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2', { powerPreference: 'high-performance' });
      if (!gl) return false;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const raw = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '') : String(gl.getParameter(gl.RENDERER) || '');
      gl.getExtension('WEBGL_lose_context')?.loseContext?.();
      return !/swiftshader|llvmpipe|softpipe|microsoft basic render/i.test(raw);
    } catch (_) {
      return false;
    }
  }

  async function checkWebGPU() {
    el.webgpuStatusBadge.classList.remove('ok', 'warn');
    el.webgpuStatusBadge.textContent = 'CHECKING…';
    try {
      let adapter = null;
      if (navigator.gpu) {
        adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
        if (!adapter) adapter = await navigator.gpu.requestAdapter();
      }
      if (adapter) {
        el.webgpuStatusBadge.classList.add('ok');
        el.webgpuStatusBadge.textContent = 'WEBGPU READY';
        el.webgpuStatusDesc.textContent = 'WebGPU hardware acceleration is active — GameCube Online runs at full HD speed.';
        el.linuxWebgpuFix.classList.add('hidden');
        updateSidebarStatusNote(true);
        return;
      }
      if (hasHardwareWebGL2()) {
        el.webgpuStatusBadge.classList.add('ok');
        el.webgpuStatusBadge.textContent = 'WEBGL2 GPU READY';
        el.webgpuStatusDesc.textContent = 'Hardware WebGL2 GPU acceleration is active — GameCube Online & My Arcade run at full speed on Linux, iOS, iPadOS & Android automatically.';
        el.linuxWebgpuFix.classList.add('hidden');
        updateSidebarStatusNote(true);
        return;
      }
      throw new Error('No hardware WebGPU or WebGL2 adapter detected');
    } catch (err) {
      el.webgpuStatusBadge.classList.add('warn');
      el.webgpuStatusBadge.textContent = 'SOFTWARE MODE';
      el.webgpuStatusDesc.textContent = `Hardware GPU unavailable (${err.message}); software fallback will still run automatically.`;
      el.linuxWebgpuFix.classList.add('hidden');
      updateSidebarStatusNote(false);
    }
  }

  if (el.recheckWebgpuBtn) el.recheckWebgpuBtn.addEventListener('click', checkWebGPU);

  /* Bootstrap */
  populateCoreSelect();
  syncControllerUI();
  renderPopular();
  renderConsoles();
  renderArcadeCards();
  renderLibrary();
  updateSidebarAndStageUI();
  syncAspectUI();
  requestPersistentStorage();

  if (window.crossOriginIsolated) {
    el.sabPill.classList.add('ready');
    el.sabText.textContent = 'Standalone PPSSPP OK';
  } else {
    el.sabText.textContent = 'Standard Mode';
  }
  updateSidebarStatusNote(null);
  checkWebGPU();
  pollGamepad();
})();
