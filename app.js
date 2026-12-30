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
      const saves = await saveDbGetAll();
      if (el.storageSavesCount) {
        const totalSaveBytes = saves.reduce((sum, r) => sum + (r.bytes ? r.bytes.byteLength : 0), 0);
        el.storageSavesCount.textContent = `${saves.length} record${saves.length === 1 ? '' : 's'} (${formatBytes(totalSaveBytes)})`;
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

  /* Apple tvOS Vibrant Tile Palettes for Consoles */
  const TILE_GRADIENTS = [
    'linear-gradient(145deg, #1f2937 0%, #0b0f17 100%)',
    'linear-gradient(135deg, #38bdf8 0%, #0284c7 62%, #0369a1 100%)',
    'linear-gradient(135deg, #fbbf24 0%, #f97316 55%, #ea580c 100%)',
    'linear-gradient(135deg, #10b981 0%, #059669 55%, #047857 100%)',
    'linear-gradient(135deg, #22d3ee 0%, #0ea5e9 60%, #0284c7 100%)',
    'linear-gradient(135deg, #6366f1 0%, #4f46e5 55%, #3730a3 100%)',
    'linear-gradient(135deg, #f43f5e 0%, #e11d48 60%, #be123c 100%)',
    'linear-gradient(135deg, #a855f7 0%, #7c3aed 60%, #5b21b6 100%)',
    'linear-gradient(135deg, #14b8a6 0%, #0d9488 60%, #0f766e 100%)',
    'linear-gradient(180deg, #ffffff 0%, #eef2f7 100%)',
  ];

  function tileBgFor(c, idx) {
    return TILE_GRADIENTS[idx % TILE_GRADIENTS.length];
  }

  /* Rendering — Apple tvOS 5-Column Glossy Widescreen Tiles with Centered Numbered Captions */
  function renderPopular() {
    el.popularGrid.innerHTML = '';
    const popular = CONSOLES.filter((c) => c.popular);
    popular.forEach((c, idx) => {
      const bg = tileBgFor(c, idx);
      const isLight = bg.includes('#ffffff');
      const btn = document.createElement('button');
      btn.className = 'pop-card tvos-tile-btn';
      btn.type = 'button';
      btn.innerHTML = `
        <span class="tvos-tile${isLight ? ' tvos-tile-light' : ''}" style="background:${bg}">
          <span class="tvos-tile-icon">${c.icon}</span>
          <span class="tvos-tile-wordmark">${c.short}</span>
          <span class="tvos-tile-exts">${c.exts.slice(0, 3).join(' ')}</span>
        </span>
        <span class="tvos-tile-caption">${idx + 1}. ${c.name}</span>
      `;
      btn.addEventListener('click', () => triggerInstantPicker(c.id));
      el.popularGrid.appendChild(btn);
    });
    // Add 10th featured tile linking straight to GameCube Online (completes clean 5×2 grid!)
    const gcLink = document.createElement('a');
    gcLink.className = 'pop-card tvos-tile-btn';
    gcLink.href = 'https://gamecubeonline.vercel.app/#play';
    gcLink.target = '_blank';
    gcLink.rel = 'noopener noreferrer';
    gcLink.innerHTML = `
      <span class="tvos-tile tvos-tile-light" style="background:linear-gradient(180deg, #ffffff 0%, #eef2f7 100%)">
        <span class="tvos-tile-pill">DOLPHIN GPU</span>
        <span class="tvos-tile-wordmark">GameCube</span>
        <span class="tvos-tile-exts">.iso .rvz .gcm</span>
      </span>
      <span class="tvos-tile-caption">${popular.length + 1}. GameCube Online</span>
    `;
    el.popularGrid.appendChild(gcLink);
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
      el.consoleGrid.innerHTML = `<div class="empty-state"><h3>No matching consoles</h3><p>Try PS1, PSP, N64, GBA, SNES, Genesis, or Arcade.</p></div>`;
      return;
    }

    list.forEach((c, idx) => {
      const bg = tileBgFor(c, idx);
      const isLight = bg.includes('#ffffff');
      const card = document.createElement('div');
      card.className = 'console-card tvos-tile-btn';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.innerHTML = `
        <span class="tvos-tile${isLight ? ' tvos-tile-light' : ''}" style="background:${bg}">
          <span class="tvos-tile-icon">${c.icon}</span>
          <span class="tvos-tile-wordmark">${c.short}</span>
          <span class="tvos-tile-exts">${c.exts.slice(0, 3).join(' · ')}</span>
        </span>
        <span class="tvos-tile-caption">${idx + 1}. ${c.name}</span>
      `;
      card.addEventListener('click', () => triggerInstantPicker(c.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerInstantPicker(c.id); }
      });
      el.consoleGrid.appendChild(card);
    });
  }

  function buildArcadeCard(g, idx = 0) {
    const best = window.PSOmniArcade.getBest(g.id);
    const card = document.createElement('article');
    card.className = 'arcade-card tvos-arcade-wrap';
    card.innerHTML = `
      <button type="button" class="tvos-tile-btn" data-play-arcade="${g.id}">
        <span class="tvos-tile" style="background:${g.gradient}">
          <span class="tvos-tile-pill">${g.tag}</span>
          <span class="tvos-tile-icon">${g.icon}</span>
          <span class="tvos-tile-wordmark">${g.title}</span>
          <span class="tvos-tile-exts">Best: ${best} · Tap to Play</span>
        </span>
        <span class="tvos-tile-caption">${idx + 1}. ${g.title}</span>
      </button>
    `;
    card.querySelector('[data-play-arcade]').addEventListener('click', () => launchArcadeGame(g.id));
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

  async function renderLibrary() {
    refreshStorageSummary();
    try {
      const games = await dbGetAll();
      games.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
      el.libraryCountBadge.textContent = String(games.length);
      el.libraryGrid.innerHTML = '';
      el.homeSavedRow.innerHTML = '';

      if (games.length) {
        el.homeSavedWrap.classList.remove('hidden');
        games.slice(0, 4).forEach((item) => {
          const c = getConsoleById(item.core);
          const card = document.createElement('div');
          card.className = 'lib-card';
          card.innerHTML = `
            <div class="lib-card-head">
              <span class="player-badge" style="background:${c.color};color:#fff;">${c.short}</span>
              <span class="lib-meta">${formatBytes(item.size)}</span>
            </div>
            <h4>${item.name}</h4>
            <button class="btn btn-primary btn-sm">▶ Play</button>
          `;
          card.querySelector('button').addEventListener('click', () => {
            launchEmulatorSession({
              name: item.name,
              fileName: item.fileName || item.name,
              core: item.core,
              romBlob: item.romBlob,
              biosBlob: item.biosBlob || null,
              biosName: item.biosName || null,
            });
          });
          el.homeSavedRow.appendChild(card);
        });
      } else {
        el.homeSavedWrap.classList.add('hidden');
        el.libraryGrid.innerHTML = `
          <div class="empty-state">
            <h3>No Saved Games Yet</h3>
            <p>Pin a ROM from the Player Sidebar or check "Save to Saved Games" in Options for 1-click launching.</p>
            <button class="btn btn-primary btn-sm" id="empty-add-btn">＋ Add a Game</button>
          </div>
        `;
        const btn = document.getElementById('empty-add-btn');
        if (btn) btn.addEventListener('click', () => openLauncherModal('psx', true));
        return;
      }

      games.forEach((item) => {
        const c = getConsoleById(item.core);
        const card = document.createElement('div');
        card.className = 'lib-card';
        card.innerHTML = `
          <div class="lib-card-head">
            <span class="player-badge" style="background:${c.color};color:#fff;">${c.short}</span>
            <span class="lib-meta">${formatBytes(item.size)}</span>
          </div>
          <h4>${item.name}</h4>
          <div class="lib-meta">${c.name}${item.biosBlob ? ' · +BIOS' : ''}</div>
          <div class="lib-actions">
            <button class="btn btn-primary btn-sm" data-launch-lib="${item.id}">▶ Play</button>
            <button class="btn btn-danger-ghost btn-sm" data-del-lib="${item.id}">Delete</button>
          </div>
        `;
        card.querySelector('[data-launch-lib]').addEventListener('click', () => {
          launchEmulatorSession({
            name: item.name,
            fileName: item.fileName || item.name,
            core: item.core,
            romBlob: item.romBlob,
            biosBlob: item.biosBlob || null,
            biosName: item.biosName || null,
          });
        });
        card.querySelector('[data-del-lib]').addEventListener('click', async () => {
          await dbDelete(item.id);
          showToast(`Removed "${item.name}"`);
          renderLibrary();
        });
        el.libraryGrid.appendChild(card);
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
    if (iframe && iframe.contentWindow && iframe.contentWindow.__ON_STAGE_RESIZE__) {
      try { iframe.contentWindow.__ON_STAGE_RESIZE__(false); } catch (_) {}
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
    iframe.src = core === 'psp' ? './psp-player/index.html?v=42' : './player.html?v=42';
    iframe.allow = 'fullscreen; gamepad; autoplay; screen-wake-lock';
    iframe.title = `${name} — ${c.name}`;
    iframe.addEventListener('load', () => {
      try {
        iframe.focus();
        if (iframe.contentWindow) iframe.contentWindow.focus();
      } catch (_) {}
    });
    el.emuIframeHost.appendChild(iframe);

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
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (el.playerStage.requestFullscreen) el.playerStage.requestFullscreen().catch(() => {});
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
      const chosen = el.emuCoreSwitch && el.emuCoreSwitch.value !== 'auto' ? el.emuCoreSwitch.value : null;
      triggerInstantPicker(chosen);
    });
  }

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
    if (lower.endsWith('.cue') && file.size < 65536) {
      showToast('A .cue file is only a tiny track sheet — choose the .chd, .pbp, .iso, or a .zip containing both .bin + .cue!');
      return;
    }
    const detected = forcedCore || (await detectCoreAsync(file));
    if (detected === 'wii_gc') {
      switchTab('controllers');
      showToast('GameCube / Wii discs run on GameCube Online (WebGPU) — click Open GameCube Online!');
      return;
    }
    const core = detected || 'psx';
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
        const saves = await saveDbGetAll();
        if (!saves.length) {
          showToast('No save states or SRAM saves found yet — save a game first!');
          return;
        }
        const payload = {
          app: 'My Arcade',
          version: 1,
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
        showToast(`Exported ${saves.length} save record(s) to backup file!`);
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
        if (!parsed || !Array.isArray(parsed.saves)) {
          throw new Error('Invalid My Arcade save backup file');
        }
        let restored = 0;
        for (const item of parsed.saves) {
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
        if (parsed.settings) {
          if (parsed.settings.smoothMode) localStorage.setItem('my_arcade_smooth', parsed.settings.smoothMode);
          if (parsed.settings.aspectRatio) setAspectRatio(parsed.settings.aspectRatio, false);
        }
        refreshStorageSummary();
        showToast(`Restored ${restored} save record(s) from backup!`);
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
      if (!el.launcherModal.classList.contains('hidden')) {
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
      if (document.getElementById('view-controllers').classList.contains('active')) updateTester(st);
    } else {
      el.gamepadPill.classList.remove('ready');
      el.gamepadText.textContent = 'No Pad';
      if (lastDetectedId) { lastDetectedId = ''; updateTester(null); }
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
