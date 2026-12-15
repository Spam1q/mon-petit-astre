window.GAME = window.GAME || {};

window.GAME.Chapter4 = {
  id: 'ch4',
  title: 'ГЛАВА IV — Дорога в Ирбит и Сиреневый Сквер (Финал)',
  startRoom: 'room_irbit_road',
  startX: 80,
  startY: 250,

  chatTitle: 'Чат с mon petit astre',

  chatMessages: {
    room_irbit_road: [
      { speaker: 'TIM', emotion: 'normal', text: 'Билеты на электричку за день разобрали, взял автобус — зато теперь еду к тебе!' },
      { speaker: 'ARINA', emotion: 'happy', text: 'Главное, что ты уже совсем рядом — жду в Сиреневом сквере!' }
    ],
    room_bus_cabin: [
      { speaker: 'TIM', emotion: 'normal', text: 'Только вошёл в автобус и сразу почувствовал невыносимую духоту...' },
      { speaker: 'ARINA', emotion: 'shock', text: 'А синичка прямо между рядов летает — ну и приключения!' }
    ],
    room_lilac_square: [
      { speaker: 'TIM', emotion: 'blush', text: 'Я так себя виню, что в жизни так и не смог сказать «я тебя люблю»... Напишу тебе об этом после встречи!' },
      { speaker: 'ARINA', emotion: 'blush', text: 'Ничего страшного, Тимош — я всё равно всё чувствую! А открытку откроешь в электричке)' }
    ]
  },

  rooms: {
    // =========================================================================
    // КОМНАТА 1 ГЛАВЫ IV: Улица, Автовокзал, Автобус и Путь до Ирбита
    // =========================================================================
    room_irbit_road: {
      name: 'Декабрь • Дорога в Ирбит и Автовокзал',
      w: 1120,
      h: 500,
      bg: '#0c101d',
      floorColor: '#192238',
      wallColor: '#3b4d7a',
      onEnterCutscene: (engine) => {
        if (engine.flags.ch4_intro_done) return;
        engine.flags.ch4_intro_done = true;
        engine.runCutscene([
          { type: 'wait', frames: 25 },
          { type: 'sound', name: 'ping' },
          { type: 'emote', target: 'player', text: '!' },
          { type: 'wait', frames: 22 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* ЗАКЛЮЧИТЕЛЬНАЯ ГЛАВА IV — ДЕКАБРЬ. Вы играете за Тимофея и отправляетесь в Ирбит.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Ты как смотришь на то, чтобы я сходил прогуляться по городу? Намекаю, что еду именно повидаться с тобой)' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Обалдеть, ну я вообще только за! Буду ждать тебя!' },
              { speaker: 'SYS', text: '* Сначала ты заранее прикинул цены и расписание электричек и всё распланировал... Но за день до выезда заглянул — а мест на электричку в сторону Ирбита уже нет!' },
              { speaker: 'TIM', emotion: 'normal', text: 'Написал ей эту неприятную новость и параллельно стал искать варианты — в итоге нашёл автобус с немного другим временем отправления.' },
              { speaker: 'TIM', emotion: 'normal', text: 'А когда приехал в Ирбит, водитель решил остановить рядом с городом — пришлось топать пешком ещё около получаса. Войди в автобус и осмотри дорогу!' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 1120, h: 86 },
        { x: 0, y: 460, w: 1120, h: 40 },
        { x: 0, y: 0, w: 30, h: 500 },
        { x: 1090, y: 0, w: 30, h: 195 },
        { x: 1090, y: 315, w: 30, h: 185 }
      ],
      decor: (ctx, tick) => {
        window.GAME.Sprites.drawRoadDecor(ctx, 1120, 500, tick);
        ctx.fillStyle = '#141c30';
        ctx.fillRect(30, 210, 1060, 110);
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 13px Courier New';
        ctx.fillText('ДЕКАБРЬ • ПУТЬ В ИРБИТ • АВТОВОКЗАЛ → САЛОН АВТОБУСА → СИРЕНЕВЫЙ СКВЕР', 185, 52);

        ctx.fillStyle = '#241a3d';
        ctx.fillRect(1084, 195, 36, 120);
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 3;
        ctx.strokeRect(1086, 197, 32, 116);
      },
      objects: [
        {
          id: 'save_ch4',
          x: 175, y: 145, w: 32, h: 32,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawSaveStar(ctx, o.x, o.y, tick),
          interact: (engine) => {
            window.GAME.Audio.save();
            engine.healPlayer(20);
            engine.saveGame();
            engine.startDialog([
              { speaker: 'SYS', text: '* Путь до Ирбита почти пройден, а встреча уже совсем близко. Это наполняет тебя РЕШИМОСТЬЮ.' },
              { speaker: 'SYS', text: '* Прогресс сохранён! HP полностью восстановлено.' }
            ]);
          }
        },

        // ГОЛУБЬ НА АВТОВОКЗАЛЕ (solid: false, чтобы игрок не застревал при подходе)
        {
          id: 'pigeon_station',
          x: 370, y: 255, w: 36, h: 28,
          solid: false,
          update: (eng, tick, o) => {
            if (!o.bx) o.bx = o.x;
            o.x = o.bx + Math.sin(tick * 0.03) * 24;
          },
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#64748b';
            ctx.fillRect(o.x + 4, o.y + 10, 22, 12);
            ctx.fillRect(o.x + 20, o.y + 4, 9, 9);
            ctx.fillStyle = '#10b981';
            ctx.fillRect(o.x + 12, o.y + 13, 4, 3);
          },
          interact: (engine) => {
            engine.flags.checked_station = true;
            window.GAME.Audio.pigeonCoo();
            engine.startDialog([
              { speaker: 'SYS', text: '* На автовокзале, пока ты ждал прибытия своего автобуса, между рядами стульев — где люди тоже ждали свои автобусы — спокойно шёл голубь.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Никакой суеты у пернатого пассажира — просто спокойно шёл между рядов)' }
            ]);
          }
        },

        // РЕАЛЬНЫЙ АВТОБУС — ВХОД ВНУТРЬ САЛОНА
        {
          id: 'bus_enter',
          x: 635, y: 132, w: 68, h: 42,
          solid: true,
          isDoor: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawDetailedBus(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.checked_bus = true;
            engine.transitionToRoom('room_bus_cabin', 85, 215);
          }
        },

        // ПОЛУЧАСОВАЯ ПРОГУЛКА ПЕШКОМ ДО ИРБИТА
        {
          id: 'walk_half_hour',
          x: 880, y: 255, w: 56, h: 38,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawWalkSignProp(ctx, o.x, o.y),
          interact: (engine) => {
            engine.flags.checked_walk_in = true;
            engine.startDialog([
              { speaker: 'SYS', text: '* Водитель решил до самого города не доезжать, а остановить рядом — оказалось, что это не прям Ирбит, и пришлось топать пешком ещё около получаса.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Зато по пути уже совсем близко к встрече — впереди Сиреневый сквер!' }
            ]);
          }
        },

        // Проход в Сиреневый сквер
        {
          id: 'door_to_lilac_square',
          x: 1074, y: 195, w: 42, h: 120,
          isDoor: true,
          interact: (engine) => {
            if (!engine.flags.checked_station || !engine.flags.checked_bus) {
              engine.startDialog([
                { speaker: 'TIM', emotion: 'normal', text: 'Давай сначала осмотрим голубя на автовокзале и зайдём внутрь автобуса.' }
              ]);
            } else {
              engine.transitionToRoom('room_lilac_square', 80, 260);
            }
          }
        }
      ]
    },

    // =========================================================================
    // САЛОН АВТОБУСА: проработанный салон, духота при входе, птичка в середине
    // зоны полёта (без подлёта к игроку) и понятный выход в конце салона
    // =========================================================================
    room_bus_cabin: {
      name: 'Салон Автобуса • Остановка и Синичка',
      w: 920,
      h: 440,
      bg: '#1c1410',
      floorColor: '#3a3f4b',
      wallColor: '#8c5a2b',
      onEnterCutscene: (engine) => {
        if (engine.flags.entered_bus_cabin) return;
        engine.flags.entered_bus_cabin = true;
        engine.runCutscene([
          { type: 'wait', frames: 16 },
          { type: 'emote', target: 'player', text: '...' },
          { type: 'wait', frames: 16 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* Ты только вошёл в автобус и уже почувствовал невыносимую духоту.' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 920, h: 80 },
        { x: 0, y: 390, w: 920, h: 50 },
        { x: 0, y: 0, w: 30, h: 440 },
        { x: 890, y: 0, w: 30, h: 175 },
        { x: 890, y: 295, w: 30, h: 145 }
      ],
      decor: (ctx, tick) => {
        // Багажные полки и окна с видом на дорогу вдоль верхнего борта
        ctx.fillStyle = '#475569';
        ctx.fillRect(110, 74, 700, 12);
        for (let wx = 140; wx <= 720; wx += 115) {
          ctx.fillStyle = '#bae6fd';
          ctx.fillRect(wx, 14, 74, 42);
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 3;
          ctx.strokeRect(wx, 14, 74, 42);
        }

        // Проработанные ряды сидений с подголовниками и спинками
        for (let sx = 150; sx <= 720; sx += 95) {
          // Верхний ряд
          ctx.fillStyle = '#1e40af';
          ctx.fillRect(sx, 92, 52, 34);
          ctx.fillStyle = '#3b82f6';
          ctx.fillRect(sx + 2, 96, 48, 22);
          ctx.fillStyle = '#93c5fd';
          ctx.fillRect(sx + 8, 90, 36, 6);
          // Нижний ряд
          ctx.fillStyle = '#1e40af';
          ctx.fillRect(sx, 326, 52, 34);
          ctx.fillStyle = '#3b82f6';
          ctx.fillRect(sx + 2, 330, 48, 22);
          ctx.fillStyle = '#93c5fd';
          ctx.fillRect(sx + 8, 324, 36, 6);
        }

        // Маркер зоны полёта синички в середине прохода
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 2;
        ctx.strokeRect(410, 165, 130, 110);
        ctx.setLineDash([]);

        // Тёплое марево духоты в салоне
        ctx.fillStyle = 'rgba(255, 120, 50, 0.07)';
        ctx.fillRect(30, 80, 860, 310);

        // Понятный выход в конце салона справа
        ctx.fillStyle = '#132a22';
        ctx.fillRect(872, 175, 48, 120);
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 3;
        ctx.strokeRect(874, 177, 44, 116);
        ctx.fillStyle = '#4ade80';
        ctx.font = 'bold 12px Courier New';
        ctx.fillText('ВЫХОД', 878, 232);
        ctx.fillText('  ▶', 878, 250);

        ctx.fillStyle = '#fde68a';
        ctx.font = 'bold 12px Courier New';
        ctx.fillText('САЛОН АВТОБУСА • ПОДОЙДИ К СЕРЕДИНЕ ПОЛЁТА ПТИЧКИ ИЛИ ИДИ К ВЫХОДУ ▶', 145, 418);
      },
      objects: [
        {
          id: 'exit_bus_left',
          x: 24, y: 180, w: 34, h: 90,
          isDoor: true,
          interact: (engine) => engine.transitionToRoom('room_irbit_road', 665, 182)
        },
        {
          id: 'exit_bus_right',
          x: 870, y: 175, w: 46, h: 120,
          isDoor: true,
          interact: (engine) => engine.transitionToRoom('room_irbit_road', 725, 182)
        },
        // Птичка летает в своей зоне в середине прохода (не подлетает к игроку;
        // взаимодействовать можно, подойдя в середину места, где она летает)
        {
          id: 'titmouse_inside',
          x: 465, y: 210, w: 24, h: 20,
          solid: false,
          update: (eng, tick, o) => {
            o.x = 465 + Math.cos(tick * 0.08) * 44;
            o.y = 210 + Math.sin(tick * 0.13) * 24;
          },
          draw: (ctx, tick, o) => window.GAME.Sprites.drawTitmouseBird(ctx, o.x, o.y, tick),
          interact: (engine) => {
            const p = engine.player;
            const px = p.x + p.w / 2;
            const py = p.y + p.h / 2;
            const distToCenter = Math.hypot(px - 475, py - 220);
            if (distToCenter > 56) {
              engine.startDialog([
                { speaker: 'SYS', text: '* Птичка летает в середине этого места — подойди ближе к центру, чтобы взаимодействовать с ней!' }
              ]);
              return;
            }
            window.GAME.Audio.titmouseChirp();
            engine.startDialog([
              { speaker: 'SYS', text: '* В салоне было мало места для ног, а на единственной остановке, где можно было встать распрямиться и поразминаться, прямо между рядов залетела синичка и начала летать по салону.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Вот уж не ожидал увидеть синичку прямо между рядов на той остановке — теперь можно идти к выходу!' }
            ]);
          }
        }
      ]
    },

    // =========================================================================
    // КОМНАТА 2 ГЛАВЫ IV: Зимний Сиреневый Сквер, Приход Арины, Подарки и Финал
    // =========================================================================
    room_lilac_square: {
      name: 'Ирбит • Зимний Сиреневый Сквер и Вокзал',
      w: 1120,
      h: 540,
      bg: '#152238',
      floorColor: '#dbeafe',
      wallColor: '#475569',
      onEnterCutscene: (engine) => {
        if (engine.flags.entered_lilac_square) return;
        engine.flags.entered_lilac_square = true;
        engine.flags.square_walk_ticks = 0;
        engine.flags.arina_arrived = false;
        engine.runCutscene([
          { type: 'wait', frames: 20 },
          { type: 'sound', name: 'ping' },
          { type: 'emote', target: 'player', text: '!' },
          { type: 'wait', frames: 18 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* Зимний Сиреневый сквер в Ирбите: кругом снег, сугробы и фонари. Осмотри бюст и походи немного возле сквера — скоро подойдёт Арина!' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 1120, h: 86 },
        { x: 0, y: 500, w: 1120, h: 40 },
        { x: 0, y: 0, w: 30, h: 205 },
        { x: 0, y: 315, w: 30, h: 225 },
        { x: 1090, y: 0, w: 30, h: 540 }
      ],
      decor: (ctx, tick, engine) => {
        window.GAME.Sprites.drawSquareDecor(ctx, 1120, 540, tick);
        // Зимний пейзаж сквера (снежное поле, сугробы по краям, расчищенная дорожка и фонари)
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(30, 86, 1060, 414);
        // Сугробы по краям
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(30, 86, 1060, 42);
        ctx.fillRect(30, 448, 1060, 52);
        // Расчищенная дорожка сквера
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(30, 225, 1060, 95);
        ctx.fillRect(285, 130, 95, 310);

        // Парковые фонари
        [210, 450, 760].forEach((lx) => {
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(lx, 96, 6, 48);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(lx - 4, 88, 14, 9);
        });

        // Лёгкий зимний снежок
        window.GAME.Sprites.drawSnowfall(ctx, 1120, 540, tick, 34);

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 13px Courier New';
        ctx.fillText('ЗИМНИЙ СИРЕНЕВЫЙ СКВЕР • ВСТРЕЧА У БЮСТА • ПРОГУЛКА И ВОКЗАЛ', 225, 52);

        ctx.fillStyle = 'rgba(30, 27, 75, 0.85)';
        ctx.fillRect(920, 210, 104, 100);
        ctx.strokeStyle = '#ff85b3';
        ctx.lineWidth = 3;
        ctx.strokeRect(920, 210, 104, 100);
        ctx.fillStyle = '#ffd1e0';
        ctx.font = 'bold 12px Courier New';
        ctx.fillText('ЗАВЕРШИТЬ', 939, 256);
        ctx.fillText('ГЛАВУ IV', 944, 274);
      },
      objects: [
        {
          id: 'back_to_road',
          x: 0, y: 205, w: 32, h: 110,
          isDoor: true,
          interact: (engine) => engine.transitionToRoom('room_irbit_road', 1020, 240)
        },

        // БЮСТ ПОСЕРЕДИ СКВЕРА + ПРИХОД АРИНЫ В КОРИЧНЕВОМ ПУХОВИКЕ И ШАПОЧКЕ-ЧЕПЧИКЕ
        {
          id: 'square_bust',
          x: 310, y: 245, w: 40, h: 46,
          solid: true,
          update: (eng, tick, o) => {
            if (!eng || eng.roomId !== 'room_lilac_square' || eng.screen !== 'OVERWORLD') return;
            const distBust = Math.hypot(eng.player.x - o.x, eng.player.y - o.y);
            if (distBust < 150 && !eng.flags.arina_arrived) {
              eng.flags.square_walk_ticks = (eng.flags.square_walk_ticks || 0) + 1;
              if (eng.flags.square_walk_ticks >= 95) {
                eng.flags.arina_arrived = true;
                window.GAME.Audio.ping();
                eng.runCutscene([
                  { type: 'emote', target: 'player', text: '!' },
                  { type: 'wait', frames: 18 },
                  {
                    type: 'dialog',
                    lines: [
                      { speaker: 'SYS', text: '* Пока ты ходил возле бюста в сквере, подошла Арина — в коричневом пуховике, шапочке-чепчике и коричневых штанишках!' },
                      { speaker: 'ARINA', emotion: 'happy', text: 'Привет, Тимош! Наконец-то встретились вживую — пошли гулять!' }
                    ]
                  }
                ]);
              }
            }
          },
          draw: (ctx, tick, o) => window.GAME.Sprites.drawSquareBust(ctx, o.x, o.y),
          interact: (engine) => {
            engine.flags.checked_bust = true;
            engine.startDialog([
              { speaker: 'SYS', text: '* Посередине Сиреневого сквера стоял бюст какому-то человеку, возле которого ты начал наворачивать круги в ожидании Арины.' },
              { speaker: 'SYS', text: '* Наконец вы встретились — она очень крепко обняла тебя и долго не хотела отпускать, что тебя очень тронуло и в то же время смутило, так как ты ни разу так не обнимался.' },
              { speaker: 'TIM', emotion: 'blush', text: 'Дальше пошли прогуливаться по улицам города, рассказывали друг другу истории, но в основном из-за нервов я не мог замолчать и почти постоянно говорил.' },
              { speaker: 'TIM', emotion: 'normal', text: 'Оделся я довольно легко и жутко мёрз, поэтому время от времени заходили во всякие сети магазинов отогреться — в городе не было фудкортов, где можно было бы посидеть, что меня очень сильно поразило.' },
              { speaker: 'ARINA', emotion: 'normal', text: 'Мы очень много ходили ногами и делали паузы, чтобы я могла посидеть отдохнуть — на второй день у меня болели и натёрлись ноги...' }
            ]);
          }
        },

        // ПЕРСОНАЖ АРИНА: идёт шаг за шагом за Тимофеем (без диалога и подсказки осмотра)
        {
          id: 'arina_companion',
          x: 365, y: 245, w: 28, h: 36,
          solid: false,
          noPrompt: true,
          update: (eng, tick, o) => {
            o.visible = !!(eng && eng.flags && eng.flags.arina_arrived);
            if (!o.visible) return;
            if (typeof o.step !== 'number') o.step = 0;
            if (!o.dir) o.dir = 'down';
            const goalX = eng.player.x - 32;
            const goalY = eng.player.y + 2;
            const dx = goalX - o.x;
            const dy = goalY - o.y;
            const dist = Math.hypot(dx, dy);
            const spd = 2.6;
            if (dist > 8) {
              o.moving = true;
              o.step += 0.12;
              if (Math.abs(dx) > Math.abs(dy)) {
                o.dir = dx < 0 ? 'left' : 'right';
              } else {
                o.dir = dy < 0 ? 'up' : 'down';
              }
              o.x += (dx / dist) * Math.min(spd, dist);
              o.y += (dy / dist) * Math.min(spd, dist);
            } else {
              o.moving = false;
              o.dir = eng.player.dir || 'down';
            }
          },
          draw: (ctx, tick, o) => {
            if (!o.visible) return;
            window.GAME.Sprites.drawArinaWinter(ctx, o.x, o.y, o.dir || 'down', o.step || 0, !!o.moving);
          }
        },

        // КАРТОЧКА-ЧИБИК «I LOVE YOU» У ВОКЗАЛА
        {
          id: 'chibi_gift',
          x: 560, y: 155, w: 56, h: 42,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawChibiCard(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.checked_chibi = true;
            window.GAME.Audio.giftUnwrap();
            engine.startDialog([
              { speaker: 'SYS', text: '* Под конец дня вы пошли в сторону вокзала, и к прибытию электрички обратно до Екатеринбурга Арина попросила тебя отвернуться и приготовила подарок.' },
              { speaker: 'SYS', text: '* В подарке была небольшая самодельная карточка с маленькими вами в стиле чибиков и словами «I love you», а также открытка, завязанная бантом.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Я спросил, могу ли открыть, а Арина сказала позже.' }
            ]);
          }
        },

        // ОТКРЫТКА С БАНТОМ
        {
          id: 'ribbon_letter',
          x: 710, y: 315, w: 50, h: 40,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawRibbonCard(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.checked_letter = true;
            window.GAME.Audio.paperRustle();
            setTimeout(() => window.GAME.Audio.save(), 160);
            engine.startDialog([
              { speaker: 'SYS', text: '* Ты сел в электричку и всё-таки не смог удержаться — открыл эту открытку, завязанную бантом.' },
              { speaker: 'SYS', text: '* Внутри была любовная картина с подписью «We?», много разных вырезок и небольшое письмо, которое тронуло тебя в самое сердце.' },
              { speaker: 'TIM', emotion: 'blush', text: 'Я сразу написал ей, что не смог удержаться и открыл, и что мне всё очень-очень понравилось!' },
              { speaker: 'TIM', emotion: 'normal', text: 'Перед отъездом мы тоже обнимались, но я так себя винил в том, что так и не смог сказать в жизни, что люблю её — просто написал ей об этом после нашей встречи.' },
              { speaker: 'ARINA', emotion: 'blush', text: 'Я всё равно знаю, как сильно ты меня любишь, Тимоша! Этот день навсегда в памяти!' }
            ]);
          }
        },

        // ТЁПЛОЕ ЗАВЕРШЕНИЕ ГЛАВЫ IV
        {
          id: 'ch4_final_portal',
          x: 920, y: 210, w: 104, h: 100,
          interact: (engine) => {
            if (!engine.flags.checked_bust || !engine.flags.checked_chibi || !engine.flags.checked_letter) {
              engine.startDialog([
                { speaker: 'TIM', emotion: 'normal', text: 'Давай сначала осмотрим бюст в сквере, карточку с чибиками и открытку с бантом.' }
              ]);
              return;
            }
            engine.flags.ch4_complete = true;
            engine.saveGame();
            window.GAME.Audio.save();
            engine.startDialog([
              { speaker: 'SYS', text: '* Прогулка по Ирбиту, подарки у вокзала и искренние слова после встречи остались в памяти надолго.' },
              { speaker: 'TIM', emotion: 'blush', text: 'Мне всё очень-очень понравилось, и я тебя очень сильно люблю!' },
              { speaker: 'ARINA', emotion: 'blush', text: 'Я тебя тоже очень сильно люблю, Тимоша!' }
            ], () => {
              engine.startCh4Finale();
            });
          }
        }
      ]
    }
  }
};
