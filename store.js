/* ps4.arcade — Interactive Walkable Blockbuster Video & Game Rental Store */
window.PS4BlockbusterStore = (() => {
  'use strict';

  const WORLD_W = 1040;
  const WORLD_H = 560;

  // Store stations / aisles you can walk up to and enter
  const STATIONS = [
    {
      id: 'checkout',
      label: 'CHECKOUT COUNTER',
      sub: 'Rent & Load Any ROM / ISO',
      actionLabel: 'Open ROM / ISO Launcher',
      x: 410,
      y: 418,
      w: 220,
      h: 72,
      color: '#f9b612',
      accent: '#0038a8',
      icon: '🧾',
      action: { type: 'launcher', core: 'psx' },
    },
    {
      id: 'playstation',
      label: 'AISLE 1 · PLAYSTATION',
      sub: 'PS1 & PSP Shelves',
      actionLabel: 'Browse PlayStation Aisle',
      x: 68,
      y: 120,
      w: 205,
      h: 96,
      color: '#1b6ef3',
      accent: '#7cd4ff',
      icon: '🎮',
      action: { type: 'consoles', cat: 'playstation' },
    },
    {
      id: 'nintendo',
      label: 'AISLE 2 · NINTENDO',
      sub: 'N64, NDS, GBA, SNES, NES',
      actionLabel: 'Browse Nintendo Aisle',
      x: 325,
      y: 120,
      w: 205,
      h: 96,
      color: '#e53935',
      accent: '#ff8a80',
      icon: '🍄',
      action: { type: 'consoles', cat: 'nintendo' },
    },
    {
      id: 'wii-kiosk',
      label: 'WII / GC KIOSK',
      sub: 'WebGPU & Xbox/PS4/PS3 Fix',
      actionLabel: 'Open Wii / GC & Controllers',
      x: 582,
      y: 120,
      w: 196,
      h: 96,
      color: '#00a8e8',
      accent: '#90e0ef',
      icon: '🎯',
      action: { type: 'tab', tab: 'wii-controllers' },
    },
    {
      id: 'arcade-corner',
      label: 'ARCADE CORNER',
      sub: '3 Instant Play Cabinets',
      actionLabel: 'Play Built-In Arcade Games',
      x: 824,
      y: 112,
      w: 158,
      h: 150,
      color: '#ff9f1c',
      accent: '#ffd166',
      icon: '🕹️',
      action: { type: 'tab', tab: 'arcade' },
    },
    {
      id: 'sega-retro',
      label: 'AISLE 3 · SEGA & RETRO',
      sub: 'Genesis, Saturn, Atari, MAME',
      actionLabel: 'Browse All Consoles',
      x: 68,
      y: 280,
      w: 215,
      h: 92,
      color: '#3949ab',
      accent: '#9fa8da',
      icon: '💿',
      action: { type: 'consoles', cat: 'sega' },
    },
    {
      id: 'rental-bag',
      label: 'MY RENTAL BAG',
      sub: 'Saved Local Game Library',
      actionLabel: 'Open My Rental Bag',
      x: 760,
      y: 306,
      w: 222,
      h: 82,
      color: '#f9b612',
      accent: '#fff1a8',
      icon: '📼',
      action: { type: 'tab', tab: 'library' },
    },
    {
      id: 'ps4-lounge',
      label: 'PS4 TV LOUNGE',
      sub: 'Remote Play & Streaming Info',
      actionLabel: 'Enter PS4 Streaming Lounge',
      x: 760,
      y: 422,
      w: 222,
      h: 72,
      color: '#0070d1',
      accent: '#82d7ff',
      icon: '📺',
      action: { type: 'tab', tab: 'ps4-guide' },
    },
  ];

  // Spine colors for VHS / game cases on store shelves
  const SPINE_COLORS = ['#f9b612', '#e63946', '#2ec4b6', '#4cc9f0', '#ffffff', '#ff9f1c', '#a855f7', '#38e59c'];

  let canvas = null;
  let ctx = null;
  let onEnterStation = null;
  let onStatusChange = null;
  let rafId = null;
  let tick = 0;

  const player = {
    x: 520,
    y: 328,
    r: 16,
    speed: 4.1,
    facingX: 0,
    facingY: -1,
    moving: false,
    targetX: null,
    targetY: null,
  };

  const keys = new Set();
  let nearbyStation = null;
  let lastInteractAt = 0;

  function isBlocked(nx, ny) {
    if (nx < 34 || nx > WORLD_W - 34 || ny < 76 || ny > WORLD_H - 30) return true;
    for (const s of STATIONS) {
      if (
        nx + player.r - 4 > s.x &&
        nx - player.r + 4 < s.x + s.w &&
        ny + player.r - 4 > s.y &&
        ny - player.r + 4 < s.y + s.h
      ) {
        return true;
      }
    }
    return false;
  }

  function findNearbyStation() {
    let best = null;
    let bestDist = 56;
    for (const s of STATIONS) {
      const cx = Math.max(s.x, Math.min(player.x, s.x + s.w));
      const cy = Math.max(s.y, Math.min(player.y, s.y + s.h));
      const d = Math.hypot(player.x - cx, player.y - cy);
      if (d < bestDist) {
        bestDist = d;
        best = s;
      }
    }
    return best;
  }

  function triggerNearby() {
    const now = performance.now();
    if (!nearbyStation || now - lastInteractAt < 350) return;
    lastInteractAt = now;
    if (onEnterStation) onEnterStation(nearbyStation);
  }

  function walkToStation(stationId) {
    const s = STATIONS.find((st) => st.id === stationId);
    if (!s) return;
    // Pick a walkable spot right in front of the station
    const standX = s.x + s.w / 2;
    const standY = s.y + s.h + 26 < WORLD_H - 34 ? s.y + s.h + 26 : s.y - 26;
    player.targetX = Math.max(46, Math.min(WORLD_W - 46, standX));
    player.targetY = Math.max(88, Math.min(WORLD_H - 42, standY));
    player._autoEnterId = stationId;
  }

  function readGamepadMove() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && Array.from(pads).find(Boolean);
    if (!pad) return { dx: 0, dy: 0, confirm: false };

    const ctrlApi = window.PS4ArcadeControllers;
    if (ctrlApi) {
      const st = ctrlApi.readNormalizedState(pad);
      if (!st) return { dx: 0, dy: 0, confirm: false };
      let dx = st.lx;
      let dy = st.ly;
      if (st.left) dx = -1;
      if (st.right) dx = 1;
      if (st.up) dy = -1;
      if (st.down) dy = 1;
      return { dx, dy, confirm: st.south };
    }
    return { dx: 0, dy: 0, confirm: false };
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

  function update() {
    tick++;
    const active = isStoreInteractable();
    let dx = 0;
    let dy = 0;

    if (active) {
      if (keys.has('arrowleft') || keys.has('a')) dx -= 1;
      if (keys.has('arrowright') || keys.has('d')) dx += 1;
      if (keys.has('arrowup') || keys.has('w')) dy -= 1;
      if (keys.has('arrowdown') || keys.has('s')) dy += 1;

      const gp = readGamepadMove();
      if (Math.abs(gp.dx) > 0.2) dx = gp.dx;
      if (Math.abs(gp.dy) > 0.2) dy = gp.dy;
      if (gp.confirm && nearbyStation) {
        triggerNearby();
      }
    }

    // Manual input cancels click-to-walk target
    if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
      player.targetX = null;
      player.targetY = null;
      player._autoEnterId = null;
    } else if (player.targetX !== null && player.targetY !== null) {
      const tx = player.targetX - player.x;
      const ty = player.targetY - player.y;
      const dist = Math.hypot(tx, ty);
      if (dist < 6) {
        const autoId = player._autoEnterId;
        player.targetX = null;
        player.targetY = null;
        player._autoEnterId = null;
        if (autoId) {
          const st = STATIONS.find((s) => s.id === autoId);
          if (st && onEnterStation) onEnterStation(st);
        }
      } else {
        dx = tx / dist;
        dy = ty / dist;
      }
    }

    const mag = Math.hypot(dx, dy);
    player.moving = mag > 0.05;
    if (player.moving) {
      const vx = (dx / Math.max(1, mag)) * player.speed;
      const vy = (dy / Math.max(1, mag)) * player.speed;
      player.facingX = dx / mag;
      player.facingY = dy / mag;

      if (!isBlocked(player.x + vx, player.y)) player.x += vx;
      if (!isBlocked(player.x, player.y + vy)) player.y += vy;
    }

    const prevId = nearbyStation && nearbyStation.id;
    nearbyStation = findNearbyStation();
    const nextId = nearbyStation && nearbyStation.id;
    if (prevId !== nextId && onStatusChange) {
      onStatusChange(nearbyStation);
    }
  }

  function drawRoundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function render() {
    // 1. Classic Blockbuster Navy Carpet Floor with subtle tile pattern
    ctx.fillStyle = '#0a1f52';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    ctx.strokeStyle = 'rgba(249, 182, 18, 0.065)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= WORLD_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 60);
      ctx.lineTo(x, WORLD_H);
      ctx.stroke();
    }
    for (let y = 60; y <= WORLD_H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WORLD_W, y);
      ctx.stroke();
    }

    // Main store yellow aisle walkways
    ctx.fillStyle = 'rgba(249, 182, 18, 0.08)';
    ctx.fillRect(42, 230, WORLD_W - 84, 38);
    ctx.fillRect(490, 80, 60, 326);

    // Entrance mat at bottom center
    ctx.fillStyle = '#c81d25';
    drawRoundedRect(462, WORLD_H - 36, 116, 26, 6);
    ctx.fill();
    ctx.strokeStyle = '#f9b612';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff5cc';
    ctx.font = '800 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WELCOME TO PS4.ARCADE', 520, WORLD_H - 19);

    // 2. Top Storefront Wall + Blockbuster Yellow Banner Strip
    ctx.fillStyle = '#07153a';
    ctx.fillRect(0, 0, WORLD_W, 64);
    ctx.fillStyle = '#f9b612';
    ctx.fillRect(0, 58, WORLD_W, 6);

    // Overhead Store Marquee Signs on top wall
    ctx.fillStyle = '#f9b612';
    ctx.font = '900 19px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('★ BLOCKBUSTER GAME FLOOR · PS4.ARCADE ★', 24, 37);

    ctx.fillStyle = '#c9ddff';
    ctx.font = '700 12px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('WALK WITH WASD / ARROWS / CONTROLLER · OR CLICK ANY AISLE', WORLD_W - 24, 36);

    // 3. Draw Store Shelves, Kiosks & Counters
    STATIONS.forEach((s) => {
      const isNear = nearbyStation && nearbyStation.id === s.id;

      // Floor drop shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
      drawRoundedRect(s.x + 5, s.y + 7, s.w, s.h, 12);
      ctx.fill();

      // Main fixture body
      ctx.fillStyle = '#0c2868';
      drawRoundedRect(s.x, s.y, s.w, s.h, 12);
      ctx.fill();

      ctx.lineWidth = isNear ? 3.5 : 2;
      ctx.strokeStyle = isNear ? '#ffdf4d' : s.color;
      if (isNear) {
        ctx.shadowColor = '#f9b612';
        ctx.shadowBlur = 18;
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Render VHS / Game Case spines inside shelf fixtures
      if (['playstation', 'nintendo', 'sega-retro'].includes(s.id)) {
        const shelfY = s.y + 34;
        for (let bx = s.x + 12; bx < s.x + s.w - 16; bx += 11) {
          ctx.fillStyle = SPINE_COLORS[(bx + s.y) % SPINE_COLORS.length];
          ctx.fillRect(bx, shelfY, 7, 22);
          ctx.fillStyle = SPINE_COLORS[(bx + s.y + 3) % SPINE_COLORS.length];
          ctx.fillRect(bx, shelfY + 28, 7, 20);
        }
      } else if (s.id === 'arcade-corner') {
        // 3 glowing mini arcade cabinets
        const cabColors = ['#38b6ff', '#a855f7', '#38e59c'];
        cabColors.forEach((col, i) => {
          const cy = s.y + 36 + i * 36;
          ctx.fillStyle = '#071330';
          ctx.fillRect(s.x + 16, cy, s.w - 32, 28);
          ctx.fillStyle = col;
          ctx.globalAlpha = 0.65 + 0.35 * Math.sin(tick * 0.08 + i * 2);
          ctx.fillRect(s.x + 22, cy + 5, s.w - 44, 14);
          ctx.globalAlpha = 1;
        });
      } else if (s.id === 'checkout') {
        // Checkout register + blue/gold ticket mat
        ctx.fillStyle = '#f9b612';
        ctx.fillRect(s.x + 14, s.y + 34, s.w - 28, 8);
        ctx.fillStyle = '#061433';
        ctx.fillRect(s.x + 24, s.y + 46, 54, 18);
        ctx.fillStyle = '#38e59c';
        ctx.fillRect(s.x + 30, s.y + 50, 42, 9);
      } else if (s.id === 'wii-kiosk') {
        // Demo TV + glowing sensor bar
        ctx.fillStyle = '#05122e';
        ctx.fillRect(s.x + 22, s.y + 36, s.w - 44, 34);
        ctx.fillStyle = '#48cae4';
        ctx.globalAlpha = 0.7 + 0.3 * Math.sin(tick * 0.07);
        ctx.fillRect(s.x + 30, s.y + 42, s.w - 60, 20);
        ctx.globalAlpha = 1;
      }

      // Top Blockbuster Yellow/Colored Aisle Header Plaque
      ctx.fillStyle = isNear ? '#f9b612' : s.color;
      drawRoundedRect(s.x + 6, s.y + 5, s.w - 12, 24, 6);
      ctx.fill();

      ctx.fillStyle = isNear || s.color === '#f9b612' ? '#07153a' : '#ffffff';
      ctx.font = '800 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${s.icon} ${s.label}`, s.x + s.w / 2, s.y + 21);

      // Subtitle tag under fixture
      ctx.fillStyle = isNear ? '#ffe066' : 'rgba(215, 232, 255, 0.78)';
      ctx.font = '700 11px Inter, sans-serif';
      ctx.fillText(s.sub, s.x + s.w / 2, s.y + s.h + 15);
    });

    // 4. Click-to-Walk Destination Ring
    if (player.targetX !== null && player.targetY !== null) {
      ctx.beginPath();
      ctx.arc(player.targetX, player.targetY, 10 + Math.sin(tick * 0.2) * 3, 0, Math.PI * 2);
      ctx.strokeStyle = '#f9b612';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // 5. Draw Walkable Shopper Avatar (Classic Blue & Gold Blockbuster Shopper!)
    const bob = player.moving ? Math.sin(tick * 0.35) * 3 : 0;
    ctx.save();
    ctx.translate(player.x, player.y + bob);

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 15 - bob, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Little Yellow Rental Basket in hand
    ctx.fillStyle = '#f9b612';
    ctx.fillRect(9, 2, 10, 9);
    ctx.strokeStyle = '#07153a';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(9, 2, 10, 9);

    // Jacket / Torso (Blockbuster Blue)
    ctx.fillStyle = '#0050d8';
    ctx.beginPath();
    ctx.arc(0, 4, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f9b612';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Head
    ctx.fillStyle = '#ffd6a5';
    ctx.beginPath();
    ctx.arc(0, -6, 9, 0, Math.PI * 2);
    ctx.fill();

    // Retro Cap (Blue + Gold brim facing walk direction)
    ctx.fillStyle = '#f9b612';
    ctx.beginPath();
    ctx.arc(player.facingX * 2, -9 + player.facingY * 1.5, 8.5, Math.PI, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#07153a';
    ctx.fillRect(-3.5 + player.facingX * 2, -6 + player.facingY * 1.5, 2.2, 2.6);
    ctx.fillRect(1.5 + player.facingX * 2, -6 + player.facingY * 1.5, 2.2, 2.6);

    ctx.restore();

    // 6. Floating Blockbuster Ticket Interaction Prompt when near a station
    if (nearbyStation) {
      const promptText = `PRESS E / ENTER / ✕ — ${nearbyStation.actionLabel.toUpperCase()}`;
      ctx.font = '800 13px Inter, sans-serif';
      const tw = Math.max(260, ctx.measureText(promptText).width + 36);
      const px = Math.max(16, Math.min(WORLD_W - tw - 16, player.x - tw / 2));
      const py = Math.max(72, player.y - 54);

      ctx.fillStyle = '#f9b612';
      drawRoundedRect(px, py, tw, 32, 8);
      ctx.fill();
      ctx.strokeStyle = '#07153a';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#07153a';
      ctx.textAlign = 'center';
      ctx.fillText(promptText, px + tw / 2, py + 20);
    }
  }

  function loop() {
    rafId = requestAnimationFrame(loop);
    update();
    render();
  }

  function init(canvasEl, callbacks = {}) {
    if (!canvasEl) return;
    canvas = canvasEl;
    canvas.width = WORLD_W;
    canvas.height = WORLD_H;
    ctx = canvas.getContext('2d');
    onEnterStation = callbacks.onEnterStation || null;
    onStatusChange = callbacks.onStatusChange || null;

    window.addEventListener('keydown', (e) => {
      if (!isStoreInteractable()) return;
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.preventDefault();
      }
      if (k === 'e' || k === 'enter' || k === ' ') {
        if (nearbyStation) {
          e.preventDefault();
          triggerNearby();
        }
        return;
      }
      keys.add(k);
    });

    window.addEventListener('keyup', (e) => {
      keys.delete(e.key.toLowerCase());
    });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * WORLD_W;
      const my = ((e.clientY - rect.top) / rect.height) * WORLD_H;

      // Did user click directly on a station? Walk right to it and enter!
      for (const s of STATIONS) {
        if (mx >= s.x && mx <= s.x + s.w && my >= s.y && my <= s.y + s.h) {
          if (nearbyStation && nearbyStation.id === s.id) {
            triggerNearby();
          } else {
            walkToStation(s.id);
          }
          return;
        }
      }

      // Otherwise walk to clicked floor point
      player.targetX = Math.max(40, Math.min(WORLD_W - 40, mx));
      player.targetY = Math.max(82, Math.min(WORLD_H - 36, my));
      player._autoEnterId = null;
    });

    if (rafId) cancelAnimationFrame(rafId);
    loop();
  }

  return { STATIONS, init, walkToStation, triggerNearby };
})();
