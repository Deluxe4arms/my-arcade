/* ps4.arcade — Multi-Console Browser Emulator & Arcade */
(() => {
  'use strict';

  /* =========================================================
     1. SUPPORTED CONSOLES CATALOG (24 EmulatorJS Cores)
     ========================================================= */
  const CONSOLES = [
    {
      id: 'psx',
      name: 'PlayStation 1',
      short: 'PS1',
      maker: 'Sony',
      cat: 'playstation',
      icon: '🎮',
      color: 'linear-gradient(135deg, #00439c, #0070d1)',
      exts: ['.chd', '.pbp', '.bin', '.cue', '.iso', '.img', '.mdf'],
      biosHint: 'Optional PS1 BIOS (e.g. scph5501.bin) improves compatibility for some discs.',
      featured: true,
    },
    {
      id: 'psp',
      name: 'PlayStation Portable',
      short: 'PSP',
      maker: 'Sony',
      cat: 'playstation',
      icon: '🕹️',
      color: 'linear-gradient(135deg, #0b1e4a, #2472fc)',
      exts: ['.cso', '.iso', '.pbp'],
      biosHint: 'Uses PPSSPP WebAssembly core. Requires HTTPS (GitHub Pages) for multi-threading.',
      featured: true,
    },
    {
      id: 'wii',
      name: 'Nintendo Wii (WebGPU + Controller Fix)',
      short: 'WII',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '🎯',
      color: 'linear-gradient(135deg, #0096c7, #48cae4)',
      exts: ['.wbfs', '.rvz', '.iso', '.wad'],
      biosHint: 'Opens Wii / GC Hub with Live WebGPU Checker, Linux Chrome flag fix & Xbox/PS4/PS3 mapper.',
      featured: true,
      externalHubTab: 'wii-controllers',
    },
    {
      id: 'gamecube',
      name: 'Nintendo GameCube (WebGPU)',
      short: 'GC',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '🟣',
      color: 'linear-gradient(135deg, #5e35b1, #7e57c2)',
      exts: ['.gcm', '.rvz', '.ciso', '.iso'],
      biosHint: 'Opens Wii / GC Hub with Live WebGPU Checker & Linux Chrome flag fix.',
      featured: true,
      externalHubTab: 'wii-controllers',
    },
    {
      id: 'n64',
      name: 'Nintendo 64',
      short: 'N64',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '⭐',
      color: 'linear-gradient(135deg, #1b5e20, #2e7d32)',
      exts: ['.z64', '.n64', '.v64'],
      biosHint: 'No BIOS required. Analog stick and DualShock/Xbox controllers work great.',
      featured: true,
    },
    {
      id: 'nds',
      name: 'Nintendo DS',
      short: 'NDS',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '📱',
      color: 'linear-gradient(135deg, #283593, #5c6bc0)',
      exts: ['.nds'],
      biosHint: 'Touch screen works with mouse click or mobile touch.',
      featured: true,
    },
    {
      id: 'gba',
      name: 'Game Boy Advance',
      short: 'GBA',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '👾',
      color: 'linear-gradient(135deg, #4a148c, #7b1fa2)',
      exts: ['.gba'],
      biosHint: 'No BIOS required. Fast performance on all devices.',
      featured: true,
    },
    {
      id: 'snes',
      name: 'Super Nintendo',
      short: 'SNES',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '🍄',
      color: 'linear-gradient(135deg, #512da8, #7e57c2)',
      exts: ['.sfc', '.smc', '.fig', '.swc'],
      biosHint: 'No BIOS required.',
      featured: true,
    },
    {
      id: 'nes',
      name: 'Nintendo Entertainment System',
      short: 'NES',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '🎯',
      color: 'linear-gradient(135deg, #b71c1c, #e53935)',
      exts: ['.nes', '.fds', '.unif'],
      biosHint: 'No BIOS required for standard .nes files.',
    },
    {
      id: 'gb',
      name: 'Game Boy / Color',
      short: 'GB / GBC',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '🔋',
      color: 'linear-gradient(135deg, #00695c, #26a69a)',
      exts: ['.gbc', '.gb'],
      biosHint: 'Supports both classic Game Boy and Game Boy Color cartridges.',
    },
    {
      id: 'vb',
      name: 'Virtual Boy',
      short: 'VB',
      maker: 'Nintendo',
      cat: 'nintendo',
      icon: '🥽',
      color: 'linear-gradient(135deg, #880e4f, #d81b60)',
      exts: ['.vb', '.vboy'],
      biosHint: 'No BIOS required.',
    },
    {
      id: 'segaMD',
      name: 'Sega Genesis / Mega Drive',
      short: 'GENESIS',
      maker: 'Sega',
      cat: 'sega',
      icon: '💨',
      color: 'linear-gradient(135deg, #0d47a1, #1976d2)',
      exts: ['.md', '.gen', '.smd'],
      biosHint: 'No BIOS required.',
      featured: true,
    },
    {
      id: 'segaSaturn',
      name: 'Sega Saturn',
      short: 'SATURN',
      maker: 'Sega',
      cat: 'sega',
      icon: '🪐',
      color: 'linear-gradient(135deg, #1a237e, #3949ab)',
      exts: ['.chd', '.cue', '.iso', '.bin'],
      biosHint: 'Recommended to load a Sega Saturn BIOS file for best compatibility.',
    },
    {
      id: 'segaCD',
      name: 'Sega CD',
      short: 'SEGA CD',
      maker: 'Sega',
      cat: 'sega',
      icon: '💿',
      color: 'linear-gradient(135deg, #004d40, #00897b)',
      exts: ['.chd', '.cue', '.iso', '.bin'],
      biosHint: 'Sega CD BIOS is typically required to boot discs.',
    },
    {
      id: 'sega32x',
      name: 'Sega 32X',
      short: '32X',
      maker: 'Sega',
      cat: 'sega',
      icon: '⚡',
      color: 'linear-gradient(135deg, #263238, #455a64)',
      exts: ['.32x'],
      biosHint: 'No BIOS required.',
    },
    {
      id: 'segaMS',
      name: 'Sega Master System',
      short: 'SMS',
      maker: 'Sega',
      cat: 'sega',
      icon: '📺',
      color: 'linear-gradient(135deg, #1565c0, #42a5f5)',
      exts: ['.sms'],
      biosHint: 'No BIOS required.',
    },
    {
      id: 'segaGG',
      name: 'Sega Game Gear',
      short: 'GG',
      maker: 'Sega',
      cat: 'sega',
      icon: '🎛️',
      color: 'linear-gradient(135deg, #37474f, #607d8b)',
      exts: ['.gg'],
      biosHint: 'No BIOS required.',
    },
    {
      id: 'arcade',
      name: 'Arcade (FinalBurn Neo)',
      short: 'ARCADE',
      maker: 'Arcade',
      cat: 'arcade',
      icon: '🕹️',
      color: 'linear-gradient(135deg, #e65100, #fb8c00)',
      exts: ['.zip'],
      biosHint: 'Supports Neo Geo, CPS1/2/3 & classic arcade ZIP ROMsets.',
      featured: true,
    },
    {
      id: 'mame2003',
      name: 'MAME 2003',
      short: 'MAME',
      maker: 'Arcade',
      cat: 'arcade',
      icon: '👾',
      color: 'linear-gradient(135deg, #bf360c, #ff7043)',
      exts: ['.zip'],
      biosHint: 'Classic MAME 0.78 arcade ROMsets (.zip).',
    },
    {
      id: 'pce',
      name: 'PC Engine / TurboGrafx-16',
      short: 'PCE',
      maker: 'NEC',
      cat: 'retro',
      icon: '🚀',
      color: 'linear-gradient(135deg, #311b92, #673ab7)',
      exts: ['.pce', '.sgx'],
      biosHint: 'No BIOS required for HuCard (.pce) games.',
    },
    {
      id: 'atari2600',
      name: 'Atari 2600',
      short: '2600',
      maker: 'Atari',
      cat: 'retro',
      icon: '🛸',
      color: 'linear-gradient(135deg, #4e342e, #8d6e63)',
      exts: ['.a26'],
      biosHint: 'No BIOS required.',
    },
    {
      id: 'atari7800',
      name: 'Atari 7800',
      short: '7800',
      maker: 'Atari',
      cat: 'retro',
      icon: '☄️',
      color: 'linear-gradient(135deg, #3e2723, #6d4c41)',
      exts: ['.a78'],
      biosHint: 'No BIOS required.',
    },
    {
      id: 'lynx',
      name: 'Atari Lynx',
      short: 'LYNX',
      maker: 'Atari',
      cat: 'retro',
      icon: '🐱',
      color: 'linear-gradient(135deg, #212121, #616161)',
      exts: ['.lnx'],
      biosHint: 'Optional lynxboot.img BIOS.',
    },
    {
      id: 'jaguar',
      name: 'Atari Jaguar',
      short: 'JAGUAR',
      maker: 'Atari',
      cat: 'retro',
      icon: '🐆',
      color: 'linear-gradient(135deg, #8e0000, #c62828)',
      exts: ['.j64', '.jag'],
      biosHint: 'No BIOS required.',
    },
    {
      id: 'ngp',
      name: 'Neo Geo Pocket / Color',
      short: 'NGP',
      maker: 'SNK',
      cat: 'retro',
      icon: '💎',
      color: 'linear-gradient(135deg, #006064, #00acc1)',
      exts: ['.ngp', '.ngc'],
      biosHint: 'No BIOS required.',
    },
    {
      id: 'ws',
      name: 'WonderSwan / Color',
      short: 'WS',
      maker: 'Bandai',
      cat: 'retro',
      icon: '🦢',
      color: 'linear-gradient(135deg, #01579b, #039be5)',
      exts: ['.ws', '.wsc'],
      biosHint: 'No BIOS required.',
    },
  ];

  // Unambiguous extension -> core mapping
  const EXT_MAP = {
    '.cso': 'psp',
    '.pbp': 'psx',
    '.chd': 'psx',
    '.iso': 'psx',
    '.cue': 'psx',
    '.img': 'psx',
    '.z64': 'n64',
    '.n64': 'n64',
    '.v64': 'n64',
    '.nds': 'nds',
    '.gba': 'gba',
    '.gbc': 'gb',
    '.gb': 'gb',
    '.sfc': 'snes',
    '.smc': 'snes',
    '.nes': 'nes',
    '.fds': 'nes',
    '.vb': 'vb',
    '.md': 'segaMD',
    '.gen': 'segaMD',
    '.smd': 'segaMD',
    '.32x': 'sega32x',
    '.sms': 'segaMS',
    '.gg': 'segaGG',
    '.zip': 'arcade',
    '.pce': 'pce',
    '.a26': 'atari2600',
    '.a78': 'atari7800',
    '.lnx': 'lynx',
    '.j64': 'jaguar',
    '.jag': 'jaguar',
    '.ngp': 'ngp',
    '.ngc': 'ngp',
    '.ws': 'ws',
    '.wsc': 'ws',
  };

  /* =========================================================
     2. SUBTLE PS4-STYLE WEB AUDIO UI SOUNDS
     ========================================================= */
  let soundEnabled = true;
  let audioCtx = null;

  function playBeep(freq = 520, duration = 0.055, vol = 0.04) {
    if (!soundEnabled) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, audioCtx.currentTime + duration);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // Ignore autoplay errors
    }
  }

  /* =========================================================
     3. LOCAL INDEXEDDB LIBRARY (PRIVATE BROWSER STORAGE)
     ========================================================= */
  const DB_NAME = 'PS4ArcadeLibraryDB';
  const STORE_NAME = 'games';

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGetAll() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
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

  /* =========================================================
     4. DOM REFERENCES & STATE
     ========================================================= */
  const el = {
    tabs: document.querySelectorAll('.tab-btn'),
    views: document.querySelectorAll('.view'),
    homeRibbon: document.getElementById('home-ribbon'),
    consoleGrid: document.getElementById('console-grid'),
    consoleSearch: document.getElementById('console-search'),
    categoryPills: document.querySelectorAll('#category-pills .pill'),
    consoleCountBadge: document.getElementById('console-count-badge'),
    arcadeGrid: document.getElementById('arcade-grid'),
    libraryGrid: document.getElementById('library-grid'),
    libraryCountBadge: document.getElementById('library-count-badge'),
    dropOverlay: document.getElementById('drop-overlay'),
    heroDropzone: document.getElementById('hero-dropzone'),
    heroOpenLauncher: document.getElementById('hero-open-launcher'),
    libraryAddBtn: document.getElementById('library-add-btn'),
    libraryClearBtn: document.getElementById('library-clear-btn'),
    soundToggle: document.getElementById('sound-toggle'),
    clock: document.getElementById('clock'),
    sabPill: document.getElementById('sab-pill'),
    sabText: document.getElementById('sab-text'),
    gamepadPill: document.getElementById('gamepad-pill'),
    gamepadText: document.getElementById('gamepad-text'),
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
    webgpuStatusTitle: document.getElementById('webgpu-status-title'),
    webgpuStatusDesc: document.getElementById('webgpu-status-desc'),
    linuxWebgpuFix: document.getElementById('linux-webgpu-fix'),
    recheckWebgpuBtn: document.getElementById('recheck-webgpu-btn'),
    copyFlagsBtn: document.getElementById('copy-flags-btn'),
    storeCanvas: document.getElementById('store-canvas'),
    store3dShell: document.getElementById('store-3d-shell'),
    store3dMount: document.getElementById('store-3d-mount'),
    storeMinimap: document.getElementById('store-minimap'),
    storeCrosshair: document.getElementById('store-crosshair'),
    storeFloatingPrompt: document.getElementById('store-floating-prompt'),
    storeCamBtn: document.getElementById('store-cam-btn'),
    storeLockBtn: document.getElementById('store-lock-btn'),
    storeFsBtn: document.getElementById('store-fs-btn'),
    storeNearbyBadge: document.getElementById('store-nearby-badge'),
    storeEnterBtn: document.getElementById('store-enter-btn'),
    emulatorOverlay: document.getElementById('emulator-overlay'),
    emuCoreBadge: document.getElementById('emu-core-badge'),
    emuGameTitle: document.getElementById('emu-game-title'),
    emuStage: document.getElementById('emu-stage'),
    emuFullscreenBtn: document.getElementById('emu-fullscreen-btn'),
    emuExitBtn: document.getElementById('emu-exit-btn'),
    arcadeOverlay: document.getElementById('arcade-overlay'),
    arcadeGameTitle: document.getElementById('arcade-game-title'),
    arcadeScorePill: document.getElementById('arcade-score-pill'),
    arcadeBestPill: document.getElementById('arcade-best-pill'),
    arcadeCanvas: document.getElementById('arcade-canvas'),
    arcadeControlsHint: document.getElementById('arcade-controls-hint'),
    arcadeRestartBtn: document.getElementById('arcade-restart-btn'),
    arcadeExitBtn: document.getElementById('arcade-exit-btn'),
    toast: document.getElementById('toast'),
  };

  let activeCategory = 'all';
  let selectedRomFile = null;
  let selectedBiosFile = null;
  let activeBlobUrls = [];
  let activeArcadeId = null;
  let focusedTileIndex = 0;
  let toastTimer = null;

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 3200);
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    let i = 0;
    let n = bytes;
    while (n >= 1024 && i < units.length - 1) {
      n /= 1024;
      i++;
    }
    return `${n.toFixed(i >= 2 ? 1 : 0)} ${units[i]}`;
  }

  function getConsoleById(id) {
    return CONSOLES.find((c) => c.id === id) || CONSOLES[0];
  }

  function isWiiOrGameCubeFile(filename) {
    const lower = (filename || '').toLowerCase();
    return ['.wbfs', '.rvz', '.gcm', '.ciso', '.wad'].some((ext) => lower.endsWith(ext));
  }

  function detectCoreFromFilename(filename) {
    const lower = filename.toLowerCase();
    const dot = lower.lastIndexOf('.');
    if (dot === -1) return null;
    const ext = lower.slice(dot);
    return EXT_MAP[ext] || null;
  }

  /* =========================================================
     5. NAVIGATION & VIEWS
     ========================================================= */
  function switchTab(tabId) {
    playBeep(480, 0.045, 0.03);
    el.tabs.forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    el.views.forEach((view) => {
      view.classList.toggle('active', view.id === `view-${tabId}`);
    });
    if (tabId === 'library') renderLibrary();
    if (tabId === 'arcade') renderArcadeCards();
  }

  el.tabs.forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
  });

  /* =========================================================
     6. RENDERING: HOME RIBBON, CONSOLES, ARCADE, LIBRARY
     ========================================================= */
  function renderHomeRibbon() {
    const tiles = [
      {
        tag: 'LOAD ANY GAME',
        icon: '💿',
        title: 'Load ROM / ISO',
        sub: '24+ systems supported',
        bg: 'linear-gradient(145deg, #0070d1, #003b95)',
        onClick: () => openLauncherModal('psx'),
      },
      ...window.PSOmniArcade.GAMES.map((g) => ({
        tag: 'PLAY NOW',
        icon: g.icon,
        title: g.title,
        sub: g.tag,
        bg: g.gradient,
        onClick: () => launchArcadeGame(g.id),
      })),
      ...CONSOLES.filter((c) => c.featured).map((c) => ({
        tag: c.maker,
        icon: c.icon,
        title: c.name,
        sub: c.exts.slice(0, 3).join(' '),
        bg: c.color,
        onClick: () => (c.externalHubTab ? switchTab(c.externalHubTab) : openLauncherModal(c.id)),
      })),
    ];

    el.homeRibbon.innerHTML = '';
    tiles.forEach((t, idx) => {
      const btn = document.createElement('button');
      btn.className = 'xmb-tile' + (idx === focusedTileIndex ? ' focused' : '');
      btn.style.background = t.bg;
      btn.innerHTML = `
        <span class="tile-tag">${t.tag}</span>
        <div class="tile-art">${t.icon}</div>
        <div>
          <div class="tile-title">${t.title}</div>
          <div class="tile-sub">${t.sub}</div>
        </div>
      `;
      btn.addEventListener('mouseenter', () => {
        setFocusedTile(idx, false);
      });
      btn.addEventListener('click', () => {
        playBeep(660, 0.07, 0.045);
        t.onClick();
      });
      el.homeRibbon.appendChild(btn);
    });
  }

  function setFocusedTile(index, scrollIntoView = true) {
    const tiles = el.homeRibbon.querySelectorAll('.xmb-tile');
    if (!tiles.length) return;
    focusedTileIndex = Math.max(0, Math.min(tiles.length - 1, index));
    tiles.forEach((t, i) => t.classList.toggle('focused', i === focusedTileIndex));
    if (scrollIntoView) {
      tiles[focusedTileIndex].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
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
      el.consoleGrid.innerHTML = `<div class="empty-state"><h3>No matching consoles</h3><p>Try searching for PS1, PSP, N64, GBA, SNES, Sega, or Arcade.</p></div>`;
      return;
    }

    list.forEach((c) => {
      const card = document.createElement('div');
      card.className = 'console-card';
      card.tabIndex = 0;
      card.innerHTML = `
        <div class="console-card-top">
          <div class="console-icon" style="background:${c.color}">${c.icon}</div>
          <span class="badge">${c.short}</span>
        </div>
        <div>
          <div class="console-maker">${c.maker}</div>
          <h3>${c.name}</h3>
          <div class="console-exts">${c.exts.join(' · ')}</div>
        </div>
        <div class="console-note">${c.biosHint}</div>
      `;
      const open = () => {
        playBeep(620, 0.06, 0.04);
        if (c.externalHubTab) {
          switchTab(c.externalHubTab);
        } else {
          openLauncherModal(c.id);
        }
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
      el.consoleGrid.appendChild(card);
    });
  }

  function renderArcadeCards() {
    el.arcadeGrid.innerHTML = '';
    window.PSOmniArcade.GAMES.forEach((g) => {
      const best = window.PSOmniArcade.getBest(g.id);
      const card = document.createElement('article');
      card.className = 'arcade-card';
      card.innerHTML = `
        <div class="arcade-banner" style="background:${g.gradient}">${g.icon}</div>
        <div class="arcade-body">
          <div class="arcade-meta-row">
            <span>${g.tag}</span>
            <span>Best Score: <strong>${best}</strong></span>
          </div>
          <h3>${g.title}</h3>
          <p>${g.desc}</p>
          <button class="btn btn-primary" data-play-arcade="${g.id}">
            <span class="btn-glyph">✕</span> Play Now
          </button>
        </div>
      `;
      card.querySelector('[data-play-arcade]').addEventListener('click', () => {
        playBeep(700, 0.07, 0.045);
        launchArcadeGame(g.id);
      });
      el.arcadeGrid.appendChild(card);
    });
  }

  async function renderLibrary() {
    try {
      const games = await dbGetAll();
      games.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
      el.libraryCountBadge.textContent = String(games.length);
      el.libraryGrid.innerHTML = '';

      if (!games.length) {
        el.libraryGrid.innerHTML = `
          <div class="empty-state">
            <h3>Your Local Library is Empty</h3>
            <p>When you load a ROM or ISO file, check "Save game to My Local Library" to keep it ready here for 1-click launching. Everything stays privately in your own browser.</p>
            <button class="btn btn-primary" id="empty-add-btn">+ Load &amp; Save a Game</button>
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
            <span class="player-badge" style="background:${c.color}">${c.short}</span>
            <span class="lib-meta">${formatBytes(item.size)}</span>
          </div>
          <h4>${item.name}</h4>
          <div class="lib-meta">${c.name}${item.biosBlob ? ' · Includes BIOS' : ''}</div>
          <div class="lib-actions">
            <button class="btn btn-primary btn-sm" data-launch-lib="${item.id}">✕ Play</button>
            <button class="btn btn-danger-ghost btn-sm" data-del-lib="${item.id}">Delete</button>
          </div>
        `;
        card.querySelector('[data-launch-lib]').addEventListener('click', () => {
          launchEmulatorSession({
            name: item.name,
            core: item.core,
            romBlob: item.romBlob,
            biosBlob: item.biosBlob || null,
          });
        });
        card.querySelector('[data-del-lib]').addEventListener('click', async () => {
          await dbDelete(item.id);
          showToast(`Removed "${item.name}" from local library`);
          renderLibrary();
        });
        el.libraryGrid.appendChild(card);
      });
    } catch (err) {
      console.error('Library error:', err);
    }
  }

  /* =========================================================
     7. LAUNCHER MODAL & EMULATORJS BOOT
     ========================================================= */
  function populateCoreSelect() {
    el.coreSelect.innerHTML = '';
    CONSOLES.filter((c) => !c.externalHubTab).forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.name} (${c.short}) — ${c.exts.join(', ')}`;
      el.coreSelect.appendChild(opt);
    });
  }

  function updateCoreHint() {
    const c = getConsoleById(el.coreSelect.value);
    el.coreHint.textContent = `${c.biosHint} Supported extensions: ${c.exts.join(', ')}`;
  }

  function openLauncherModal(defaultCore = 'psx', checkSave = false, preloadedFile = null) {
    selectedRomFile = preloadedFile;
    selectedBiosFile = null;
    el.romFileInput.value = '';
    el.biosFileInput.value = '';
    el.biosFileLabel.textContent = 'Optional: Select BIOS file (e.g. scph5501.bin)';
    el.saveToLibraryCheck.checked = checkSave;

    let chosenCore = defaultCore;
    if (preloadedFile) {
      const detected = detectCoreFromFilename(preloadedFile.name);
      if (detected) chosenCore = detected;
      el.romFileLabel.textContent = preloadedFile.name;
      el.romFileMeta.textContent = `${formatBytes(preloadedFile.size)} · Ready to launch locally`;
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
    el.launcherTitle.textContent = `Launch ${c.name} Game`;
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
    el.launcherTitle.textContent = `Launch ${c.name} Game`;
    updateCoreHint();
  });

  el.romFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (isWiiOrGameCubeFile(file.name)) {
      closeModal('launcher-modal');
      switchTab('wii-controllers');
      showToast('Wii / GameCube files require WebGPU Dolphin — check WebGPU status here!');
      return;
    }
    selectedRomFile = file;
    el.romFileLabel.textContent = file.name;
    el.romFileMeta.textContent = `${formatBytes(file.size)} · Ready to launch locally`;
    el.launchGameBtn.disabled = false;

    const detected = detectCoreFromFilename(file.name);
    if (detected) {
      el.coreSelect.value = detected;
      updateCoreHint();
      const c = getConsoleById(detected);
      el.launcherEyebrow.textContent = `${c.maker.toUpperCase()} · ${c.short}`;
      el.launcherTitle.textContent = `Launch ${c.name} Game`;
      showToast(`Auto-detected ${c.name} from file extension`);
    }
  });

  el.biosFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    selectedBiosFile = file || null;
    el.biosFileLabel.textContent = file
      ? `BIOS Selected: ${file.name} (${formatBytes(file.size)})`
      : 'Optional: Select BIOS file (e.g. scph5501.bin)';
  });

  el.launchGameBtn.addEventListener('click', async () => {
    if (!selectedRomFile) return;
    const core = el.coreSelect.value;
    const cleanName = selectedRomFile.name.replace(/\.[^/.]+$/, '');

    if (el.saveToLibraryCheck.checked) {
      try {
        await dbPut({
          id: `${Date.now()}_${selectedRomFile.name}`,
          name: cleanName,
          fileName: selectedRomFile.name,
          core,
          size: selectedRomFile.size,
          romBlob: selectedRomFile,
          biosBlob: selectedBiosFile || null,
          addedAt: Date.now(),
        });
        showToast(`Saved "${cleanName}" to My Local Library`);
        renderLibrary();
      } catch (err) {
        console.warn('Could not persist to IndexedDB:', err);
        showToast('Launching directly (file too large for browser storage quota)');
      }
    }

    if (el.launcherCtrlSelect && window.PS4ArcadeControllers) {
      window.PS4ArcadeControllers.setActiveProfileId(el.launcherCtrlSelect.value);
      syncControllerUI();
    }

    closeModal('launcher-modal');
    launchEmulatorSession({
      name: cleanName,
      core,
      romBlob: selectedRomFile,
      biosBlob: selectedBiosFile,
    });
  });

  function revokeActiveUrls() {
    activeBlobUrls.forEach((u) => URL.revokeObjectURL(u));
    activeBlobUrls = [];
  }

  function launchEmulatorSession({ name, core, romBlob, biosBlob }) {
    revokeActiveUrls();
    const c = getConsoleById(core);
    const gameUrl = URL.createObjectURL(romBlob);
    activeBlobUrls.push(gameUrl);

    let biosUrl = null;
    if (biosBlob) {
      biosUrl = URL.createObjectURL(biosBlob);
      activeBlobUrls.push(biosUrl);
    }

    const activeCtrl = window.PS4ArcadeControllers
      ? window.PS4ArcadeControllers.getActiveProfileId()
      : 'auto';
    const defaultControls = window.PS4ArcadeControllers
      ? window.PS4ArcadeControllers.buildEmulatorJSControls(activeCtrl)
      : null;

    window.__PS_OMNI_LAUNCH__ = {
      gameName: name,
      core,
      coreLabel: c.name,
      gameUrl,
      biosUrl,
      defaultControls,
    };

    el.emuCoreBadge.textContent = c.short;
    el.emuCoreBadge.style.background = c.color;
    el.emuGameTitle.textContent = name;
    el.emuStage.innerHTML = '';

    const iframe = document.createElement('iframe');
    iframe.src = './player.html';
    iframe.allow = 'fullscreen; gamepad; autoplay';
    iframe.title = `${name} — ${c.name} Emulator`;
    el.emuStage.appendChild(iframe);
    el.emulatorOverlay.classList.remove('hidden');
  }

  function exitEmulator() {
    el.emuStage.innerHTML = '';
    el.emulatorOverlay.classList.add('hidden');
    window.__PS_OMNI_LAUNCH__ = null;
    revokeActiveUrls();
  }

  el.emuExitBtn.addEventListener('click', exitEmulator);
  el.emuFullscreenBtn.addEventListener('click', () => {
    const target = el.emuStage;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  });

  /* =========================================================
     8. BUILT-IN ARCADE OVERLAY
     ========================================================= */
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
  el.arcadeRestartBtn.addEventListener('click', () => {
    if (activeArcadeId) launchArcadeGame(activeArcadeId);
  });

  /* =========================================================
     9. GLOBAL DRAG & DROP + QUICK BUTTONS
     ========================================================= */
  el.heroOpenLauncher.addEventListener('click', () => openLauncherModal('psx'));
  el.heroDropzone.addEventListener('click', () => openLauncherModal('psx'));
  el.heroDropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLauncherModal('psx');
    }
  });
  el.libraryAddBtn.addEventListener('click', () => openLauncherModal('psx', true));
  el.libraryClearBtn.addEventListener('click', async () => {
    const items = await dbGetAll();
    if (!items.length) return;
    if (confirm(`Delete all ${items.length} saved game(s) from your local browser library?`)) {
      await dbClear();
      showToast('Local library cleared');
      renderLibrary();
    }
  });

  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    el.dropOverlay.classList.remove('hidden');
  });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) el.dropOverlay.classList.add('hidden');
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    el.dropOverlay.classList.add('hidden');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) {
      if (isWiiOrGameCubeFile(file.name)) {
        switchTab('wii-controllers');
        showToast(`"${file.name}" is a Wii/GameCube disc — use the WebGPU player & check WebGPU status here`);
        return;
      }
      const detected = detectCoreFromFilename(file.name) || 'psx';
      openLauncherModal(detected, false, file);
      showToast(`Loaded "${file.name}" — confirm console and click Start Game`);
    }
  });

  /* =========================================================
     10. FILTERS, KEYBOARD & GAMEPAD MENU NAVIGATION
     ========================================================= */
  el.consoleSearch.addEventListener('input', renderConsoles);
  el.categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.cat;
      el.categoryPills.forEach((p) => p.classList.toggle('active', p === pill));
      renderConsoles();
    });
  });

  el.soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    el.soundToggle.textContent = soundEnabled ? '🔊' : '🔇';
    showToast(soundEnabled ? 'UI sounds enabled' : 'UI sounds muted');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!el.launcherModal.classList.contains('hidden')) closeModal('launcher-modal');
      else if (!el.arcadeOverlay.classList.contains('hidden')) exitArcade();
    }
  });

  /* =========================================================
     10B. WII & XBOX / PS4 / PS3 CONTROLLER HUB LOGIC
     ========================================================= */
  const ctrlApi = window.PS4ArcadeControllers;
  let irX = 50;
  let irY = 50;

  function syncControllerUI(activePad = null) {
    if (!ctrlApi) return;
    const selected = ctrlApi.getActiveProfileId();
    const effective = ctrlApi.resolveEffectiveType(activePad);
    const prof = ctrlApi.PROFILES[effective] || ctrlApi.PROFILES.ps4;

    el.ctrlProfilePills.forEach((p) => {
      p.classList.toggle('active', p.dataset.ctrlProfile === selected);
    });
    if (el.launcherCtrlSelect) el.launcherCtrlSelect.value = selected;
    if (el.simTypeBadge) el.simTypeBadge.textContent = prof.short;
    if (el.wiiMapHeading) el.wiiMapHeading.textContent = `${prof.label} → Wii Mapping`;
    if (el.ctrlProfileNote) el.ctrlProfileNote.textContent = prof.notes;

    if (el.wiiMapTable && prof.wiiMap) {
      el.wiiMapTable.innerHTML = prof.wiiMap
        .map(([from, to]) => `<div class="map-row"><strong>${from}</strong><span>→ ${to}</span></div>`)
        .join('');
    }
  }

  el.ctrlProfilePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      if (!ctrlApi) return;
      playBeep(520, 0.045, 0.03);
      ctrlApi.setActiveProfileId(pill.dataset.ctrlProfile);
      syncControllerUI();
      showToast(`Controller profile set to ${pill.textContent}`);
    });
  });

  if (el.wiiIrBox) {
    el.wiiIrBox.addEventListener('mousemove', (e) => {
      const rect = el.wiiIrBox.getBoundingClientRect();
      irX = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
      irY = Math.max(8, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
      if (el.wiiIrCursor) {
        el.wiiIrCursor.style.left = `${irX}%`;
        el.wiiIrCursor.style.top = `${irY}%`;
      }
    });
  }

  function updateWiiSimulator(state) {
    const setInd = (key, on) => {
      const node = document.querySelector(`[data-wii-ind="${key}"]`);
      if (node) node.classList.toggle('lit', Boolean(on));
    };

    if (!state) {
      ['a', 'b', 'z', 'c', 'one', 'two', 'plus', 'minus', 'home', 'shake', 'dpad', 'stick'].forEach((k) => setInd(k, false));
      if (el.wiiShakeBanner) el.wiiShakeBanner.classList.add('hidden');
      return;
    }

    if (Math.abs(state.rx) > 0 || Math.abs(state.ry) > 0) {
      irX = Math.max(4, Math.min(96, irX + state.rx * 2.2));
      irY = Math.max(8, Math.min(92, irY + state.ry * 2.2));
    }
    if (state.r3) {
      irX = 50;
      irY = 50;
    }
    if (el.wiiIrCursor) {
      el.wiiIrCursor.style.left = `${irX}%`;
      el.wiiIrCursor.style.top = `${irY}%`;
    }

    const shaking = state.east || state.r1;
    if (el.wiiShakeBanner) el.wiiShakeBanner.classList.toggle('hidden', !shaking);

    setInd('a', state.south);
    setInd('b', state.r2);
    setInd('z', state.l2);
    setInd('c', state.l1);
    setInd('one', state.west);
    setInd('two', state.north);
    setInd('plus', state.start);
    setInd('minus', state.select);
    setInd('home', state.home || state.r3);
    setInd('shake', shaking);
    setInd('dpad', state.up || state.down || state.left || state.right);
    setInd('stick', Math.abs(state.lx) > 0 || Math.abs(state.ly) > 0);
  }

  // Live Gamepad indicator + Xbox/PS4/PS3 normalization + Home ribbon D-Pad control
  let lastPadMove = 0;
  let lastDetectedId = '';
  function pollMenuGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && Array.from(pads).find(Boolean);
    if (pad) {
      const state = ctrlApi ? ctrlApi.readNormalizedState(pad) : null;
      const typeLabel =
        state && state.type === 'ps3'
          ? 'PS3'
          : state && state.type === 'ps4'
            ? 'PS4'
            : state && state.type === 'xbox'
              ? 'Xbox'
              : 'Pad';
      el.gamepadPill.classList.add('ready');
      el.gamepadText.textContent = `${typeLabel} Connected`;

      if (pad.id !== lastDetectedId) {
        lastDetectedId = pad.id;
        syncControllerUI(pad);
      }
      if (el.ctrlDetectedInfo && state) {
        el.ctrlDetectedInfo.textContent = `Connected: ${pad.id} (Mode: ${typeLabel} · Mapping: ${state.mapping})`;
      }

      const wiiViewActive = document.getElementById('view-wii-controllers').classList.contains('active');
      if (wiiViewActive) updateWiiSimulator(state);
    } else {
      el.gamepadPill.classList.remove('ready');
      el.gamepadText.textContent = 'No Controller';
      if (lastDetectedId) {
        lastDetectedId = '';
        updateWiiSimulator(null);
      }
    }
    requestAnimationFrame(pollMenuGamepad);
  }

  /* =========================================================
     11. PS4 ANIMATED WAVE BACKGROUND + STATUS INDICATORS
     ========================================================= */
  function initWaveBackground() {
    const canvas = document.getElementById('wave-bg');
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    function draw() {
      t += 0.008;
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#071949');
      grad.addColorStop(0.5, '#0f2f82');
      grad.addColorStop(1, '#051130');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let layer = 0; layer < 4; layer++) {
        ctx.beginPath();
        const baseY = h * (0.34 + layer * 0.14);
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.0028 + t * (1 + layer * 0.25) + layer * 1.4) * (36 + layer * 12) +
            Math.cos(x * 0.0014 - t * 0.8 + layer) * 24;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle =
          layer === 3
            ? 'rgba(249, 182, 18, 0.075)'
            : `rgba(${18 + layer * 14}, ${88 + layer * 24}, 220, ${0.07 + layer * 0.02})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  function updateClock() {
    const now = new Date();
    el.clock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function updateEngineStatus() {
    if (window.crossOriginIsolated) {
      el.sabPill.classList.add('ready');
      el.sabText.textContent = 'Multi-Thread Ready (PSP OK)';
    } else {
      el.sabPill.classList.remove('ready');
      el.sabText.textContent = 'Standard Mode (20+ Cores)';
    }
  }

  async function checkWebGPUStatus() {
    if (!el.webgpuStatusBadge) return;
    el.webgpuStatusBadge.classList.remove('ok', 'warn');
    el.webgpuStatusBadge.textContent = 'CHECKING WEBGPU…';
    try {
      if (!navigator.gpu) {
        throw new Error('navigator.gpu is unavailable in this browser');
      }
      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) {
        throw new Error('No WebGPU GPU adapter found (blocked or disabled on Linux)');
      }
      el.webgpuStatusBadge.classList.add('ok');
      el.webgpuStatusBadge.textContent = 'WEBGPU READY';
      el.webgpuStatusTitle.textContent = 'WebGPU Hardware Acceleration Active';
      el.webgpuStatusDesc.textContent =
        'Your browser exposes a WebGPU adapter! Experimental WebGPU Wii / GameCube play can run (note: compatibility is still experimental and large discs require plenty of RAM).';
      if (el.linuxWebgpuFix) el.linuxWebgpuFix.classList.add('hidden');
    } catch (err) {
      el.webgpuStatusBadge.classList.add('warn');
      el.webgpuStatusBadge.textContent = 'WEBGPU DISABLED / BLOCKED';
      el.webgpuStatusTitle.textContent = 'WebGPU Not Active — Wii & GameCube Cannot Boot Yet';
      el.webgpuStatusDesc.textContent = `Detected issue: ${err.message}. On Linux / Steam Deck Chrome/Chromium, enable the 3 flags below and relaunch Chrome.`;
      if (el.linuxWebgpuFix) el.linuxWebgpuFix.classList.remove('hidden');
    }
  }

  if (el.recheckWebgpuBtn) {
    el.recheckWebgpuBtn.addEventListener('click', () => {
      checkWebGPUStatus();
      showToast('Re-checked browser WebGPU status');
    });
  }

  if (el.copyFlagsBtn) {
    el.copyFlagsBtn.addEventListener('click', async () => {
      const text = [
        'chrome://flags/#enable-unsafe-webgpu -> Enabled',
        'chrome://flags/#enable-vulkan -> Enabled',
        'chrome://flags/#ignore-gpu-blocklist -> Enabled',
      ].join('\n');
      try {
        await navigator.clipboard.writeText(text);
        showToast('Copied Chrome Linux WebGPU flags to clipboard!');
      } catch (_) {
        showToast('Open chrome://flags and enable unsafe-webgpu, vulkan & ignore-gpu-blocklist');
      }
    });
  }

  /* =========================================================
     11C. INTERACTIVE WALKABLE BLOCKBUSTER STORE WIRING
     ========================================================= */
  function openConsoleCategory(cat) {
    activeCategory = cat;
    el.categoryPills.forEach((p) => p.classList.toggle('active', p.dataset.cat === cat));
    renderConsoles();
    switchTab('consoles');
  }

  function handleStoreEnter(station) {
    if (!station || !station.action) return;
    playBeep(680, 0.07, 0.045);
    const act = station.action;
    if (act.type === 'launcher') {
      openLauncherModal(act.core || 'psx');
    } else if (act.type === 'consoles') {
      openConsoleCategory(act.cat || 'all');
    } else if (act.type === 'tab') {
      switchTab(act.tab);
    }
  }

  function onStoreStatusChange(station) {
    if (!el.storeNearbyBadge || !el.storeEnterBtn) return;
    if (station) {
      el.storeNearbyBadge.textContent = `${station.icon} Looking at ${station.label}`;
      el.storeNearbyBadge.classList.add('active');
      el.storeEnterBtn.disabled = false;
      el.storeEnterBtn.textContent = `Enter: ${station.actionLabel}`;
      if (el.storeFloatingPrompt) {
        el.storeFloatingPrompt.textContent = `${station.icon} PRESS E / CLICK — ${station.actionLabel.toUpperCase()}`;
        el.storeFloatingPrompt.classList.remove('hidden');
      }
    } else {
      el.storeNearbyBadge.textContent = 'WASD / Arrows / Drag to Look · Click Any 3D Shelf';
      el.storeNearbyBadge.classList.remove('active');
      el.storeEnterBtn.disabled = true;
      el.storeEnterBtn.textContent = 'Enter Aisle';
      if (el.storeFloatingPrompt) {
        el.storeFloatingPrompt.classList.add('hidden');
      }
    }
  }

  let activeStoreEngine = null;
  const loaded3D =
    window.PS4BlockbusterStore3D &&
    el.store3dMount &&
    window.PS4BlockbusterStore3D.init(el.store3dMount, el.storeMinimap, {
      onEnterStation: handleStoreEnter,
      onStatusChange: onStoreStatusChange,
    });

  if (loaded3D) {
    activeStoreEngine = window.PS4BlockbusterStore3D;
  } else if (window.PS4BlockbusterStore && el.storeCanvas) {
    // Graceful fallback to 2D walkable store if WebGL/Three.js CDN unavailable
    el.storeCanvas.classList.remove('hidden');
    if (el.store3dMount) el.store3dMount.classList.add('hidden');
    if (el.storeCrosshair) el.storeCrosshair.classList.add('hidden');
    if (el.storeMinimap) el.storeMinimap.classList.add('hidden');
    if (el.store3dShell) el.store3dShell.classList.remove('store-3d-wrap');
    window.PS4BlockbusterStore.init(el.storeCanvas, {
      onEnterStation: handleStoreEnter,
      onStatusChange: onStoreStatusChange,
    });
    activeStoreEngine = window.PS4BlockbusterStore;
  }

  if (activeStoreEngine) {
    if (el.storeEnterBtn) {
      el.storeEnterBtn.addEventListener('click', () => activeStoreEngine.triggerNearby());
    }
    if (el.storeFloatingPrompt) {
      el.storeFloatingPrompt.addEventListener('click', () => activeStoreEngine.triggerNearby());
    }
    if (el.storeCamBtn && activeStoreEngine.toggleViewMode) {
      el.storeCamBtn.addEventListener('click', () => {
        const mode = activeStoreEngine.toggleViewMode();
        el.storeCamBtn.textContent = mode === 'overview' ? '👁️ 1st-Person Walk' : '🎥 3D Overview';
        if (el.storeCrosshair) el.storeCrosshair.classList.toggle('hidden', mode === 'overview');
      });
    }
    if (el.storeLockBtn && activeStoreEngine.requestPointerLock) {
      el.storeLockBtn.addEventListener('click', () => {
        activeStoreEngine.requestPointerLock();
        showToast('FPS Mouse Look active — move mouse to look, ESC to unlock');
      });
    }
    if (el.storeFsBtn && el.store3dShell) {
      el.storeFsBtn.addEventListener('click', () => {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else if (el.store3dShell.requestFullscreen) {
          el.store3dShell.requestFullscreen().catch(() => {});
        }
      });
      document.addEventListener('fullscreenchange', () => {
        if (activeStoreEngine.handleResize) setTimeout(() => activeStoreEngine.handleResize(), 80);
      });
    }

    document.querySelectorAll('[data-walk-station]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playBeep(480, 0.04, 0.03);
        if (el.storeCamBtn) el.storeCamBtn.textContent = '🎥 3D Overview';
        if (el.storeCrosshair) el.storeCrosshair.classList.remove('hidden');
        activeStoreEngine.walkToStation(btn.dataset.walkStation);
      });
    });
  }

  /* =========================================================
     12. BOOTSTRAP
     ========================================================= */
  populateCoreSelect();
  syncControllerUI();
  renderHomeRibbon();
  renderConsoles();
  renderArcadeCards();
  renderLibrary();
  updateClock();
  setInterval(updateClock, 15000);
  updateEngineStatus();
  checkWebGPUStatus();
  initWaveBackground();
  pollMenuGamepad();
})();
