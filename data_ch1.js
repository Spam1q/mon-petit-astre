window.GAME = window.GAME || {};

window.GAME.InitialInventory = [
  {
    id: 'tea',
    name: 'Чай Greenfield',
    heal: 10,
    desc: '* Чёрный чай с голубикой и ежевикой. Никакого молока и кофе! Восстанавливает +10 HP.'
  },
  {
    id: 'lemon',
    name: 'Целый лимон',
    heal: 8,
    desc: '* Арина съела его, даже не поморщившись. Тимошу скрючило от одного взгляда. +8 HP.'
  },
  {
    id: 'dranik',
    name: 'Гигантский драник',
    heal: 15,
    desc: '* Один большой драник, когда лень жарить маленькие. Уют на максимум! +15 HP.'
  }
];

window.GAME.Chapter1 = {
  id: 'ch1',
  title: 'ГЛАВА I — Красивая улыбка',
  startRoom: 'room_arina',
  startX: 160,
  startY: 220,

  // Сообщения в чате ТГ из меню [C] -> ЧАТ ТГ (без звонков — только переписка!)
  chatMessages: {
    room_arina: [
      { speaker: 'TIM', emotion: 'normal', text: 'Ты там ещё принтер не победила? Смотри, чтобы руки окончательно не посинели)' },
      { speaker: 'ARINA', emotion: 'happy', text: 'ВХЗВЗВ, ладно, хорошо! Сейчас Нила поглажу и гляну, что ты написал!' }
    ],
    room_bridge: [
      { speaker: 'TIM', emotion: 'normal', text: 'О, сообщение дошло! В Ирбите интернет появился — хайпуем!' },
      { speaker: 'TIM', emotion: 'happy', text: 'Иди дальше по мосту направо — там наша Галерея Кружочков в ТГ.' }
    ],
    room_circles: [
      { speaker: 'TIM', emotion: 'happy', text: 'Ну что, нашла все кружочки? Молька в своём видео уже вовсю тявкает в камеру)' },
      { speaker: 'ARINA', emotion: 'blush', text: 'Ой, подожди... Ты там реально пересматривал мой кружочек с блузкой?!' }
    ]
  },

  rooms: {
    // =========================================================================
    // КОМНАТА 1: Комната Арины в Ирбите (10 сентября)
    // =========================================================================
    room_arina: {
      name: 'Ирбит • Комната Арины (10 сентября)',
      w: 840,
      h: 540,
      bg: '#141122',
      floorColor: '#1d1930',
      wallColor: '#4c3f6e',
      onEnterCutscene: (engine) => {
        if (engine.flags.intro_room_done) return;
        engine.flags.intro_room_done = true;
        engine.runCutscene([
          { type: 'wait', frames: 35 },
          { type: 'emote', target: 'player', text: '...' },
          { type: 'wait', frames: 30 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'ARINA', emotion: 'normal', text: 'Уф... Наконец-то дома. Принтер заправила, теперь все руки синие, как у смурфика.' },
              { speaker: 'ARINA', emotion: 'normal', text: 'Надо бы погладить Царя Нила и проверить сообщения в телефоне на столе.' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 840, h: 90 },
        { x: 0, y: 500, w: 840, h: 40 },
        { x: 0, y: 0, w: 40, h: 540 },
        { x: 800, y: 0, w: 40, h: 210 },
        { x: 800, y: 330, w: 40, h: 210 },
        { x: 70, y: 110, w: 120, h: 74 },
        { x: 320, y: 95, w: 230, h: 64 },
        { x: 640, y: 100, w: 110, h: 56 }
      ],
      decor: (ctx, tick) => {
        ctx.fillStyle = '#2c2345';
        ctx.fillRect(210, 210, 390, 210);
        ctx.strokeStyle = '#5a4585';
        ctx.lineWidth = 3;
        ctx.strokeRect(218, 218, 374, 194);

        // Окно с видом на ночную железную дорогу
        ctx.fillStyle = '#090d1f';
        ctx.fillRect(585, 16, 120, 62);
        ctx.strokeStyle = '#8b7bb0';
        ctx.lineWidth = 4;
        ctx.strokeRect(585, 16, 120, 62);
        ctx.fillStyle = '#ffd700';
        ctx.fillRect(605, 28, 3, 3);
        ctx.fillRect(665, 34, 2, 2);
        ctx.fillRect(640, 24, 2, 2);
        ctx.fillStyle = '#394263';
        ctx.fillRect(588, 64, 114, 4);

        // Кровать с дакимакурой
        ctx.fillStyle = '#5e3c6b';
        ctx.fillRect(70, 110, 120, 74);
        ctx.fillStyle = '#f2bfd0';
        ctx.fillRect(76, 118, 108, 56);
        ctx.fillStyle = '#fff';
        ctx.fillRect(82, 122, 24, 46);

        // Рабочий стол
        ctx.fillStyle = '#5c4033';
        ctx.fillRect(320, 95, 230, 64);
        ctx.fillStyle = '#755342';
        ctx.fillRect(324, 99, 222, 52);
        ctx.fillStyle = '#1b1d29';
        ctx.fillRect(334, 106, 66, 38);
        ctx.fillStyle = '#333b59';
        ctx.fillRect(338, 110, 58, 30);
        ctx.fillStyle = '#d8dce6';
        ctx.fillRect(422, 104, 48, 34);
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(432, 141, 14, 6);

        const glow = Math.sin(tick * 0.15) > 0;
        ctx.fillStyle = '#111';
        ctx.fillRect(504, 110, 22, 34);
        ctx.fillStyle = glow ? '#4dff88' : '#2a5a44';
        ctx.fillRect(507, 114, 16, 26);

        // Шкаф с красками
        ctx.fillStyle = '#4a352a';
        ctx.fillRect(640, 100, 110, 56);
        ctx.fillStyle = '#ff9966';
        ctx.fillRect(654, 112, 16, 12);
        ctx.fillStyle = '#60a5fa';
        ctx.fillRect(678, 112, 16, 12);
        ctx.fillStyle = '#f2bfd0';
        ctx.fillRect(702, 112, 22, 12);

        // Выход справа
        ctx.fillStyle = '#252040';
        ctx.fillRect(796, 210, 44, 120);
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.strokeRect(798, 212, 38, 116);
      },
      objects: [
        {
          id: 'bed',
          x: 70, y: 110, w: 120, h: 74,
          interact: (engine) => {
            engine.healPlayer(20);
            engine.startDialog([
              { speaker: 'SYS', text: '* Уютная кровать и огромная дакимакура. Вы чувствуете непреодолимую тягу к дневному сон-часу на 4 часа.' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Любовь с первого взгляда! HP полностью восстановлено.' }
            ]);
          }
        },
        {
          id: 'tablet',
          x: 330, y: 100, w: 72, h: 64,
          interact: (engine) => {
            engine.startDialog([
              { speaker: 'SYS', text: '* Графический планшет размером почти с телевизор (54 см!).' },
              { speaker: 'ARINA', emotion: 'normal', text: 'На нём удобно рисовать Мэвис... Главное, чтобы спина не отвалилась от позы креветки.' }
            ]);
          }
        },
        {
          id: 'printer',
          x: 418, y: 100, w: 58, h: 64,
          interact: (engine) => {
            engine.flags.checked_printer = true;
            engine.startDialog([
              { speaker: 'SYS', text: '* Принтер с синей кляксой рядом. Без него в педагогическом никуда.' },
              { speaker: 'ARINA', emotion: 'normal', text: 'Опять все руки в синей краске! На смурфика смахиваю...' },
              { speaker: 'SYS', text: '* (Где-то вдалеке в Екатеринбурге Тимоша уже мысленно шутит, что сидеть в краске — настоящий балдёж.)' }
            ], () => engine.checkRoom1PhonePing());
          }
        },
        {
          id: 'cat_nil',
          x: 220, y: 340, w: 40, h: 36,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawCatNil(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.petted_nil = true;
            window.GAME.Audio.voiceCat();
            engine.startDialog([
              { speaker: 'NIL', emotion: 'normal', text: 'Мяу! (Царь Нил восседает в синем тазике и деловито грызёт его край.)' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Мой сыночек! Всегда при параде. Только не буди меня завтра в 6 утра, ладно?' },
              { speaker: 'NIL', emotion: 'normal', text: '* Нил смотрит с царским пренебрежением. Он точно разбудит её в 6 утра, чтобы самому лечь спать.' }
            ], () => engine.checkRoom1PhonePing());
          }
        },
        {
          id: 'phone',
          x: 494, y: 100, w: 46, h: 64,
          interact: (engine) => {
            if (!engine.flags.checked_printer || !engine.flags.petted_nil) {
              engine.startDialog([
                { speaker: 'SYS', text: '* На экране мигает уведомление, но сначала лучше осмотреть принтер и погладить Нила.' }
              ]);
              return;
            }
            if (engine.flags.read_first_msg) {
              engine.startDialog([
                { speaker: 'SYS', text: '* Чат с Тимофеем открыт. Проход справа теперь светится — можно отправляться на Звёздный Мост!' }
              ]);
              return;
            }
            engine.flags.read_first_msg = true;
            window.GAME.Audio.ping();
            engine.runCutscene([
              { type: 'emote', target: 'player', text: '!' },
              { type: 'wait', frames: 28 },
              {
                type: 'dialog',
                lines: [
                  { speaker: 'SYS', text: '* 10 сентября, 01:08. Новое сообщение от Тимофея (nederi):' },
                  { speaker: 'TIM', emotion: 'happy', text: '«Красивая улыбка»' },
                  { speaker: 'ARINA', emotion: 'blush', text: 'ОЙОЙОЙ! «Спасибо большое»... Хм, а вдруг нормальный попался? Настоящий алмаз!' },
                  { speaker: 'TIM', emotion: 'normal', text: 'Как день прошёл?) Ты художник? И кстати... странно ли играть в Сапёра в 2026 году?' },
                  { speaker: 'ARINA', emotion: 'happy', text: 'ВХЗВЗВ! Да это же пик популярности! Кстати, я вообще-то не с Екб, а с Ирбита — в 4 часах езды...' },
                  { speaker: 'TIM', emotion: 'normal', text: 'В этом ничего страшного нет, я думаю) У меня вот ещё собачка есть — Молька. Скину потом её фото и видео!' },
                  { speaker: 'SYS', text: '* Появилась связь! Проход справа открылся — теперь вы можете выйти на Звёздный Мост Переписок.' }
                ]
              }
            ]);
          }
        },
        {
          id: 'door_to_bridge',
          x: 786, y: 215, w: 42, h: 110,
          isDoor: true,
          interact: (engine) => {
            if (!engine.flags.read_first_msg) {
              engine.startDialog([
                { speaker: 'ARINA', emotion: 'normal', text: 'Подожди, я ещё не проверила все дела в комнате (принтер, Царя Нила и сообщение в телефоне).' }
              ]);
            } else {
              engine.transitionToRoom('room_bridge', 70, 210);
            }
          }
        }
      ]
    },

    // =========================================================================
    // КОМНАТА 2: Звёздный Мост Переписок (180 км онлайн)
    // =========================================================================
    room_bridge: {
      name: 'Звёздный Мост • 180 км между городами',
      w: 1200,
      h: 440,
      bg: '#060714',
      floorColor: '#121633',
      wallColor: '#3a4a8f',
      onEnterCutscene: (engine) => {
        if (engine.flags.visited_bridge) return;
        engine.flags.visited_bridge = true;
        engine.runCutscene([
          { type: 'wait', frames: 25 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* Вы вышли на Звёздный Мост переписок — здесь пролетают километры между Ирбитом и Екатеринбургом.' },
              { speaker: 'SYS', text: '* Подсказка: нажми [C] в любой момент, чтобы открыть карманы или написать Тимоше в чат ТГ!' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 1200, h: 115 },
        { x: 0, y: 335, w: 1200, h: 105 },
        { x: 0, y: 0, w: 20, h: 440 },
        { x: 1180, y: 0, w: 20, h: 440 }
      ],
      decor: (ctx, tick) => {
        for (let i = 0; i < 65; i++) {
          const sx = (i * 97) % 1180;
          const sy = i % 2 === 0 ? (i * 23) % 105 : 345 + ((i * 29) % 85);
          ctx.fillStyle = (i + Math.floor(tick / 18)) % 4 === 0 ? '#ffd700' : '#7a8cff';
          ctx.fillRect(sx, sy, 2, 2);
        }
        ctx.fillStyle = '#181e42';
        ctx.fillRect(20, 115, 1160, 220);
        for (let px = 40; px < 1160; px += 64) {
          ctx.strokeStyle = 'rgba(122, 184, 255, 0.22)';
          ctx.lineWidth = 2;
          ctx.strokeRect(px, 130, 52, 190);
        }
        ctx.fillStyle = '#60a5fa';
        ctx.fillRect(20, 113, 1160, 4);
        ctx.fillRect(20, 333, 1160, 4);

        // Вход в Галерею Кружочков Telegram
        ctx.fillStyle = '#60a5fa';
        ctx.fillRect(1126, 175, 52, 95);
        ctx.fillStyle = '#090c1d';
        ctx.fillRect(1132, 181, 42, 83);
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 11px Courier New';
        ctx.fillText('ЧАТ', 1141, 218);
        ctx.fillText('ТГ', 1145, 234);
      },
      triggers: [
        {
          id: 'mid_bridge_tiktok',
          x: 590, y: 120, w: 40, h: 210,
          once: true,
          onTrigger: (engine) => {
            engine.runCutscene([
              { type: 'emote', target: 'player', text: '!' },
              { type: 'wait', frames: 30 },
              {
                type: 'dialog',
                lines: [
                  { speaker: 'ARINA', emotion: 'normal', text: 'Кстааати, Тимош, дай свой ТикТок — буду видосики скидывать!' },
                  { speaker: 'TIM', emotion: 'normal', text: 'Как бы тебе так сказать... У меня нет его. Точнее, заставили скачать, но я там вообще не сижу)' },
                  { speaker: 'ARINA', emotion: 'shock', text: 'Тимоша, родненький, как так-то?! Я бы не смогла без ТТ жить...' },
                  { speaker: 'SYS', text: '* (Спойлер: через пару дней он сдастся и даст ТикТоку второй шанс. Но пока тсс!)' }
                ]
              }
            ]);
          }
        }
      ],
      objects: [
        {
          id: 'back_to_arina',
          x: 20, y: 170, w: 30, h: 100,
          isDoor: true,
          interact: (engine) => engine.transitionToRoom('room_arina', 735, 250)
        },
        {
          id: 'save_star_1',
          x: 240, y: 195, w: 32, h: 32,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawSaveStar(ctx, o.x, o.y, tick),
          interact: (engine) => {
            window.GAME.Audio.save();
            engine.healPlayer(20);
            engine.saveGame();
            engine.startDialog([
              { speaker: 'SYS', text: '* Лёгкость в общении, ужастики и чувство, что вы «лпэшки», наполняют тебя РЕШИМОСТЬЮ.' },
              { speaker: 'SYS', text: '* Прогресс сохранён! HP полностью восстановлено.' }
            ]);
          }
        },
        {
          id: 'sign_lp',
          x: 420, y: 132, w: 38, h: 36,
          solid: true,
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#8b5e3c';
            ctx.fillRect(o.x + 15, o.y + 20, 8, 14);
            ctx.fillStyle = '#c49060';
            ctx.fillRect(o.x, o.y, 38, 22);
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.strokeRect(o.x, o.y, 38, 22);
          },
          interact: (engine) => {
            engine.startDialog([
              { speaker: 'SYS', text: '* Табличка «Хроники первых ночей»:' },
              { speaker: 'SYS', text: '* Совпадение #1: Обоих родители не отпустили учиться в другой город.\n* Совпадение #2: Оба всей душой обожают ужастики.' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Ну реально же, миндальная связь!' }
            ]);
          }
        },
        {
          id: 'ferret_npc',
          x: 780, y: 245, w: 36, h: 28,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawFerret(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.met_ferret = true;
            engine.startDialog([
              { speaker: 'SYS', text: '* 18 сентября. Тимофей скинул кружочек: по пути туда и обратно он дважды ехал с живым Хорьком!' },
              { speaker: 'TIM', emotion: 'happy', text: 'Смотри, собратец твой! Дважды за день его встретил — это точно знак судьбы.' },
              { speaker: 'ARINA', emotion: 'happy', text: 'ОАОАОАОА, ХОРЁК! Какой же он лапуля, я их обожаю!' }
            ]);
          }
        },
        {
          id: 'sign_horimiya',
          x: 960, y: 132, w: 38, h: 36,
          solid: true,
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#6c5ce7';
            ctx.fillRect(o.x, o.y, 38, 26);
            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 2;
            ctx.strokeRect(o.x, o.y, 38, 26);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 11px Courier New';
            ctx.fillText('TV', o.x + 11, o.y + 17);
          },
          interact: (engine) => {
            engine.startDialog([
              { speaker: 'SYS', text: '* Уютный экран с аниме «Хоримия» (и тем самым подозрительно реалистичным 3D-диванчиком).' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Я его раз десять пересматривала! И ты реально сел смотреть его со мной!' }
            ]);
          }
        },
        {
          id: 'door_to_circles',
          x: 1124, y: 175, w: 54, h: 95,
          isDoor: true,
          interact: (engine) => {
            engine.transitionToRoom('room_circles', 75, 265);
          }
        }
      ]
    },

    // =========================================================================
    // КОМНАТА 3: Галерея Кружочков Telegram (никакой встречи вживую — всё онлайн!)
    // =========================================================================
    room_circles: {
      name: 'Telegram • Галерея Кружочков (Сентябрь)',
      w: 920,
      h: 560,
      bg: '#080b18',
      floorColor: '#11182c',
      wallColor: '#2c3d69',
      onEnterCutscene: (engine) => {
        if (engine.flags.entered_circles) return;
        engine.flags.entered_circles = true;
        engine.runCutscene([
          { type: 'wait', frames: 25 },
          { type: 'sound', name: 'ping' },
          { type: 'wait', frames: 15 },
          { type: 'sound', name: 'barkMolka' },
          { type: 'emote', target: 'player', text: '!' },
          { type: 'wait', frames: 22 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* Вы попали в Галерею Кружочков Telegram. Вы ещё ни разу не виделись вживую и не созванивались...' },
              { speaker: 'SYS', text: '* Но тёплые видео-кружочки каждый день сокращают 180 километров лучше любых звонков!' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Ого! Вон там кружочек с Молькой, утренний Нил и мой кружок от 22 сентября! Надо всё посмотреть.' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 920, h: 80 },
        { x: 0, y: 520, w: 920, h: 40 },
        { x: 0, y: 0, w: 30, h: 215 },
        { x: 0, y: 330, w: 30, h: 230 },
        { x: 890, y: 0, w: 30, h: 560 }
      ],
      decor: (ctx, tick) => {
        // Неоновая сетка Telegram-галереи
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.12)';
        ctx.lineWidth = 1;
        for (let gx = 40; gx < 890; gx += 48) {
          ctx.beginPath(); ctx.moveTo(gx, 80); ctx.lineTo(gx, 520); ctx.stroke();
        }
        for (let gy = 80; gy < 520; gy += 48) {
          ctx.beginPath(); ctx.moveTo(30, gy); ctx.lineTo(890, gy); ctx.stroke();
        }

        // Светящиеся звёздочки-реакции на стене
        ctx.fillStyle = '#ff5e7e';
        ctx.font = 'bold 13px Courier New';
        ctx.fillText('❤‍🔥  TELEGRAM • КРУЖОЧКИ И ВОСПОМИНАНИЯ  ✨', 270, 50);

        // Ковровая дорожка к экрану чата с Тимофеем
        ctx.fillStyle = 'rgba(96, 165, 250, 0.14)';
        ctx.fillRect(30, 240, 740, 66);
      },
      objects: [
        {
          id: 'back_to_bridge',
          x: 0, y: 215, w: 32, h: 115,
          isDoor: true,
          interact: (engine) => engine.transitionToRoom('room_bridge', 1070, 210)
        },

        // КРУЖОЧЕК #1: МОЛЬКА В ЭФИРЕ (живой видео-кружок с элегантной тявкающей мальтезе!)
        {
          id: 'circle_molka',
          x: 205, y: 120, w: 92, h: 92,
          solid: true,
          update: (engine, tick, o) => {
            const dist = Math.hypot(engine.player.x - (o.x + 46), engine.player.y - (o.y + 46));
            if (dist < 135) {
              o.meerkat = Math.floor(tick / 55) % 2 === 0;
              o.barking = (tick % 80) < 26;
              o.barkText = o.meerkat ? 'ТЯФ! ✨' : 'ТЯФ-ТЯФ!';
              if (tick % 80 === 1 && engine.screen === 'OVERWORLD') {
                window.GAME.Audio.barkMolka();
              }
            } else {
              o.meerkat = false;
              o.walkShift = Math.sin(tick * 0.05) * 14;
              o.facing = Math.cos(tick * 0.05) >= 0 ? 1 : -1;
              o.barking = (tick % 115) < 24;
              o.barkText = 'ТЯФ! 🎀';
            }
          },
          draw: (ctx, tick, o) => {
            window.GAME.Sprites.drawVideoCircle(ctx, o.x + 46, o.y + 46, 44, tick, '#ff85b3', 'КРУЖОК: МОЛЬКА', (c, cx, cy, r, t) => {
              c.fillStyle = '#182438';
              c.fillRect(cx - r, cy - r, r * 2, r * 2);
              const shift = o.meerkat ? 0 : (o.walkShift || 0);
              window.GAME.Sprites.drawMolka(c, cx - 16 + shift, cy - 12, {
                tick: t,
                facing: o.facing || 1,
                meerkat: o.meerkat,
                barking: false
              });
            });
            // Облачко тявканья поверх кружочка, чтобы не обрезалось
            if (o.barking && o.barkText) {
              const bx = o.x + 20;
              const by = o.y - 12;
              ctx.fillStyle = '#fff';
              ctx.fillRect(bx, by, 56, 16);
              ctx.strokeStyle = '#ff6b9d';
              ctx.lineWidth = 2;
              ctx.strokeRect(bx, by, 56, 16);
              ctx.fillStyle = '#111';
              ctx.font = 'bold 11px Courier New';
              ctx.fillText(o.barkText, bx + 5, by + 12);
            }
          },
          interact: (engine) => {
            window.GAME.Audio.barkMolka();
            if (!engine.flags.saw_molka_circle) {
              engine.flags.saw_molka_circle = true;
              engine.inventory.push({
                id: 'molka_autograph',
                name: 'Автограф Мольки',
                heal: 12,
                desc: '* Изящный отпечаток лапки, присланный по фото из Екатеринбурга! +12 HP.'
              });
              engine.runCutscene([
                { type: 'sound', name: 'barkMolka' },
                { type: 'wait', frames: 16 },
                {
                  type: 'dialog',
                  lines: [
                    { speaker: 'MOLKA', emotion: 'bark', text: 'ТЯФ! ТЯФ! ✨ (На видео маленькая белоснежная мальтезе грозно тявкает в камеру, а потом смешно встаёт столбиком, как сурикат!)' },
                    { speaker: 'TIM', emotion: 'normal', text: 'Вот такая она у нас — на всех незнакомых тявкает, как мини-Цербер, но сама грация и красота)' },
                    { speaker: 'ARINA', emotion: 'happy', text: 'ОАОАОАОА! ЧТО ЗА БУСЯ! Какая же она элегантная, смешная и красивая — я её безумная фанатка!' },
                    { speaker: 'ARINA', emotion: 'blush', text: 'Молька — моя богиня! Жду автограф от неё!' },
                    { speaker: 'SYS', text: '* В карманах появился предмет [Автограф Мольки]!' }
                  ]
                }
              ]);
            } else {
              engine.startDialog([
                { speaker: 'MOLKA', emotion: 'bark', text: 'ТЯФ! ✨ (На повторе кружочка Молька снова царственно виляет пушистым хвостиком и подставляет бочок!)' },
                { speaker: 'ARINA', emotion: 'happy', text: 'Ну что за ангелочек просто! Можно пересматривать бесконечно!' }
              ]);
            }
          }
        },

        // КРУЖОЧЕК #2: УТРЕННЕЕ ИНТЕРВЬЮ С НИЛОМ + УГАРНЫЕ КРУЖКИ
        {
          id: 'circle_nil_morning',
          x: 205, y: 365, w: 84, h: 84,
          solid: true,
          draw: (ctx, tick, o) => {
            window.GAME.Sprites.drawVideoCircle(ctx, o.x + 42, o.y + 42, 40, tick + 40, '#60a5fa', 'ИНТЕРВЬЮ С НИЛОМ', (c, cx, cy, r, t) => {
              c.fillStyle = '#1b1d33';
              c.fillRect(cx - r, cy - r, r * 2, r * 2);
              window.GAME.Sprites.drawCatNil(c, cx - 20, cy - 16, t);
            });
          },
          interact: (engine) => {
            window.GAME.Audio.voiceCat();
            engine.startDialog([
              { speaker: 'SYS', text: '* Кружочек: «Очередное утреннее интервью с Нилом».' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Вон он недовольный сидит, что я его утром разбудила, а как ухожу на пары — сразу спать ложится!' },
              { speaker: 'TIM', emotion: 'happy', text: 'Такое мы одобряем) Кстати, с твоей манеры общения в кружочках я вообще каждый раз улыбаюсь!' }
            ]);
          }
        },

        // КРУЖОЧЕК #3: 22 СЕНТЯБРЯ — ТА САМАЯ БЛУЗКА С ОЗОНА (ОСОБОЕ ВОСПОМИНАНИЕ!)
        {
          id: 'circle_blouse_22sep',
          x: 455, y: 120, w: 92, h: 92,
          solid: true,
          draw: (ctx, tick, o) => {
            window.GAME.Sprites.drawVideoCircle(ctx, o.x + 46, o.y + 46, 44, tick + 15, '#ffd700', '22.09 • БЛУЗКА', (c, cx, cy, r, t) => {
              window.GAME.Sprites.drawBlouseCircleContent(c, cx, cy, r, t);
            });
          },
          interact: (engine) => {
            window.GAME.Audio.save();
            engine.flags.saw_blouse_circle = true;
            engine.runCutscene([
              { type: 'wait', frames: 18 },
              { type: 'emote', target: 'player', text: '♥' },
              { type: 'wait', frames: 24 },
              {
                type: 'dialog',
                lines: [
                  { speaker: 'SYS', text: '* Золотой кружочек — 22 сентября, утро. Ты только забрала с Озона ту самую блузку и сняла кружок, как она сидит.' },
                  { speaker: 'TIM', emotion: 'happy', text: 'Ооо! Вообще суперски сидит! Ещё и с этими штанами — бомба просто!' },
                  { speaker: 'SYS', text: '* ...Проходит пару секунд. Секретная заметка из-за экрана в Екатеринбурге:' },
                  { speaker: 'TIM', emotion: 'blush', text: 'Если честно... я тогда ещё несколько раз пересматривал этот кружочек в Телеграме. Просто сидел и любовался тобой)' },
                  { speaker: 'ARINA', emotion: 'blush', text: 'ОЙОЙОЙОЙ! Тимошааа... Ну ты блин опять меня засмущал!' },
                  { speaker: 'SYS', text: '* Теплота этого воспоминания наполняет Галерею светом! Теперь подойди к экрану чата справа.' }
                ]
              }
            ]);
          }
        },

        // КРУЖОЧЕК #4: КРУЖОЧЕК ПРО КОМАРОВ (забавная пасхалка)
        {
          id: 'circle_mosquito',
          x: 455, y: 365, w: 84, h: 84,
          solid: true,
          draw: (ctx, tick, o) => {
            window.GAME.Sprites.drawVideoCircle(ctx, o.x + 42, o.y + 42, 40, tick + 75, '#a78bfa', 'КРУЖОК: КОМАРЫ', (c, cx, cy, r, t) => {
              c.fillStyle = '#181426';
              c.fillRect(cx - r, cy - r, r * 2, r * 2);
              // Летающие пиксельные комары
              for (let i = 0; i < 4; i++) {
                const mx = cx + Math.cos(t * 0.12 + i * 1.7) * 20;
                const my = cy + Math.sin(t * 0.16 + i * 2.1) * 16;
                c.fillStyle = '#fff';
                c.fillRect(mx, my, 3, 2);
              }
              c.fillStyle = '#ff9966';
              c.font = 'bold 11px Courier New';
              c.fillText('БЗЗЗ!', cx - 16, cy + 4);
            });
          },
          interact: (engine) => {
            engine.startDialog([
              { speaker: 'SYS', text: '* Кружочек, где Арина максимально смешно злится на полчища комаров в комнате.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Хпхахахах, на сладкое летят! Ты в этих кружочках просто невероятно живая и смешная.' }
            ]);
          }
        },

        // ЭКРАН ЧАТА С ТИМОФЕЕМ (ОНЛАЙН — не личная встреча!)
        {
          id: 'tim_screen',
          x: 735, y: 242, w: 72, h: 66,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawTimScreen(ctx, o.x, o.y, tick),
          interact: (engine) => {
            if (!engine.flags.saw_molka_circle || !engine.flags.saw_blouse_circle) {
              engine.startDialog([
                { speaker: 'TIM', emotion: 'happy', text: 'Привет в чате! Посмотри сначала два главных кружочка здесь — с Молькой и твой от 22 сентября с блузкой)' }
              ]);
              return;
            }
            if (engine.flags.ch1_complete) {
              engine.startDialog([
                { speaker: 'TIM', emotion: 'happy', text: 'Глава I пройдена! Впереди Глава II — Октябрь, Огонёк в ТикТоке, спасение с Lego и новые кружочки!' }
              ]);
              return;
            }
            engine.runCutscene([
              { type: 'sound', name: 'ping' },
              { type: 'emote', target: 'player', text: '!' },
              { type: 'wait', frames: 25 },
              {
                type: 'dialog',
                lines: [
                  { speaker: 'SYS', text: '* Экран чата светится мягким лунным светом. Вы всё ещё в разных городах, но общаетесь уже каждый день.' },
                  { speaker: 'ARINA', emotion: 'happy', text: 'Прикинь, я с тобой вообще дольше всех общаюсь! Обычно 3-4 дня — и всё, а тут целый сентябрь пролетел!' },
                  { speaker: 'TIM', emotion: 'happy', text: 'Ну ты просто самородок, Арина. Кстати, я тут по росту прикинул: 184 против 158 — смешно будет вживую смотреться)' },
                  { speaker: 'ARINA', emotion: 'shock', text: 'ВЗЗВХВХ, шкаф и тумбочка чисто!' },
                  { speaker: 'TIM', emotion: 'normal', text: 'И учти... Хоть мы сейчас по разные стороны экрана, когда-нибудь я в Ирбите точно побываю!' },
                  { speaker: 'ARINA', emotion: 'happy', text: 'Ещё бы я не разрешила, блин!' },
                  { speaker: 'SYS', text: '* Но между вами всё ещё стоят 180 километров экрана и расстояния. Покажите, что связь сильнее!' }
                ]
              },
              { type: 'battle', key: 'ch1_distance' }
            ]);
          }
        }
      ]
    }
  },

  // Битва финала Главы I (против расстояния в онлайне)
  battles: {
    ch1_distance: {
      enemyName: '180 КИЛОМЕТРОВ',
      enemySubtitle: '180 КИЛОМЕТРОВ разделяют ваши экраны! (АТК 4  ЗАЩ 0)',
      maxMercy: 100,
      acts: [
        {
          name: 'Ответить за секунду',
          gain: 35,
          text: '* «Как я могу заигнорить Тимошку то!»\n* Уведомление мгновенно прилетает в Екб. Расстояние тает!'
        },
        {
          name: 'Скинуть кружочек',
          gain: 35,
          text: '* Вы отправляете тёплый кружочек. Тимоша снова пересматривает его с улыбкой!\n* Где-то в ответ слышится звонкое «ТЯФ! ✨» от Мольки.'
        },
        {
          name: 'Поверить в встречу',
          gain: 40,
          text: '* «Когда-нибудь я точно приеду в Ирбит!»\n* 180 КИЛОМЕТРОВ больше не пугают — можно нажать [ПОЩАДА]!'
        }
      ],
      winLines: [
        { speaker: 'SYS', text: '* ПОБЕДА! Получено: 0 ОП и +100% миндальной связи.' },
        { speaker: 'TIM', emotion: 'happy', text: 'Первый месяц и первое испытание пройдены — и мы только разгоняемся)' },
        { speaker: 'MOLKA', emotion: 'bark', text: 'ТЯФ! ✨ (Молька из видео-кружочка желает удачи в Октябре!)' },
        { speaker: 'SYS', text: '* КОНЕЦ ГЛАВЫ I. Прогресс сохранён — впереди Глава II: Октябрь, Огонёк и спасение с Lego!' }
      ]
    }
  }
};
