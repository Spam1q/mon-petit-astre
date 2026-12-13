window.GAME = window.GAME || {};

window.GAME.Chapter2 = {
  id: 'ch2',
  title: 'ГЛАВА II — Огонёк и Ночное Спасение (Октябрь)',
  startRoom: 'room_tt_cyber',
  startX: 90,
  startY: 240,

  chatMessages: {
    room_tt_cyber: [
      { speaker: 'TIM', emotion: 'happy', text: 'Прикинь, огонёк в ТикТоке можно перетаскивать по экрану! И я уже не первый день пыхчу над своим приложением)' },
      { speaker: 'ARINA', emotion: 'happy', text: 'ВХЗВЗАХАХ, утка сейчас по всей комнате залетает! Зато ты молодец, что так увлечённо пишешь код!' }
    ],
    room_practice_night: [
      { speaker: 'TIM', emotion: 'normal', text: 'Ты иди спать, а я всё равно не успокоюсь, пока не найду инструкции к этим сборкам роботов)' },
      { speaker: 'ARINA', emotion: 'blush', text: 'Тимошааа... Ты до конца искал то, что мне нужно было — спасибо тебе огромное!' }
    ]
  },

  rooms: {
    // =========================================================================
    // КОМНАТА 1 ГЛАВЫ II: Кибермир TikTok («Тот, кто не сидит в ТТ»)
    // =========================================================================
    room_tt_cyber: {
      name: 'Октябрь • Кибермир TikTok и Огонька',
      w: 1040,
      h: 500,
      bg: '#080514',
      floorColor: '#120c26',
      wallColor: '#3a1d66',
      onEnterCutscene: (engine) => {
        if (engine.flags.ch2_intro_done) return;
        engine.flags.ch2_intro_done = true;
        engine.runCutscene([
          { type: 'wait', frames: 30 },
          { type: 'sound', name: 'ping' },
          { type: 'emote', target: 'player', text: '🔥' },
          { type: 'wait', frames: 24 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* ГЛАВА II — ОКТЯБРЬ. Прошёл первый месяц. Тимофей, который «вообще не сидит в ТТ», теперь каждый вечер шлёт видео.' },
              { speaker: 'ARINA', emotion: 'happy', text: 'ОГО! Мы попали прямо внутрь нашего чата в ТикТоке! Вон там наш Огонёк в костюме Тыковки!' },
              { speaker: 'SYS', text: '* Осмотрите Огонёк, стенд WorldGuessr и стенд про приложение и 1757 кадров, чтобы открыть проход в Ночную Мастерскую.' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 1040, h: 86 },
        { x: 0, y: 460, w: 1040, h: 40 },
        { x: 0, y: 0, w: 30, h: 500 },
        { x: 1010, y: 0, w: 30, h: 195 },
        { x: 1010, y: 315, w: 30, h: 185 }
      ],
      decor: (ctx, tick) => {
        ctx.strokeStyle = 'rgba(255, 42, 133, 0.14)';
        ctx.lineWidth = 1;
        for (let gx = 30; gx < 1010; gx += 48) {
          ctx.beginPath(); ctx.moveTo(gx, 86); ctx.lineTo(gx, 460); ctx.stroke();
        }
        for (let gy = 86; gy < 460; gy += 48) {
          ctx.beginPath(); ctx.moveTo(30, gy); ctx.lineTo(1010, gy); ctx.stroke();
        }
        ctx.fillStyle = '#00f2fe';
        ctx.font = 'bold 14px Courier New';
        ctx.fillText('♪ TIKTOK CYBERWORLD • ОКТЯБРЬ • ОГОНЁК: 30+ ДНЕЙ 🔥', 250, 52);

        ctx.fillStyle = '#1b1138';
        ctx.fillRect(1004, 195, 36, 120);
        ctx.strokeStyle = '#ff9f1c';
        ctx.lineWidth = 3;
        ctx.strokeRect(1006, 197, 32, 116);
      },
      objects: [
        // Звезда сохранения Главы II
        {
          id: 'save_ch2',
          x: 170, y: 150, w: 32, h: 32,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawSaveStar(ctx, o.x, o.y, tick),
          interact: (engine) => {
            window.GAME.Audio.save();
            engine.healPlayer(20);
            engine.saveGame();
            engine.startDialog([
              { speaker: 'SYS', text: '* Ежевечерний обмен тиктоками и слова «Заслужила своим существованием)» наполняют тебя РЕШИМОСТЬЮ.' },
              { speaker: 'SYS', text: '* Прогресс сохранён! HP полностью восстановлено.' }
            ]);
          }
        },

        // ОГОНЁК TIKTOK (Тыковка -> Утка; при фразе про перемещение утка ненадолго мечется по комнате!)
        {
          id: 'tt_flame',
          x: 340, y: 245, w: 36, h: 36,
          solid: true,
          update: (eng, tick, o) => {
            if (!o.homeX) { o.homeX = o.x; o.homeY = o.y; }
            const isDuck = !!(eng && eng.flags && eng.flags.flame_is_duck);
            o.mode = isDuck ? 'duck' : 'pumpkin';

            if (isDuck && eng.flags.duck_dart_frames && eng.flags.duck_dart_frames > 0) {
              eng.flags.duck_dart_frames--;
              // Быстро и хаотично мечется по просторной части комнаты
              const t = eng.tick * 0.28;
              o.x = 340 + Math.cos(t * 1.7) * 145 + Math.sin(t * 0.9) * 55;
              o.y = 250 + Math.sin(t * 2.3) * 95;
              o.x = Math.max(80, Math.min(920, o.x));
              o.y = Math.max(120, Math.min(400, o.y));
              if (eng.flags.duck_dart_frames === 0) {
                o.x = o.homeX;
                o.y = o.homeY;
              }
            }
          },
          draw: (ctx, tick, o) => {
            window.GAME.Sprites.drawFlamePet(ctx, o.x, o.y, tick, o.mode || 'pumpkin');
          },
          interact: (engine) => {
            engine.flags.checked_flame = true;
            if (!engine.flags.flame_is_duck) {
              engine.flags.flame_is_duck = true;
              window.GAME.Audio.ping();
              engine.startDialog([
                { speaker: 'SYS', text: '* Наш Огонёк в костюме Тыковки! Вы слегка подталкиваете его... и костюм внезапно меняется!' },
                { speaker: 'TIM', emotion: 'normal', text: 'Эээ... Нет моей тыковки ( Теперь я утка!' },
                { speaker: 'ARINA', emotion: 'shock', text: 'Я считаю, это минус вайбик! Почему они не могут оставить тыковку?!' },
                { speaker: 'TIM', emotion: 'happy', text: 'Зато прикинь — огонёк можно по экрану перемещать! Подсадила ты меня на этот ТикТок)' },
                { type: 'action', fn: (eng) => { eng.flags.duck_dart_frames = 95; window.GAME.Audio.ping(); } },
                { speaker: 'SYS', text: '* Утка радостно заметалась по всей комнате, проверяя, как здорово перемещаться по экрану!' }
              ]);
            } else {
              engine.flags.duck_dart_frames = 75;
              engine.startDialog([
                { speaker: 'SYS', text: '* Огонёк-Утка снова пустился метаться по комнате от восторга!' }
              ]);
            }
          }
        },

        // СТЕНД WORLDGUESSR + VPN («Я не тарелочница!»)
        {
          id: 'stand_worldguessr',
          x: 560, y: 140, w: 54, h: 42,
          solid: true,
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#1e3a5f';
            ctx.fillRect(o.x, o.y, o.w, o.h);
            ctx.strokeStyle = '#4dff88';
            ctx.lineWidth = 2;
            ctx.strokeRect(o.x, o.y, o.w, o.h);
            ctx.fillStyle = '#4dff88';
            ctx.font = 'bold 11px Courier New';
            ctx.fillText('MAP', o.x + 15, o.y + 18);
            ctx.fillStyle = '#fff';
            ctx.font = '10px Courier New';
            ctx.fillText('VPN', o.x + 16, o.y + 33);
          },
          interact: (engine) => {
            engine.flags.checked_worldguessr = true;
            engine.startDialog([
              { speaker: 'SYS', text: '* 1–2 октября. Первая совместная катка в WorldGuessr!' },
              { speaker: 'ARINA', emotion: 'normal', text: 'Я же говорила, что в географии полный ноль... Ну ладно, Россию с ходу угадала!' },
              { speaker: 'SYS', text: '* Внезапно отвалился VPN. Тимофей без лишних слов скинул доступ к своей подписке.' },
              { speaker: 'ARINA', emotion: 'blush', text: 'Блин, я так буду ощущать себя той самой «тарелочницей»... Спасибо большое, Тимошка!' },
              { speaker: 'TIM', emotion: 'happy', text: 'Да не за что) Кому-то же надо тебя выручать!' }
            ]);
          }
        },

        // СТЕНД СВОЁ ПРИЛОЖЕНИЕ + 1757 КАДРОВ
        {
          id: 'stand_1757',
          x: 760, y: 290, w: 56, h: 42,
          solid: true,
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#1b1d29';
            ctx.fillRect(o.x, o.y, o.w, o.h);
            ctx.strokeStyle = '#00f2fe';
            ctx.lineWidth = 2;
            ctx.strokeRect(o.x, o.y, o.w, o.h);
            ctx.fillStyle = '#00f2fe';
            ctx.font = 'bold 11px Courier New';
            ctx.fillText('1757', o.x + 13, o.y + 20);
            ctx.fillStyle = '#aaa';
            ctx.font = '9px Courier New';
            ctx.fillText('КАДРОВ', o.x + 10, o.y + 34);
          },
          interact: (engine) => {
            engine.flags.checked_1757 = true;
            engine.startDialog([
              { speaker: 'SYS', text: '* Тимофей решил написать своё приложение и уже не первый день сидел и пыхтел над этим...' },
              { speaker: 'TIM', emotion: 'normal', text: 'Я уже не первый день сижу и пыхчу над этим приложением — дошёл до обработки фоток, и там 1757 кадров...' },
              { speaker: 'TIM', emotion: 'normal', text: 'Пожаловался Арине, что сижу разбираю всё это и уже устал с непривычки!' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Да ничего страшного! Делай, раз у тебя сейчас глаза этим загорелись — я в тебя верю!' },
              { speaker: 'TIM', emotion: 'happy', text: 'Именно благодаря твоей поддержке у меня появились силы, и я смог доделать начатое до конца!' }
            ]);
          }
        },

        // Дверь в Ночную Мастерскую Практики
        {
          id: 'door_to_practice',
          x: 996, y: 195, w: 42, h: 120,
          isDoor: true,
          interact: (engine) => {
            if (!engine.flags.checked_flame || !engine.flags.checked_worldguessr) {
              engine.startDialog([
                { speaker: 'ARINA', emotion: 'normal', text: 'Подожди, давай сначала проверим Огонёк и стенд WorldGuessr — не зря же мы в Кибермире!' }
              ]);
            } else {
              engine.transitionToRoom('room_practice_night', 70, 260);
            }
          }
        }
      ]
    },

    // =========================================================================
    // КОМНАТА 2 ГЛАВЫ II: Ночная Мастерская Практики (01:49, роботы, детсад)
    // =========================================================================
    room_practice_night: {
      name: 'Октябрь • Ночная Мастерская Практики (01:49)',
      w: 940,
      h: 540,
      bg: '#0c0a16',
      floorColor: '#191529',
      wallColor: '#4a3266',
      onEnterCutscene: (engine) => {
        if (engine.flags.entered_practice) return;
        engine.flags.entered_practice = true;
        engine.runCutscene([
          { type: 'wait', frames: 25 },
          { type: 'emote', target: 'player', text: '...' },
          { type: 'wait', frames: 22 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'ARINA', emotion: 'shock', text: 'Ох... Октябрьская практика в детском саду: каждый день мучаюсь с этими 70 листами на вырезание, плюс роботы и дневник!' },
              { speaker: 'SYS', text: '* Осмотрите коробки со сборками роботов, дневник практики и Робоняшу.' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 940, h: 84 },
        { x: 0, y: 500, w: 940, h: 40 },
        { x: 0, y: 0, w: 30, h: 205 },
        { x: 0, y: 315, w: 30, h: 225 },
        { x: 910, y: 0, w: 30, h: 540 }
      ],
      decor: (ctx, tick) => {
        // Ночные часы на стене: 01:49
        ctx.fillStyle = '#111';
        ctx.fillRect(420, 22, 100, 42);
        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 3;
        ctx.strokeRect(420, 22, 100, 42);
        ctx.fillStyle = '#ff6b6b';
        ctx.font = 'bold 20px Courier New';
        ctx.fillText(Math.floor(tick / 30) % 2 === 0 ? '01:49' : '01 49', 438, 50);

        ctx.fillStyle = 'rgba(255, 220, 130, 0.08)';
        ctx.beginPath(); ctx.arc(280, 220, 110, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = 'rgba(255, 94, 126, 0.16)';
        ctx.fillRect(770, 210, 96, 100);
        ctx.strokeStyle = '#ff5e7e';
        ctx.lineWidth = 3;
        ctx.strokeRect(770, 210, 96, 100);
        ctx.fillStyle = '#ff5e7e';
        ctx.font = 'bold 12px Courier New';
        ctx.fillText('ДЕДЛАЙН', 791, 256);
        ctx.fillText('ПРАКТИКИ', 787, 274);
      },
      objects: [
        {
          id: 'back_to_tt',
          x: 0, y: 205, w: 32, h: 110,
          isDoor: true,
          interact: (engine) => engine.transitionToRoom('room_tt_cyber', 950, 240)
        },

        // ИНСТРУКЦИИ К СБОРКАМ РОБОТОВ В 01:49 (Арина пошла спать, Тимофей искал почти до 3 ночи на YouTube)
        {
          id: 'lego_box',
          x: 255, y: 200, w: 46, h: 36,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawLegoBox(ctx, o.x, o.y, tick),
          interact: (engine) => {
            if (!engine.flags.lego_saved) {
              engine.flags.lego_saved = true;
              engine.inventory.push({
                id: 'lego_pdf',
                name: 'Инструкции роботов',
                heal: 15,
                desc: '* Инструкции к сборкам роботов, скачанные с найденного аккаунта в YouTube почти в 3 часа ночи! +15 HP.'
              });
              engine.runCutscene([
                { type: 'sound', name: 'ping' },
                { type: 'emote', target: 'player', text: '!' },
                { type: 'wait', frames: 22 },
                {
                  type: 'dialog',
                  lines: [
                    { speaker: 'ARINA', emotion: 'shock', text: 'Нигде не могу найти нормальную инструкцию к сборкам роботов для практики...' },
                    { speaker: 'TIM', emotion: 'normal', text: 'Иди уже спать, не мучайся — я сам посмотрю, что можно найти!' },
                    { speaker: 'SYS', text: '* Арина пошла спать, а Тимофей остался сидеть и искать нужные инструкции. Взгляд всё чаще падает на часы — время быстро летит почти к 3 часам ночи...' },
                    { speaker: 'SYS', text: '* Перерыв все источники, он еле как находит нужный аккаунт в YouTube, скачивает все инструкции и сразу кидает ей!' },
                    { speaker: 'TIM', emotion: 'happy', text: 'Нашёл и скачал все инструкции, лови! Всё до конца докопал, чтобы у тебя было готово)' },
                    { speaker: 'ARINA', emotion: 'blush', text: 'О БОЖЕЧКИ, ТИМОШААА! СПАСИБО БОЛЬШОЕ! Я у тебя в долгу теперь!' },
                    { speaker: 'SYS', text: '* Получен предмет: [Инструкции роботов]!' }
                  ]
                }
              ]);
            } else {
              engine.startDialog([
                { speaker: 'SYS', text: '* Инструкции к сборкам роботов найдены до конца благодаря ночным поискам Тимофея.' }
              ]);
            }
          }
        },

        // ДНЕВНИК ПРАКТИКИ (68 страниц + 70 листов на вырезание в детском саду)
        {
          id: 'practice_book',
          x: 470, y: 155, w: 44, h: 36,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawPracticeBook(ctx, o.x, o.y),
          interact: (engine) => {
            engine.startDialog([
              { speaker: 'SYS', text: '* Дневник практики на 68 страниц и стопка из 70 листов на вырезание — это было задание в детском саду, где она проходила практику.' },
              { speaker: 'ARINA', emotion: 'shock', text: 'Каждый день мучалась, вырезая всё это! То листы вырезать, то к маскам пришивать...' },
              { speaker: 'TIM', emotion: 'happy', text: 'Зато по объёму получилась целая «Война и мир», а ты всё равно вывезла)' }
            ]);
          }
        },

        // ОДНОРАЗОВАЯ РОБОНЯША
        {
          id: 'robonyasha',
          x: 470, y: 345, w: 38, h: 36,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawRobonyasha(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.startDialog([
              { speaker: 'SYS', text: '* Робот «Робоняша». Если его разобрать — детали просто сломаются.' },
              { speaker: 'ARINA', emotion: 'shock', text: 'Она вообще не няша! Слава богу, нам её потом заменили на 3D-ручку!' },
              { speaker: 'TIM', emotion: 'happy', text: 'Туда эту робоняшу, пххахаха!' }
            ]);
          }
        },

        // ВЫЗОВ БОССА ГЛАВЫ II — «ДЕДЛАЙН ПРАКТИКИ»
        {
          id: 'deadline_boss',
          x: 770, y: 210, w: 96, h: 100,
          interact: (engine) => {
            if (!engine.flags.lego_saved) {
              engine.startDialog([
                { speaker: 'SYS', text: '* Сначала осмотрите сборки роботов и ночные поиски инструкций!' }
              ]);
              return;
            }
            if (engine.flags.ch2_complete) {
              engine.startDialog([
                { speaker: 'SYS', text: '* Дедлайн практики побеждён! Впереди Глава III — Ноябрь!' }
              ]);
              return;
            }
            engine.runCutscene([
              { type: 'emote', target: 'player', text: '!' },
              { type: 'wait', frames: 22 },
              {
                type: 'dialog',
                lines: [
                  { speaker: 'SYS', text: '* На пути встаёт главный босс октября: ДЕДЛАЙН ПРАКТИКИ (68 страниц, 70 листов из детсада и недосып)!' },
                  { speaker: 'ARINA', emotion: 'normal', text: 'Ну держись! Инструкции к сборкам роботов у меня есть!' }
                ]
              },
              { type: 'battle', key: 'ch2_deadline' }
            ]);
          }
        }
      ]
    }
  },

  battles: {
    ch2_deadline: {
      enemyName: 'ДЕДЛАЙН ПРАКТИКИ',
      enemySubtitle: 'ДЕДЛАЙН ПРАКТИКИ машет 68 страницами и 70 листами! (АТК 5  ЗАЩ 1)',
      maxMercy: 100,
      acts: [
        {
          name: 'Сборки роботов 01:49',
          gain: 35,
          text: '* Инструкции к сборкам роботов, найденные Тимошей до конца даже после того, как вы ушли спать!\n* Дедлайн в шоке!'
        },
        {
          name: 'Пережить 70 листов в саду',
          gain: 35,
          text: '* Вы пережили ежедневное вырезание 70 листов в детском саду на практике.\n* Стресс отступает!'
        },
        {
          name: 'Уйти на сон-час',
          gain: 40,
          text: '* Вы сладко спите 4 часа и чувствуете, что вознеслись!\n* Дедлайн побеждён — жми [ПОЩАДА]!'
        }
      ],
      winLines: [
        { speaker: 'SYS', text: '* ПОБЕДА! Практика сдана на отлично! Получено: 0 ОП и заслуженный отдых.' },
        { speaker: 'TIM', emotion: 'happy', text: 'Я же говорил, что ты со всем справишься, умничка)' },
        { speaker: 'ARINA', emotion: 'happy', text: 'УРААА! Наконец-то октябрь позади... Интересно, что принесёт ноябрь?' },
        { speaker: 'SYS', text: '* КОНЕЦ ГЛАВЫ II. Прогресс сохранён — впереди Глава III!' }
      ]
    }
  }
};
