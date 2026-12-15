window.GAME = window.GAME || {};

window.GAME.IntroSlides = [
  {
    text: '10 сентября 2026 года. Два разных города, один тёплый диалог и первые слова о красивой улыбке.',
    drawArt: (ctx, tick, cx = 400, cy = 150) => {
      const bx = cx - 220;
      const by = cy - 105;
      ctx.fillStyle = '#090d1f';
      ctx.fillRect(bx + 2, by + 2, 436, 206);
      for (let i = 0; i < 28; i++) {
        const sx = bx + 14 + ((i * 53) % 412);
        const sy = by + 12 + ((i * 37) % 184);
        ctx.fillStyle = (i + Math.floor(tick / 15)) % 3 === 0 ? '#ffd700' : '#93c5fd';
        ctx.fillRect(sx, sy, 2, 2);
      }
      window.GAME.Sprites.drawHeart(ctx, cx, cy, 32, '#ff4d79');
    }
  },
  {
    text: 'Из переписок, кружочков Telegram, ночных сборок и тиктоков родилась наша история длиной в три месяца.',
    drawArt: (ctx, tick, cx = 400, cy = 150) => {
      const bx = cx - 220;
      const by = cy - 105;
      ctx.fillStyle = '#120e24';
      ctx.fillRect(bx + 2, by + 2, 436, 206);
      window.GAME.Sprites.drawArina(ctx, cx - 105, cy - 18, 'right', tick * 0.08, true);
      window.GAME.Sprites.drawTimBareHead(ctx, cx + 75, cy - 22, 'left', tick * 0.08, true);
      window.GAME.Sprites.drawHeart(ctx, cx, cy - 4, 20, '#ffd700');
    }
  },
  {
    text: 'А 5 декабря в снежном Ирбите у Сиреневого сквера случилась та самая встреча вживую.',
    drawArt: (ctx, tick, cx = 400, cy = 150) => {
      const bx = cx - 220;
      const by = cy - 105;
      ctx.fillStyle = '#132238';
      ctx.fillRect(bx + 2, by + 2, 436, 206);
      ctx.save();
      ctx.translate(bx, by);
      window.GAME.Sprites.drawSnowfall(ctx, 436, 206, tick, 24);
      window.GAME.Sprites.drawSquareBust(ctx, 198, 96);
      ctx.restore();
    }
  }
];
