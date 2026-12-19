/* ps4.arcade — True 3D First-Person Walkable Blockbuster Video & Game Store (Three.js) */
window.PS4BlockbusterStore3D = (() => {
  'use strict';

  // Store dimensions in meters (1 unit = 1 meter)
  const STORE_W = 24;
  const STORE_D = 20;
  const WALL_H = 4.4;
  const EYE_H = 1.62;

  // Interactive 3D stations matching the classic Blockbuster layout
  const STATIONS = [
    {
      id: 'playstation',
      label: 'AISLE 1 · PLAYSTATION',
      sub: 'PS1 & PSP Shelves',
      actionLabel: 'Browse PlayStation Aisle',
      headerText: 'PLAYSTATION · PS1 & PSP',
      headerBg: '#0b5ed7',
      casePalette: ['#00439c', '#0070d1', '#111827', '#1d4ed8', '#e5e7eb'],
      x: -5.2,
      z: -2.0,
      w: 1.15,
      d: 7.4,
      h: 1.95,
      icon: '🎮',
      action: { type: 'consoles', cat: 'playstation' },
      stand: { x: -3.4, z: -2.0, yaw: Math.PI / 2 },
    },
    {
      id: 'nintendo',
      label: 'AISLE 2 · NINTENDO',
      sub: 'N64, NDS, GBA, SNES, NES',
      actionLabel: 'Browse Nintendo Aisle',
      headerText: 'NINTENDO · N64 · NDS · GBA',
      headerBg: '#d92638',
      casePalette: ['#dc2626', '#f8fafc', '#2563eb', '#16a34a', '#facc15'],
      x: -0.6,
      z: -2.0,
      w: 1.15,
      d: 7.4,
      h: 1.95,
      icon: '🍄',
      action: { type: 'consoles', cat: 'nintendo' },
      stand: { x: 1.2, z: -2.0, yaw: Math.PI / 2 },
    },
    {
      id: 'sega-retro',
      label: 'AISLE 3 · SEGA & RETRO',
      sub: 'Genesis, Saturn, Atari, MAME',
      actionLabel: 'Browse Sega & Retro Aisle',
      headerText: 'SEGA · ATARI · RETRO VAULT',
      headerBg: '#1e40af',
      casePalette: ['#1d4ed8', '#0f172a', '#f59e0b', '#7c3aed', '#0ea5e9'],
      x: 4.0,
      z: -2.0,
      w: 1.15,
      d: 7.4,
      h: 1.95,
      icon: '💿',
      action: { type: 'consoles', cat: 'sega' },
      stand: { x: 5.8, z: -2.0, yaw: Math.PI / 2 },
    },
    {
      id: 'wii-kiosk',
      label: 'WII / GC DEMO KIOSK',
      sub: 'WebGPU & Xbox/PS4/PS3 Fix',
      actionLabel: 'Open Wii / GC & Controllers',
      headerText: 'WII / GAMECUBE · CONTROLLERS',
      headerBg: '#0096c7',
      casePalette: ['#f8fafc', '#e0f2fe', '#6d28d9', '#38bdf8', '#ffffff'],
      x: -2.8,
      z: -8.9,
      w: 5.6,
      d: 0.9,
      h: 2.25,
      icon: '🎯',
      action: { type: 'tab', tab: 'wii-controllers' },
      stand: { x: -2.8, z: -6.9, yaw: 0 },
    },
    {
      id: 'rental-bag',
      label: 'MY RENTAL BAG',
      sub: 'Saved Local Game Library',
      actionLabel: 'Open My Rental Bag',
      headerText: 'MY RENTAL BAG · SAVED GAMES',
      headerBg: '#f9b612',
      casePalette: ['#f9b612', '#1d4ed8', '#0ea5e9', '#ffffff', '#f59e0b'],
      x: 4.6,
      z: -8.9,
      w: 5.4,
      d: 0.9,
      h: 2.25,
      icon: '📼',
      action: { type: 'tab', tab: 'library' },
      stand: { x: 4.6, z: -6.9, yaw: 0 },
    },
    {
      id: 'arcade-corner',
      label: 'ARCADE CORNER',
      sub: '3 Instant Play Cabinets',
      actionLabel: 'Play Arcade Cabinets',
      headerText: 'ARCADE CORNER · FREE PLAY',
      headerBg: '#ea580c',
      casePalette: ['#f97316', '#38bdf8', '#a855f7', '#22c55e'],
      x: 10.6,
      z: -2.2,
      w: 1.4,
      d: 6.4,
      h: 2.15,
      icon: '🕹️',
      isArcade: true,
      action: { type: 'tab', tab: 'arcade' },
      stand: { x: 8.6, z: -2.2, yaw: -Math.PI / 2 },
    },
    {
      id: 'ps4-lounge',
      label: 'PS4 TV LOUNGE',
      sub: 'Remote Play & Streaming Guide',
      actionLabel: 'Enter PS4 Streaming Lounge',
      headerText: 'PS4 STREAMING LOUNGE',
      headerBg: '#0050b3',
      casePalette: ['#0070d1', '#0ea5e9', '#1e293b', '#38bdf8'],
      x: -10.8,
      z: -2.2,
      w: 1.1,
      d: 6.8,
      h: 2.25,
      icon: '📺',
      action: { type: 'tab', tab: 'ps4-guide' },
      stand: { x: -8.6, z: -2.2, yaw: Math.PI / 2 },
    },
    {
      id: 'checkout',
      label: 'CHECKOUT COUNTER',
      sub: 'Load Any Local ROM / ISO',
      actionLabel: 'Checkout & Load ROM / ISO',
      headerText: 'CHECKOUT · LOAD ANY ROM / ISO',
      headerBg: '#f9b612',
      casePalette: ['#f9b612', '#0b2878'],
      x: 4.6,
      z: 6.6,
      w: 4.8,
      d: 1.4,
      h: 1.15,
      icon: '🧾',
      isCheckout: true,
      action: { type: 'launcher', core: 'psx' },
      stand: { x: 4.6, z: 4.4, yaw: Math.PI },
    },
  ];

  // Solid obstacles for player collision (populated during scene build)
  const colliders = [];

  let containerEl = null;
  let minimapCanvas = null;
  let minimapCtx = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let raycaster = null;
  let interactiveMeshes = [];
  let animatedScreens = [];
  let rafId = null;
  let tick = 0;

  let onEnterStation = null;
  let onStatusChange = null;
  let viewMode = 'fps'; // 'fps' or 'overview'

  // Player state in 3D world
  const player = {
    x: -0.6,
    z: 6.4,
    yaw: 0, // 0 looks toward -Z (down the aisles!)
    pitch: -0.04,
    radius: 0.55,
    speed: 0.115,
    bobPhase: 0,
    walkTarget: null, // { x, z, yaw, autoEnterStation }
  };

  const keys = new Set();
  let isDragging = false;
  let dragMoved = false;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let activeTargetStation = null;
  let lastInteractAt = 0;

  /* =========================================================
     PROCEDURAL CANVAS TEXTURES (Matches Reference Photo!)
     ========================================================= */
  function makeCarpetTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#6c7079';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const shade = 82 + Math.floor(Math.random() * 58);
      g.fillStyle = `rgb(${shade},${shade + 2},${shade + 8})`;
      g.fillRect(x, y, 2, 2);
    }
    // Subtle carpet tile grid lines
    g.strokeStyle = 'rgba(40, 44, 52, 0.22)';
    g.lineWidth = 1;
    g.strokeRect(0, 0, 128, 128);
    g.strokeRect(128, 128, 128, 128);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(14, 12);
    return tex;
  }

  function makeCeilingTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#dde4ef';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#b4c0d2';
    g.lineWidth = 3;
    g.strokeRect(0, 0, 128, 128);
    g.strokeRect(128, 0, 128, 128);
    g.strokeRect(0, 128, 128, 128);
    g.strokeRect(128, 128, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 8);
    return tex;
  }

  function makeShelfGamesTexture(palette, headerText, headerBg) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');

    // White gondola backboard
    g.fillStyle = '#e7ecf3';
    g.fillRect(0, 0, 512, 512);

    // Top Blockbuster Blue/Colored Header Sign
    g.fillStyle = headerBg || '#0b5ed7';
    g.fillRect(0, 0, 512, 74);
    g.fillStyle = '#f9b612';
    g.fillRect(0, 68, 512, 8);

    g.fillStyle = headerBg === '#f9b612' ? '#07153a' : '#ffffff';
    g.font = '900 26px Inter, Arial, sans-serif';
    g.textAlign = 'center';
    g.fillText(headerText, 256, 46);

    // 4 rows of colorful DVD / Game cases standing on yellow Blockbuster shelf ledges!
    const rows = 4;
    const startY = 86;
    const rowH = 104;
    const colors = palette && palette.length ? palette : ['#00439c', '#dc2626', '#f9b612', '#16a34a', '#1e293b'];

    for (let r = 0; r < rows; r++) {
      const y = startY + r * rowH;
      // Dark recess shadow behind game boxes
      g.fillStyle = '#1b2230';
      g.fillRect(8, y, 496, rowH - 14);

      // Draw 11 facing game cases across the shelf
      let cx = 14;
      for (let i = 0; i < 11; i++) {
        const cw = 39;
        const ch = rowH - 22;
        const boxCol = colors[(r * 7 + i * 3) % colors.length];
        // Case plastic shell
        g.fillStyle = '#0f172a';
        g.fillRect(cx, y + 4, cw, ch);
        // Cover art gradient/color
        g.fillStyle = boxCol;
        g.fillRect(cx + 2, y + 6, cw - 4, ch - 4);
        // Top console banner strip on game box
        g.fillStyle = i % 3 === 0 ? '#f9b612' : '#ffffff';
        g.fillRect(cx + 2, y + 6, cw - 4, 11);
        // Fake cover art graphic accent
        g.fillStyle = 'rgba(255,255,255,0.28)';
        g.fillRect(cx + 6, y + 26, cw - 12, 22);
        g.fillStyle = 'rgba(0,0,0,0.35)';
        g.fillRect(cx + 6, y + 54, cw - 12, 14);
        cx += 44.5;
      }

      // Iconic Blockbuster Yellow Shelf Ledge
      g.fillStyle = '#f2d06b';
      g.fillRect(0, y + rowH - 14, 512, 12);
      g.fillStyle = '#c89b2b';
      g.fillRect(0, y + rowH - 3, 512, 3);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  function makeEndcapTexture(title, sub) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#e8edf5';
    g.fillRect(0, 0, 256, 512);
    // Yellow "Blockbuster Recommends" top header like the photo!
    g.fillStyle = '#f9b612';
    g.fillRect(0, 0, 256, 76);
    g.fillStyle = '#0b2878';
    g.font = '900 18px Inter, Arial, sans-serif';
    g.textAlign = 'center';
    g.fillText('BLOCKBUSTER PICKS', 128, 30);
    g.font = '800 16px Inter, Arial, sans-serif';
    g.fillText(title, 128, 56);

    // 4 rows of 3 featured boxes
    const boxColors = ['#1d4ed8', '#dc2626', '#059669', '#7c3aed', '#0284c7', '#f59e0b'];
    for (let r = 0; r < 4; r++) {
      const y = 90 + r * 102;
      g.fillStyle = '#182030';
      g.fillRect(10, y, 236, 86);
      for (let i = 0; i < 3; i++) {
        const bx = 18 + i * 76;
        g.fillStyle = boxColors[(r * 3 + i) % boxColors.length];
        g.fillRect(bx, y + 6, 66, 74);
        g.fillStyle = '#ffffff';
        g.fillRect(bx, y + 6, 66, 12);
      }
      g.fillStyle = '#f2d06b';
      g.fillRect(0, y + 86, 256, 12);
    }
    return new THREE.CanvasTexture(c);
  }

  function makeSodaFridgeTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const g = c.getContext('2d');
    // Black frame
    g.fillStyle = '#111318';
    g.fillRect(0, 0, 256, 512);
    // Red marquee top (inspired by the red cola cooler in the photo!)
    g.fillStyle = '#cc1422';
    g.fillRect(8, 8, 240, 86);
    g.fillStyle = '#ffffff';
    g.font = 'italic 900 32px Georgia, serif';
    g.textAlign = 'center';
    g.fillText('COLD SODA', 128, 62);
    // Glass interior with cans
    g.fillStyle = '#191d26';
    g.fillRect(16, 106, 224, 336);
    for (let r = 0; r < 4; r++) {
      const y = 118 + r * 80;
      for (let i = 0; i < 5; i++) {
        g.fillStyle = i % 2 === 0 ? '#dc2626' : '#e11d48';
        g.fillRect(28 + i * 42, y, 30, 56);
        g.fillStyle = '#e5e7eb';
        g.fillRect(28 + i * 42, y, 30, 8);
      }
      g.fillStyle = '#9ca3af';
      g.fillRect(16, y + 62, 224, 6);
    }
    // White bottom vent grille
    g.fillStyle = '#e5e7eb';
    g.fillRect(10, 452, 236, 50);
    g.fillStyle = '#1f2937';
    for (let vy = 460; vy < 498; vy += 9) g.fillRect(20, vy, 216, 4);
    return new THREE.CanvasTexture(c);
  }

  function makeExitSignTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    const g = c.getContext('2d');
    g.fillStyle = '#0f9d58';
    g.fillRect(0, 0, 256, 96);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 6;
    g.strokeRect(6, 6, 244, 84);
    g.fillStyle = '#ffffff';
    g.font = '900 42px Inter, Arial, sans-serif';
    g.textAlign = 'center';
    g.fillText('FIRE EXIT', 128, 63);
    return new THREE.CanvasTexture(c);
  }

  function makeSignTexture(text, bg = '#0b2878', fg = '#f9b612') {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 128);
    g.strokeStyle = fg;
    g.lineWidth = 10;
    g.strokeRect(8, 8, 496, 112);
    g.fillStyle = fg;
    g.font = '900 40px Inter, Arial, sans-serif';
    g.textAlign = 'center';
    g.fillText(text, 256, 78);
    return new THREE.CanvasTexture(c);
  }

  /* =========================================================
     BUILD THE 3D BLOCKBUSTER STORE SCENE
     ========================================================= */
  function buildScene() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1b3c6e);
    scene.fog = new THREE.Fog(0x1a3763, 18, 42);

    // Bright fluorescent retail store lighting (just like the reference photo!)
    const ambient = new THREE.AmbientLight(0xf0f5ff, 0.78);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x5c6473, 0.52);
    scene.add(hemi);

    const lightCoords = [
      [-6, 4.1, -5],
      [2, 4.1, -5],
      [8, 4.1, -5],
      [-6, 4.1, 4],
      [3, 4.1, 4],
    ];
    lightCoords.forEach(([lx, ly, lz]) => {
      const pt = new THREE.PointLight(0xfff9ea, 0.42, 18);
      pt.position.set(lx, ly, lz);
      scene.add(pt);

      // Glowing rectangular ceiling light panel
      const fixture = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.08, 0.9),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      fixture.position.set(lx, WALL_H - 0.05, lz);
      scene.add(fixture);
    });

    // Floor (Speckled Gray Blockbuster Carpet)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(STORE_W, STORE_D),
      new THREE.MeshLambertMaterial({ map: makeCarpetTexture() })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    // Ceiling
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(STORE_W, STORE_D),
      new THREE.MeshLambertMaterial({ map: makeCeilingTexture() })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = WALL_H;
    scene.add(ceiling);

    // Perimeter Walls (Classic Blockbuster Medium Blue #265b97 + White Top/Bottom Trim)
    const wallMat = new THREE.MeshLambertMaterial({ color: 0x265b97 });
    const trimMat = new THREE.MeshLambertMaterial({ color: 0xeff3f9 });

    function addWall(x, z, w, d) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, WALL_H, d), wallMat);
      mesh.position.set(x, WALL_H / 2, z);
      scene.add(mesh);
      // White top crown molding strip
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.22, d + 0.04), trimMat);
      crown.position.set(x, WALL_H - 0.12, z);
      scene.add(crown);
    }

    addWall(0, -STORE_D / 2, STORE_W, 0.3); // Back wall
    addWall(0, STORE_D / 2, STORE_W, 0.3);  // Front wall
    addWall(-STORE_W / 2, 0, 0.3, STORE_D); // Left wall
    addWall(STORE_W / 2, 0, 0.3, STORE_D);  // Right wall

    // White Back Fire Exit Door + Glowing Green Fire Exit Sign (matching photo!)
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 2.5, 0.14),
      new THREE.MeshLambertMaterial({ color: 0xe6ebf2 })
    );
    door.position.set(-8.6, 1.25, -STORE_D / 2 + 0.2);
    scene.add(door);

    const exitSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.36, 0.08),
      new THREE.MeshBasicMaterial({ map: makeExitSignTexture() })
    );
    exitSign.position.set(-8.6, 2.85, -STORE_D / 2 + 0.22);
    scene.add(exitSign);

    // Overhead Store Marquee Banner on Back Wall
    const marquee = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 1.05, 0.16),
      new THREE.MeshBasicMaterial({ map: makeSignTexture('★ BLOCKBUSTER PS4.ARCADE ★') })
    );
    marquee.position.set(0.8, 3.45, -STORE_D / 2 + 0.24);
    scene.add(marquee);

    // Two Glass/Gray Structural Store Pillars (just like in the reference photo!)
    [
      [-7.4, -7.2],
      [1.2, -7.2],
    ].forEach(([px, pz]) => {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, WALL_H, 0.65),
        new THREE.MeshLambertMaterial({ color: 0x8f9ab0 })
      );
      pillar.position.set(px, WALL_H / 2, pz);
      scene.add(pillar);
      colliders.push({ x: px, z: pz, hw: 0.45, hd: 0.45 });
    });

    // Red Cold Soda Cooler Fridge near the front-left entrance (straight from their photo!)
    const fridgeMat = new THREE.MeshLambertMaterial({ color: 0x16181f });
    const fridgeFront = new THREE.MeshBasicMaterial({ map: makeSodaFridgeTexture() });
    const fridge = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.35, 1.05), [
      fridgeMat,
      fridgeMat,
      fridgeMat,
      fridgeMat,
      fridgeFront,
      fridgeFront,
    ]);
    fridge.position.set(-8.8, 1.18, 6.2);
    fridge.rotation.y = Math.PI / 6;
    scene.add(fridge);
    colliders.push({ x: -8.8, z: 6.2, hw: 1.0, hd: 0.9 });

    // Yellow & Purple Candy / Popcorn Stand right beside the Soda Fridge!
    const candy = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 1.45, 0.9),
      new THREE.MeshLambertMaterial({ color: 0xf9b612 })
    );
    candy.position.set(-6.5, 0.73, 7.2);
    scene.add(candy);
    const candySign = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.38, 0.1),
      new THREE.MeshBasicMaterial({ map: makeSignTexture('CANDY & SNACKS', '#7c3aed', '#ffd447') })
    );
    candySign.position.set(-6.5, 1.65, 7.2);
    scene.add(candySign);
    colliders.push({ x: -6.5, z: 7.2, hw: 0.85, hd: 0.65 });

    // Build all 8 Interactive Stations (Gondola Shelves, Checkout, Arcade Cabinets, Wall Sections)
    interactiveMeshes = [];
    animatedScreens = [];

    STATIONS.forEach((st) => {
      colliders.push({ x: st.x, z: st.z, hw: st.w / 2 + 0.12, hd: st.d / 2 + 0.12 });

      if (st.isCheckout) {
        // Checkout Counter with Red/Black trim + CRT Monitor + Overhead Sign
        const desk = new THREE.Mesh(
          new THREE.BoxGeometry(st.w, st.h, st.d),
          new THREE.MeshLambertMaterial({ color: 0x181c26 })
        );
        desk.position.set(st.x, st.h / 2, st.z);
        desk.userData.station = st;
        scene.add(desk);
        interactiveMeshes.push(desk);

        const trim = new THREE.Mesh(
          new THREE.BoxGeometry(st.w + 0.08, 0.14, st.d + 0.08),
          new THREE.MeshLambertMaterial({ color: 0xd92638 })
        );
        trim.position.set(st.x, st.h + 0.04, st.z);
        scene.add(trim);

        // Register CRT Monitor
        const crt = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.55, 0.55),
          new THREE.MeshLambertMaterial({ color: 0x2a3142 })
        );
        crt.position.set(st.x - 1.1, st.h + 0.35, st.z);
        crt.userData.station = st;
        scene.add(crt);
        interactiveMeshes.push(crt);

        // Hanging Blockbuster Yellow Checkout Sign above desk
        const sign = new THREE.Mesh(
          new THREE.BoxGeometry(3.8, 0.72, 0.14),
          new THREE.MeshBasicMaterial({ map: makeSignTexture('CHECKOUT · LOAD ROM / ISO', '#f9b612', '#07153a') })
        );
        sign.position.set(st.x, 2.95, st.z);
        sign.userData.station = st;
        scene.add(sign);
        interactiveMeshes.push(sign);
        return;
      }

      if (st.isArcade) {
        // 3 Glowing 3D Arcade Cabinets lined up in the Arcade Corner!
        const cabColors = [0x0070d1, 0x7c3aed, 0x059669];
        const screenColors = [0x38bdf8, 0xc084fc, 0x34d399];
        cabColors.forEach((col, i) => {
          const cz = st.z - 2.1 + i * 2.1;
          const body = new THREE.Mesh(
            new THREE.BoxGeometry(1.1, 2.1, 1.15),
            new THREE.MeshLambertMaterial({ color: col })
          );
          body.position.set(st.x, 1.05, cz);
          body.userData.station = st;
          scene.add(body);
          interactiveMeshes.push(body);

          const scrMat = new THREE.MeshBasicMaterial({ color: screenColors[i] });
          const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.65), scrMat);
          scr.position.set(st.x - 0.56, 1.38, cz);
          scr.rotation.y = -Math.PI / 2;
          scr.userData.station = st;
          scene.add(scr);
          interactiveMeshes.push(scr);
          animatedScreens.push({ mat: scrMat, baseHex: screenColors[i], phase: i * 2.1 });
        });

        const sign = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.68, 4.6),
          new THREE.MeshBasicMaterial({ map: makeSignTexture('ARCADE CORNER · PLAY NOW', '#ea580c', '#fff7ed') })
        );
        sign.position.set(st.x - 0.4, 2.75, st.z);
        sign.userData.station = st;
        scene.add(sign);
        interactiveMeshes.push(sign);
        return;
      }

      // Standard Double-Sided or Wall-Mounted Blockbuster Game Shelf Gondola!
      const shelfFaceTex = makeShelfGamesTexture(st.casePalette, st.headerText, st.headerBg);
      const endcapTex = makeEndcapTexture(st.label.replace(/^AISLE \d · /, ''), st.sub);
      const whiteMat = new THREE.MeshLambertMaterial({ color: 0xeaf0f8 });
      const faceMat = new THREE.MeshLambertMaterial({ map: shelfFaceTex });
      const endMat = new THREE.MeshLambertMaterial({ map: endcapTex });

      // Box faces order in Three.js: +X, -X, +Y, -Y, +Z, -Z
      const isHorizontalWall = st.w > st.d;
      const mats = isHorizontalWall
        ? [whiteMat, whiteMat, whiteMat, whiteMat, faceMat, faceMat]
        : [faceMat, faceMat, whiteMat, whiteMat, endMat, endMat];

      const shelf = new THREE.Mesh(new THREE.BoxGeometry(st.w, st.h, st.d), mats);
      shelf.position.set(st.x, st.h / 2, st.z);
      shelf.userData.station = st;
      scene.add(shelf);
      interactiveMeshes.push(shelf);

      // Floating Overhead Aisle Sign so you can spot every aisle from across the store!
      const signW = isHorizontalWall ? Math.min(4.6, st.w) : 0.14;
      const signD = isHorizontalWall ? 0.14 : Math.min(4.6, st.d);
      const bannerTex = makeSignTexture(st.label, st.headerBg, st.headerBg === '#f9b612' ? '#07153a' : '#ffffff');
      const signMesh = new THREE.Mesh(
        new THREE.BoxGeometry(signW, 0.56, signD),
        new THREE.MeshBasicMaterial({ map: bannerTex })
      );
      signMesh.position.set(st.x, st.h + 0.65, st.z);
      signMesh.userData.station = st;
      scene.add(signMesh);
      interactiveMeshes.push(signMesh);
    });
  }

  /* =========================================================
     COLLISION, WALKING & INTERACTION
     ========================================================= */
  function isBlocked(nx, nz) {
    const pad = player.radius;
    if (nx < -STORE_W / 2 + pad + 0.3 || nx > STORE_W / 2 - pad - 0.3) return true;
    if (nz < -STORE_D / 2 + pad + 0.3 || nz > STORE_D / 2 - pad - 0.3) return true;
    for (const c of colliders) {
      if (Math.abs(nx - c.x) < c.hw + pad && Math.abs(nz - c.z) < c.hd + pad) {
        return true;
      }
    }
    return false;
  }

  function findTargetStation() {
    // 1. Check what crosshair is pointing directly at (within 6.5 meters)
    if (raycaster && camera && viewMode === 'fps') {
      raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length && hits[0].distance < 6.5 && hits[0].object.userData.station) {
        return hits[0].object.userData.station;
      }
    }
    // 2. Fallback: nearest station within 2.5m
    let best = null;
    let bestD = 2.6;
    for (const st of STATIONS) {
      const dx = Math.max(0, Math.abs(player.x - st.x) - st.w / 2);
      const dz = Math.max(0, Math.abs(player.z - st.z) - st.d / 2);
      const d = Math.hypot(dx, dz);
      if (d < bestD) {
        bestD = d;
        best = st;
      }
    }
    return best;
  }

  function isStoreInteractable() {
    const home = document.getElementById('view-home');
    if (!home || !home.classList.contains('active')) return false;
    const modal = document.getElementById('launcher-modal');
    const emu = document.getElementById('emulator-overlay');
    const arc = document.getElementById('arcade-overlay');
    const anyOpen =
      (modal && !modal.classList.contains('hidden')) ||
      (emu && !emu.classList.contains('hidden')) ||
      (arc && !arc.classList.contains('hidden'));
    if (anyOpen) return false;
    const tag = document.activeElement && document.activeElement.tagName;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(tag)) return false;
    return true;
  }

  function triggerNearby() {
    const now = performance.now();
    if (!activeTargetStation || now - lastInteractAt < 350) return;
    lastInteractAt = now;
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    if (onEnterStation) onEnterStation(activeTargetStation);
  }

  function walkToStation(stationId) {
    const st = STATIONS.find((s) => s.id === stationId);
    if (!st || !st.stand) return;
    setViewMode('fps');
    player.walkTarget = {
      x: st.stand.x,
      z: st.stand.z,
      yaw: st.stand.yaw,
      station: st,
    };
  }

  function setViewMode(mode) {
    viewMode = mode === 'overview' ? 'overview' : 'fps';
    if (viewMode === 'overview' && document.pointerLockElement) {
      document.exitPointerLock();
    }
  }

  function toggleViewMode() {
    setViewMode(viewMode === 'fps' ? 'overview' : 'fps');
    return viewMode;
  }

  function requestPointerLock() {
    if (renderer && renderer.domElement && renderer.domElement.requestPointerLock) {
      setViewMode('fps');
      renderer.domElement.requestPointerLock();
    }
  }

  function readGamepadFPS() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && Array.from(pads).find(Boolean);
    if (!pad || !window.PS4ArcadeControllers) return { fwd: 0, strafe: 0, turn: 0, lookY: 0, confirm: false };
    const st = window.PS4ArcadeControllers.readNormalizedState(pad);
    if (!st) return { fwd: 0, strafe: 0, turn: 0, lookY: 0, confirm: false };
    let fwd = -st.ly;
    let strafe = st.lx;
    if (st.up) fwd = 1;
    if (st.down) fwd = -1;
    if (st.left) strafe = -1;
    if (st.right) strafe = 1;
    return { fwd, strafe, turn: st.rx, lookY: st.ry, confirm: st.south };
  }

  function update() {
    tick++;
    const active = isStoreInteractable();

    // Animate arcade cabinet screens
    animatedScreens.forEach((sc) => {
      const pulse = 0.65 + 0.35 * Math.sin(tick * 0.09 + sc.phase);
      sc.mat.color.setHex(sc.baseHex).multiplyScalar(pulse);
    });

    let fwd = 0;
    let strafe = 0;
    let turn = 0;

    if (active && viewMode === 'fps') {
      if (keys.has('w') || keys.has('arrowup')) fwd += 1;
      if (keys.has('s') || keys.has('arrowdown')) fwd -= 1;
      if (keys.has('a')) strafe -= 1;
      if (keys.has('d')) strafe += 1;
      if (keys.has('arrowleft') || keys.has('q')) turn += 1;
      if (keys.has('arrowright')) turn -= 1;

      const gp = readGamepadFPS();
      if (Math.abs(gp.fwd) > 0.15) fwd = gp.fwd;
      if (Math.abs(gp.strafe) > 0.15) strafe = gp.strafe;
      if (Math.abs(gp.turn) > 0.15) turn = -gp.turn * 1.25;
      if (Math.abs(gp.lookY) > 0.18) {
        player.pitch = Math.max(-0.55, Math.min(0.45, player.pitch - gp.lookY * 0.025));
      }
      if (gp.confirm && activeTargetStation) triggerNearby();
    }

    // Manual movement cancels auto-walk
    if (Math.abs(fwd) > 0.05 || Math.abs(strafe) > 0.05 || Math.abs(turn) > 0.05) {
      player.walkTarget = null;
    }

    if (turn) {
      player.yaw += turn * 0.042;
    }

    let moved = false;
    if (player.walkTarget) {
      const dx = player.walkTarget.x - player.x;
      const dz = player.walkTarget.z - player.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.35) {
        // Smoothly face target shelf and open!
        const targetStation = player.walkTarget.station;
        player.yaw = player.walkTarget.yaw;
        player.pitch = -0.04;
        player.walkTarget = null;
        if (targetStation && onEnterStation) onEnterStation(targetStation);
      } else {
        const step = Math.min(dist, player.speed * 1.45);
        const nx = player.x + (dx / dist) * step;
        const nz = player.z + (dz / dist) * step;
        // Look toward walk direction smoothly
        const desiredYaw = Math.atan2(-dx, -dz);
        let diff = desiredYaw - player.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.yaw += diff * 0.14;

        if (!isBlocked(nx, player.z)) player.x = nx;
        if (!isBlocked(player.x, nz)) player.z = nz;
        moved = true;
      }
    } else if (Math.abs(fwd) > 0.05 || Math.abs(strafe) > 0.05) {
      const sin = Math.sin(player.yaw);
      const cos = Math.cos(player.yaw);
      const vx = (-sin * fwd + cos * strafe) * player.speed;
      const vz = (-cos * fwd - sin * strafe) * player.speed;
      if (!isBlocked(player.x + vx, player.z)) {
        player.x += vx;
        moved = true;
      }
      if (!isBlocked(player.x, player.z + vz)) {
        player.z += vz;
        moved = true;
      }
    }

    if (moved) player.bobPhase += 0.22;

    // Update Camera transform
    if (viewMode === 'overview') {
      // Exact elevated corner 3D camera angle matching the user's Blockbuster reference photo!
      camera.position.set(-10.2, 6.2, 8.8);
      camera.lookAt(0.8, 0.8, -2.5);
    } else {
      const bob = moved ? Math.sin(player.bobPhase) * 0.045 : 0;
      camera.position.set(player.x, EYE_H + bob, player.z);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = player.yaw;
      camera.rotation.x = player.pitch;
      camera.rotation.z = 0;
    }

    const prevId = activeTargetStation && activeTargetStation.id;
    activeTargetStation = findTargetStation();
    const nextId = activeTargetStation && activeTargetStation.id;
    if (prevId !== nextId && onStatusChange) {
      onStatusChange(activeTargetStation);
    }

    drawMiniMap();
  }

  /* =========================================================
     LIVE CORNER MINI-MAP OVERLAY
     ========================================================= */
  function drawMiniMap() {
    if (!minimapCtx || !minimapCanvas) return;
    const W = minimapCanvas.width;
    const H = minimapCanvas.height;
    const g = minimapCtx;

    g.fillStyle = 'rgba(7, 21, 58, 0.88)';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f9b612';
    g.lineWidth = 2;
    g.strokeRect(1, 1, W - 2, H - 2);

    const toX = (wx) => ((wx + STORE_W / 2) / STORE_W) * (W - 14) + 7;
    const toY = (wz) => ((wz + STORE_D / 2) / STORE_D) * (H - 14) + 7;

    // Draw stations on minimap
    STATIONS.forEach((s) => {
      const rx = toX(s.x - s.w / 2);
      const ry = toY(s.z - s.d / 2);
      const rw = (s.w / STORE_W) * (W - 14);
      const rh = (s.d / STORE_D) * (H - 14);
      const isHot = activeTargetStation && activeTargetStation.id === s.id;
      g.fillStyle = isHot ? '#ffd447' : s.headerBg;
      g.fillRect(rx, ry, Math.max(4, rw), Math.max(4, rh));
    });

    // Player dot & viewing cone
    const px = toX(player.x);
    const py = toY(player.z);
    const dirX = -Math.sin(player.yaw);
    const dirY = -Math.cos(player.yaw);

    g.beginPath();
    g.moveTo(px, py);
    g.lineTo(px + dirX * 16 - dirY * 7, py + dirY * 16 + dirX * 7);
    g.lineTo(px + dirX * 16 + dirY * 7, py + dirY * 16 - dirX * 7);
    g.closePath();
    g.fillStyle = 'rgba(255, 212, 71, 0.38)';
    g.fill();

    g.beginPath();
    g.arc(px, py, 4, 0, Math.PI * 2);
    g.fillStyle = '#ffd447';
    g.fill();
  }

  function handleResize() {
    if (!containerEl || !renderer || !camera) return;
    const w = containerEl.clientWidth || 960;
    const h = containerEl.clientHeight || 520;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    update();
    renderer.render(scene, camera);
  }

  function init(container, minimapEl, callbacks = {}) {
    if (!window.THREE || !container) return false;
    containerEl = container;
    minimapCanvas = minimapEl || null;
    minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;
    onEnterStation = callbacks.onEnterStation || null;
    onStatusChange = callbacks.onStatusChange || null;

    const w = container.clientWidth || 960;
    const h = container.clientHeight || 520;

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch (err) {
      console.warn('[Store3D] WebGL init failed:', err);
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    camera = new THREE.PerspectiveCamera(65, w / h, 0.1, 80);
    raycaster = new THREE.Raycaster();
    buildScene();

    // Keyboard controls
    window.addEventListener('keydown', (e) => {
      if (!isStoreInteractable()) return;
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.preventDefault();
      }
      if (k === 'e' || k === 'enter' || k === ' ') {
        if (activeTargetStation) {
          e.preventDefault();
          triggerNearby();
        }
        return;
      }
      keys.add(k);
    });
    window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

    // Drag-to-look & Pointer-Lock mouse look + Click any 3D shelf to walk/enter!
    const dom = renderer.domElement;
    dom.addEventListener('mousedown', (e) => {
      isDragging = true;
      dragMoved = false;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });

    window.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === dom) {
        player.yaw -= e.movementX * 0.0028;
        player.pitch = Math.max(-0.6, Math.min(0.5, player.pitch - e.movementY * 0.0024));
        return;
      }
      if (!isDragging || viewMode !== 'fps') return;
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
      player.yaw -= dx * 0.0055;
      player.pitch = Math.max(-0.55, Math.min(0.45, player.pitch - dy * 0.0045));
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    dom.addEventListener('click', (e) => {
      if (dragMoved) return;
      if (document.pointerLockElement === dom) {
        triggerNearby();
        return;
      }
      const rect = dom.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length && hits[0].object.userData.station) {
        const st = hits[0].object.userData.station;
        if (viewMode === 'fps' && hits[0].distance < 4.8) {
          if (onEnterStation) onEnterStation(st);
        } else {
          walkToStation(st.id);
        }
      }
    });

    window.addEventListener('resize', handleResize);
    if (rafId) cancelAnimationFrame(rafId);
    animate();
    return true;
  }

  return {
    STATIONS,
    init,
    walkToStation,
    triggerNearby,
    toggleViewMode,
    setViewMode,
    requestPointerLock,
    handleResize,
  };
})();
