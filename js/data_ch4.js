window.GAME = window.GAME || {};

window.GAME.Chapter4 = {
  id: 'ch4',
  title: 'ГЛАВА IV — Дорога в Ирбит и Сиреневый Сквер (Финал)',
  startRoom: 'room_irbit_road',
  startX: 80,
  startY: 250,

  chatMessages: {
    room_irbit_road: [
      { speaker: 'TIM', emotion: 'normal', text: 'Билеты на электричку за день разобрали, взял автобус — зато теперь еду к тебе!' },
      { speaker: 'ARINA', emotion: 'happy', text: 'Главное, что ты уже совсем рядом — жду в Сиреневом сквере!' }
    ],
    room_lilac_square: [
      { speaker: 'TIM', emotion: 'blush', text: 'Я так себя виню, что в жизни так и не смог сказать «я тебя люблю»... Напишу тебе об этом после встречи!' },
      { speaker: 'ARINA', emotion: 'blush', text: 'Ничего страшного, Тимош — я всё равно всё чувствую! А открытку откроешь в электричке)' }
    ]
  },

  rooms: {
    // =========================================================================
    // КОМНАТА 1 ГЛАВЫ IV: Дорога в Ирбит и Автовокзал
    // =========================================================================
    room_irbit_road: {
      name: 'Декабрь • Дорога в Ирбит и Автовокзал',
      w: 1120,
      h: 500,
      bg: '#0c101d',
      floorColor: '#192238',
      wallColor: '#3b4d7a',
      // Пролог главы: оставляем историю предложения приехать в её город,
      // а детали про голубя, синицу и тесноту оставляем только у предметов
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
              { speaker: 'TIM', emotion: 'normal', text: 'А когда приехал в Ирбит, водитель решил остановить рядом с городом — пришлось топать пешком ещё около получаса. Осмотри предметы по пути и иди в Сиреневый сквер!' }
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
        ctx.fillStyle = '#141c30';
        ctx.fillRect(30, 210, 1060, 110);
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 13px Courier New';
        ctx.fillText('ДЕКАБРЬ • ПУТЬ В ИРБИТ • АВТОВОКЗАЛ → СИРЕНЕВЫЙ СКВЕР', 255, 52);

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

        // ГОЛУБЬ НА АВТОВОКЗАЛЕ
        {
          id: 'pigeon_station',
          x: 370, y: 255, w: 36, h: 28,
          solid: true,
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
            engine.startDialog([
              { speaker: 'SYS', text: '* На автовокзале, пока ты ждал прибытия своего автобуса, между рядами стульев — где люди тоже ждали свои автобусы — спокойно шёл голубь.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Никакой суеты у пернатого пассажира — просто спокойно шёл между рядов)' }
            ]);
          }
        },

        // АВТОБУС С ЖАРОЙ, ТЕСНОТОЙ ДЛЯ НОГ И СИНИЦЕЙ НА ОСТАНОВКЕ
        {
          id: 'bus_titmouse',
          x: 640, y: 140, w: 64, h: 44,
          solid: true,
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(o.x, o.y, o.w, o.h);
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.strokeRect(o.x, o.y, o.w, o.h);
            ctx.fillStyle = '#111';
            ctx.font = 'bold 10px Courier New';
            ctx.fillText('АВТОБУС', o.x + 8, o.y + 26);
          },
          interact: (engine) => {
            engine.flags.checked_bus = true;
            engine.startDialog([
              { speaker: 'SYS', text: '* Когда ты всё же сел в автобус, внутри была невыносимая жара и мало места ногам.' },
              { speaker: 'TIM', emotion: 'normal', text: 'А на единственной остановке, где можно было встать распрямиться и поразминаться, в салон залетела синица и начала по нему летать!' },
              { speaker: 'ARINA', emotion: 'shock', text: 'Обалдеть, синица прямо в салоне автобуса?! Ну и приключения по дороге!' }
            ]);
          }
        },

        // ПОЛУЧАСОВАЯ ПРОГУЛКА ПЕШКОМ ДО ИРБИТА
        {
          id: 'walk_half_hour',
          x: 880, y: 255, w: 54, h: 38,
          solid: true,
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(o.x, o.y, o.w, o.h);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 10px Courier New';
            ctx.fillText('~30 МИН', o.x + 6, o.y + 23);
          },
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
                { speaker: 'TIM', emotion: 'normal', text: 'Давай сначала осмотрим голубя на автовокзале и поездку на автобусе.' }
              ]);
            } else {
              engine.transitionToRoom('room_lilac_square', 80, 260);
            }
          }
        }
      ]
    },

    // =========================================================================
    // КОМНАТА 2 ГЛАВЫ IV: Сиреневый Сквер, Прогулка, Подарки у Вокзала и Финал
    // =========================================================================
    room_lilac_square: {
      name: 'Ирбит • Сиреневый Сквер и Вокзал',
      w: 1120,
      h: 540,
      bg: '#120e24',
      floorColor: '#1e1838',
      wallColor: '#6d4aff',
      // В прологе сквера не пересказываем заранее то, что говорится у предметов
      onEnterCutscene: (engine) => {
        if (engine.flags.entered_lilac_square) return;
        engine.flags.entered_lilac_square = true;
        engine.runCutscene([
          { type: 'wait', frames: 25 },
          { type: 'sound', name: 'ping' },
          { type: 'emote', target: 'player', text: '!' },
          { type: 'wait', frames: 22 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* Вы в Сиреневом сквере в Ирбите. Осмотрите бюст посреди сквера и подарки у вокзала (карточку-чибик и открытку с бантом), затем подойдите к финальному завершению главы!' }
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
      decor: (ctx, tick) => {
        ctx.fillStyle = '#c4b5fd';
        ctx.font = 'bold 14px Courier New';
        ctx.fillText('✦ СИРЕНЕВЫЙ СКВЕР • ПРОГУЛКА ПО ИРБИТУ • ВЕЧЕР У ВОКЗАЛА ✦', 210, 52);

        // Финальное завершение главы справа (без босса)
        ctx.fillStyle = 'rgba(255, 133, 179, 0.16)';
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

        // БЮСТ ПОСЕРЕДИ СИРЕНЕВОГО СКВЕРА + ВСТРЕЧА, ОБЪЯТИЯ И ПРОГУЛКА
        {
          id: 'square_bust',
          x: 310, y: 245, w: 40, h: 46,
          solid: true,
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

        // КАРТОЧКА-ЧИБИК «I LOVE YOU» У ВОКЗАЛА
        {
          id: 'chibi_gift',
          x: 560, y: 155, w: 48, h: 38,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawChibiCard(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.checked_chibi = true;
            window.GAME.Audio.ping();
            engine.startDialog([
              { speaker: 'SYS', text: '* Под конец дня вы пошли в сторону вокзала, и к прибытию электрички обратно до Екатеринбурга Арина попросила тебя отвернуться и приготовила подарок.' },
              { speaker: 'SYS', text: '* В подарке была небольшая самодельная карточка с маленькими вами в стиле чибиков и словами «I love you», а также открытка, завязанная бантом.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Я спросил, могу ли открыть, а Арина сказала позже.' }
            ]);
          }
        },

        // ОТКРЫТКА С БАНТОМ (открыта в электричке: картина «мы?», вырезки, письмо и признание после встречи)
        {
          id: 'ribbon_letter',
          x: 710, y: 315, w: 46, h: 40,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawRibbonCard(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.checked_letter = true;
            window.GAME.Audio.save();
            engine.startDialog([
              { speaker: 'SYS', text: '* Ты сел в электричку и всё-таки не смог удержаться — открыл эту открытку, завязанную бантом.' },
              { speaker: 'SYS', text: '* Внутри была любовная картина с подписью «мы?», много разных вырезок и небольшое письмо, которое тронуло тебя в самое сердце.' },
              { speaker: 'TIM', emotion: 'blush', text: 'Я сразу написал ей, что не смог удержаться и открыл, и что мне всё очень-очень понравилось!' },
              { speaker: 'TIM', emotion: 'normal', text: 'Перед отъездом мы тоже обнимались, но я так себя винил в том, что так и не смог сказать в жизни, что люблю её — просто написал ей об этом после нашей встречи.' },
              { speaker: 'ARINA', emotion: 'blush', text: 'Я всё равно знаю, как сильно ты меня любишь, Тимоша! Этот день навсегда в памяти!' }
            ]);
          }
        },

        // ТЁПЛОЕ ЗАВЕРШЕНИЕ ГЛАВЫ IV (без босса)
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
              { speaker: 'ARINA', emotion: 'blush', text: 'Я тебя тоже очень сильно люблю, Тимоша!' },
              { speaker: 'SYS', text: '* КОНЕЦ ГЛАВЫ IV. До встречи в новых историях, mon petit astre!' }
            ]);
          }
        }
      ]
    }
  }
};
