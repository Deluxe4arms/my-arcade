/* My Arcade — Clean, Fast Multi-Console Browser Emulator */
(() => {
  'use strict';

  const CONSOLES = [
    { id: 'psx', name: 'PlayStation 1', short: 'PS1', maker: 'Sony', cat: 'playstation', icon: '🎮', color: '#0050b8', exts: ['.chd', '.pbp', '.bin', '.cue', '.iso', '.img'], biosHint: 'Optional PS1 BIOS improves compatibility.', popular: true },
    { id: 'mednafen_psx_hw', name: 'PlayStation 1 HD (Beetle 4x)', short: 'PS1-HD', maker: 'Sony', cat: 'playstation', icon: '💎', color: '#00388c', exts: ['.chd', '.pbp', '.cue', '.iso'], biosHint: 'True 2x/4x internal 3D resolution for PS1 (requires PS1 BIOS like scph5501.bin).' },
    { id: 'psp', name: 'PlayStation Portable', short: 'PSP', maker: 'Sony', cat: 'playstation', icon: '🕹️', color: '#1b5fd1', exts: ['.cso', '.iso', '.pbp'], biosHint: 'PPSSPP WebAssembly core (multi-threaded on HTTPS).', popular: true },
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
    '.cso': 'psp', '.pbp': 'psx', '.chd': 'psx', '.iso': 'psx', '.cue': 'psx', '.img': 'psx',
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

  /* DOM References */
  const el = {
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
    heroDropzone: document.getElementById('hero-dropzone'),
    heroOpenLauncher: document.getElementById('hero-open-launcher'),
    heroAdvancedLauncher: document.getElementById('hero-advanced-launcher'),
    instantFileInput: document.getElementById('instant-file-input'),
    libraryAddBtn: document.getElementById('library-add-btn'),
    libraryClearBtn: document.getElementById('library-clear-btn'),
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
    webgpuStatusDesc: document.getElementById('webgpu-status-desc'),
    linuxWebgpuFix: document.getElementById('linux-webgpu-fix'),
    recheckWebgpuBtn: document.getElementById('recheck-webgpu-btn'),
    emulatorOverlay: document.getElementById('emulator-overlay'),
    emuCoreBadge: document.getElementById('emu-core-badge'),
    emuDisplaySwitch: document.getElementById('emu-display-switch'),
    emuCoreSwitch: document.getElementById('emu-core-switch'),
    emuSaveStateBtn: document.getElementById('emu-save-state-btn'),
    emuLoadStateBtn: document.getElementById('emu-load-state-btn'),
    emuSaveLibBtn: document.getElementById('emu-save-lib-btn'),
    emuBiosBtn: document.getElementById('emu-bios-btn'),
    emuBiosInput: document.getElementById('emu-bios-input'),
    emuWakePadBtn: document.getElementById('emu-wake-pad-btn'),
    emuKeysBtn: document.getElementById('emu-keys-btn'),
    emuKeysDrawer: document.getElementById('emu-keys-drawer'),
    emuRestartBtn: document.getElementById('emu-restart-btn'),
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
  let pendingInstantCore = null;
  let activeSession = null;
  let selectedRomFile = null;
  let selectedBiosFile = null;
  let activeBlobUrls = [];
  let activeArcadeId = null;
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
    let i = 0, n = bytes;
    while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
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
    const lower = (filename || '').toLowerCase();
    const dot = lower.lastIndexOf('.');
    const ext = dot === -1 ? '' : lower.slice(dot);
    // Quick filename hint for PSP ISOs before binary inspection
    if (ext === '.iso' && (lower.includes('psp') || lower.includes('portable'))) {
      return 'psp';
    }
    return EXT_MAP[ext] || null;
  }

  /**
   * Inspects the first 64 KB of disc images (.iso, .bin, .cso, .img, .pbp) to accurately
   * distinguish PSP UMD ISOs ("PSP GAME") from PS1 ("PLAYSTATION"), Sega Saturn, Sega CD, and Wii/GameCube!
   */
  async function detectCoreAsync(file) {
    if (!file) return 'psx';
    const lower = (file.name || '').toLowerCase();
    const dot = lower.lastIndexOf('.');
    const ext = dot === -1 ? '' : lower.slice(dot);

    if (isWiiOrGameCubeFile(lower)) return 'wii_gc';

    // Binary header check for ambiguous disc formats (.iso, .bin, .img, .cso, .pbp)
    if (['.iso', '.bin', '.img', '.cso', '.pbp', ''].includes(ext)) {
      try {
        const buf = await file.slice(0, 65536).arrayBuffer();
        const bytes = new Uint8Array(buf);

        // Wii (0x18 = 5D 1C 9E A3) or GameCube (0x1C = C2 33 9F 3D)
        if (bytes.length >= 32) {
          if (bytes[0x18] === 0x5d && bytes[0x19] === 0x1c && bytes[0x1a] === 0x9e && bytes[0x1b] === 0xa3) {
            return 'wii_gc';
          }
          if (bytes[0x1c] === 0xc2 && bytes[0x1d] === 0x33 && bytes[0x1e] === 0x9f && bytes[0x1f] === 0x3d) {
            return 'wii_gc';
          }
        }

        // CSO magic header ("CISO" = PSP compressed ISO)
        if (bytes.length >= 4 && bytes[0] === 0x43 && bytes[1] === 0x49 && bytes[2] === 0x53 && bytes[3] === 0x4f) {
          return 'psp';
        }

        // Decode ASCII slice to match standard disc system identifiers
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
        console.warn('[ps4.arcade] Header scan skipped:', err);
      }
    }

    return detectCoreFromFilename(file.name) || 'psx';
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

  el.tabs.forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
  });

  /* Rendering */
  function renderPopular() {
    el.popularGrid.innerHTML = '';
    CONSOLES.filter((c) => c.popular).forEach((c) => {
      const btn = document.createElement('button');
      btn.className = 'pop-card';
      btn.innerHTML = `
        <div class="pop-icon" style="background:${c.color}">${c.icon}</div>
        <div>
          <div class="pop-name">${c.name}</div>
          <div class="pop-ext">${c.exts.slice(0, 3).join(' ')}</div>
        </div>
      `;
      btn.addEventListener('click', () => triggerInstantPicker(c.id));
      el.popularGrid.appendChild(btn);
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
      el.consoleGrid.innerHTML = `<div class="empty-state"><h3>No matching consoles</h3><p>Try PS1, PSP, N64, GBA, SNES, Genesis, or Arcade.</p></div>`;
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
        <h3>${c.name}</h3>
        <div class="console-exts">${c.exts.join(' · ')}</div>
      `;
      card.addEventListener('click', () => triggerInstantPicker(c.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerInstantPicker(c.id); }
      });
      el.consoleGrid.appendChild(card);
    });
  }

  function buildArcadeCard(g) {
    const best = window.PSOmniArcade.getBest(g.id);
    const card = document.createElement('article');
    card.className = 'arcade-card';
    card.innerHTML = `
      <div class="arcade-banner" style="background:${g.gradient}">${g.icon}</div>
      <div class="arcade-body">
        <div class="arcade-meta-row">
          <span>${g.tag}</span>
          <span>Best: ${best}</span>
        </div>
        <h3>${g.title}</h3>
        <p>${g.desc}</p>
        <button class="btn btn-primary btn-sm" data-play-arcade="${g.id}">▶ Play</button>
      </div>
    `;
    card.querySelector('[data-play-arcade]').addEventListener('click', () => launchArcadeGame(g.id));
    return card;
  }

  function renderArcadeCards() {
    el.arcadeGrid.innerHTML = '';
    el.homeArcadeGrid.innerHTML = '';
    window.PSOmniArcade.GAMES.forEach((g) => {
      el.arcadeGrid.appendChild(buildArcadeCard(g));
      el.homeArcadeGrid.appendChild(buildArcadeCard(g));
    });
  }

  async function renderLibrary() {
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
              <span class="player-badge" style="background:${c.color}">${c.short}</span>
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
            <p>When launching a ROM or ISO, check "Save to Saved Games" to keep it ready here for 1-click launching.</p>
            <button class="btn btn-primary" id="empty-add-btn">+ Add a Game</button>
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

  /* Launcher Modal & EmulatorJS */
  function populateCoreSelect() {
    el.coreSelect.innerHTML = '';
    if (el.emuCoreSwitch) el.emuCoreSwitch.innerHTML = '';
    CONSOLES.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.name} (${c.short}) — ${c.exts.join(', ')}`;
      el.coreSelect.appendChild(opt);

      if (el.emuCoreSwitch) {
        const sopt = document.createElement('option');
        sopt.value = c.id;
        sopt.textContent = `Core: ${c.short} (${c.name})`;
        el.emuCoreSwitch.appendChild(sopt);
      }
    });
  }

  function updateCoreHint() {
    const c = getConsoleById(el.coreSelect.value);
    el.coreHint.textContent = `${c.biosHint} Extensions: ${c.exts.join(', ')}`;
  }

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
      showToast('Wii / GameCube files require WebGPU — check status in Controllers & Help');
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

  function revokeActiveUrls() {
    activeBlobUrls.forEach((u) => URL.revokeObjectURL(u));
    activeBlobUrls = [];
  }

  function launchEmulatorSession({ name, fileName, core, romBlob, biosBlob, biosName, smoothMode }) {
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

    // Pass File/Blob + full filename (with extension) + smooth WebGL shader mode
    window.__PS_OMNI_LAUNCH__ = {
      gameName: activeSession.name,
      fileName: activeSession.fileName,
      core: activeSession.core,
      coreLabel: c.name,
      romBlob: activeSession.romBlob,
      biosBlob: activeSession.biosBlob,
      biosName: activeSession.biosName,
      smoothMode: activeSession.smoothMode,
    };
    el.emuCoreBadge.textContent = c.short;
    el.emuCoreBadge.style.background = c.color;
    if (el.emuCoreSwitch) el.emuCoreSwitch.value = core;
    if (el.emuDisplaySwitch) el.emuDisplaySwitch.value = mode;
    el.emuGameTitle.textContent = name;
    el.emuStage.innerHTML = '';

    const iframe = document.createElement('iframe');
    iframe.src = './player.html?v=24';
    iframe.allow = 'fullscreen; gamepad; autoplay';
    iframe.title = `${name} — ${c.name}`;
    iframe.addEventListener('load', () => {
      try {
        iframe.focus();
        if (iframe.contentWindow) iframe.contentWindow.focus();
      } catch (_) {}
    });
    el.emuStage.appendChild(iframe);
    el.emulatorOverlay.classList.remove('hidden');
  }

  window.__PS_OMNI_SWITCH_CORE__ = function (newCore) {
    if (!activeSession) return;
    showToast(`Switching to ${getConsoleById(newCore).name}…`);
    launchEmulatorSession({ ...activeSession, core: newCore });
  };

  if (el.emuDisplaySwitch) {
    const savedSmooth = localStorage.getItem('my_arcade_smooth');
    if (savedSmooth) el.emuDisplaySwitch.value = savedSmooth;
    el.emuDisplaySwitch.addEventListener('change', () => {
      const mode = el.emuDisplaySwitch.value;
      localStorage.setItem('my_arcade_smooth', mode);
      if (!activeSession) return;
      showToast(`Applying ${el.emuDisplaySwitch.options[el.emuDisplaySwitch.selectedIndex].text}…`);
      launchEmulatorSession({ ...activeSession, smoothMode: mode });
    });
  }

  if (el.emuCoreSwitch) {
    el.emuCoreSwitch.addEventListener('change', () => {
      if (!activeSession) return;
      const newCore = el.emuCoreSwitch.value;
      window.__PS_OMNI_SWITCH_CORE__(newCore);
    });
  }

  // Live indicator when DirectGamepad inside player.html detects your Xbox/PS4/PS3/Steam Deck pad
  window.__PS_OMNI_PAD_STATUS__ = function (label, activeNow) {
    if (!el.emuWakePadBtn) return;
    if (label) {
      el.emuWakePadBtn.textContent = `🎮 ${label} ON`;
      el.emuWakePadBtn.style.borderColor = activeNow ? '#38e59c' : 'rgba(56, 229, 156, 0.55)';
      el.emuWakePadBtn.style.color = '#d8ffec';
    } else {
      el.emuWakePadBtn.textContent = '🎮 Wake Pad';
      el.emuWakePadBtn.style.borderColor = '';
      el.emuWakePadBtn.style.color = '';
    }
  };

  if (el.emuWakePadBtn) {
    el.emuWakePadBtn.addEventListener('click', () => {
      const iframe = el.emuStage.querySelector('iframe');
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
          : 'Press any button on your Xbox / PS4 / PS3 controller to activate!'
      );
    });
  }

  if (el.emuSaveStateBtn) {
    el.emuSaveStateBtn.addEventListener('click', async () => {
      const iframe = el.emuStage.querySelector('iframe');
      if (!iframe || !iframe.contentWindow || !iframe.contentWindow.__QUICK_SAVE_STATE__) {
        showToast('Game is still booting — try saving in a moment!');
        return;
      }
      try {
        const res = await iframe.contentWindow.__QUICK_SAVE_STATE__();
        showToast(`Saved state (${formatBytes(res.bytesLength)}) to browser storage!`);
      } catch (err) {
        showToast(err.message || 'Could not save state yet');
      }
    });
  }

  if (el.emuLoadStateBtn) {
    el.emuLoadStateBtn.addEventListener('click', async () => {
      const iframe = el.emuStage.querySelector('iframe');
      if (!iframe || !iframe.contentWindow || !iframe.contentWindow.__QUICK_LOAD_STATE__) {
        showToast('Game is still booting — try loading in a moment!');
        return;
      }
      try {
        const res = await iframe.contentWindow.__QUICK_LOAD_STATE__();
        showToast(`Loaded saved state (${formatBytes(res.bytesLength)})!`);
        if (iframe.contentWindow.__WAKE_GAMEPADS__) iframe.contentWindow.__WAKE_GAMEPADS__();
      } catch (err) {
        showToast(err.message || 'No saved state found for this game yet');
      }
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

  if (el.emuKeysBtn && el.emuKeysDrawer) {
    el.emuKeysBtn.addEventListener('click', () => {
      el.emuKeysDrawer.classList.toggle('hidden');
    });
  }

  if (el.emuRestartBtn) {
    el.emuRestartBtn.addEventListener('click', () => {
      if (!activeSession) return;
      showToast(`Restarting ${activeSession.name}…`);
      launchEmulatorSession({ ...activeSession });
    });
  }

  el.emuExitBtn.addEventListener('click', async () => {
    // Flush in-game SRAM / Memory Card saves to IndexedDB BEFORE unmounting the iframe!
    const iframe = el.emuStage.querySelector('iframe');
    if (iframe && iframe.contentWindow && iframe.contentWindow.__FLUSH_SAVES__) {
      iframe.contentWindow.__FLUSH_SAVES__();
      await new Promise((r) => setTimeout(r, 180));
    }
    el.emuStage.innerHTML = '';
    el.emulatorOverlay.classList.add('hidden');
    window.__PS_OMNI_LAUNCH__ = null;
    activeSession = null;
    revokeActiveUrls();
  });

  el.emuFullscreenBtn.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (el.emuStage.requestFullscreen) el.emuStage.requestFullscreen().catch(() => {});
  });

  /* Arcade Overlay */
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

  /* Instant 1-Step Launch (Pick or Drop -> Binary Header Auto-Detect -> Runs Immediately!) */
  async function instantBootFile(file, forcedCore = null) {
    if (!file) return;
    const lower = (file.name || '').toLowerCase();
    // Catch tiny .cue track sheets selected without their .bin data
    if (lower.endsWith('.cue') && file.size < 65536) {
      showToast('A .cue file is only a tiny track sheet — choose the .chd, .pbp, .iso, or a .zip containing both .bin + .cue!');
      return;
    }
    const detected = forcedCore || (await detectCoreAsync(file));
    if (detected === 'wii_gc') {
      switchTab('controllers');
      showToast('Wii / GameCube discs require WebGPU — see Controllers & Help');
      return;
    }
    const core = detected || 'psx';
    if (file.size > 850 * 1024 * 1024) {
      showToast(`Large disc (${formatBytes(file.size)}) — if browser RAM fills up, a compressed .cso/.chd works best!`);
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

  /* Global Drag & Drop + Quick Buttons */
  el.heroOpenLauncher.addEventListener('click', () => triggerInstantPicker(null));
  if (el.heroAdvancedLauncher) {
    el.heroAdvancedLauncher.addEventListener('click', () => openLauncherModal('psx'));
  }
  el.heroDropzone.addEventListener('click', () => triggerInstantPicker(null));
  el.heroDropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerInstantPicker(null); }
  });
  el.libraryAddBtn.addEventListener('click', () => openLauncherModal('psx', true));
  el.libraryClearBtn.addEventListener('click', async () => {
    const items = await dbGetAll();
    if (items.length && confirm(`Clear all ${items.length} saved game(s)?`)) {
      await dbClear();
      showToast('Saved games cleared');
      renderLibrary();
    }
  });

  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => { e.preventDefault(); dragDepth++; el.dropOverlay.classList.remove('hidden'); });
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

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!el.launcherModal.classList.contains('hidden')) closeModal('launcher-modal');
      else if (!el.arcadeOverlay.classList.contains('hidden')) exitArcade();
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
    // Pause parent polling while EmulatorJS iframe is active so iframe gets uninterrupted gamepad focus
    if (el.emulatorOverlay && !el.emulatorOverlay.classList.contains('hidden')) {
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
      el.gamepadText.textContent = 'No Controller';
      if (lastDetectedId) { lastDetectedId = ''; updateTester(null); }
    }
    requestAnimationFrame(pollGamepad);
  }

  async function checkWebGPU() {
    el.webgpuStatusBadge.classList.remove('ok', 'warn');
    el.webgpuStatusBadge.textContent = 'CHECKING…';
    try {
      if (!navigator.gpu) throw new Error('WebGPU API unavailable');
      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) throw new Error('No WebGPU adapter found (disabled on Linux by default)');
      el.webgpuStatusBadge.classList.add('ok');
      el.webgpuStatusBadge.textContent = 'WEBGPU READY';
      el.webgpuStatusDesc.textContent = 'WebGPU hardware acceleration is active — experimental browser Wii/GC can run.';
      el.linuxWebgpuFix.classList.add('hidden');
    } catch (err) {
      el.webgpuStatusBadge.classList.add('warn');
      el.webgpuStatusBadge.textContent = 'WEBGPU OFF';
      el.webgpuStatusDesc.textContent = `Wii/GameCube browser play requires WebGPU (${err.message}).`;
      el.linuxWebgpuFix.classList.remove('hidden');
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
  if (window.crossOriginIsolated) {
    el.sabPill.classList.add('ready');
    el.sabText.textContent = 'PSP Multi-Thread OK';
  } else {
    el.sabText.textContent = 'Standard Mode';
  }
  checkWebGPU();
  pollGamepad();
})();
