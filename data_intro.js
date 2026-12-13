window.GAME = window.GAME || {};

window.GAME.IntroSlides = [
  {
    text: 'Два разных города. Екатеринбург и Ирбит. Между ними — 180 километров и 4 часа пути.',
    drawArt: (ctx, tick) => {
      // Звёздное небо
      ctx.fillStyle = '#070816';
      ctx.fillRect(100, 44, 440, 210);
      for (let i = 0; i < 28; i++) {
        const sx = 115 + ((i * 73) % 410);
        const sy = 56 + ((i * 41) % 120);
        ctx.fillStyle = (i + Math.floor(tick / 20)) % 3 === 0 ? '#ffd700' : '#ffffff';
        ctx.fillRect(sx, sy, 2, 2);
      }
      // Солнышко (слева) и Луна (справа)
      const pulse = Math.sin(tick * 0.06) * 2;
      ctx.fillStyle = '#ff9966';
      ctx.beginPath(); ctx.arc(195, 130, 20 + pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#88b8ff';
      ctx.beginPath(); ctx.arc(445, 130, 20 - pulse * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#070816';
      ctx.beginPath(); ctx.arc(454, 124, 16, 0, Math.PI * 2); ctx.fill();

      // Пунктирная линия 180 км
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.55)';
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(222, 130); ctx.lineTo(418, 130); ctx.stroke();
      ctx.setLineDash([]);

      // Силуэты городов
      ctx.fillStyle = '#181b30';
      ctx.fillRect(100, 204, 440, 50);
      ctx.fillRect(145, 184, 30, 20);
      ctx.fillRect(180, 192, 42, 12);
      ctx.fillRect(420, 164, 24, 40);
      ctx.fillRect(448, 150, 28, 54);
      ctx.fillRect(480, 174, 22, 30);

      ctx.fillStyle = '#ffd700';
      ctx.font = '13px Courier New';
      ctx.fillText('Ирбит', 172, 232);
      ctx.fillText('180 км', 298, 120);
      ctx.fillText('Екатеринбург', 410, 232);
    }
  },
  {
    text: '10 сентября. Анкета в Дайвинчике, включённая спустя два месяца тишины... И случайный матч глубокой ночью.',
    drawArt: (ctx, tick) => {
      ctx.fillStyle = '#0b0a18';
      ctx.fillRect(100, 44, 440, 210);
      // Смартфон в центре
      ctx.fillStyle = '#1d2238';
      ctx.fillRect(268, 64, 104, 170);
      ctx.strokeStyle = '#88b8ff';
      ctx.lineWidth = 3;
      ctx.strokeRect(268, 64, 104, 170);
      // Уведомление
      const pop = Math.min(1, tick / 20);
      ctx.fillStyle = '#fff';
      ctx.fillRect(278, 92 + (1 - pop) * 15, 84, 52);
      window.GAME.Sprites.drawHeart(ctx, 320, 110 + (1 - pop) * 15, 18, '#ff2a55');
      ctx.fillStyle = '#111';
      ctx.font = 'bold 11px Courier New';
      ctx.fillText('01:08', 302, 136 + (1 - pop) * 15);
      // Свечение вокруг телефона
      ctx.strokeStyle = `rgba(255, 215, 0, ${0.3 + Math.sin(tick * 0.1) * 0.2})`;
      ctx.strokeRect(260, 56, 120, 186);
    }
  },
  {
    text: 'Тогда никто из них не думал, что эта переписка продлится дольше трёх-четырёх дней...',
    drawArt: (ctx, tick) => {
      ctx.fillStyle = '#090915';
      ctx.fillRect(100, 44, 440, 210);
      // Плывущие облачка сообщений
      const shift = Math.sin(tick * 0.05) * 6;
      ctx.fillStyle = '#2d3b66';
      ctx.fillRect(140, 82 + shift, 170, 34);
      ctx.fillStyle = '#703d5c';
      ctx.fillRect(330, 132 - shift, 170, 34);
      ctx.fillStyle = '#2d3b66';
      ctx.fillRect(170, 180 + shift * 0.6, 150, 30);

      ctx.fillStyle = '#fff';
      ctx.font = '13px Courier New';
      ctx.fillText('Как день прошёл?)', 152, 104 + shift);
      ctx.fillText('ОБАЛДЕТЬ! ВХЗВЗВ', 344, 154 - shift);
      ctx.fillText('А ты художник?', 184, 200 + shift * 0.6);
    }
  },
  {
    text: 'Но с двух простых слов — «Красивая улыбка» — началась история, которая изменила всё.',
    drawArt: (ctx, tick) => {
      ctx.fillStyle = '#120c18';
      ctx.fillRect(100, 44, 440, 210);
      // Тёплое сияние
      const r = 65 + Math.sin(tick * 0.08) * 8;
      ctx.fillStyle = 'rgba(255, 215, 0, 0.15)';
      ctx.beginPath(); ctx.arc(320, 148, r, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 26px Courier New';
      ctx.textAlign = 'center';
      ctx.fillText('«Красивая улыбка»', 320, 152);
      ctx.textAlign = 'left';

      // Звёздочки
      for (let i = 0; i < 8; i++) {
        const ang = tick * 0.02 + (i * Math.PI) / 4;
        const px = 320 + Math.cos(ang) * 120;
        const py = 148 + Math.sin(ang) * 55;
        ctx.fillStyle = i % 2 === 0 ? '#ffd700' : '#ff9966';
        ctx.fillRect(px, py, 4, 4);
      }
    }
  }
];
