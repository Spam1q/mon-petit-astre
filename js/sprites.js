window.GAME = window.GAME || {};

window.GAME.Sprites = (() => {
  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function pxl(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), 2, 2);
  }

  function drawHeart(ctx, x, y, size = 16, color = '#ff2a55') {
    const s = Math.max(2, Math.floor(size / 9));
    const ox = Math.round(x - (s * 9) / 2);
    const oy = Math.round(y - (s * 9) / 2);
    const p = [
      [0,1,1,0,0,0,1,1,0],
      [1,1,1,1,0,1,1,1,1],
      [1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1],
      [0,1,1,1,1,1,1,1,0],
      [0,0,1,1,1,1,1,0,0],
      [0,0,0,1,1,1,0,0,0],
      [0,0,0,0,1,0,0,0,0]
    ];
    ctx.fillStyle = color;
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (p[r][c]) ctx.fillRect(ox + c * s, oy + r * s, s, s);
      }
    }
  }

  function drawArina(ctx, x, y, dir = 'down', step = 0, moving = false) {
    const bob = moving ? Math.round(Math.abs(Math.sin(step * 4)) * -2) : 0;
    const legL = moving ? Math.round(Math.sin(step * 4) * 3) : 0;
    const legR = moving ? Math.round(-Math.sin(step * 4) * 3) : 0;

    px(ctx, x + 4, y + 36, 20, 5, 'rgba(0,0,0,0.42)');

    px(ctx, x + 7, y + 26 + legL * 0.4, 2, 11, '#2c3854');
    px(ctx, x + 9, y + 26 + legL * 0.4, 3, 11, '#43567d');
    px(ctx, x + 16, y + 26 + legR * 0.4, 2, 11, '#2c3854');
    px(ctx, x + 18, y + 26 + legR * 0.4, 3, 11, '#43567d');

    px(ctx, x + 6, y + 35 + legL * 0.4, 6, 3, '#6b422e');
    px(ctx, x + 16, y + 35 + legR * 0.4, 6, 3, '#6b422e');

    px(ctx, x + 5, y + 14 + bob, 18, 5, '#fad4e1');
    px(ctx, x + 5, y + 19 + bob, 18, 5, '#f0b6ca');
    px(ctx, x + 5, y + 24 + bob, 18, 3, '#d48da5');
    px(ctx, x + 11, y + 14 + bob, 6, 3, '#fff7fa');
    px(ctx, x + 2, y + 15 + bob + legR * 0.3, 3, 10, '#f4c0d2');
    px(ctx, x + 23, y + 15 + bob + legL * 0.3, 3, 10, '#f4c0d2');

    px(ctx, x + 3, y + bob, 22, 21, '#b84b1d');
    px(ctx, x + 4, y + 13 + bob, 20, 9, '#d6622c');

    if (dir === 'up') {
      px(ctx, x + 3, y + bob, 22, 22, '#b84b1d');
      px(ctx, x + 5, y + bob, 18, 5, '#d6622c');
      px(ctx, x + 3, y + 3 + bob, 2, 17, '#f6e2b8');
      px(ctx, x + 23, y + 3 + bob, 2, 17, '#f6e2b8');
    } else if (dir === 'left') {
      px(ctx, x + 3, y + bob, 22, 21, '#b84b1d');
      px(ctx, x + 5, y + 3 + bob, 12, 12, '#f5cfa8');
      px(ctx, x + 5, y + bob, 6, 3, '#f6e2b8');
      px(ctx, x + 11, y + bob, 14, 4, '#d6622c');
      px(ctx, x + 17, y + 3 + bob, 3, 17, '#f6e2b8');
      px(ctx, x + 20, y + 2 + bob, 5, 18, '#b84b1d');
      px(ctx, x + 8, y + 7 + bob, 2, 3, '#2b4946');
      pxl(ctx, x + 8, y + 7 + bob, '#ffffff');
      px(ctx, x + 9, y + 10 + bob, 2, 1, '#e87c8c');
      px(ctx, x + 6, y + 12 + bob, 3, 1, '#b85c5c');
    } else if (dir === 'right') {
      px(ctx, x + 3, y + bob, 22, 21, '#b84b1d');
      px(ctx, x + 11, y + 3 + bob, 12, 12, '#f5cfa8');
      px(ctx, x + 17, y + bob, 6, 3, '#f6e2b8');
      px(ctx, x + 3, y + bob, 14, 4, '#d6622c');
      px(ctx, x + 8, y + 3 + bob, 3, 17, '#f6e2b8');
      px(ctx, x + 3, y + 2 + bob, 5, 18, '#b84b1d');
      px(ctx, x + 18, y + 7 + bob, 2, 3, '#2b4946');
      pxl(ctx, x + 19, y + 7 + bob, '#ffffff');
      px(ctx, x + 17, y + 10 + bob, 2, 1, '#e87c8c');
      px(ctx, x + 19, y + 12 + bob, 3, 1, '#b85c5c');
    } else {
      px(ctx, x + 7, y + 3 + bob, 14, 12, '#f5cfa8');
      px(ctx, x + 3, y + bob, 4, 20, '#b84b1d');
      px(ctx, x + 21, y + bob, 4, 20, '#b84b1d');
      px(ctx, x + 7, y + bob, 14, 3, '#f6e2b8');
      px(ctx, x + 6, y + 3 + bob, 2, 14, '#f6e2b8');
      px(ctx, x + 20, y + 3 + bob, 2, 14, '#f6e2b8');
      px(ctx, x + 10, y + 7 + bob, 2, 3, '#2b4946');
      px(ctx, x + 16, y + 7 + bob, 2, 3, '#2b4946');
      pxl(ctx, x + 10, y + 7 + bob, '#ffffff');
      pxl(ctx, x + 16, y + 7 + bob, '#ffffff');
      px(ctx, x + 8, y + 10 + bob, 2, 1, '#e87c8c');
      px(ctx, x + 18, y + 10 + bob, 2, 1, '#e87c8c');
      px(ctx, x + 12, y + 12 + bob, 4, 1, '#b85c5c');
    }
  }

  // Тимофей без шапки (с русыми волосами) — для начального мульта
  function drawTimBareHead(ctx, x, y, dir = 'down', step = 0, moving = false) {
    const bob = moving ? Math.round(Math.abs(Math.sin(step * 4)) * -2) : 0;
    const legL = moving ? Math.round(Math.sin(step * 4) * 3) : 0;
    const legR = moving ? Math.round(-Math.sin(step * 4) * 3) : 0;

    px(ctx, x + 3, y + 40, 24, 5, 'rgba(0,0,0,0.42)');
    px(ctx, x + 6, y + 27 + legL * 0.4, 7, 14, '#1b202e');
    px(ctx, x + 17, y + 27 + legR * 0.4, 7, 14, '#1b202e');
    px(ctx, x + 5, y + 39 + legL * 0.4, 8, 3, '#cbc6ba');
    px(ctx, x + 17, y + 39 + legR * 0.4, 8, 3, '#cbc6ba');

    px(ctx, x + 4, y + 11 + bob, 22, 8, '#585e6b');
    px(ctx, x + 4, y + 19 + bob, 22, 9, '#3d414a');
    px(ctx, x + 1, y + 12 + bob + legR * 0.3, 3, 11, '#4c515c');
    px(ctx, x + 26, y + 12 + bob + legL * 0.3, 3, 11, '#4c515c');

    px(ctx, x + 6, y + 8 + bob, 18, 5, '#7c8a80');
    px(ctx, x + 12, y + 8 + bob, 5, 5, '#dcd5c8');
    px(ctx, x + 18, y + 12 + bob, 5, 10, '#8d988b');
    px(ctx, x + 20, y + 12 + bob, 2, 10, '#dcd5c8');

    const rusHairMain = '#9e8463';
    const rusHairLight = '#b89e7c';

    if (dir === 'up') {
      px(ctx, x + 5, y - 10 + bob, 20, 18, rusHairMain);
      px(ctx, x + 7, y - 12 + bob, 16, 4, rusHairLight);
    } else if (dir === 'left') {
      px(ctx, x + 6, y - 9 + bob, 18, 16, rusHairMain);
      px(ctx, x + 6, y - 4 + bob, 13, 11, '#f5cfa8');
      px(ctx, x + 6, y - 11 + bob, 16, 4, rusHairLight);
      px(ctx, x + 19, y - 7 + bob, 5, 15, rusHairMain);
      px(ctx, x + 9, y - 1 + bob, 2, 3, '#2d4c6e');
      pxl(ctx, x + 10, y - 1 + bob, '#ffffff');
    } else if (dir === 'right') {
      px(ctx, x + 6, y - 9 + bob, 18, 16, rusHairMain);
      px(ctx, x + 11, y - 4 + bob, 13, 11, '#f5cfa8');
      px(ctx, x + 8, y - 11 + bob, 16, 4, rusHairLight);
      px(ctx, x + 6, y - 7 + bob, 5, 15, rusHairMain);
      px(ctx, x + 19, y - 1 + bob, 2, 3, '#2d4c6e');
      pxl(ctx, x + 20, y - 1 + bob, '#ffffff');
    } else {
      px(ctx, x + 7, y - 5 + bob, 16, 12, '#f5cfa8');
      px(ctx, x + 5, y - 10 + bob, 20, 6, rusHairMain);
      px(ctx, x + 7, y - 12 + bob, 16, 3, rusHairLight);
      px(ctx, x + 5, y - 6 + bob, 3, 13, rusHairMain);
      px(ctx, x + 22, y - 6 + bob, 3, 13, rusHairMain);
      px(ctx, x + 8, y - 4 + bob, 3, 3, rusHairLight);
      px(ctx, x + 14, y - 4 + bob, 3, 3, rusHairLight);
      px(ctx, x + 19, y - 4 + bob, 3, 3, rusHairMain);
      px(ctx, x + 11, y - 1 + bob, 2, 3, '#2d4c6e');
      px(ctx, x + 17, y - 1 + bob, 2, 3, '#2d4c6e');
      pxl(ctx, x + 11, y - 1 + bob, '#ffffff');
      pxl(ctx, x + 17, y - 1 + bob, '#ffffff');
      px(ctx, x + 13, y + 4 + bob, 4, 1, '#b87668');
    }
  }

  // Тимофей с чёрной шапкой бини и русыми волосами
  function drawTimWalker(ctx, x, y, dir = 'down', step = 0, moving = false) {
    const bob = moving ? Math.round(Math.abs(Math.sin(step * 4)) * -2) : 0;
    const legL = moving ? Math.round(Math.sin(step * 4) * 3) : 0;
    const legR = moving ? Math.round(-Math.sin(step * 4) * 3) : 0;

    px(ctx, x + 3, y + 40, 24, 5, 'rgba(0,0,0,0.42)');

    px(ctx, x + 6, y + 27 + legL * 0.4, 7, 14, '#1b202e');
    px(ctx, x + 17, y + 27 + legR * 0.4, 7, 14, '#1b202e');
    px(ctx, x + 5, y + 39 + legL * 0.4, 8, 3, '#cbc6ba');
    px(ctx, x + 17, y + 39 + legR * 0.4, 8, 3, '#cbc6ba');

    px(ctx, x + 4, y + 11 + bob, 22, 8, '#585e6b');
    px(ctx, x + 4, y + 19 + bob, 22, 9, '#3d414a');
    px(ctx, x + 1, y + 12 + bob + legR * 0.3, 3, 11, '#4c515c');
    px(ctx, x + 26, y + 12 + bob + legL * 0.3, 3, 11, '#4c515c');

    px(ctx, x + 6, y + 8 + bob, 18, 5, '#7c8a80');
    px(ctx, x + 12, y + 8 + bob, 5, 5, '#dcd5c8');
    px(ctx, x + 18, y + 12 + bob, 5, 10, '#8d988b');
    px(ctx, x + 20, y + 12 + bob, 2, 10, '#dcd5c8');
    px(ctx, x + 18, y + 22 + bob, 1, 3, '#dcd5c8');
    px(ctx, x + 20, y + 22 + bob, 1, 3, '#dcd5c8');
    px(ctx, x + 22, y + 22 + bob, 1, 3, '#dcd5c8');

    const rusHairMain = '#9e8463';
    const rusHairLight = '#b89e7c';

    if (dir === 'up') {
      px(ctx, x + 5, y - 6 + bob, 20, 15, rusHairMain);
      px(ctx, x + 6, y - 12 + bob, 18, 6, '#14151a');
      px(ctx, x + 5, y - 7 + bob, 20, 3, '#262830');
    } else if (dir === 'left') {
      px(ctx, x + 6, y - 5 + bob, 18, 13, rusHairMain);
      px(ctx, x + 6, y - 4 + bob, 13, 11, '#f5cfa8');
      px(ctx, x + 6, y - 12 + bob, 18, 6, '#14151a');
      px(ctx, x + 5, y - 7 + bob, 20, 3, '#262830');
      px(ctx, x + 19, y - 4 + bob, 5, 12, rusHairMain);
      px(ctx, x + 9, y - 1 + bob, 2, 3, '#2d4c6e');
      pxl(ctx, x + 10, y - 1 + bob, '#ffffff');
    } else if (dir === 'right') {
      px(ctx, x + 6, y - 5 + bob, 18, 13, rusHairMain);
      px(ctx, x + 11, y - 4 + bob, 13, 11, '#f5cfa8');
      px(ctx, x + 6, y - 12 + bob, 18, 6, '#14151a');
      px(ctx, x + 5, y - 7 + bob, 20, 3, '#262830');
      px(ctx, x + 6, y - 4 + bob, 5, 12, rusHairMain);
      px(ctx, x + 19, y - 1 + bob, 2, 3, '#2d4c6e');
      pxl(ctx, x + 20, y - 1 + bob, '#ffffff');
    } else {
      px(ctx, x + 7, y - 5 + bob, 16, 12, '#f5cfa8');
      px(ctx, x + 5, y - 5 + bob, 2, 12, rusHairMain);
      px(ctx, x + 23, y - 5 + bob, 2, 12, rusHairMain);
      px(ctx, x + 6, y - 12 + bob, 18, 6, '#14151a');
      px(ctx, x + 5, y - 7 + bob, 20, 3, '#262830');
      px(ctx, x + 7, y - 4 + bob, 3, 2, rusHairLight);
      px(ctx, x + 14, y - 4 + bob, 3, 2, rusHairLight);
      px(ctx, x + 20, y - 4 + bob, 3, 2, rusHairMain);
      px(ctx, x + 11, y - 1 + bob, 2, 3, '#2d4c6e');
      px(ctx, x + 17, y - 1 + bob, 2, 3, '#2d4c6e');
      pxl(ctx, x + 11, y - 1 + bob, '#ffffff');
      pxl(ctx, x + 17, y - 1 + bob, '#ffffff');
      px(ctx, x + 13, y + 4 + bob, 4, 1, '#b87668');
    }
  }

  function drawArinaWinter(ctx, x, y, dir = 'down', step = 0, moving = false) {
    const bob = moving ? Math.round(Math.abs(Math.sin(step * 4)) * -2) : Math.round(Math.sin(step * 0.6) * 1);
    const legL = moving ? Math.round(Math.sin(step * 4) * 3) : 0;
    const legR = moving ? Math.round(-Math.sin(step * 4) * 3) : 0;

    px(ctx, x + 4, y + 36, 20, 5, 'rgba(0,0,0,0.42)');

    px(ctx, x + 7, y + 26 + legL * 0.4, 2, 11, '#2b180f');
    px(ctx, x + 9, y + 26 + legL * 0.4, 3, 11, '#472919');
    px(ctx, x + 16, y + 26 + legR * 0.4, 2, 11, '#2b180f');
    px(ctx, x + 18, y + 26 + legR * 0.4, 3, 11, '#472919');
    px(ctx, x + 6, y + 35 + legL * 0.4, 6, 3, '#1f110a');
    px(ctx, x + 16, y + 35 + legR * 0.4, 6, 3, '#1f110a');

    px(ctx, x + 4, y + 13 + bob, 20, 4, '#5c3723');
    px(ctx, x + 4, y + 17 + bob, 20, 4, '#472919');
    px(ctx, x + 4, y + 21 + bob, 20, 4, '#331c11');
    px(ctx, x + 4, y + 25 + bob, 20, 2, '#24130b');
    px(ctx, x + 1, y + 14 + bob + legR * 0.3, 3, 6, '#5c3723');
    px(ctx, x + 1, y + 20 + bob + legR * 0.3, 3, 5, '#331c11');
    px(ctx, x + 24, y + 14 + bob + legL * 0.3, 3, 6, '#5c3723');
    px(ctx, x + 24, y + 20 + bob + legL * 0.3, 3, 5, '#331c11');

    px(ctx, x + 4, y + 2 + bob, 3, 13, '#14151a');
    px(ctx, x + 21, y + 2 + bob, 3, 13, '#14151a');
    px(ctx, x + 5, y + 12 + bob, 18, 3, '#1d1f26');
    pxl(ctx, x + 3, y + 5 + bob, '#2a2d38');
    pxl(ctx, x + 23, y + 8 + bob, '#2a2d38');

    px(ctx, x + 7, y + 3 + bob, 14, 10, '#f5cfa8');
    px(ctx, x + 5, y - 3 + bob, 18, 6, '#14151a');
    px(ctx, x + 4, y + 1 + bob, 3, 10, '#1e2028');
    px(ctx, x + 21, y + 1 + bob, 3, 10, '#1e2028');

    if (dir === 'up') {
      px(ctx, x + 5, y - 2 + bob, 18, 16, '#14151a');
      px(ctx, x + 4, y + 3 + bob, 20, 11, '#1d1f26');
    } else if (dir === 'left') {
      px(ctx, x + 6, y + 3 + bob, 11, 10, '#f5cfa8');
      px(ctx, x + 17, y + 1 + bob, 6, 13, '#14151a');
      px(ctx, x + 9, y + 7 + bob, 2, 3, '#2b4946');
      pxl(ctx, x + 9, y + 7 + bob, '#ffffff');
      px(ctx, x + 7, y + 11 + bob, 3, 1, '#c76969');
    } else if (dir === 'right') {
      px(ctx, x + 11, y + 3 + bob, 11, 10, '#f5cfa8');
      px(ctx, x + 5, y + 1 + bob, 6, 13, '#14151a');
      px(ctx, x + 17, y + 7 + bob, 2, 3, '#2b4946');
      pxl(ctx, x + 18, y + 7 + bob, '#ffffff');
      px(ctx, x + 18, y + 11 + bob, 3, 1, '#c76969');
    } else {
      px(ctx, x + 10, y + 7 + bob, 2, 3, '#2b4946');
      px(ctx, x + 16, y + 7 + bob, 2, 3, '#2b4946');
      pxl(ctx, x + 10, y + 7 + bob, '#ffffff');
      pxl(ctx, x + 16, y + 7 + bob, '#ffffff');
      px(ctx, x + 8, y + 10 + bob, 2, 1, '#e87c8c');
      px(ctx, x + 18, y + 10 + bob, 2, 1, '#e87c8c');
      px(ctx, x + 12, y + 11 + bob, 4, 1, '#c76969');
    }
  }

  function drawTim(ctx, x, y, tick = 0) {
    drawTimWalker(ctx, x, y, 'down', tick * 0.1, false);
  }

  function drawTimScreen(ctx, x, y, tick = 0) {
    px(ctx, x + 18, y + 58, 36, 8, '#222a45');
    px(ctx, x + 28, y + 50, 16, 10, '#334166');
    px(ctx, x, y, 72, 54, '#0c1226');
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, 72, 54);

    const bob = Math.sin(tick * 0.06) > 0.6 ? -1 : 0;
    px(ctx, x + 25, y + 9 + bob, 22, 8, '#9e8463');
    px(ctx, x + 27, y + 14 + bob, 18, 16, '#f5cfa8');
    px(ctx, x + 31, y + 20 + bob, 2, 3, '#2d4c6e');
    px(ctx, x + 39, y + 20 + bob, 2, 3, '#2d4c6e');
    px(ctx, x + 23, y + 31 + bob, 26, 7, '#7c8a80');
    px(ctx, x + 19, y + 38 + bob, 34, 12, '#4c515c');
    px(ctx, x + 60, y + 5, 6, 6, '#4dff88');
  }

  function drawVideoCircle(ctx, cx, cy, r, tick, borderColor, label, drawContent) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6 + Math.sin(tick * 0.08) * 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    px(ctx, cx - r, cy - r, r * 2, r * 2, '#11162b');
    if (drawContent) drawContent(ctx, cx, cy, r, tick);
    ctx.restore();

    ctx.strokeStyle = borderColor || '#60a5fa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    const prog = ((tick * 0.025) % (Math.PI * 2));
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 3, -Math.PI / 2, -Math.PI / 2 + prog);
    ctx.stroke();

    if (label) {
      ctx.fillStyle = borderColor || '#fff';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, cy + r + 15);
      ctx.textAlign = 'left';
    }
  }

  function drawBlouseCircleContent(ctx, cx, cy, r, tick) {
    px(ctx, cx - r, cy - r, r * 2, r * 2, '#d6cfc7');
    px(ctx, cx - 34, cy - 28, 22, 24, '#e2e8f0');
    px(ctx, cx - 32, cy - 10, 12, 6, '#94a3b8');

    const sway = Math.round(Math.sin(tick * 0.08) * 2);
    px(ctx, cx - 10 + sway, cy + 12, 20, 24, '#232026');
    px(ctx, cx - 18 + sway, cy - 3, 36, 13, '#47261c');
    px(ctx, cx - 24 + sway, cy + 1, 8, 20, '#361c14');
    px(ctx, cx + 16 + sway, cy + 1, 8, 20, '#361c14');
    px(ctx, cx - 10 + sway, cy - 3, 20, 14, '#593023');
    px(ctx, cx - 11 + sway, cy + 9, 22, 4, '#18181b');
    px(ctx, cx - 2 + sway, cy + 9, 4, 4, '#cbd5e1');

    px(ctx, cx - 11 + sway, cy - 22, 22, 16, '#b84b1d');
    px(ctx, cx - 8 + sway, cy - 20, 16, 15, '#f5cfa8');
    px(ctx, cx - 7 + sway, cy - 21, 14, 3, '#f6e2b8');
    px(ctx, cx - 9 + sway, cy - 19, 3, 15, '#f6e2b8');
    px(ctx, cx + 6 + sway, cy - 19, 3, 15, '#f6e2b8');
    px(ctx, cx - 4 + sway, cy - 13, 2, 3, '#2b4946');
    px(ctx, cx + 2 + sway, cy - 13, 2, 3, '#2b4946');
    px(ctx, cx - 3 + sway, cy - 8, 6, 1, '#b85c5c');

    if (Math.floor(tick / 18) % 2 === 0) {
      drawHeart(ctx, cx - 19, cy - 14, 8, '#ff85a2');
      drawHeart(ctx, cx + 19, cy - 10, 8, '#ffd700');
    }
  }

  function drawMolka(ctx, x, y, opts = {}) {
    const tick = opts.tick || 0;
    const facing = opts.facing || 1;
    const meerkat = !!opts.meerkat;
    const barking = !!opts.barking;
    const bounce = Math.round(Math.abs(Math.sin(tick * 0.22)) * (barking ? 3 : 1.5));

    ctx.save();
    px(ctx, x + 5, y + 26, 22, 5, 'rgba(0,0,0,0.38)');

    if (meerkat) {
      const bob = Math.round(Math.sin(tick * 0.2) * 1);
      px(ctx, x + 9, y + 9 + bob, 14, 17, '#dce6f2');
      px(ctx, x + 10, y + 8 + bob, 12, 16, '#ffffff');
      px(ctx, x + 12, y - 6 + bob, 8, 3, '#ff6b9d');
      px(ctx, x + 7, y - 3 + bob, 18, 12, '#ffffff');
      px(ctx, x + 11, y + 1 + bob, 2, 2, '#111');
      px(ctx, x + 19, y + 1 + bob, 2, 2, '#111');
      if (barking) px(ctx, x + 14, y + 6 + bob, 4, 3, '#ff5e7e');
    } else {
      ctx.translate(x + 16, y + 16);
      ctx.scale(facing, 1);
      ctx.translate(-(x + 16), -(y + 16));

      const paw = Math.round(Math.sin(tick * 0.35) * 2);
      px(ctx, x + 1, y + 8 - bounce, 6, 7, '#ffffff');
      px(ctx, x + 7, y + 21 + paw * 0.4, 4, 6, '#eef4fa');
      px(ctx, x + 12, y + 21 - paw * 0.4, 4, 6, '#eef4fa');
      px(ctx, x + 19, y + 21 - paw * 0.4, 4, 6, '#eef4fa');
      px(ctx, x + 23, y + 21 + paw * 0.4, 4, 6, '#eef4fa');
      px(ctx, x + 5, y + 13 - bounce, 22, 10, '#dce6f2');
      px(ctx, x + 6, y + 11 - bounce, 20, 10, '#ffffff');
      px(ctx, x + 17, y + 3 - bounce, 14, 12, '#ffffff');
      px(ctx, x + 20, y + 0 - bounce, 7, 3, '#ff6b9d');
      px(ctx, x + 25, y + 7 - bounce, 2, 2, '#111');
      if (barking) px(ctx, x + 28, y + 11 - bounce, 4, 3, '#ff5e7e');
    }

    ctx.restore();

    if ((Math.floor(tick / 15) % 2) === 0) {
      pxl(ctx, x - 3, y + 2, '#fff5b8');
      pxl(ctx, x + 32, y - 4, '#fff5b8');
    }
  }

  // Тазик с Нилом по фото `40670.jpg`: розово-малиновый глубокий тазик на тёмном полу,
  // полосатый серый кот Нил с белой грудкой и жёлто-зелёными глазами, свёрнутый внутри
  function drawCatNil(ctx, x, y, tick = 0) {
    const tail = Math.round(Math.sin(tick * 0.12) * 2);
    // Тень под тазиком
    px(ctx, x + 2, y + 31, 44, 6, 'rgba(0,0,0,0.45)');
    // Глубокий розово-малиновый тазик с объёмом и ободком
    px(ctx, x + 4, y + 15, 40, 18, '#b52b58');
    px(ctx, x + 7, y + 18, 34, 14, '#8f1d42');
    px(ctx, x + 2, y + 13, 44, 4, '#d93d70');
    px(ctx, x + 6, y + 12, 36, 2, '#f06595');

    // Полосатый серый кот Нил с белой грудкой, свернувшийся калачиком
    px(ctx, x + 12, y + 10, 24, 14, '#9aa3ad');
    px(ctx, x + 14, y + 11, 8, 5, '#6e7782'); // полоски
    px(ctx, x + 24, y + 11, 8, 5, '#6e7782');
    px(ctx, x + 16, y + 17, 14, 7, '#f1f5f9'); // белая грудка
    // Хвостик в полоску
    px(ctx, x + 33, y + 16 + tail * 0.4, 7, 4, '#7d8791');
    px(ctx, x + 37, y + 16 + tail * 0.4, 3, 4, '#475569');

    // Голова и ушки Нила
    px(ctx, x + 8, y + 4, 16, 13, '#a3acb8');
    px(ctx, x + 9, y + 0, 4, 5, '#9aa3ad');
    px(ctx, x + 19, y + 0, 4, 5, '#9aa3ad');
    px(ctx, x + 10, y + 1, 2, 3, '#fbcfe8'); // розовый внутри ушка
    px(ctx, x + 20, y + 1, 2, 3, '#fbcfe8');
    // Жёлто-зелёные глаза и розовый носик
    px(ctx, x + 10, y + 9, 4, 3, '#d9f99d');
    px(ctx, x + 18, y + 9, 4, 3, '#d9f99d');
    pxl(ctx, x + 12, y + 9, '#1e293b');
    pxl(ctx, x + 20, y + 9, '#1e293b');
    pxl(ctx, x + 15, y + 12, '#fda4af');
  }

  // Стилизованный фон комнаты Арины по фото `40669.jpg` (серые фактурные стены,
  // косметический столик/полочки слева, кровать и подушки справа, серый ковёр)
  function drawArinaRoomStyle(ctx, roomW, roomH, tick = 0) {
    // Серые фактурные стены с мягкими мазками
    px(ctx, 30, 80, roomW - 60, roomH - 110, '#6e7178');
    for (let sx = 50; sx < roomW - 60; sx += 44) {
      for (let sy = 90; sy < roomH - 130; sy += 38) {
        const tone = ((sx * 7 + sy * 13) % 3 === 0) ? '#7a7d85' : '#63666d';
        px(ctx, sx, sy, 28, 14, tone);
      }
    }

    // Пушистый серый коврик по центру пола
    px(ctx, 210, 220, 390, 200, '#4b4e56');
    px(ctx, 218, 228, 374, 184, '#585c66');
    px(ctx, 226, 236, 358, 168, '#636773');

    // Косметический столик и полочки слева (по фото 40669.jpg)
    px(ctx, 56, 250, 72, 92, '#d4d8e0');
    px(ctx, 60, 254, 64, 12, '#f1f5f9');
    px(ctx, 64, 244, 12, 10, '#f472b6');
    px(ctx, 82, 242, 10, 12, '#38bdf8');
    px(ctx, 98, 245, 14, 9, '#c084fc');

    // Уютный уголок с кроватью и пёстрыми подушками справа
    px(ctx, 640, 230, 130, 110, '#4a4d54');
    px(ctx, 646, 236, 118, 98, '#3f2e2b');
    px(ctx, 654, 244, 52, 34, '#e2e8f0'); // подушка
    px(ctx, 712, 244, 44, 34, '#cbd5e1');
    px(ctx, 654, 284, 102, 42, '#dc2626'); // плед с узором
    px(ctx, 668, 292, 22, 10, '#fbbf24');
    px(ctx, 708, 300, 26, 10, '#f8fafc');
  }

  function drawFerret(ctx, x, y, tick = 0) {
    const hop = Math.round(Math.abs(Math.sin(tick * 0.18)) * 2);
    px(ctx, x + 4, y + 20, 26, 4, 'rgba(0,0,0,0.35)');
    px(ctx, x + 4, y + 11 - hop, 24, 9, '#a68966');
    px(ctx, x + 2, y + 14 - hop, 6, 5, '#4a3728');
    px(ctx, x + 22, y + 7 - hop, 10, 9, '#4a3728');
    px(ctx, x + 24, y + 9 - hop, 7, 5, '#f5ebe0');
    pxl(ctx, x + 28, y + 10 - hop, '#111');
  }

  function drawSaveStar(ctx, x, y, tick = 0) {
    const p = Math.sin(tick * 0.1) * 2.5;
    ctx.fillStyle = 'rgba(255, 215, 0, 0.22)';
    ctx.beginPath();
    ctx.arc(x + 16, y + 16, 18 + p, 0, Math.PI * 2);
    ctx.fill();
    px(ctx, x + 12, y + 2 - p, 8, 28 + p * 2, '#ffd700');
    px(ctx, x + 2 - p, y + 12, 28 + p * 2, 8, '#ffd700');
    px(ctx, x + 13, y + 13, 6, 6, '#fff');
  }

  function drawPortrait(ctx, speaker, emotion, x, y, tick = 0) {
    px(ctx, x, y, 76, 76, '#0c0c14');
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 76, 76);

    const talking = Math.floor(tick / 6) % 2 === 0;

    if (speaker === 'ARINA') {
      px(ctx, x + 12, y + 14, 52, 54, '#b84b1d');
      px(ctx, x + 20, y + 18, 36, 38, '#f5cfa8');
      px(ctx, x + 15, y + 8, 46, 4, '#f6e2b8');
      px(ctx, x + 15, y + 18, 5, 36, '#f6e2b8');
      px(ctx, x + 56, y + 18, 5, 36, '#f6e2b8');
      px(ctx, x + 28, y + 31, 5, 6, '#2b4946');
      px(ctx, x + 43, y + 31, 5, 6, '#2b4946');
      px(ctx, x + 29, y + 32, 2, 2, '#ffffff');
      px(ctx, x + 44, y + 32, 2, 2, '#ffffff');
      if (emotion === 'blush' || emotion === 'happy') {
        px(ctx, x + 22, y + 39, 7, 3, '#ff85a2');
        px(ctx, x + 47, y + 39, 7, 3, '#ff85a2');
      }
      px(ctx, x + 34, y + 46, 8, talking || emotion === 'happy' ? 3 : 2, '#7a3b3b');
      px(ctx, x + 18, y + 58, 40, 16, '#f4c4d4');
    } else if (speaker === 'TIM') {
      px(ctx, x + 16, y + 10, 44, 14, '#9e8463');
      px(ctx, x + 20, y + 20, 36, 36, '#f5cfa8');
      px(ctx, x + 18, y + 18, 9, 6, '#b89e7c');
      px(ctx, x + 31, y + 18, 11, 5, '#9e8463');
      px(ctx, x + 46, y + 18, 10, 6, '#b89e7c');
      px(ctx, x + 28, y + 31, 5, 5, '#2d4c6e');
      px(ctx, x + 43, y + 31, 5, 5, '#2d4c6e');
      px(ctx, x + 29, y + 32, 2, 2, '#ffffff');
      px(ctx, x + 44, y + 32, 2, 2, '#ffffff');
      if (emotion === 'blush') {
        px(ctx, x + 22, y + 39, 7, 3, '#ff85a2');
        px(ctx, x + 47, y + 39, 7, 3, '#ff85a2');
      }
      px(ctx, x + 33, y + 46, 10, talking || emotion === 'happy' || emotion === 'blush' ? 3 : 2, '#8b4538');
      px(ctx, x + 16, y + 56, 44, 18, '#5c6b8a');
    } else if (speaker === 'MOLKA') {
      px(ctx, x + 10, y + 24, 56, 38, '#e6eef8');
      px(ctx, x + 16, y + 18, 44, 42, '#ffffff');
      px(ctx, x + 26, y + 10, 24, 8, '#ff6b9d');
      px(ctx, x + 25, y + 32, 6, 6, '#111');
      px(ctx, x + 45, y + 32, 6, 6, '#111');
      px(ctx, x + 35, y + 41, 6, 4, '#111');
      if (emotion === 'bark') px(ctx, x + 33, y + 47, 10, 7, '#ff5e7e');
    } else if (speaker === 'NIL') {
      px(ctx, x + 10, y + 44, 56, 22, '#b52b58');
      px(ctx, x + 8, y + 41, 60, 5, '#d93d70');
      px(ctx, x + 18, y + 20, 40, 24, '#a3acb8');
      px(ctx, x + 18, y + 10, 12, 12, '#9aa3ad');
      px(ctx, x + 46, y + 10, 12, 12, '#9aa3ad');
      px(ctx, x + 24, y + 32, 9, 5, '#d9f99d');
      px(ctx, x + 43, y + 32, 9, 5, '#d9f99d');
      px(ctx, x + 28, y + 32, 2, 5, '#111');
      px(ctx, x + 47, y + 32, 2, 5, '#111');
    }
  }

  function drawFlamePet(ctx, x, y, tick = 0, mode = 'pumpkin') {
    const hover = Math.round(Math.sin(tick * 0.14) * 3);
    px(ctx, x + 6, y + 32, 24, 5, 'rgba(0,0,0,0.4)');
    if (mode === 'duck') {
      px(ctx, x + 6, y + 8 + hover, 24, 20, '#ffe066');
      px(ctx, x + 10, y + 3 + hover, 16, 8, '#ffd43b');
      px(ctx, x + 26, y + 14 + hover, 7, 5, '#ff7b00');
      px(ctx, x + 20, y + 11 + hover, 3, 3, '#111');
      px(ctx, x + 15, y - 2 + hover, 6, 5, '#ff5e3a');
    } else {
      px(ctx, x + 4, y + 8 + hover, 28, 20, '#ff7b00');
      px(ctx, x + 9, y + 6 + hover, 18, 22, '#ff9f1c');
      px(ctx, x + 15, y + 1 + hover, 6, 6, '#4dff88');
      px(ctx, x + 10, y + 13 + hover, 4, 4, '#fff59d');
      px(ctx, x + 22, y + 13 + hover, 4, 4, '#fff59d');
      px(ctx, x + 13, y + 21 + hover, 10, 3, '#fff59d');
    }
  }

  function drawLegoBox(ctx, x, y) {
    px(ctx, x, y + 6, 46, 28, '#c92a2a');
    px(ctx, x + 2, y + 8, 42, 24, '#e03131');
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + 6, 46, 28);
    px(ctx, x + 5, y + 1, 9, 5, '#ff6b6b');
    px(ctx, x + 18, y + 1, 9, 5, '#4dabf7');
    px(ctx, x + 31, y + 1, 9, 5, '#ffd43b');
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('LEGO', x + 10, y + 24);
  }

  function drawRobonyasha(ctx, x, y, tick = 0) {
    const jitter = Math.sin(tick * 0.4) > 0.8 ? 1 : 0;
    px(ctx, x + 6 + jitter, y + 22, 26, 12, '#495057');
    px(ctx, x + 3, y + 26, 5, 8, '#111');
    px(ctx, x + 30, y + 26, 5, 8, '#111');
    px(ctx, x + 8 + jitter, y + 8, 22, 15, '#adb5bd');
    px(ctx, x + 12 + jitter, y + 13, 5, 4, Math.floor(tick / 15) % 2 === 0 ? '#ff2a55' : '#661122');
    px(ctx, x + 21 + jitter, y + 13, 5, 4, Math.floor(tick / 15) % 2 === 0 ? '#ff2a55' : '#661122');
    px(ctx, x + 18 + jitter, y + 2, 2, 6, '#ffd700');
  }

  function drawPracticeBook(ctx, x, y) {
    px(ctx, x + 2, y + 12, 36, 22, '#ced4da');
    px(ctx, x + 4, y + 8, 36, 22, '#e9ecef');
    px(ctx, x + 6, y + 4, 36, 22, '#ffffff');
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 6, y + 4, 36, 22);
    ctx.fillStyle = '#111';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('68с.', x + 12, y + 19);
  }

  function drawAnimeArtCanvas(ctx, x, y, tick = 0) {
    px(ctx, x, y, 58, 66, '#b89b4f');
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 58, 66);
    px(ctx, x + 4, y + 4, 50, 58, '#fbf4b8');

    const sway = Math.round(Math.sin(tick * 0.06) * 1);
    px(ctx, x + 17 + sway, y + 9, 24, 11, '#b5976c');
    px(ctx, x + 28 + sway, y + 6, 4, 3, '#b5976c');
    px(ctx, x + 20 + sway, y + 15, 18, 15, '#f6d4b5');
    px(ctx, x + 24 + sway, y + 21, 3, 3, '#58728c');
    px(ctx, x + 32 + sway, y + 21, 3, 3, '#58728c');
    px(ctx, x + 22 + sway, y + 30, 14, 26, '#f8fafc');
    px(ctx, x + 11 + sway, y + 33, 12, 25, '#c7b58c');
    px(ctx, x + 35 + sway, y + 33, 12, 25, '#c7b58c');
    px(ctx, x + 16 + sway, y + 42, 3, 3, '#6b3e26');
    px(ctx, x + 16 + sway, y + 51, 3, 3, '#6b3e26');
    drawHeart(ctx, x + 46, y + 54, 8, '#ff5e7e');
  }

  function drawNuggetCrystal(ctx, x, y, tick = 0) {
    const floatY = Math.round(Math.sin(tick * 0.1) * 3);
    ctx.fillStyle = 'rgba(255, 215, 0, 0.2)';
    ctx.beginPath();
    ctx.arc(x + 16, y + 16 + floatY, 20, 0, Math.PI * 2);
    ctx.fill();
    px(ctx, x + 10, y + 4 + floatY, 12, 24, '#ffd700');
    px(ctx, x + 6, y + 9 + floatY, 20, 14, '#ffec99');
    px(ctx, x + 12, y + 8 + floatY, 5, 8, '#ffffff');
    px(ctx, x + 18, y + 16 + floatY, 5, 6, '#ff85b3');
  }

  function drawSnowfall(ctx, roomW, roomH, tick = 0, count = 36) {
    for (let i = 0; i < count; i++) {
      const fx = Math.round(((i * 137 + tick * 0.45) % (roomW - 20)) + 10);
      const fy = Math.round(((i * 89 + tick * (1.1 + (i % 3) * 0.35)) % (roomH - 20)) + 10);
      const sz = (i % 2 === 0) ? 3 : 2;
      px(ctx, fx, fy, sz, sz, 'rgba(235, 245, 255, 0.78)');
    }
  }

  function drawSquareBust(ctx, x, y) {
    px(ctx, x + 6, y + 26, 28, 18, '#475569');
    px(ctx, x + 2, y + 40, 36, 6, '#64748b');
    px(ctx, x + 10, y + 12, 20, 14, '#94a3b8');
    px(ctx, x + 13, y + 2, 14, 11, '#cbd5e1');
    px(ctx, x + 16, y + 6, 2, 2, '#334155');
    px(ctx, x + 22, y + 6, 2, 2, '#334155');
  }

  function drawChibiCard(ctx, x, y, tick = 0) {
    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    px(ctx, x, y + bob, 56, 42, '#6e1624');
    px(ctx, x + 2, y + 2 + bob, 52, 38, '#821c2c');
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + bob, 56, 42);

    px(ctx, x + 46, y - 2 + bob, 10, 10, '#f9a8d4');
    px(ctx, x + 49, y + 1 + bob, 4, 4, '#fef08a');

    drawHeart(ctx, x + 28, y + 10 + bob, 11, '#ef4444');
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 7px monospace';
    ctx.fillText('A+T', x + 22, y + 12 + bob);

    px(ctx, x + 8, y + 15 + bob, 14, 12, '#f7c568');
    px(ctx, x + 9, y + 12 + bob, 4, 4, '#fb923c');
    px(ctx, x + 17, y + 12 + bob, 4, 4, '#fb923c');
    px(ctx, x + 10, y + 17 + bob, 10, 8, '#ffe4d6');
    px(ctx, x + 11, y + 20 + bob, 2, 2, '#2f9e8f');
    px(ctx, x + 17, y + 20 + bob, 2, 2, '#2f9e8f');
    px(ctx, x + 9, y + 25 + bob, 12, 9, '#f9a8d4');
    px(ctx, x + 10, y + 34 + bob, 10, 4, '#6b4423');

    px(ctx, x + 32, y + 14 + bob, 16, 13, '#e8b482');
    px(ctx, x + 33, y + 11 + bob, 4, 4, '#fb923c');
    px(ctx, x + 43, y + 11 + bob, 4, 4, '#fb923c');
    px(ctx, x + 34, y + 16 + bob, 12, 9, '#ffe4d6');
    px(ctx, x + 36, y + 19 + bob, 2, 2, '#3b82f6');
    px(ctx, x + 42, y + 19 + bob, 2, 2, '#3b82f6');
    px(ctx, x + 33, y + 25 + bob, 14, 9, '#94a3b8');
    px(ctx, x + 34, y + 34 + bob, 12, 4, '#1e3a5f');
  }

  function drawRibbonCard(ctx, x, y, tick = 0) {
    const bob = Math.round(Math.cos(tick * 0.09) * 2);
    px(ctx, x, y + 4 + bob, 52, 38, '#fffdf7');
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + 4 + bob, 52, 38);

    px(ctx, x + 48, y + 12 + bob, 5, 11, '#9f1239');
    px(ctx, x + 5, y + 8 + bob, 18, 10, '#fde68a');
    px(ctx, x + 26, y + 8 + bob, 21, 10, '#fbcfe8');
    px(ctx, x + 10, y + 20 + bob, 32, 16, '#cbd5e1');
    px(ctx, x + 14, y + 23 + bob, 18, 10, '#1e293b');
    px(ctx, x + 16, y + 25 + bob, 6, 6, '#f7c568');
    px(ctx, x + 24, y + 25 + bob, 6, 6, '#f9a8d4');
    ctx.fillStyle = '#be123c';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('We?', x + 29, y + 16 + bob);
  }

  function drawDetailedBus(ctx, x, y) {
    px(ctx, x + 2, y + 36, 64, 6, 'rgba(0,0,0,0.4)');
    px(ctx, x + 2, y + 4, 64, 28, '#f59e0b');
    px(ctx, x + 2, y + 4, 64, 5, '#fbbf24');
    px(ctx, x + 2, y + 27, 64, 5, '#d97706');
    ctx.strokeStyle = '#fff8e7';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 4, 64, 28);
    px(ctx, x + 8, y + 10, 12, 10, '#7dd3fc');
    px(ctx, x + 23, y + 10, 12, 10, '#7dd3fc');
    px(ctx, x + 38, y + 10, 12, 10, '#7dd3fc');
    px(ctx, x + 53, y + 10, 9, 18, '#bae6fd');
    px(ctx, x + 4, y + 23, 5, 4, '#fef08a');
    px(ctx, x + 60, y + 23, 5, 4, '#fef08a');
    px(ctx, x + 10, y + 31, 11, 7, '#1e293b');
    px(ctx, x + 13, y + 33, 5, 3, '#94a3b8');
    px(ctx, x + 46, y + 31, 11, 7, '#1e293b');
    px(ctx, x + 49, y + 33, 5, 3, '#94a3b8');
    ctx.fillStyle = '#111';
    ctx.font = 'bold 9px monospace';
    ctx.fillText('ВОЙТИ', x + 12, y + 26);
  }

  function drawTitmouseBird(ctx, x, y, tick = 0) {
    const flap = Math.round(Math.sin(tick * 0.45) * 4);
    px(ctx, x + 2, y + 16, 14, 3, 'rgba(0,0,0,0.28)');
    px(ctx, x + 4, y + 6, 10, 7, '#facc15');
    px(ctx, x + 3, y + 2, 11, 5, '#1e293b');
    px(ctx, x + 8, y + 5, 4, 3, '#ffffff');
    px(ctx, x + 1, y + 5 - flap, 5, 6 + Math.abs(flap), '#38bdf8');
    px(ctx, x - 2, y + 9, 5, 3, '#1e293b');
    px(ctx, x + 14, y + 5, 3, 2, '#f97316');
  }

  function drawPrinterProp(ctx, x, y, tick = 0) {
    px(ctx, x + 4, y + 34, 44, 6, 'rgba(0,0,0,0.35)');
    px(ctx, x + 4, y + 10, 44, 24, '#e2e8f0');
    px(ctx, x + 8, y + 14, 36, 10, '#cbd5e1');
    px(ctx, x + 14, y + 2, 24, 9, '#ffffff');
    const ledColor = Math.floor(tick / 20) % 2 === 0 ? '#38bdf8' : '#22c55e';
    px(ctx, x + 40, y + 14, 4, 4, ledColor);
    px(ctx, x + 6, y + 35, 10, 4, '#2563eb');
  }

  function drawTabletProp(ctx, x, y) {
    px(ctx, x + 2, y + 38, 60, 5, 'rgba(0,0,0,0.35)');
    px(ctx, x + 2, y + 4, 60, 34, '#1e293b');
    px(ctx, x + 6, y + 8, 52, 26, '#334155');
    px(ctx, x + 24, y + 13, 14, 14, '#f4c4d4');
    px(ctx, x + 26, y + 11, 10, 4, '#d6622c');
    px(ctx, x + 10, y + 28, 12, 3, '#38bdf8');
  }

  function drawPhoneProp(ctx, x, y, tick = 0) {
    const active = Math.floor(tick / 15) % 2 === 0;
    px(ctx, x + 4, y + 32, 20, 5, 'rgba(0,0,0,0.35)');
    px(ctx, x + 5, y + 2, 18, 30, '#0f172a');
    px(ctx, x + 7, y + 5, 14, 22, active ? '#38bdf8' : '#1e3a5f');
    px(ctx, x + 10, y + 10, 8, 2, '#ffffff');
    px(ctx, x + 10, y + 15, 6, 2, '#fde047');
  }

  function drawBedProp(ctx, x, y) {
    px(ctx, x, y + 66, 120, 8, 'rgba(0,0,0,0.4)');
    px(ctx, x, y + 4, 120, 62, '#4c2c5c');
    px(ctx, x + 4, y + 12, 112, 50, '#f4c4d4');
    px(ctx, x + 8, y + 16, 26, 40, '#fff5f7');
    px(ctx, x + 14, y + 24, 12, 8, '#ff85a2');
  }

  function drawWorldGuessrStand(ctx, x, y) {
    px(ctx, x, y + 38, 56, 5, 'rgba(0,0,0,0.35)');
    px(ctx, x, y, 56, 38, '#172554');
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 56, 38);
    px(ctx, x + 6, y + 6, 22, 16, '#22c55e');
    px(ctx, x + 32, y + 8, 18, 12, '#38bdf8');
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('VPN', x + 16, y + 33);
  }

  function drawFramesStand(ctx, x, y) {
    px(ctx, x, y + 38, 56, 5, 'rgba(0,0,0,0.35)');
    px(ctx, x, y, 56, 38, '#18181b');
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 56, 38);
    px(ctx, x + 7, y + 7, 12, 10, '#f472b6');
    px(ctx, x + 22, y + 7, 12, 10, '#38bdf8');
    px(ctx, x + 37, y + 7, 12, 10, '#facc15');
    ctx.fillStyle = '#22d3ee';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('1757', x + 14, y + 32);
  }

  function drawSnowSignProp(ctx, x, y) {
    px(ctx, x, y + 34, 48, 5, 'rgba(0,0,0,0.35)');
    px(ctx, x + 4, y + 14, 40, 20, '#bfdbfe');
    px(ctx, x + 10, y + 8, 28, 10, '#eff6ff');
    px(ctx, x + 22, y + 2, 4, 6, '#93c5fd');
    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('СНЕГ', x + 12, y + 28);
  }

  function drawHeartSignProp(ctx, x, y) {
    px(ctx, x, y + 38, 54, 5, 'rgba(0,0,0,0.35)');
    px(ctx, x, y, 54, 38, '#3b1d4a');
    ctx.strokeStyle = '#ff85b3';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 54, 38);
    drawHeart(ctx, x + 27, y + 15, 13, '#ff4d79');
    ctx.fillStyle = '#ffe4ef';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('10.11', x + 13, y + 34);
  }

  function drawWalkSignProp(ctx, x, y) {
    px(ctx, x, y + 34, 56, 5, 'rgba(0,0,0,0.35)');
    px(ctx, x, y + 4, 56, 30, '#1e3a8a');
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + 4, 56, 30);
    ctx.fillStyle = '#e0f2fe';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('~30 МИН', x + 8, y + 23);
  }


  // Сцена объятий Арины и Тимофея (один раз тёплые объятия без приближения/отдаления)
  function drawHugScene(ctx, x, y, tick = 0) {
    px(ctx, x - 16, y + 36, 64, 6, 'rgba(0,0,0,0.42)');
    drawArinaWinter(ctx, x, y, 'right', 0, false);
    drawTimWalker(ctx, x + 22, y - 2, 'left', 0, false);
    px(ctx, x + 16, y + 16, 12, 4, '#14151a');
    px(ctx, x + 18, y + 20, 12, 4, '#4c515c');
    const hPulse = Math.round(Math.sin(tick * 0.1) * 2);
    drawHeart(ctx, x + 18, y - 16 + hPulse, 15, '#ff4d79');
  }

  // Прибывающая и уезжающая электричка
  function drawCommuterTrain(ctx, x, y, tick = 0) {
    px(ctx, 0, y + 46, 1200, 4, '#475569');
    px(ctx, 0, y + 50, 1200, 2, '#94a3b8');
    px(ctx, x + 4, y + 42, 188, 5, 'rgba(0,0,0,0.45)');
    px(ctx, x, y + 4, 192, 38, '#1e3a8a');
    px(ctx, x, y + 4, 192, 7, '#e2e8f0');
    px(ctx, x, y + 34, 192, 8, '#0f172a');
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + 4, 192, 38);
    for (let wx = 12; wx <= 156; wx += 36) {
      px(ctx, x + wx, y + 14, 24, 14, '#fef08a');
      px(ctx, x + wx + 2, y + 16, 20, 10, '#fde047');
    }
    px(ctx, x + 86, y + 13, 18, 22, '#38bdf8');
    px(ctx, x + 188, y + 24, 5, 6, '#ffffff');
  }

  // Крутой босс Главы I: «180 КИЛОМЕТРОВ» (неоновая дуга связи, километровые знаки и импульсы)
  function drawBoss180Km(ctx, cx, cy, tick = 0) {
    const pulse = Math.round(Math.sin(tick * 0.1) * 3);
    // Дуга расстояния между экранами
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy + 16, 44, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();

    // Левый знак (Екатеринбург) и правый знак (Ирбит)
    px(ctx, cx - 56, cy - 12 + pulse, 24, 26, '#1e3a8a');
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - 56, cy - 12 + pulse, 24, 26);
    px(ctx, cx + 32, cy - 12 - pulse, 24, 26, '#3b1d4a');
    ctx.strokeStyle = '#ff85b3';
    ctx.strokeRect(cx + 32, cy - 12 - pulse, 24, 26);

    // Центральный кристалл дистанции
    drawHeart(ctx, cx, cy - 6, 18, '#38bdf8');
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('180 KM', cx, cy + 20);
    ctx.textAlign = 'left';
  }

  // Многослойная детализация всех комнат (кроме первой комнаты Арины, которую не трогаем):
  // задний план, детали/декор на полу, свет/частицы и микро-динамика.

  function drawBridgeDecor(ctx, w, h, tick = 0) {
    // Млечный путь и падающие звёзды
    ctx.fillStyle = 'rgba(147, 197, 253, 0.06)';
    ctx.beginPath();
    ctx.ellipse(600, 75, 420, 36, -0.08, 0, Math.PI * 2);
    ctx.fill();

    const starX = ((tick * 5) % 900) + 120;
    const starY = 24 + ((tick * 1.4) % 55);
    px(ctx, starX, starY, 10, 2, 'rgba(255, 255, 255, 0.65)');
    pxl(ctx, starX + 8, starY - 2, '#fde047');

    // Силуэты двух городов на разных концах моста: Ирбит слева, Екатеринбург справа
    px(ctx, 25, 62, 18, 50, '#0d1329');
    px(ctx, 48, 74, 22, 38, '#101833');
    px(ctx, 75, 56, 14, 56, '#0d1329');
    pxl(ctx, 32, 72, '#fde047');
    pxl(ctx, 56, 84, '#93c5fd');

    px(ctx, 1070, 40, 22, 72, '#0d1329');
    px(ctx, 1098, 28, 26, 84, '#111a38');
    px(ctx, 1130, 48, 24, 64, '#0d1329');
    pxl(ctx, 1104, 42, '#fde047');
    pxl(ctx, 1112, 60, '#38bdf8');
    pxl(ctx, 1138, 66, '#fde047');

    // Тёмная «вода» под мостом с отражением звёзд и фонарей
    px(ctx, 20, 336, w - 40, 100, '#050816');
    for (let rx = 70; rx < w - 70; rx += 95) {
      const shimmer = Math.round(Math.sin(tick * 0.09 + rx) * 6);
      px(ctx, rx + shimmer, 355, 26, 2, 'rgba(96, 165, 250, 0.28)');
      px(ctx, rx - shimmer, 385, 18, 2, 'rgba(253, 224, 71, 0.22)');
    }

    // Опоры, фонарики и ленточки/замочки на перилах
    for (let x = 110; x < w - 90; x += 150) {
      px(ctx, x, 118, 12, 214, '#242f63');
      px(ctx, x + 4, 118, 4, 214, '#3b4d9c');
      const g = Math.sin(tick * 0.08 + x) > 0 ? '#fde047' : '#93c5fd';
      px(ctx, x + 2, 112, 8, 6, g);
      // Ленточка/замочек на перилах
      px(ctx, x + 16, 116, 5, 8, (x % 300 === 0) ? '#ff85b3' : '#38bdf8');
    }

    // Скамейка на смотровом кармане и рассыпанные звёздные искры на асфальте
    px(ctx, 510, 124, 44, 12, '#475569');
    px(ctx, 514, 127, 36, 5, '#94a3b8');
    for (let k = 0; k < 14; k++) {
      const spX = 140 + ((k * 73 + Math.floor(tick * 0.2)) % 920);
      const spY = 145 + ((k * 41) % 165);
      pxl(ctx, spX, spY, k % 2 === 0 ? 'rgba(253,224,71,0.45)' : 'rgba(147,197,253,0.45)');
    }

    // Мягкий туман по низу экрана
    ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.fillRect(0, h - 52, w, 52);
  }

  function drawCirclesDecor(ctx, w, h, tick = 0) {
    // Полупрозрачные «пузыри» сообщений и голосовых волн на заднем плане
    const bubbles = [
      { x: 90, y: 105, bw: 92, bh: 22, bars: 4 },
      { x: 640, y: 105, bw: 104, bh: 22, bars: 6 },
      { x: 95, y: 465, bw: 98, bh: 22, bars: 5 },
      { x: 650, y: 465, bw: 90, bh: 22, bars: 3 }
    ];
    bubbles.forEach((b, idx) => {
      px(ctx, b.x, b.y, b.bw, b.bh, 'rgba(96, 165, 250, 0.12)');
      for (let v = 0; v < b.bars; v++) {
        const vh = 4 + ((Math.floor(tick / 8) + v + idx) % 4) * 3;
        px(ctx, b.x + 10 + v * 11, b.y + 18 - vh, 4, vh, 'rgba(147, 197, 253, 0.35)');
      }
    });

    // Гирлянды сверху с лёгким покачиванием
    for (let x = 90; x < w - 90; x += 95) {
      const sway = Math.round(Math.sin(tick * 0.06 + x * 0.02) * 2);
      const col = (Math.floor(x / 95) % 2 === 0) ? '#ff85b3' : '#60a5fa';
      px(ctx, x + sway, 84 + Math.abs(sway) * 0.5, 8, 6, col);
      px(ctx, x - 4, 90, 16, 2, 'rgba(255,255,255,0.22)');
    }

    // Подиумы под кружочками и разбросанные на полу эмодзи/стикеры
    [[205, 212, 84], [205, 449, 84], [455, 212, 84], [455, 449, 84]].forEach(([px0, py0, pw]) => {
      px(ctx, px0, py0, pw, 6, 'rgba(148, 163, 184, 0.25)');
    });
    const stickers = [
      { x: 345, y: 185, c: '#ff5e7e', heart: true },
      { x: 375, y: 390, c: '#fde047', heart: false },
      { x: 615, y: 195, c: '#ff85b3', heart: true },
      { x: 625, y: 385, c: '#38bdf8', heart: false }
    ];
    stickers.forEach((st, idx) => {
      const fy = st.y + Math.round(Math.sin(tick * 0.07 + idx) * 2);
      if (st.heart) drawHeart(ctx, st.x, fy, 10, st.c);
      else px(ctx, st.x - 4, fy - 4, 8, 8, st.c);
    });

    // Индикатор «печатает...» в углу экрана
    const dots = '.'.repeat((Math.floor(tick / 18) % 3) + 1);
    ctx.fillStyle = 'rgba(147, 197, 253, 0.7)';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('печатает' + dots, w - 155, 102);
  }

  function drawCyberDecor(ctx, w, h, tick = 0) {
    // Вертикальные ленты превью-видео и счётчик дней огонька на фоне
    for (let colX = 95; colX < w - 120; colX += 190) {
      const scroll = Math.floor(tick * 0.8) % 60;
      for (let cardY = 96 - scroll; cardY < 430; cardY += 72) {
        if (cardY < 88) continue;
        px(ctx, colX, cardY, 44, 56, 'rgba(56, 189, 248, 0.08)');
        px(ctx, colX + 6, cardY + 8, 32, 24, 'rgba(244, 114, 182, 0.14)');
      }
      // Кибер-колонна с лёгким глитч-сдвигом
      const glitch = (tick % 47 === 0) ? 3 : 0;
      px(ctx, colX + 60 + glitch, 88, 14, 14, '#2e1065');
      px(ctx, colX + 64 + glitch, 92, 6, 6, '#ec4899');
    }

    // Неоновый счётчик дней огонька и тёплое оранжевое свечение
    ctx.fillStyle = 'rgba(255, 159, 28, 0.09)';
    ctx.beginPath();
    ctx.arc(358, 263, 95, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff9f1c';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('🔥 30+ ДНЕЙ', 312, 104);

    // Провода по полу, стаканчики у стенда 1757 и мини-глобус у WorldGuessr
    px(ctx, 565, 184, 195, 2, 'rgba(148, 163, 184, 0.35)');
    px(ctx, 755, 184, 3, 108, 'rgba(148, 163, 184, 0.35)');
    // Стаканчики у стенда 1757
    px(ctx, 738, 326, 7, 9, '#e2e8f0');
    px(ctx, 749, 328, 7, 7, '#cbd5e1');
    // Мини-глобус у WorldGuessr
    px(ctx, 536, 164, 12, 12, '#2563eb');
    px(ctx, 539, 167, 5, 5, '#4ade80');

    // Искры от огонька
    for (let i = 0; i < 10; i++) {
      const sx = 345 + Math.cos(tick * 0.06 + i * 1.4) * (26 + i * 7);
      const sy = 255 - ((tick * 0.8 + i * 19) % 110);
      pxl(ctx, sx, sy, i % 2 === 0 ? '#fbbf24' : '#fb7185');
    }
  }

  function drawPracticeDecor(ctx, w, h, tick = 0) {
    // Верхняя стена (y: 0..84): окно с рамой и уличным фонарём строго на стене,
    // рядом пробковая доска со стикерами.
    px(ctx, 56, 14, 72, 56, '#0b132b');
    px(ctx, 64, 22, 24, 18, '#132247');
    px(ctx, 96, 22, 24, 18, '#132247');
    px(ctx, 64, 44, 24, 18, '#132247');
    px(ctx, 96, 44, 24, 18, '#132247');
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 14, 72, 56);
    // Уличный фонарь за стеклом
    px(ctx, 107, 27, 4, 12, '#fef08a');
    // Подоконник на границе стены
    px(ctx, 52, 70, 80, 6, '#e2e8f0');

    // Пробковая доска на стене рядом с окном
    px(ctx, 148, 18, 92, 50, '#78350f');
    px(ctx, 152, 22, 84, 42, '#92400e');
    px(ctx, 160, 28, 16, 14, '#fef08a');
    px(ctx, 184, 30, 18, 12, '#fda4af');
    px(ctx, 210, 28, 20, 16, '#f8fafc');

    // Рабочий стол с настольной лампой и кружкой (на полу, y >= 185)
    // Столешница с бортиком и ножками
    px(ctx, 232, 228, 96, 10, '#6d4c3d');
    px(ctx, 232, 224, 96, 5, '#8d6652');
    px(ctx, 238, 238, 8, 16, '#4a3228');
    px(ctx, 314, 238, 8, 16, '#4a3228');

    // Настольная лампа на столе: основание, шарнирная ножка и абажур
    px(ctx, 248, 220, 18, 4, '#334155');
    px(ctx, 255, 204, 4, 16, '#94a3b8');
    px(ctx, 248, 198, 18, 7, '#fbbf24');
    px(ctx, 254, 205, 6, 3, '#fef9c3');

    // Мягкое свечение лампы вниз на стол
    ctx.fillStyle = 'rgba(254, 240, 138, 0.14)';
    ctx.beginPath();
    ctx.moveTo(252, 207);
    ctx.lineTo(234, 236);
    ctx.lineTo(280, 236);
    ctx.closePath();
    ctx.fill();

    // Кружка с лёгким паром на столе
    px(ctx, 294, 214, 11, 10, '#f8fafc');
    px(ctx, 305, 216, 3, 6, '#cbd5e1');
    const steamY = 207 - ((tick * 0.4) % 10);
    pxl(ctx, 298, steamY, 'rgba(255,255,255,0.45)');

    // Аккуратные стопки тетрадей/листов у столов
    px(ctx, 446, 142, 88, 54, '#2b213b');
    px(ctx, 446, 332, 88, 54, '#2b213b');
    px(ctx, 196, 256, 20, 12, '#3b82f6');
    px(ctx, 198, 252, 18, 5, '#ef4444');
    px(ctx, 200, 248, 16, 4, '#f8fafc');
  }

  function drawSnowDecor(ctx, w, h, tick = 0) {
    // Силуэты пятиэтажек с редкими тёплыми окнами и рябина
    for (let bx0 = 60; bx0 < w - 120; bx0 += 230) {
      px(ctx, bx0, 32, 86, 54, '#0f1b33');
      for (let wy = 40; wy <= 72; wy += 16) {
        for (let wx = bx0 + 10; wx <= bx0 + 66; wx += 18) {
          const lit = ((wx + wy + Math.floor(tick / 120)) % 5 === 0);
          px(ctx, wx, wy, 10, 8, lit ? '#fde68a' : '#1e293b');
        }
      }
      // Ветка рябины с ягодами
      px(ctx, bx0 + 105, 52, 24, 3, '#475569');
      pxl(ctx, bx0 + 122, 49, '#ef4444');
      pxl(ctx, bx0 + 127, 52, '#ef4444');
    }

    // Скамейка, урна и лужицы с тонкой корочкой льда на тропинке
    px(ctx, 270, 168, 52, 14, '#475569');
    px(ctx, 274, 171, 44, 6, '#94a3b8');
    px(ctx, 460, 168, 12, 16, '#334155');

    [[310, 285], [580, 270], [740, 295]].forEach(([lx, ly]) => {
      px(ctx, lx, ly, 38, 14, '#38bdf8');
      px(ctx, lx + 4, ly + 3, 28, 7, '#bae6fd');
    });

    // Сугробы вдоль дорожки
    for (let x = 90; x < w - 110; x += 170) {
      px(ctx, x, 332, 68, 14, '#93c5fd');
      px(ctx, x + 8, 326, 52, 7, '#dbeafe');
    }
  }

  function drawNovHeartDecor(ctx, w, h, tick = 0) {
    // Арки/колонны с мягкой тканью и витражный свет в глубине
    for (let ax = 80; ax < w - 80; ax += 210) {
      px(ctx, ax, 86, 16, 48, '#3b235a');
      px(ctx, ax + 16, 86, 26, 16, 'rgba(244, 114, 182, 0.22)');
    }
    // Ковровая дорожка к кристаллу и арту
    px(ctx, 250, 185, 540, 130, 'rgba(255, 133, 179, 0.08)');
    px(ctx, 262, 197, 516, 106, 'rgba(255, 215, 0, 0.05)');

    // Рамки и поднимающиеся вверх светлячки/искры
    for (let x = 140; x < w - 140; x += 210) {
      px(ctx, x, 92, 34, 24, '#4c1d95');
      drawHeart(ctx, x + 17, 104, 11, '#ff85b3');
    }
    for (let k = 0; k < 12; k++) {
      const fx = 90 + ((k * 79 + Math.sin(tick * 0.04 + k) * 14) % (w - 180));
      const fy = 460 - ((tick * 0.55 + k * 37) % 350);
      pxl(ctx, fx, fy, k % 2 === 0 ? '#ffd700' : '#f9a8d4');
    }
  }

  function drawRoadDecor(ctx, w, h, tick = 0) {
    // Здание автовокзала с вывеской и табло рейсов + заснеженные ёлочки
    px(ctx, 50, 24, 128, 56, '#1e293b');
    px(ctx, 62, 32, 104, 16, '#0f172a');
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('АВТОВОКЗАЛ', 68, 44);
    px(ctx, 62, 54, 104, 16, '#172554');
    ctx.fillStyle = '#fde047';
    ctx.font = '9px monospace';
    ctx.fillText('ИРБИТ • РЕЙС', 68, 65);

    // Заснеженные ёлочки вдоль трассы
    for (let tx = 230; tx < w - 120; tx += 195) {
      px(ctx, tx + 8, 68, 6, 14, '#451a03');
      px(ctx, tx, 56, 22, 12, '#14532d');
      px(ctx, tx + 3, 46, 16, 11, '#166534');
      px(ctx, tx + 4, 45, 14, 3, '#e0f2fe');
    }

    // Скамейки и следы протекторов на обочине
    for (let x = 260; x < w - 180; x += 260) {
      px(ctx, x, 132, 74, 18, '#475569');
      px(ctx, x + 4, 136, 66, 8, '#94a3b8');
      px(ctx, x + 8, 150, 6, 8, '#1e293b');
      px(ctx, x + 60, 150, 6, 8, '#1e293b');
    }
    for (let r = 80; r < w - 80; r += 36) {
      px(ctx, r, 336, 16, 3, 'rgba(148, 163, 184, 0.25)');
      px(ctx, r, 354, 16, 3, 'rgba(148, 163, 184, 0.25)');
    }
    // Лёгкая позёмка по земле
    const driftX = ((tick * 2.2) % (w - 100)) + 40;
    px(ctx, driftX, 415, 22, 2, 'rgba(224, 242, 254, 0.45)');
  }

  function drawSquareDecor(ctx, w, h, tick = 0) {
    // Силуэт вокзала с часами, кусты сирени в снегу, термометр -15°C и следы от сапог
    px(ctx, 640, 20, 175, 62, '#1e293b');
    px(ctx, 652, 28, 150, 46, '#334155');
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 11px monospace';
    ctx.fillText('ИРБИТ • -15°C', 662, 46);
    // Циферблат на здании вокзала
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(792, 44, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(791, 38, 2, 7);
    ctx.fillRect(791, 43, 6, 2);

    // Кусты сирени в белых снежных шапках
    [130, 420, 650, 860].forEach((bx0) => {
      px(ctx, bx0, 148, 36, 20, '#475569');
      px(ctx, bx0 - 2, 144, 40, 8, '#f0f9ff');
    });

    // Скамейки со снегом
    [190, 480, 740].forEach((sx) => {
      px(ctx, sx, 174, 58, 14, '#78350f');
      px(ctx, sx + 3, 170, 52, 5, '#e0f2fe');
      px(ctx, sx + 2, 188, 5, 7, '#1e293b');
      px(ctx, sx + 51, 188, 5, 7, '#1e293b');
    });

    // Следы от сапог, ведущие от вокзала к бюсту в центре
    for (let st = 0; st < 8; st++) {
      const footX = 670 - st * 44;
      const footY = 232 + (st % 2) * 8;
      px(ctx, footX, footY, 8, 5, '#64748b');
    }
  }

  // Красивый босс Главы II: «ДЕДЛАЙН ПРАКТИКИ» (стопка 68 стр., 70 листов, часы и робот)
  function drawBossDeadline(ctx, cx, cy, tick = 0) {
    const bob = Math.round(Math.sin(tick * 0.08) * 3);
    // Аура дедлайна
    ctx.fillStyle = 'rgba(255, 94, 126, 0.14)';
    ctx.beginPath();
    ctx.arc(cx, cy + bob, 48, 0, Math.PI * 2);
    ctx.fill();

    // Левая часть: стопка листов/дневника с красной лентой
    px(ctx, cx - 56, cy - 10 + bob, 36, 26, '#e2e8f0');
    px(ctx, cx - 52, cy - 15 + bob, 36, 26, '#f8fafc');
    px(ctx, cx - 48, cy - 20 + bob, 36, 26, '#ffffff');
    px(ctx, cx - 42, cy - 12 + bob, 24, 3, '#ef4444');
    px(ctx, cx - 42, cy - 6 + bob, 18, 2, '#64748b');
    px(ctx, cx - 42, cy - 1 + bob, 22, 2, '#64748b');

    // Правая часть: стилизованный робот-помощник и золотой акцент
    px(ctx, cx + 16, cy - 14 + bob, 28, 22, '#64748b');
    px(ctx, cx + 20, cy - 10 + bob, 20, 14, '#cbd5e1');
    const eyeCol = Math.floor(tick / 14) % 2 === 0 ? '#ff2a55' : '#38bdf8';
    px(ctx, cx + 23, cy - 6 + bob, 5, 5, eyeCol);
    px(ctx, cx + 32, cy - 6 + bob, 5, 5, eyeCol);
    px(ctx, cx + 29, cy - 22 + bob, 2, 8, '#ffd700');
    px(ctx, cx + 27, cy - 25 + bob, 6, 4, '#ffd700');

    // Нижняя плашка таймера 01:49
    px(ctx, cx - 26, cy + 16, 52, 14, '#1e1b4b');
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - 26, cy + 16, 52, 14);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('01:49', cx, cy + 26);
    ctx.textAlign = 'left';
  }

  // Красивый босс Главы III: «ВОЛНЕНИЕ И СТРАХ ОЖИДАНИЙ» (кристалл в ореоле сердец и звёзд)
  function drawBossNovStep(ctx, cx, cy, tick = 0) {
    const floatY = Math.round(Math.sin(tick * 0.09) * 3);
    ctx.fillStyle = 'rgba(255, 133, 179, 0.16)';
    ctx.beginPath();
    ctx.arc(cx, cy + floatY, 46, 0, Math.PI * 2);
    ctx.fill();

    // Орбитальные сердечки вокруг кристалла
    for (let i = 0; i < 4; i++) {
      const ang = tick * 0.035 + (i * Math.PI) / 2;
      const hx = Math.round(cx + Math.cos(ang) * 38);
      const hy = Math.round(cy + floatY + Math.sin(ang) * 22);
      drawHeart(ctx, hx, hy, 11, i % 2 === 0 ? '#ff5e7e' : '#ffd700');
    }

    // Центральный кристалл
    px(ctx, cx - 8, cy - 18 + floatY, 16, 36, '#ffd700');
    px(ctx, cx - 14, cy - 11 + floatY, 28, 22, '#ffec99');
    px(ctx, cx - 5, cy - 13 + floatY, 6, 10, '#ffffff');
    drawHeart(ctx, cx + 3, cy + 2 + floatY, 10, '#ff2a55');
  }

  return {
    drawHeart,
    drawArina,
    drawArinaWinter,
    drawTim,
    drawTimBareHead,
    drawTimWalker,
    drawTimScreen,
    drawVideoCircle,
    drawBlouseCircleContent,
    drawMolka,
    drawCatNil,
    drawArinaRoomStyle,
    drawFerret,
    drawSaveStar,
    drawPortrait,
    drawFlamePet,
    drawLegoBox,
    drawRobonyasha,
    drawPracticeBook,
    drawAnimeArtCanvas,
    drawNuggetCrystal,
    drawSnowfall,
    drawSquareBust,
    drawChibiCard,
    drawRibbonCard,
    drawDetailedBus,
    drawTitmouseBird,
    drawPrinterProp,
    drawTabletProp,
    drawPhoneProp,
    drawBedProp,
    drawWorldGuessrStand,
    drawFramesStand,
    drawSnowSignProp,
    drawHeartSignProp,
    drawWalkSignProp,
    drawHugScene,
    drawCommuterTrain,
    drawBoss180Km,
    drawBridgeDecor,
    drawCirclesDecor,
    drawCyberDecor,
    drawPracticeDecor,
    drawSnowDecor,
    drawNovHeartDecor,
    drawRoadDecor,
    drawSquareDecor,
    drawBossDeadline,
    drawBossNovStep
  };
})();
