window.GAME = window.GAME || {};

window.GAME.Chapter3 = {
  id: 'ch3',
  title: 'ГЛАВА III — Снег, Арт и Главные Слова (Ноябрь)',
  startRoom: 'room_nov_snow',
  startX: 90,
  startY: 230,

  chatMessages: {
    room_nov_snow: [
      { speaker: 'TIM', emotion: 'happy', text: 'Сначала в Екб снег пошёл, а потом и у вас в тот же день — магия какая-то)' },
      { speaker: 'ARINA', emotion: 'happy', text: 'Обалдеть, реально пошёл! И утренние «С добрым утром» в ноябре прям согревают!' }
    ],
    room_nov_heart: [
      { speaker: 'TIM', emotion: 'blush', text: 'Я тебя тоже очень сильно люблю, что бы ты там себе не навыдумывала)' },
      { speaker: 'ARINA', emotion: 'blush', text: 'Блииин, ну ты меня опять засмущал, Тимоша!' }
    ]
  },

  rooms: {
    // =========================================================================
    // КОМНАТА 1 ГЛАВЫ III: Ноябрьский Переулок и 10 Ноября
    // =========================================================================
    room_nov_snow: {
      name: 'Ноябрь • Желание о Снеге и 10 Ноября',
      w: 1020,
      h: 500,
      bg: '#090e1c',
      floorColor: '#162238',
      wallColor: '#354f78',
      // Катсцена начала Главы III: Тимофей сам пишет про снег в Екб, потом Арина про желание,
      // затем второе желание про снег у неё — и через время на экране появляется снег!
      onEnterCutscene: (engine) => {
        if (engine.flags.ch3_intro_done) return;
        engine.flags.ch3_intro_done = true;
        engine.flags.snow_started = false;
        engine.runCutscene([
          { type: 'wait', frames: 25 },
          { type: 'sound', name: 'ping' },
          { type: 'emote', target: 'player', text: '...' },
          { type: 'wait', frames: 22 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* ГЛАВА III — НОЯБРЬ. Вы общаетесь уже два месяца.' },
              { speaker: 'TIM', emotion: 'shock', text: 'Обалдеть, у нас в Екатеринбурге снег пошёл! Хоть и очень маленький, но пошёл!' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Обалдеть, ну всё — твоё желание сбылось! Осталось ещё 2 желания!' },
              { speaker: 'TIM', emotion: 'happy', text: 'Вторым тогда загадаю, чтобы и у вас снег пошёл!' },
              { type: 'action', fn: (eng) => { eng.flags.snow_started = true; } },
              { type: 'sound', name: 'ping' },
              { type: 'emote', target: 'player', text: '❄' },
              { speaker: 'SYS', text: '* Проходит некоторое время... И в тот же день снег пошёл и у них! На экране закружились снежинки.' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Обалдеть, ты ясновидящий что ли — снег только что пошёл! Ну ты и волшебник!' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 1020, h: 86 },
        { x: 0, y: 460, w: 1020, h: 40 },
        { x: 0, y: 0, w: 30, h: 500 },
        { x: 990, y: 0, w: 30, h: 195 },
        { x: 990, y: 315, w: 30, h: 185 }
      ],
      decor: (ctx, tick, engine) => {
        ctx.fillStyle = '#0e1729';
        ctx.fillRect(30, 86, 960, 374);
        ctx.fillStyle = '#18263d';
        ctx.fillRect(30, 200, 960, 120);

        [220, 540, 820].forEach((lx) => {
          ctx.fillStyle = '#253147';
          ctx.fillRect(lx, 88, 8, 95);
          ctx.fillStyle = 'rgba(255, 225, 140, 0.16)';
          ctx.beginPath(); ctx.arc(lx + 4, 88, 38 + Math.sin(tick * 0.08) * 2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffe599';
          ctx.fillRect(lx - 4, 78, 16, 12);
        });

        ctx.fillStyle = '#93c5fd';
        ctx.font = 'bold 14px Courier New';
        ctx.fillText('НОЯБРЬ • ЖЕЛАНИЕ О СНЕГЕ • 2 МЕСЯЦА ВМЕСТЕ', 275, 52);

        // Снег на экране появляется только когда снег пошёл через время
        if (engine && engine.flags && engine.flags.snow_started) {
          window.GAME.Sprites.drawSnowfall(ctx, 1020, 500, tick, 48);
        }

        ctx.fillStyle = '#1a2845';
        ctx.fillRect(984, 195, 36, 120);
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.strokeRect(986, 197, 32, 116);
      },
      objects: [
        {
          id: 'save_ch3',
          x: 165, y: 145, w: 32, h: 32,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawSaveStar(ctx, o.x, o.y, tick),
          interact: (engine) => {
            window.GAME.Audio.save();
            engine.healPlayer(20);
            engine.saveGame();
            engine.startDialog([
              { speaker: 'SYS', text: '* Два месяца общения и тёплые моменты наполняют тебя РЕШИМОСТЬЮ.' },
              { speaker: 'SYS', text: '* Прогресс сохранён! HP полностью восстановлено.' }
            ]);
          }
        },

        // ПРИКОЛЬНЫЕ МОМЕНТЫ НОЯБРЯ (сон/недосып, переклички и будни)
        {
          id: 'nov_funny_notes',
          x: 365, y: 245, w: 48, h: 38,
          solid: true,
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#263859';
            ctx.fillRect(o.x, o.y, o.w, o.h);
            ctx.strokeStyle = '#93c5fd';
            ctx.lineWidth = 2;
            ctx.strokeRect(o.x, o.y, o.w, o.h);
            ctx.fillStyle = '#ffd700';
            ctx.font = 'bold 10px Courier New';
            ctx.fillText('БУДНИ', o.x + 8, o.y + 23);
          },
          interact: (engine) => {
            engine.flags.checked_nov_notes = true;
            engine.startDialog([
              { speaker: 'SYS', text: '* Ноябрьские переписки: утренние «С добрым утром» в 6–7 утра, сон-час после пар и вечные приключения с расписанием.' },
              { speaker: 'ARINA', emotion: 'happy', text: 'Я каждый раз удивляюсь, как ты умудряешься и на лабы успевать, и на сменах работать, и шутить!' },
              { speaker: 'TIM', emotion: 'happy', text: 'А я не понимаю, как ты спишь по 4–5 часов, а потом днём добираешь — но нам вместе в любом режиме весело)' }
            ]);
          }
        },

        // НОЧЬ 10 НОЯБРЯ — ВИДЕО С ПРИПИСКОЙ «Я ТЕБЯ ЛЮБЛЮ» И УТРЕННЕЕ ПРИЗНАНИЕ
        {
          id: 'sign_10nov',
          x: 650, y: 145, w: 54, h: 42,
          solid: true,
          draw: (ctx, tick, o) => {
            ctx.fillStyle = '#3b284d';
            ctx.fillRect(o.x, o.y, o.w, o.h);
            ctx.strokeStyle = '#ff85b3';
            ctx.lineWidth = 2;
            ctx.strokeRect(o.x, o.y, o.w, o.h);
            window.GAME.Sprites.drawHeart(ctx, o.x + 27, o.y + 16, 12, '#ff5e7e');
            ctx.fillStyle = '#ffd1e0';
            ctx.font = 'bold 10px Courier New';
            ctx.fillText('10.11', o.x + 13, o.y + 36);
          },
          interact: (engine) => {
            engine.flags.checked_10nov = true;
            window.GAME.Audio.ping();
            engine.startDialog([
              { speaker: 'SYS', text: '* Ночь 10 ноября. Обычно ты скидывал ей романтичные видосики вроде «если тебе ещё сегодня никто не говорил, то я скажу — ты красивая», и она смущалась, потому что ей редко кто так говорил.' },
              { speaker: 'TIM', emotion: 'normal', text: 'В ту ночь я скинул такое же видео с припиской «я тебя люблю» — думал, сразу обратит внимание и всё поймёт, но она восприняла как очередное видео как другу!' },
              { speaker: 'TIM', emotion: 'normal', text: 'Пришлось расписать, что это не просто так — ведь я скинул это видео не просто ради пожелания спокойной ночи) Я подождал, пока она пойдёт спать, чтобы утром был сюрприз.' },
              { speaker: 'TIM', emotion: 'blush', text: '10:39:55 — Ты мне правда очень нравишься как девушка. 10:40:04 — я помню твои слова, что тебе никто никогда не признавался, и хочу, чтобы ты точно знала: ты чудесная и очень привлекательная.' },
              { speaker: 'TIM', emotion: 'blush', text: '10:40:44 — говорю это не для того, чтобы требовать от тебя взаимности. 10:41:10 — я просто хочу, чтобы ты не сомневалась в себе.' },
              { speaker: 'ARINA', emotion: 'shock', text: 'Обалдеть, я аж проснулась 😦 Блин, ты меня прям врасплох застал! Сама себя не воспринимала как привлекательную особу, но мне правда очень приятно!' },
              { speaker: 'ARINA', emotion: 'blush', text: 'Ты мне тоже нравишься, правда — мне нравится всё в тебе. Но меня беспокоит расстояние: по переписке общаться одно, а когда мы не виделись в жизни — очень непонятно...' },
              { speaker: 'TIM', emotion: 'happy', text: 'Мы поговорили и насчёт расстояния и продолжили общаться дальше — а главное, я узнал, что нравлюсь ей тоже!' }
            ]);
          }
        },

        // Дверь во вторую комнату Главы III
        {
          id: 'door_to_nov_heart',
          x: 976, y: 195, w: 42, h: 120,
          isDoor: true,
          interact: (engine) => {
            if (!engine.flags.checked_10nov) {
              engine.startDialog([
                { speaker: 'ARINA', emotion: 'normal', text: 'Подожди, давай сначала заглянем к знаку ночи 10 ноября.' }
              ]);
            } else {
              engine.transitionToRoom('room_nov_heart', 75, 255);
            }
          }
        }
      ]
    },

    // =========================================================================
    // КОМНАТА 2 ГЛАВЫ III: Арт в Стиле Арины и Признание После 22 Ноября
    // =========================================================================
    room_nov_heart: {
      name: 'Ноябрь • Арт и Признание После 22 Ноября',
      w: 960,
      h: 540,
      bg: '#130c1f',
      floorColor: '#211536',
      wallColor: '#5c3d8f',
      onEnterCutscene: (engine) => {
        if (engine.flags.entered_nov_heart) return;
        engine.flags.entered_nov_heart = true;
        engine.runCutscene([
          { type: 'wait', frames: 25 },
          { type: 'sound', name: 'ping' },
          { type: 'emote', target: 'player', text: '♥' },
          { type: 'wait', frames: 22 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* Здесь хранится арт от Арины в её стиле (хоть он и часто менялся) и то самое ночное признание после 22 ноября.' },
              { speaker: 'SYS', text: '* Осмотрите арт и кристалл признания, затем подойдите к порталу Испытания Ноября.' }
            ]
          }
        ]);
      },
      walls: [
        { x: 0, y: 0, w: 960, h: 86 },
        { x: 0, y: 500, w: 960, h: 40 },
        { x: 0, y: 0, w: 30, h: 205 },
        { x: 0, y: 315, w: 30, h: 225 },
        { x: 930, y: 0, w: 30, h: 540 }
      ],
      decor: (ctx, tick) => {
        ctx.strokeStyle = 'rgba(255, 133, 179, 0.14)';
        ctx.lineWidth = 1;
        for (let gx = 40; gx < 930; gx += 48) {
          ctx.beginPath(); ctx.moveTo(gx, 86); ctx.lineTo(gx, 500); ctx.stroke();
        }
        ctx.fillStyle = '#ff99cc';
        ctx.font = 'bold 14px Courier New';
        ctx.fillText('✦ АРТ ОТ АРИНЫ • ПОСЛЕ 22.11 ПРИЗНАНИЕ И ОТНОШЕНИЯ ✦', 185, 52);

        ctx.fillStyle = 'rgba(255, 215, 0, 0.14)';
        ctx.fillRect(790, 210, 96, 100);
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.strokeRect(790, 210, 96, 100);
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 12px Courier New';
        ctx.fillText('ИСПЫТАНИЕ', 803, 256);
        ctx.fillText('НОЯБРЯ', 817, 274);
      },
      objects: [
        {
          id: 'back_to_nov_snow',
          x: 0, y: 205, w: 32, h: 110,
          isDoor: true,
          interact: (engine) => engine.transitionToRoom('room_nov_snow', 925, 240)
        },

        // АРТ ОТ АРИНЫ (тёплая переписка момента + сохранение себе; без повторения про смену стиля)
        {
          id: 'portrait_15nov',
          x: 270, y: 120, w: 56, h: 64,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawAnimeArtCanvas(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.checked_portrait_15nov = true;
            if (!engine.inventory.some((i) => i.id === 'portrait_gift')) {
              engine.inventory.push({
                id: 'portrait_gift',
                name: 'Арт от Арины',
                heal: 16,
                desc: '* Рисунок от Арины, сохранённый на память и выложенный в её канал подписчикам! +16 HP.'
              });
            }
            window.GAME.Audio.save();
            engine.startDialog([
              { speaker: 'SYS', text: '* Момент, когда Арина преподнесла свой арт...' },
              { speaker: 'ARINA', emotion: 'blush', text: 'Тебе... Не уверена, что на тебя похоже, но я пыталась.' },
              { speaker: 'TIM', emotion: 'happy', text: 'Оооооооооооооо! Какая это имба! Вообще офигенно, очень даже похоже вышло!' },
              { speaker: 'ARINA', emotion: 'blush', text: 'Рада, что тебе понравилось! Я его ещё и в свой канал с рисунками для подписчиков выложила.' },
              { speaker: 'TIM', emotion: 'happy', text: 'И я его конечно же сохранил себе на память! В карманах теперь лежит [Арт от Арины].' }
            ]);
          }
        },

        // КРИСТАЛЛ ПРИЗНАНИЯ ПОСЛЕ 22 НОЯБРЯ + ОТВЕТЫ ТИМОФЕЯ В КОНЦЕ
        {
          id: 'nugget_22nov',
          x: 515, y: 255, w: 36, h: 36,
          solid: true,
          draw: (ctx, tick, o) => window.GAME.Sprites.drawNuggetCrystal(ctx, o.x, o.y, tick),
          interact: (engine) => {
            engine.flags.checked_nugget_22nov = true;
            window.GAME.Audio.save();
            engine.runCutscene([
              { type: 'emote', target: 'player', text: '♥' },
              { type: 'wait', frames: 24 },
              {
                type: 'dialog',
                lines: [
                  { speaker: 'SYS', text: '* Уже после 22 ноября ночью Арина прислала большое сообщение, где прямым текстом написала, что любит тебя, и заметила, что вы общаетесь так, как будто встречаетесь.' },
                  { speaker: 'TIM', emotion: 'happy', text: 'Было бы странно просто проигнорировать такое — поэтому я сразу предложил встречаться, чтобы уже не было никаких недопониманий!' },
                  { speaker: 'ARINA', emotion: 'blush', text: 'Блин, со мной так первый раз, когда я так влюбилась — до этого мне никто так не цеплял! Для меня ты как будто идеальный.' },
                  { speaker: 'ARINA', emotion: 'blush', text: 'Когда мы признались 10 ноября, сначала даже не поверила, как какой-то сон... А теперь считать, что мы и правда встречаемся, я просто поверить не могу!' },
                  { speaker: 'ARINA', emotion: 'blush', text: 'Правда, боюсь не оправдать твоих ожиданий в жизни — комплексую из-за лица, общения и эмоций... Даже писать это смущаюсь, я так не привыкла открываться. Спасибо судьбе, что познакомились. Я люблю тебя, Тимоша!' },
                  { speaker: 'TIM', emotion: 'blush', text: 'Я тебя тоже очень сильно люблю, что бы ты там себе не навыдумывала)' },
                  { speaker: 'TIM', emotion: 'happy', text: 'Ты мне нравишься такой, какая ты есть, и я безумно рад, что мы вместе!' }
                ]
              }
            ]);
          }
        },

        // ВЫЗОВ БОССА ГЛАВЫ III
        {
          id: 'nov_boss_portal',
          x: 790, y: 210, w: 96, h: 100,
          interact: (engine) => {
            if (!engine.flags.checked_portrait_15nov || !engine.flags.checked_nugget_22nov) {
              engine.startDialog([
                { speaker: 'SYS', text: '* Сначала осмотрите арт от Арины и кристалл ночного признания после 22 ноября!' }
              ]);
              return;
            }
            if (engine.flags.ch3_complete) {
              engine.startDialog([
                { speaker: 'SYS', text: '* Глава III пройдена! Вы уже вместе и готовы к следующему этапу.' }
              ]);
              return;
            }
            engine.runCutscene([
              { type: 'emote', target: 'player', text: '!' },
              { type: 'wait', frames: 22 },
              {
                type: 'dialog',
                lines: [
                  { speaker: 'SYS', text: '* Впереди встреча в жизни, но сначала — испытание НОЯБРЯ: волнение и страх не оправдать ожиданий!' },
                  { speaker: 'ARINA', emotion: 'blush', text: 'Мы уже вместе! Справимся с любым волнением!' }
                ]
              },
              { type: 'battle', key: 'ch3_first_step' }
            ]);
          }
        }
      ]
    }
  },

  battles: {
    ch3_first_step: {
      enemyName: 'ВОЛНЕНИЕ И СТРАХ ОЖИДАНИЙ',
      enemySubtitle: 'ВОЛНЕНИЕ проверяет ваши сердца! (АТК 6  ЗАЩ 1)',
      maxMercy: 100,
      acts: [
        {
          name: 'Ответить «ДАВАААЙ»',
          gain: 35,
          text: '* После ночного признания после 22 ноября вы официально стали парой — никаких недопониманий!\n* Сердце наполняется радостью!'
        },
        {
          name: 'Вспомнить арт для канала',
          gain: 35,
          text: '* Тёплый арт от Арины, сохранённый на память и выложенный в канал подписчикам.\n* Волнение тает!'
        },
        {
          name: 'Услышать ответ Тимоши',
          gain: 40,
          text: '* «Я тебя тоже очень сильно люблю, что бы ты там себе не навыдумывала)».\n* Можно нажать [ПОЩАДА]!'
        }
      ],
      winLines: [
        { speaker: 'SYS', text: '* ПОБЕДА! Вы официально вместе и доверяете друг другу!' },
        { speaker: 'TIM', emotion: 'blush', text: 'Я тебя тоже очень сильно люблю, что бы ты там себе не навыдумывала)' },
        { speaker: 'ARINA', emotion: 'blush', text: 'Я тебя тоже очень сильно люблю, Тимоша!' },
        { speaker: 'SYS', text: '* КОНЕЦ ГЛАВЫ III. Прогресс сохранён!' }
      ]
    }
  }
};
