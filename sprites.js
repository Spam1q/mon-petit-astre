window.GAME = window.GAME || {};

window.GAME.Sprites = (() => {
  // Пиксельное сердечко
  function drawHeart(ctx, x, y, size = 14, color = '#ff2a55') {
    ctx.fillStyle = color;
    const s = size / 7;
    const p = [
      [0,1,1,0,1,1,0],
      [1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1],
      [0,1,1,1,1,1,0],
      [0,0,1,1,1,0,0],
      [0,0,0,1,0,0,0]
    ];
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (p[r][c]) ctx.fillRect(x - size / 2 + c * s, y - size / 2 + r * s, Math.ceil(s), Math.ceil(s));
      }
    }
  }

  // Арина (158 см, рыжие волосы, пастельная нежная кофта, анимация ходьбы в 4 стороны)
  function drawArina(ctx, x, y, dir = 'down', step = 0, moving = false) {
    const bob = moving ? Math.abs(Math.sin(step * 4)) * -2.5 : 0;
    const legL = moving ? Math.sin(step * 4) * 3 : 0;
    const legR = moving ? -Math.sin(step * 4) * 3 : 0;

    // Тень
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(x + 4, y + 34, 20, 6);

    // Ноги (широкие джинсы/брюки)
    ctx.fillStyle = '#38415c';
    ctx.fillRect(x + 6, y + 25 + legL * 0.4, 6, 11);
    ctx.fillRect(x + 16, y + 25 + legR * 0.4, 6, 11);
    // Ботинки
    ctx.fillStyle = '#6e4736';
    ctx.fillRect(x + 5, y + 34 + legL * 0.4, 7, 3);
    ctx.fillRect(x + 16, y + 34 + legR * 0.4, 7, 3);

    // Туловище (нежная пастельно-розовая / бежевая кофта)
    ctx.fillStyle = '#f2bfd0';
    ctx.fillRect(x + 4, y + 13 + bob, 20, 14);
    ctx.fillStyle = '#fff0f5';
    ctx.fillRect(x + 10, y + 13 + bob, 8, 4);
    // Руки
    ctx.fillStyle = '#f2bfd0';
    ctx.fillRect(x + 1, y + 14 + bob + legR * 0.3, 4, 10);
    ctx.fillRect(x + 23, y + 14 + bob + legL * 0.3, 4, 10);

    // Задняя часть длинных рыжих волос
    ctx.fillStyle = '#c84f1d';
    ctx.fillRect(x + 2, y + 2 + bob, 24, 16);

    // Лицо
    ctx.fillStyle = '#ffe3c4';
    ctx.fillRect(x + 6, y + 1 + bob, 16, 13);

    // Рыжие волосы сверху и чёлка
    ctx.fillStyle = '#e86a2c';
    ctx.fillRect(x + 4, y - 3 + bob, 20, 6);
    ctx.fillRect(x + 3, y + 1 + bob, 4, 14);
    ctx.fillRect(x + 21, y + 1 + bob, 4, 14);
    ctx.fillStyle = '#ff9854';
    ctx.fillRect(x + 8, y - 2 + bob, 8, 2);

    if (dir === 'up') {
      ctx.fillStyle = '#e86a2c';
      ctx.fillRect(x + 4, y + 1 + bob, 20, 15);
      ctx.fillStyle = '#c84f1d';
      ctx.fillRect(x + 6, y + 14 + bob, 16, 3);
    } else if (dir === 'left') {
      ctx.fillStyle = '#1b202b';
      ctx.fillRect(x + 8, y + 6 + bob, 2, 3);
      ctx.fillStyle = '#ff9aa2';
      ctx.fillRect(x + 7, y + 10 + bob, 2, 1);
    } else if (dir === 'right') {
      ctx.fillStyle = '#1b202b';
      ctx.fillRect(x + 18, y + 6 + bob, 2, 3);
      ctx.fillStyle = '#ff9aa2';
      ctx.fillRect(x + 19, y + 10 + bob, 2, 1);
    } else {
      ctx.fillStyle = '#2d4745';
      ctx.fillRect(x + 9, y + 6 + bob, 2, 3);
      ctx.fillRect(x + 17, y + 6 + bob, 2, 3);
      ctx.fillStyle = 'rgba(255,140,120,0.45)';
      ctx.fillRect(x + 7, y + 9 + bob, 2, 1);
      ctx.fillRect(x + 19, y + 9 + bob, 2, 1);
    }
  }

  // Тимофей на голографическом экране чата (в Главе I они ещё не встречались вживую!)
  function drawTimScreen(ctx, x, y, tick = 0) {
    // Подставка экрана
    ctx.fillStyle = '#222a45';
    ctx.fillRect(x + 18, y + 58, 36, 8);
    ctx.fillRect(x + 28, y + 50, 16, 10);

    // Монитор / рамка чата ТГ
    ctx.fillStyle = '#0c1226';
    ctx.fillRect(x, y, 72, 54);
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, 72, 54);

    // Мерцающие линии экрана
    ctx.fillStyle = 'rgba(96, 165, 250, 0.08)';
    for (let sy = y + 4; sy < y + 50; sy += 6) {
      ctx.fillRect(x + 2, sy + (Math.floor(tick / 8) % 2), 68, 2);
    }

    // Пиксельный силуэт Тимофея внутри экрана (в шарфе)
    const bob = Math.sin(tick * 0.06) > 0.6 ? -1 : 0;
    ctx.fillStyle = '#8f7254';
    ctx.fillRect(x + 24, y + 8 + bob, 24, 9);
    ctx.fillStyle = '#ffe0c2';
    ctx.fillRect(x + 26, y + 14 + bob, 20, 18);
    ctx.fillStyle = '#8f7254';
    ctx.fillRect(x + 25, y + 13 + bob, 6, 4);
    ctx.fillRect(x + 34, y + 13 + bob, 6, 3);
    ctx.fillRect(x + 42, y + 13 + bob, 5, 4);
    ctx.fillStyle = '#2c4a6b';
    ctx.fillRect(x + 30, y + 21 + bob, 3, 3);
    ctx.fillRect(x + 39, y + 21 + bob, 3, 3);
    // Бордовый шарф и плечи
    ctx.fillStyle = '#8b2635';
    ctx.fillRect(x + 22, y + 32 + bob, 28, 7);
    ctx.fillStyle = '#2c2a3a';
    ctx.fillRect(x + 18, y + 39 + bob, 36, 12);

    // Индикатор «online»
    ctx.fillStyle = '#4dff88';
    ctx.fillRect(x + 60, y + 5, 6, 6);
  }

  // Рамка кружочка Telegram с прогресс-кольцом и мягким свечением
  function drawVideoCircle(ctx, cx, cy, r, tick, borderColor, label, drawContent) {
    // Свечение
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6 + Math.sin(tick * 0.08) * 2, 0, Math.PI * 2);
    ctx.fill();

    // Клиппинг внутри круга
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#11162b';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    if (drawContent) drawContent(ctx, cx, cy, r, tick);
    ctx.restore();

    // Базовая обводка кружочка
    ctx.strokeStyle = borderColor || '#60a5fa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Бегущее кольцо воспроизведения видео-кружочка
    const prog = ((tick * 0.025) % (Math.PI * 2));
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 3, -Math.PI / 2, -Math.PI / 2 + prog);
    ctx.stroke();

    // Подпись под кружочком
    if (label) {
      ctx.fillStyle = borderColor || '#fff';
      ctx.font = 'bold 11px Courier New';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, cy + r + 15);
      ctx.textAlign = 'left';
    }
  }

  // Мини-сцена для кружочка 22 сентября (Арина в новой блузке с Озона + летящие сердечки)
  function drawBlouseCircleContent(ctx, cx, cy, r, tick) {
    // Тёплый пастельный фон
    ctx.fillStyle = '#241830';
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    const sway = Math.sin(tick * 0.08) * 2;
    // Волосы
    ctx.fillStyle = '#c84f1d';
    ctx.fillRect(cx - 14 + sway, cy - 18, 28, 26);
    // Новая элегантная блузка с Озона (нежная пастельно-кремовая с бантиком/воротничком)
    ctx.fillStyle = '#fff5f8';
    ctx.fillRect(cx - 15 + sway, cy + 4, 30, 24);
    ctx.fillStyle = '#f2bfd0';
    ctx.fillRect(cx - 5 + sway, cy + 6, 10, 6);
    ctx.fillStyle = '#ff85a2';
    ctx.fillRect(cx - 2 + sway, cy + 8, 4, 4);

    // Лицо Арины (улыбается в камеру)
    ctx.fillStyle = '#ffe3c4';
    ctx.fillRect(cx - 10 + sway, cy - 14, 20, 18);
    ctx.fillStyle = '#e86a2c';
    ctx.fillRect(cx - 13 + sway, cy - 19, 26, 7);
    ctx.fillRect(cx - 13 + sway, cy - 14, 4, 18);
    ctx.fillRect(cx + 9 + sway, cy - 14, 4, 18);
    // Счастливые глазки и улыбка
    ctx.fillStyle = '#2d4745';
    ctx.fillRect(cx - 6 + sway, cy - 7, 3, 3);
    ctx.fillRect(cx + 3 + sway, cy - 7, 3, 3);
    ctx.fillStyle = '#ff85a2';
    ctx.fillRect(cx - 8 + sway, cy - 3, 3, 2);
    ctx.fillRect(cx + 5 + sway, cy - 3, 3, 2);
    ctx.fillStyle = '#7a3b3b';
    ctx.fillRect(cx - 4 + sway, cy - 1, 8, 2);

    // Маленькие сердечки-пересмотры вокруг ✨
    if (Math.floor(tick / 18) % 2 === 0) {
      drawHeart(ctx, cx - 18, cy - 12, 8, '#ff5e7e');
      drawHeart(ctx, cx + 18, cy + 10, 8, '#ffd700');
    }
  }

  /**
   * МОЛЬКА — маленькая, белоснежная, пушистая собачка мальтезе!
   * Элегантная (шелковистая белая шерсть, розовый бантик, искорки ✨),
   * смешная (встаёт столбиком как сурикат и гордо семенит),
   * и боевая — звонко тявкает на всех прохожих («ТЯФ!»).
   */
  function drawMolka(ctx, x, y, opts = {}) {
    const tick = opts.tick || 0;
    const facing = opts.facing || 1;
    const meerkat = !!opts.meerkat;
    const barking = !!opts.barking;
    const bounce = Math.abs(Math.sin(tick * 0.22)) * (barking ? 3.5 : 1.5);

    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.38)';
    ctx.fillRect(x + 5, y + 26, 22, 5);

    if (meerkat) {
      const bob = Math.sin(tick * 0.2) * 1;
      ctx.fillStyle = '#dce6f2';
      ctx.fillRect(x + 9, y + 9 + bob, 14, 17);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 10, y + 8 + bob, 12, 16);
      ctx.fillStyle = '#eef4fa';
      ctx.fillRect(x + 7, y + 14 + bob, 4, 4);
      ctx.fillRect(x + 21, y + 14 + bob, 4, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 9, y + 24, 5, 4);
      ctx.fillRect(x + 18, y + 24, 5, 4);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 7, y - 3 + bob, 18, 12);
      ctx.fillStyle = '#e8eff7';
      ctx.fillRect(x + 4, y - 1 + bob, 4, 10);
      ctx.fillRect(x + 24, y - 1 + bob, 4, 10);
      ctx.fillStyle = '#ff6b9d';
      ctx.fillRect(x + 12, y - 6 + bob, 8, 3);
      ctx.fillStyle = '#ffb3cc';
      ctx.fillRect(x + 15, y - 6 + bob, 2, 3);

      ctx.fillStyle = '#111';
      ctx.fillRect(x + 11, y + 1 + bob, 2, 2);
      ctx.fillRect(x + 19, y + 1 + bob, 2, 2);
      ctx.fillRect(x + 15, y + 4 + bob, 2, 2);
      if (barking) {
        ctx.fillStyle = '#ff5e7e';
        ctx.fillRect(x + 14, y + 6 + bob, 4, 3);
      }
    } else {
      ctx.translate(x + 16, y + 16);
      ctx.scale(facing, 1);
      ctx.translate(-(x + 16), -(y + 16));

      const paw = Math.sin(tick * 0.35) * 2;
      const tailWag = Math.sin(tick * 0.4) * 2;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 1, y + 8 - bounce + tailWag * 0.5, 6, 7);
      ctx.fillStyle = '#e8eff7';
      ctx.fillRect(x + 2, y + 12 - bounce, 5, 4);

      ctx.fillStyle = '#eef4fa';
      ctx.fillRect(x + 7, y + 21 + paw * 0.4, 4, 6);
      ctx.fillRect(x + 12, y + 21 - paw * 0.4, 4, 6);
      ctx.fillRect(x + 19, y + 21 - paw * 0.4, 4, 6);
      ctx.fillRect(x + 23, y + 21 + paw * 0.4, 4, 6);

      ctx.fillStyle = '#dce6f2';
      ctx.fillRect(x + 5, y + 13 - bounce, 22, 10);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 6, y + 11 - bounce, 20, 10);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 17, y + 3 - bounce, 14, 12);
      ctx.fillStyle = '#e6eef8';
      ctx.fillRect(x + 16, y + 6 - bounce, 5, 9);
      ctx.fillStyle = '#ff6b9d';
      ctx.fillRect(x + 20, y + 0 - bounce, 7, 3);
      ctx.fillStyle = '#ffd1e0';
      ctx.fillRect(x + 23, y + 0 - bounce, 2, 3);

      ctx.fillStyle = '#111';
      ctx.fillRect(x + 25, y + 7 - bounce, 2, 2);
      ctx.fillRect(x + 30, y + 9 - bounce, 2, 2);
      if (barking) {
        ctx.fillStyle = '#ff5e7e';
        ctx.fillRect(x + 28, y + 11 - bounce, 4, 3);
      }
    }

    ctx.restore();

    if ((Math.floor(tick / 15) % 2) === 0) {
      ctx.fillStyle = '#fff5b8';
      ctx.fillRect(x - 3, y + 2, 3, 3);
      ctx.fillRect(x + 32, y - 4, 2, 2);
    }

    if (barking && opts.barkText) {
      const bx = x - 8;
      const by = y - 24;
      ctx.fillStyle = '#fff';
      ctx.fillRect(bx, by, 52, 16);
      ctx.strokeStyle = '#ff6b9d';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, 52, 16);
      ctx.fillStyle = '#111';
      ctx.font = 'bold 11px Courier New';
      ctx.fillText(opts.barkText, bx + 5, by + 12);
    }
  }

  // Кот Нил в синем тазике
  function drawCatNil(ctx, x, y, tick = 0) {
    const tail = Math.sin(tick * 0.12) * 3;
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(x + 2, y + 28, 36, 7);
    ctx.fillStyle = '#8b99ad';
    ctx.fillRect(x + 32, y + 14 + tail, 7, 4);
    ctx.fillStyle = '#b4c0d1';
    ctx.fillRect(x + 9, y + 10, 22, 14);
    ctx.fillStyle = '#c5d0e0';
    ctx.fillRect(x + 11, y + 2, 18, 12);
    ctx.fillRect(x + 11, y - 2, 5, 5);
    ctx.fillRect(x + 24, y - 2, 5, 5);
    ctx.fillStyle = '#ffd54f';
    ctx.fillRect(x + 14, y + 6, 3, 2);
    ctx.fillRect(x + 23, y + 6, 3, 2);
    ctx.fillStyle = '#111';
    ctx.fillRect(x + 15, y + 6, 1, 2);
    ctx.fillRect(x + 24, y + 6, 1, 2);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(x + 2, y + 20, 36, 11);
    ctx.fillStyle = '#60a5fa';
    ctx.fillRect(x + 0, y + 18, 40, 4);
  }

  // Хорёк-знак судьбы
  function drawFerret(ctx, x, y, tick = 0) {
    const hop = Math.abs(Math.sin(tick * 0.18)) * 2;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(x + 4, y + 20, 26, 4);
    ctx.fillStyle = '#a68966';
    ctx.fillRect(x + 4, y + 11 - hop, 24, 9);
    ctx.fillStyle = '#4a3728';
    ctx.fillRect(x + 2, y + 14 - hop, 6, 5);
    ctx.fillRect(x + 22, y + 7 - hop, 10, 9);
    ctx.fillStyle = '#f5ebe0';
    ctx.fillRect(x + 24, y + 9 - hop, 7, 5);
    ctx.fillStyle = '#111';
    ctx.fillRect(x + 28, y + 10 - hop, 2, 2);
  }

  // Жёлтая звезда сохранения Undertale
  function drawSaveStar(ctx, x, y, tick = 0) {
    const p = Math.sin(tick * 0.1) * 2.5;
    ctx.fillStyle = 'rgba(255, 215, 0, 0.22)';
    ctx.beginPath();
    ctx.arc(x + 16, y + 16, 18 + p, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(x + 12, y + 2 - p, 8, 28 + p * 2);
    ctx.fillRect(x + 2 - p, y + 12, 28 + p * 2, 8);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + 13, y + 13, 6, 6);
  }

  // Пиксельные портреты в окне диалога (76x76) с эмоциями
  function drawPortrait(ctx, speaker, emotion, x, y, tick = 0) {
    ctx.fillStyle = '#0c0c14';
    ctx.fillRect(x, y, 76, 76);
    ctx.strokeStyle = '#666';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 76, 76);

    const talking = Math.floor(tick / 6) % 2 === 0;

    if (speaker === 'ARINA') {
      ctx.fillStyle = '#c84f1d';
      ctx.fillRect(x + 12, y + 14, 52, 54);
      ctx.fillStyle = '#ffe3c4';
      ctx.fillRect(x + 20, y + 18, 36, 38);
      ctx.fillStyle = '#e86a2c';
      ctx.fillRect(x + 14, y + 8, 48, 14);
      ctx.fillRect(x + 14, y + 18, 8, 40);
      ctx.fillRect(x + 54, y + 18, 8, 40);
      ctx.fillStyle = '#2d4745';
      if (emotion === 'happy') {
        ctx.fillRect(x + 26, y + 32, 8, 3);
        ctx.fillRect(x + 42, y + 32, 8, 3);
      } else if (emotion === 'shock') {
        ctx.fillRect(x + 27, y + 29, 6, 8);
        ctx.fillRect(x + 43, y + 29, 6, 8);
        ctx.fillStyle = '#fff';
        ctx.fillRect(x + 28, y + 30, 2, 2);
        ctx.fillRect(x + 44, y + 30, 2, 2);
      } else {
        ctx.fillRect(x + 28, y + 31, 5, 6);
        ctx.fillRect(x + 43, y + 31, 5, 6);
      }
      if (emotion === 'blush' || emotion === 'happy') {
        ctx.fillStyle = '#ff85a2';
        ctx.fillRect(x + 22, y + 39, 7, 3);
        ctx.fillRect(x + 47, y + 39, 7, 3);
      }
      ctx.fillStyle = '#7a3b3b';
      if (emotion === 'shock') {
        ctx.fillRect(x + 35, y + 45, 6, 6);
      } else if (emotion === 'happy') {
        ctx.fillRect(x + 31, y + 44, 14, 5);
      } else {
        ctx.fillRect(x + 34, y + 46, 8, talking ? 3 : 2);
      }
      ctx.fillStyle = '#f2bfd0';
      ctx.fillRect(x + 18, y + 58, 40, 16);
    } else if (speaker === 'TIM') {
      ctx.fillStyle = '#8f7254';
      ctx.fillRect(x + 16, y + 8, 44, 16);
      ctx.fillStyle = '#ffe0c2';
      ctx.fillRect(x + 20, y + 20, 36, 36);
      ctx.fillStyle = '#8f7254';
      ctx.fillRect(x + 18, y + 18, 10, 7);
      ctx.fillRect(x + 32, y + 18, 12, 5);
      ctx.fillRect(x + 48, y + 18, 10, 8);
      ctx.fillStyle = '#2c4a6b';
      if (emotion === 'happy' || emotion === 'blush') {
        ctx.fillRect(x + 26, y + 33, 8, 3);
        ctx.fillRect(x + 42, y + 33, 8, 3);
      } else {
        ctx.fillRect(x + 28, y + 31, 5, 5);
        ctx.fillRect(x + 43, y + 31, 5, 5);
      }
      if (emotion === 'blush') {
        ctx.fillStyle = '#ff85a2';
        ctx.fillRect(x + 22, y + 39, 7, 3);
        ctx.fillRect(x + 47, y + 39, 7, 3);
      }
      ctx.fillStyle = '#6b3e2e';
      if (emotion === 'happy' || emotion === 'blush') {
        ctx.fillRect(x + 30, y + 45, 16, 4);
      } else {
        ctx.fillRect(x + 33, y + 46, 10, talking ? 3 : 2);
      }
      ctx.fillStyle = '#8b2635';
      ctx.fillRect(x + 16, y + 56, 44, 18);
    } else if (speaker === 'MOLKA') {
      ctx.fillStyle = '#e6eef8';
      ctx.fillRect(x + 10, y + 24, 56, 38);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 16, y + 18, 44, 42);
      ctx.fillStyle = '#ff6b9d';
      ctx.fillRect(x + 26, y + 10, 24, 8);
      ctx.fillStyle = '#ffd1e0';
      ctx.fillRect(x + 35, y + 11, 6, 6);
      ctx.fillStyle = '#111';
      ctx.fillRect(x + 25, y + 32, 6, 6);
      ctx.fillRect(x + 45, y + 32, 6, 6);
      ctx.fillStyle = '#fff';
      ctx.fillRect(x + 26, y + 33, 2, 2);
      ctx.fillRect(x + 46, y + 33, 2, 2);
      ctx.fillStyle = '#111';
      ctx.fillRect(x + 35, y + 41, 6, 4);
      if (emotion === 'bark') {
        ctx.fillStyle = '#ff5e7e';
        ctx.fillRect(x + 33, y + 47, 10, 7);
      }
      ctx.fillStyle = '#ffd700';
      ctx.fillRect(x + 8, y + 10, 4, 4);
      ctx.fillRect(x + 62, y + 14, 4, 4);
    } else if (speaker === 'NIL') {
      ctx.fillStyle = '#b4c0d1';
      ctx.fillRect(x + 18, y + 22, 40, 38);
      ctx.fillRect(x + 18, y + 12, 12, 12);
      ctx.fillRect(x + 46, y + 12, 12, 12);
      ctx.fillStyle = '#ffd54f';
      ctx.fillRect(x + 24, y + 34, 9, 5);
      ctx.fillRect(x + 43, y + 34, 9, 5);
      ctx.fillStyle = '#111';
      ctx.fillRect(x + 28, y + 34, 2, 5);
      ctx.fillRect(x + 47, y + 34, 2, 5);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(x + 10, y + 58, 56, 14);
    }
  }


  // ===========================================================================
  // СПРАЙТЫ ГЛАВЫ II (Октябрь: Огонёк Тыковка/Утка, Lego, Робоняша, Дневник)
  // ===========================================================================

  // Огонёк из TikTok (умеет быть Тыковкой и Уткой!)
  function drawFlamePet(ctx, x, y, tick = 0, mode = 'pumpkin') {
    const hover = Math.sin(tick * 0.14) * 3;
    // Тень
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(x + 6, y + 32, 24, 5);

    if (mode === 'duck') {
      // Огонёк в костюме Утки («Теперь я утка»)
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(x + 6, y + 8 + hover, 24, 20);
      ctx.fillStyle = '#ffd43b';
      ctx.fillRect(x + 10, y + 3 + hover, 16, 8);
      // Клювик
      ctx.fillStyle = '#ff7b00';
      ctx.fillRect(x + 26, y + 14 + hover, 7, 5);
      // Глазки
      ctx.fillStyle = '#111';
      ctx.fillRect(x + 20, y + 11 + hover, 3, 3);
      // Маленькое пламя сверху
      ctx.fillStyle = '#ff5e3a';
      ctx.fillRect(x + 15, y - 2 + hover, 6, 5);
    } else {
      // Огонёк в костюме Тыковки
      ctx.fillStyle = '#ff7b00';
      ctx.fillRect(x + 4, y + 8 + hover, 28, 20);
      ctx.fillStyle = '#ff9f1c';
      ctx.fillRect(x + 9, y + 6 + hover, 18, 22);
      // Зелёный хвостик тыквы
      ctx.fillStyle = '#4dff88';
      ctx.fillRect(x + 15, y + 1 + hover, 6, 6);
      // Светящиеся глазки и улыбка
      ctx.fillStyle = '#fff59d';
      ctx.fillRect(x + 10, y + 13 + hover, 4, 4);
      ctx.fillRect(x + 22, y + 13 + hover, 4, 4);
      ctx.fillRect(x + 13, y + 21 + hover, 10, 3);
    }
  }

  // Коробка Lego Red X Edu
  function drawLegoBox(ctx, x, y, tick = 0) {
    ctx.fillStyle = '#c92a2a';
    ctx.fillRect(x, y + 4, 44, 30);
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + 4, 44, 30);
    // Кубики Lego сверху
    ctx.fillStyle = '#ff6b6b';
    ctx.fillRect(x + 6, y, 8, 5);
    ctx.fillRect(x + 18, y, 8, 5);
    ctx.fillRect(x + 30, y, 8, 5);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px Courier New';
    ctx.fillText('LEGO', x + 9, y + 23);
  }

  // Одноразовая «Робоняша» (если разобрать — сломается!)
  function drawRobonyasha(ctx, x, y, tick = 0) {
    const jitter = Math.sin(tick * 0.4) > 0.8 ? 1 : 0;
    ctx.fillStyle = '#495057';
    ctx.fillRect(x + 6 + jitter, y + 22, 26, 12);
    // Колёсики
    ctx.fillStyle = '#111';
    ctx.fillRect(x + 3, y + 26, 5, 8);
    ctx.fillRect(x + 30, y + 26, 5, 8);
    // Голова робота
    ctx.fillStyle = '#adb5bd';
    ctx.fillRect(x + 8 + jitter, y + 8, 22, 15);
    // Красный диод ошибки
    ctx.fillStyle = Math.floor(tick / 15) % 2 === 0 ? '#ff2a55' : '#661122';
    ctx.fillRect(x + 12 + jitter, y + 13, 5, 4);
    ctx.fillRect(x + 21 + jitter, y + 13, 5, 4);
    // Антеннка
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(x + 18 + jitter, y + 2, 2, 6);
  }

  // Стопка дневника практики на 68 страниц («Война и мир»)
  function drawPracticeBook(ctx, x, y) {
    ctx.fillStyle = '#e9ecef';
    ctx.fillRect(x + 2, y + 12, 34, 22);
    ctx.fillStyle = '#dee2e6';
    ctx.fillRect(x + 4, y + 8, 34, 22);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 6, y + 4, 34, 22);
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 6, y + 4, 34, 22);
    ctx.fillStyle = '#111';
    ctx.font = 'bold 10px Courier New';
    ctx.fillText('68с.', x + 11, y + 19);
  }


  // ===========================================================================
  // СПРАЙТЫ ГЛАВЫ III (Ноябрь: Портрет от 15 ноября, снежинки, кристалл связи)
  // ===========================================================================

  // Арт от 15 ноября в стиле Арины (хоть он и часто менялся)
  function drawAnimeArtCanvas(ctx, x, y, tick = 0) {
    ctx.fillStyle = '#4a2e1b';
    ctx.fillRect(x, y, 56, 64);
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 56, 64);

    ctx.fillStyle = '#181b36';
    ctx.fillRect(x + 5, y + 5, 46, 54);

    const sway = Math.sin(tick * 0.06) * 1.2;
    ctx.fillStyle = '#7c6044';
    ctx.fillRect(x + 14 + sway, y + 10, 28, 12);
    ctx.fillStyle = '#ffe2c6';
    ctx.fillRect(x + 17 + sway, y + 17, 22, 18);
    ctx.fillStyle = '#254366';
    ctx.fillRect(x + 20 + sway, y + 22, 5, 6);
    ctx.fillRect(x + 31 + sway, y + 22, 5, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 21 + sway, y + 23, 2, 2);
    ctx.fillRect(x + 32 + sway, y + 23, 2, 2);
    ctx.fillStyle = '#8f7254';
    ctx.fillRect(x + 15 + sway, y + 15, 7, 5);
    ctx.fillRect(x + 25 + sway, y + 15, 6, 4);
    ctx.fillRect(x + 34 + sway, y + 16, 7, 5);

    ctx.fillStyle = '#8b2635';
    ctx.fillRect(x + 14 + sway, y + 35, 28, 7);
    ctx.fillStyle = '#2c2a3a';
    ctx.fillRect(x + 12 + sway, y + 42, 32, 12);

    drawHeart(ctx, x + 43, y + 51, 8, '#ff5e7e');
  }

  // Сияющий кристалл «Самородок» (символ признания 21–22 ноября)
  function drawNuggetCrystal(ctx, x, y, tick = 0) {
    const floatY = Math.sin(tick * 0.1) * 3;
    ctx.fillStyle = 'rgba(255, 215, 0, 0.2)';
    ctx.beginPath();
    ctx.arc(x + 16, y + 16 + floatY, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffd700';
    ctx.fillRect(x + 10, y + 4 + floatY, 12, 24);
    ctx.fillRect(x + 6, y + 9 + floatY, 20, 14);
    ctx.fillStyle = '#fff59d';
    ctx.fillRect(x + 12, y + 8 + floatY, 5, 8);
    ctx.fillStyle = '#ff85b3';
    ctx.fillRect(x + 18, y + 16 + floatY, 5, 6);
  }

  // Падающие снежинки (для сцены снега 4 ноября)
  function drawSnowfall(ctx, roomW, roomH, tick = 0, count = 36) {
    for (let i = 0; i < count; i++) {
      const fx = ((i * 137 + tick * 0.45) % (roomW - 20)) + 10;
      const fy = ((i * 89 + tick * (1.1 + (i % 3) * 0.35)) % (roomH - 20)) + 10;
      const sz = (i % 2 === 0) ? 3 : 2;
      ctx.fillStyle = 'rgba(235, 245, 255, 0.78)';
      ctx.fillRect(fx, fy, sz, sz);
    }
  }


  // ===========================================================================
  // СПРАЙТЫ ГЛАВЫ IV (Декабрь, Ирбит, Сиреневый сквер и подарки)
  // ===========================================================================

  // Бюст посреди Сиреневого сквера, вокруг которого наворачивал круги Тимофей
  function drawSquareBust(ctx, x, y) {
    // Постамент
    ctx.fillStyle = '#475569';
    ctx.fillRect(x + 6, y + 26, 28, 18);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(x + 2, y + 40, 36, 6);
    // Бюст
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x + 10, y + 12, 20, 14);
    ctx.fillRect(x + 13, y + 2, 14, 11);
    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 16, y + 6, 2, 2);
    ctx.fillRect(x + 22, y + 6, 2, 2);
  }

  // Карточка в стиле чибиков с маленькими Тимофеем и Ариной и словами «I love you»
  function drawChibiCard(ctx, x, y, tick = 0) {
    const bob = Math.sin(tick * 0.1) * 2;
    ctx.fillStyle = '#fff5f8';
    ctx.fillRect(x, y + bob, 48, 36);
    ctx.strokeStyle = '#ff6b9d';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + bob, 48, 36);

    // Маленький чибик Тимофея
    ctx.fillStyle = '#8f7254';
    ctx.fillRect(x + 8, y + 8 + bob, 10, 5);
    ctx.fillStyle = '#ffe0c2';
    ctx.fillRect(x + 9, y + 12 + bob, 8, 7);
    ctx.fillStyle = '#2c2a3a';
    ctx.fillRect(x + 8, y + 19 + bob, 10, 6);

    // Маленький чибик Арины (рыжие волосы)
    ctx.fillStyle = '#e86a2c';
    ctx.fillRect(x + 28, y + 8 + bob, 12, 9);
    ctx.fillStyle = '#ffe3c4';
    ctx.fillRect(x + 30, y + 12 + bob, 8, 7);
    ctx.fillStyle = '#f2bfd0';
    ctx.fillRect(x + 29, y + 19 + bob, 10, 6);

    // Сердечко между чибиками и надпись I love you
    drawHeart(ctx, x + 24, y + 15 + bob, 7, '#ff2a55');
    ctx.fillStyle = '#be185d';
    ctx.font = 'bold 8px Courier New';
    ctx.fillText('I love you', x + 5, y + 32 + bob);
  }

  // Открытка с бантом и вырезками («мы?»)
  function drawRibbonCard(ctx, x, y, tick = 0) {
    const bob = Math.cos(tick * 0.09) * 2;
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(x, y + 4 + bob, 46, 34);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y + 4 + bob, 46, 34);

    // Бантик сверху
    ctx.fillStyle = '#ff5e7e';
    ctx.fillRect(x + 15, y + bob, 6, 6);
    ctx.fillRect(x + 25, y + bob, 6, 6);
    ctx.fillRect(x + 21, y + 1 + bob, 4, 4);

    // «мы?» внутри
    ctx.fillStyle = '#78350f';
    ctx.font = 'bold 11px Courier New';
    ctx.fillText('мы?', x + 13, y + 24 + bob);
  }


  // Тимофей с анимацией ходьбы в 4 стороны (для Главы IV, где игрок управляет Тимофеем)
  function drawTimWalker(ctx, x, y, dir = 'down', step = 0, moving = false) {
    const bob = moving ? Math.abs(Math.sin(step * 4)) * -2.5 : 0;
    const legL = moving ? Math.sin(step * 4) * 3.5 : 0;
    const legR = moving ? -Math.sin(step * 4) * 3.5 : 0;

    // Тень
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(x + 3, y + 40, 24, 6);

    // Ноги
    ctx.fillStyle = '#1e2230';
    ctx.fillRect(x + 6, y + 26 + legL * 0.4, 7, 15);
    ctx.fillRect(x + 17, y + 26 + legR * 0.4, 7, 15);
    // Серые/бежевые кеды
    ctx.fillStyle = '#b9b4a8';
    ctx.fillRect(x + 5, y + 39 + legL * 0.4, 8, 3);
    ctx.fillRect(x + 17, y + 39 + legR * 0.4, 8, 3);

    // Оверсайз кофта/куртка
    ctx.fillStyle = '#2c2a3a';
    ctx.fillRect(x + 3, y + 8 + bob, 24, 19);
    // Бордовый шарф
    ctx.fillStyle = '#8b2635';
    ctx.fillRect(x + 5, y + 7 + bob, 20, 5);
    ctx.fillRect(x + 18, y + 11 + bob, 5, 9);

    // Голова
    ctx.fillStyle = '#ffe0c2';
    ctx.fillRect(x + 6, y - 7 + bob, 18, 14);

    // Прямые мягкие русые волосы
    ctx.fillStyle = '#8f7254';
    ctx.fillRect(x + 5, y - 11 + bob, 20, 6);
    ctx.fillRect(x + 6, y - 6 + bob, 4, 3);
    ctx.fillRect(x + 12, y - 6 + bob, 5, 2);
    ctx.fillRect(x + 19, y - 6 + bob, 5, 3);

    if (dir === 'up') {
      ctx.fillStyle = '#8f7254';
      ctx.fillRect(x + 6, y - 7 + bob, 18, 13);
    } else if (dir === 'left') {
      ctx.fillStyle = '#2c4a6b';
      ctx.fillRect(x + 9, y - 1 + bob, 2, 3);
    } else if (dir === 'right') {
      ctx.fillStyle = '#2c4a6b';
      ctx.fillRect(x + 19, y - 1 + bob, 2, 3);
    } else {
      ctx.fillStyle = '#2c4a6b';
      ctx.fillRect(x + 10, y - 1 + bob, 2, 3);
      ctx.fillRect(x + 18, y - 1 + bob, 2, 3);
    }
  }

  return {
    drawHeart,
    drawArina,
    drawTimScreen,
    drawVideoCircle,
    drawBlouseCircleContent,
    drawMolka,
    drawCatNil,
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
    drawTimWalker
  };
})();
