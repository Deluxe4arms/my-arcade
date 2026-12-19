/* Built-in Instant Play HTML5 Canvas Arcade Games (Keyboard + Gamepad) */
window.PSOmniArcade = (() => {
  const GAMES = [
    {
      id: 'neon-asteroids',
      title: 'Neon Starfighter',
      tag: 'ARCADE SHOOTER',
      icon: '🚀',
      gradient: 'linear-gradient(135deg, #0047ab, #00b4d8)',
      desc: 'Fast-paced retro space shooter. Dodge neon asteroid fields, blast incoming drone waves, and chase high scores.',
      controls: 'Move: Arrow Keys / WASD / Left Stick · Shoot: Space / Cross (✕) · Pause: P',
    },
    {
      id: 'cyber-blocks',
      title: 'Cyber Blocks DX',
      tag: 'PUZZLE',
      icon: '🧱',
      gradient: 'linear-gradient(135deg, #4b1d95, #0077ff)',
      desc: 'Classic falling-block puzzle action with ghost piece preview, hard drop, progressive speed levels, and combo scoring.',
      controls: 'Move: ◀ ▶ / A D · Rotate: ▲ / W / ✕ · Soft Drop: ▼ · Hard Drop: Space · Pause: P',
    },
    {
      id: 'hyper-paddle',
      title: 'Hyper Breaker',
      tag: 'BRICK BREAKER',
      icon: '⚡',
      gradient: 'linear-gradient(135deg, #005f73, #0a9396)',
      desc: 'High-speed neon brick breaker with power-up multiballs, angled paddle physics, and escalating neon stages.',
      controls: 'Move Paddle: Mouse / ◀ ▶ / A D / Left Stick · Launch Ball: Space / Click / ✕',
    },
  ];

  let rafId = null;
  let currentGame = null;
  let cleanupFns = [];

  function getBest(id) {
    return Number(localStorage.getItem(`ps_omni_best_${id}`) || 0);
  }

  function setBest(id, score) {
    const prev = getBest(id);
    if (score > prev) {
      localStorage.setItem(`ps_omni_best_${id}`, String(score));
      return score;
    }
    return prev;
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    cleanupFns.forEach((fn) => fn());
    cleanupFns = [];
    currentGame = null;
  }

  function pollGamepad() {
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
    if (!pad) return { lx: 0, ly: 0, fire: false, rotate: false, hardDrop: false, up: false, left: false, right: false, down: false };
    if (window.PS4ArcadeControllers) {
      const st = window.PS4ArcadeControllers.readNormalizedState(pad);
      if (st) {
        return {
          lx: st.lx,
          ly: st.ly,
          fire: st.south || st.r2 || st.west,
          rotate: st.north || st.east || st.r1,
          hardDrop: st.south || st.r2,
          start: st.start,
          up: st.up || st.ly < -0.45,
          down: st.down || st.ly > 0.45,
          left: st.left || st.lx < -0.45,
          right: st.right || st.lx > 0.45,
        };
      }
    }
    const lx = Math.abs(pad.axes[0] || 0) > 0.25 ? pad.axes[0] : 0;
    const ly = Math.abs(pad.axes[1] || 0) > 0.25 ? pad.axes[1] : 0;
    const btn = (i) => Boolean(pad.buttons[i] && pad.buttons[i].pressed);
    return {
      lx,
      ly,
      fire: btn(0) || btn(2) || btn(7),
      rotate: btn(3) || btn(1) || btn(5),
      hardDrop: btn(0) || btn(7),
      start: btn(9),
      up: btn(12) || ly < -0.45,
      down: btn(13) || ly > 0.45,
      left: btn(14) || lx < -0.45,
      right: btn(15) || lx > 0.45,
    };
  }

  function start(gameId, canvas, onScore) {
    stop();
    const gameMeta = GAMES.find((g) => g.id === gameId);
    if (!gameMeta) return;
    currentGame = gameId;

    const ctx = canvas.getContext('2d');
    // HiDPI / 4K-sharp backing resolution (up to 2x–3x native display density!)
    const W = 900;
    const H = 580;
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const keys = new Set();
    let paused = false;

    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key.toLowerCase() === 'p') paused = !paused;
      keys.add(e.key.toLowerCase());
    };
    const onKeyUp = (e) => keys.delete(e.key.toLowerCase());
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    cleanupFns.push(() => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    });

    const reportScore = (score) => {
      const best = setBest(gameId, score);
      if (onScore) onScore(score, best);
    };
    reportScore(0);

    if (gameId === 'neon-asteroids') {
      runStarfighter(ctx, W, H, keys, () => paused, reportScore);
    } else if (gameId === 'cyber-blocks') {
      runCyberBlocks(ctx, W, H, keys, () => paused, reportScore);
    } else if (gameId === 'hyper-paddle') {
      runHyperBreaker(ctx, canvas, W, H, keys, () => paused, reportScore);
    }
  }

  /* ---- GAME 1: NEON STARFIGHTER ---- */
  function runStarfighter(ctx, W, H, keys, isPaused, reportScore) {
    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      s: Math.random() * 2 + 0.6,
      v: Math.random() * 1.8 + 0.5,
    }));

    const ship = { x: W / 2, y: H - 72, r: 16, speed: 6.2, cooldown: 0, lives: 3, invuln: 0 };
    let bullets = [];
    let enemies = [];
    let particles = [];
    let score = 0;
    let frame = 0;
    let gameOver = false;

    function spawnEnemy() {
      const fast = Math.random() < 0.35;
      enemies.push({
        x: 34 + Math.random() * (W - 68),
        y: -26,
        r: fast ? 14 : 22,
        vy: fast ? 3.2 + Math.min(score / 600, 3.5) : 1.7 + Math.min(score / 900, 2.5),
        vx: (Math.random() - 0.5) * (fast ? 2.4 : 1.1),
        hp: fast ? 1 : 2,
        color: fast ? '#ff5c8a' : '#38b6ff',
      });
    }

    function explode(x, y, color) {
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = Math.random() * 4 + 1;
        particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 28, color });
      }
    }

    function loop() {
      rafId = requestAnimationFrame(loop);
      ctx.fillStyle = '#040a18';
      ctx.fillRect(0, 0, W, H);

      // Stars
      ctx.fillStyle = 'rgba(180,220,255,0.65)';
      stars.forEach((st) => {
        if (!isPaused() && !gameOver) {
          st.y += st.v;
          if (st.y > H) { st.y = 0; st.x = Math.random() * W; }
        }
        ctx.fillRect(st.x, st.y, st.s, st.s);
      });

      if (isPaused()) {
        drawCenterOverlay(ctx, W, H, 'PAUSED', 'Press P to Resume');
        return;
      }

      if (!gameOver) {
        frame++;
        const gp = pollGamepad();
        let dx = 0, dy = 0;
        if (keys.has('arrowleft') || keys.has('a') || gp.left) dx -= 1;
        if (keys.has('arrowright') || keys.has('d') || gp.right) dx += 1;
        if (keys.has('arrowup') || keys.has('w') || gp.up) dy -= 1;
        if (keys.has('arrowdown') || keys.has('s') || gp.down) dy += 1;

        ship.x = Math.max(24, Math.min(W - 24, ship.x + dx * ship.speed));
        ship.y = Math.max(80, Math.min(H - 28, ship.y + dy * ship.speed));
        if (ship.cooldown > 0) ship.cooldown--;
        if (ship.invuln > 0) ship.invuln--;

        if ((keys.has(' ') || gp.fire) && ship.cooldown <= 0) {
          bullets.push({ x: ship.x - 9, y: ship.y - 14, vy: -11 });
          bullets.push({ x: ship.x + 9, y: ship.y - 14, vy: -11 });
          ship.cooldown = 10;
        }

        const spawnEvery = Math.max(16, 44 - Math.floor(score / 180));
        if (frame % spawnEvery === 0) spawnEnemy();

        bullets.forEach((b) => (b.y += b.vy));
        bullets = bullets.filter((b) => b.y > -20);

        enemies.forEach((en) => {
          en.x += en.vx;
          en.y += en.vy;
          if (en.x < en.r || en.x > W - en.r) en.vx *= -1;
        });

        // Collisions
        for (let i = enemies.length - 1; i >= 0; i--) {
          const en = enemies[i];
          if (en.y > H + 30) {
            enemies.splice(i, 1);
            continue;
          }
          for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (Math.hypot(en.x - b.x, en.y - b.y) < en.r + 5) {
              bullets.splice(j, 1);
              en.hp--;
              if (en.hp <= 0) {
                explode(en.x, en.y, en.color);
                enemies.splice(i, 1);
                score += en.r < 18 ? 150 : 100;
                reportScore(score);
                break;
              }
            }
          }
          if (enemies[i] && ship.invuln <= 0 && Math.hypot(en.x - ship.x, en.y - ship.y) < en.r + ship.r - 4) {
            explode(ship.x, ship.y, '#ff4d6d');
            enemies.splice(i, 1);
            ship.lives--;
            ship.invuln = 80;
            if (ship.lives <= 0) gameOver = true;
          }
        }
      }

      // Draw bullets
      ctx.fillStyle = '#70e4ff';
      bullets.forEach((b) => ctx.fillRect(b.x - 2, b.y - 10, 4, 14));

      // Draw enemies
      enemies.forEach((en) => {
        ctx.beginPath();
        ctx.arc(en.x, en.y, en.r, 0, Math.PI * 2);
        ctx.fillStyle = en.color;
        ctx.shadowColor = en.color;
        ctx.shadowBlur = 14;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        ctx.globalAlpha = Math.max(0, p.life / 28);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 4, 4);
      });
      ctx.globalAlpha = 1;
      particles = particles.filter((p) => p.life > 0);

      // Draw ship
      if (!gameOver && (ship.invuln % 8 < 4)) {
        ctx.save();
        ctx.translate(ship.x, ship.y);
        ctx.beginPath();
        ctx.moveTo(0, -20);
        ctx.lineTo(16, 15);
        ctx.lineTo(0, 8);
        ctx.lineTo(-16, 15);
        ctx.closePath();
        ctx.fillStyle = '#38b6ff';
        ctx.shadowColor = '#38b6ff';
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.restore();
      }

      // Lives HUD
      ctx.fillStyle = '#cfe7ff';
      ctx.font = '700 15px Inter, sans-serif';
      ctx.fillText(`LIVES: ${'♥ '.repeat(Math.max(0, ship.lives))}`, 18, 28);

      if (gameOver) {
        drawCenterOverlay(ctx, W, H, 'GAME OVER', `Final Score: ${score} · Click Restart to Play Again`);
      }
    }
    loop();
  }

  /* ---- GAME 2: CYBER BLOCKS DX ---- */
  function runCyberBlocks(ctx, W, H, keys, isPaused, reportScore) {
    const COLS = 10, ROWS = 20, CELL = 26;
    const offsetX = Math.floor((W - COLS * CELL) / 2);
    const offsetY = Math.floor((H - ROWS * CELL) / 2);
    const COLORS = [null, '#00d4ff', '#ffd166', '#b565ff', '#38e59c', '#ff5c8a', '#3a86ff', '#ff9f1c'];
    const SHAPES = [
      [],
      [[1, 1, 1, 1]],
      [[2, 2], [2, 2]],
      [[0, 3, 0], [3, 3, 3]],
      [[0, 4, 4], [4, 4, 0]],
      [[5, 5, 0], [0, 5, 5]],
      [[6, 0, 0], [6, 6, 6]],
      [[0, 0, 7], [7, 7, 7]],
    ];

    const board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    let score = 0;
    let lines = 0;
    let gameOver = false;
    let dropTimer = 0;
    let lastTime = performance.now();
    const gpCool = { x: 0, down: 0, rot: 0, drop: 0 };

    function newPiece() {
      const id = 1 + Math.floor(Math.random() * 7);
      const shape = SHAPES[id].map((r) => [...r]);
      return { shape, x: Math.floor((COLS - shape[0].length) / 2), y: 0 };
    }

    let piece = newPiece();

    function collide(px, py, shape) {
      for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[r].length; c++) {
          if (!shape[r][c]) continue;
          const nx = px + c, ny = py + r;
          if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
          if (ny >= 0 && board[ny][nx]) return true;
        }
      }
      return false;
    }

    function rotate(shape) {
      return shape[0].map((_, i) => shape.map((row) => row[i]).reverse());
    }

    function merge() {
      piece.shape.forEach((row, r) =>
        row.forEach((v, c) => {
          if (v && piece.y + r >= 0) board[piece.y + r][piece.x + c] = v;
        })
      );
      let cleared = 0;
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r].every((v) => v !== 0)) {
          board.splice(r, 1);
          board.unshift(Array(COLS).fill(0));
          cleared++;
          r++;
        }
      }
      if (cleared > 0) {
        lines += cleared;
        score += [0, 100, 300, 500, 800][cleared] || 1000;
        reportScore(score);
      }
      piece = newPiece();
      if (collide(piece.x, piece.y, piece.shape)) gameOver = true;
    }

    const onControl = (e) => {
      if (isPaused() || gameOver) return;
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') {
        if (!collide(piece.x - 1, piece.y, piece.shape)) piece.x--;
      } else if (k === 'arrowright' || k === 'd') {
        if (!collide(piece.x + 1, piece.y, piece.shape)) piece.x++;
      } else if (k === 'arrowdown' || k === 's') {
        if (!collide(piece.x, piece.y + 1, piece.shape)) piece.y++;
      } else if (k === 'arrowup' || k === 'w') {
        const rot = rotate(piece.shape);
        if (!collide(piece.x, piece.y, rot)) piece.shape = rot;
      } else if (k === ' ') {
        while (!collide(piece.x, piece.y + 1, piece.shape)) piece.y++;
        merge();
      }
    };
    window.addEventListener('keydown', onControl);
    cleanupFns.push(() => window.removeEventListener('keydown', onControl));

    function drawCell(x, y, color, alpha = 1) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(offsetX + x * CELL + 1, offsetY + y * CELL + 1, CELL - 2, CELL - 2);
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      rafId = requestAnimationFrame(loop);
      const dt = now - lastTime;
      lastTime = now;

      ctx.fillStyle = '#050b1c';
      ctx.fillRect(0, 0, W, H);

      // Grid background
      ctx.fillStyle = '#091533';
      ctx.fillRect(offsetX, offsetY, COLS * CELL, ROWS * CELL);
      ctx.strokeStyle = 'rgba(110, 180, 255, 0.25)';
      ctx.strokeRect(offsetX, offsetY, COLS * CELL, ROWS * CELL);

      if (!isPaused() && !gameOver) {
        // Xbox / PS4 / PS3 Gamepad support for Cyber Blocks DX
        const gp = pollGamepad();
        if (gp.left && now - gpCool.x > 115) {
          gpCool.x = now;
          if (!collide(piece.x - 1, piece.y, piece.shape)) piece.x--;
        } else if (gp.right && now - gpCool.x > 115) {
          gpCool.x = now;
          if (!collide(piece.x + 1, piece.y, piece.shape)) piece.x++;
        }
        if (gp.down && now - gpCool.down > 65) {
          gpCool.down = now;
          if (!collide(piece.x, piece.y + 1, piece.shape)) piece.y++;
        }
        if ((gp.up || gp.rotate) && now - gpCool.rot > 190) {
          gpCool.rot = now;
          const rot = rotate(piece.shape);
          if (!collide(piece.x, piece.y, rot)) piece.shape = rot;
        }
        if (gp.hardDrop && now - gpCool.drop > 280) {
          gpCool.drop = now;
          while (!collide(piece.x, piece.y + 1, piece.shape)) piece.y++;
          merge();
        }

        const interval = Math.max(120, 620 - Math.floor(lines / 5) * 55);
        dropTimer += dt;
        if (dropTimer >= interval) {
          dropTimer = 0;
          if (!collide(piece.x, piece.y + 1, piece.shape)) {
            piece.y++;
          } else {
            merge();
          }
        }
      }

      // Draw board
      board.forEach((row, r) => row.forEach((v, c) => v && drawCell(c, r, COLORS[v])));

      // Ghost piece
      let gy = piece.y;
      while (!collide(piece.x, gy + 1, piece.shape)) gy++;
      piece.shape.forEach((row, r) =>
        row.forEach((v, c) => v && drawCell(piece.x + c, gy + r, COLORS[v], 0.22))
      );

      // Active piece
      piece.shape.forEach((row, r) =>
        row.forEach((v, c) => v && drawCell(piece.x + c, piece.y + r, COLORS[v]))
      );

      ctx.fillStyle = '#cfe7ff';
      ctx.font = '700 15px Inter, sans-serif';
      ctx.fillText(`LINES: ${lines}`, 24, 40);
      ctx.fillText(`LEVEL: ${1 + Math.floor(lines / 5)}`, 24, 66);

      if (isPaused()) drawCenterOverlay(ctx, W, H, 'PAUSED', 'Press P to Resume');
      if (gameOver) drawCenterOverlay(ctx, W, H, 'GAME OVER', `Score: ${score} · Lines: ${lines}`);
    }
    rafId = requestAnimationFrame(loop);
  }

  /* ---- GAME 3: HYPER BREAKER ---- */
  function runHyperBreaker(ctx, canvas, W, H, keys, isPaused, reportScore) {
    const paddle = { w: 124, h: 14, x: W / 2 - 62, y: H - 36, speed: 9 };
    const ball = { x: W / 2, y: H - 56, vx: 4.5, vy: -5.2, r: 8, stuck: true };
    const rows = 6, cols = 10;
    const bw = (W - 96) / cols, bh = 24;
    const rowColors = ['#ff5c8a', '#ff9f1c', '#ffd166', '#38e59c', '#38b6ff', '#8c7ae6'];
    let bricks = [];
    let score = 0;
    let lives = 3;
    let gameOver = false;

    function buildBricks() {
      bricks = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          bricks.push({ x: 48 + c * bw + 4, y: 66 + r * (bh + 8), w: bw - 8, h: bh, color: rowColors[r], alive: true });
        }
      }
    }
    buildBricks();

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const mx = ((clientX - rect.left) / rect.width) * W;
      paddle.x = Math.max(10, Math.min(W - paddle.w - 10, mx - paddle.w / 2));
    };
    const onClick = () => {
      if (ball.stuck && !gameOver) ball.stuck = false;
    };
    canvas.addEventListener('mousemove', onPointerMove);
    canvas.addEventListener('touchmove', onPointerMove, { passive: true });
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('touchstart', onClick, { passive: true });
    cleanupFns.push(() => {
      canvas.removeEventListener('mousemove', onPointerMove);
      canvas.removeEventListener('touchmove', onPointerMove);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('touchstart', onClick);
    });

    function loop() {
      rafId = requestAnimationFrame(loop);
      ctx.fillStyle = '#050b1c';
      ctx.fillRect(0, 0, W, H);

      if (!isPaused() && !gameOver) {
        const gp = pollGamepad();
        if (keys.has('arrowleft') || keys.has('a') || gp.left) paddle.x -= paddle.speed;
        if (keys.has('arrowright') || keys.has('d') || gp.right) paddle.x += paddle.speed;
        paddle.x = Math.max(10, Math.min(W - paddle.w - 10, paddle.x));

        if (ball.stuck) {
          ball.x = paddle.x + paddle.w / 2;
          ball.y = paddle.y - ball.r - 2;
          if (keys.has(' ') || gp.fire) ball.stuck = false;
        } else {
          ball.x += ball.vx;
          ball.y += ball.vy;

          if (ball.x < ball.r || ball.x > W - ball.r) ball.vx *= -1;
          if (ball.y < ball.r) ball.vy *= -1;

          // Paddle hit
          if (
            ball.vy > 0 &&
            ball.y + ball.r >= paddle.y &&
            ball.y - ball.r <= paddle.y + paddle.h &&
            ball.x >= paddle.x &&
            ball.x <= paddle.x + paddle.w
          ) {
            const rel = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
            ball.vx = rel * 7.2;
            ball.vy = -Math.abs(ball.vy);
          }

          // Brick collisions
          let remaining = 0;
          bricks.forEach((b) => {
            if (!b.alive) return;
            remaining++;
            if (
              ball.x + ball.r > b.x &&
              ball.x - ball.r < b.x + b.w &&
              ball.y + ball.r > b.y &&
              ball.y - ball.r < b.y + b.h
            ) {
              b.alive = false;
              ball.vy *= -1;
              score += 50;
              reportScore(score);
            }
          });
          if (remaining === 0) {
            buildBricks();
            ball.stuck = true;
            ball.vy = -Math.min(8, Math.abs(ball.vy) + 0.6);
          }

          if (ball.y > H + 20) {
            lives--;
            if (lives <= 0) {
              gameOver = true;
            } else {
              ball.stuck = true;
              ball.vx = 4.5;
              ball.vy = -5.2;
            }
          }
        }
      }

      // Draw bricks
      bricks.forEach((b) => {
        if (!b.alive) return;
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.w, b.h);
      });

      // Draw paddle
      ctx.fillStyle = '#38b6ff';
      ctx.shadowColor = '#38b6ff';
      ctx.shadowBlur = 14;
      ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);
      ctx.shadowBlur = 0;

      // Draw ball
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      ctx.fillStyle = '#cfe7ff';
      ctx.font = '700 15px Inter, sans-serif';
      ctx.fillText(`LIVES: ${'♥ '.repeat(Math.max(0, lives))}`, 18, 30);

      if (ball.stuck && !gameOver) {
        ctx.fillStyle = 'rgba(220,240,255,0.85)';
        ctx.font = '600 15px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Press SPACE or Click to Launch Ball', W / 2, H / 2 + 50);
        ctx.textAlign = 'left';
      }

      if (isPaused()) drawCenterOverlay(ctx, W, H, 'PAUSED', 'Press P to Resume');
      if (gameOver) drawCenterOverlay(ctx, W, H, 'GAME OVER', `Final Score: ${score} · Click Restart to Play Again`);
    }
    loop();
  }

  function drawCenterOverlay(ctx, W, H, title, sub) {
    ctx.fillStyle = 'rgba(3, 10, 26, 0.72)';
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px Inter, sans-serif';
    ctx.fillText(title, W / 2, H / 2 - 10);
    ctx.fillStyle = '#9dd4ff';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText(sub, W / 2, H / 2 + 24);
    ctx.textAlign = 'left';
  }

  return { GAMES, start, stop, getBest };
})();
