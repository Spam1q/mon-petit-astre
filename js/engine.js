(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const locLabel = document.getElementById('location-label');
  const Audio = window.GAME.Audio;
  const Sprites = window.GAME.Sprites;
  const IntroSlides = window.GAME.IntroSlides;

  // Реестр глав (новые главы просто добавляются сюда)
  const CHAPTERS = [window.GAME.Chapter1, window.GAME.Chapter2, window.GAME.Chapter3, window.GAME.Chapter4].filter(Boolean);
  const SAVE_KEY = 'mon_petit_astre_save_v3';

  function syncMoodForCurrentState() {
    if (engine.screen === 'START') {
      Audio.setMood('cozy_room');
      return;
    }
    if (engine.screen === 'INTRO') {
      Audio.setMood('intro');
      return;
    }
    if (engine.screen === 'BATTLE') {
      Audio.setMood('battle');
      return;
    }
    const roomMap = {
      room_arina: 'cozy_room',
      room_bridge: 'bridge',
      room_circles: 'bridge',
      room_tt_cyber: 'cyber',
      room_practice_night: 'night_work',
      room_nov_snow: 'snow',
      room_nov_heart: 'snow',
      room_irbit_road: 'road_square',
      room_bus_cabin: 'road_square',
      room_lilac_square: 'road_square'
    };
    Audio.setMood(roomMap[engine.roomId] || 'cozy_room');
  }

  function getChapter() {
    return CHAPTERS[engine.chapterIdx] || CHAPTERS[0];
  }

  function getRoom() {
    const ch = getChapter();
    return ch.rooms[engine.roomId] || ch.rooms[ch.startRoom];
  }

  // ===========================================================================
  // УМНЫЙ ПЕРЕНОС И РАЗБИВКА НА СТРАНИЦЫ (ТЕКСТ НИКОГДА НЕ ВЫЛЕЗЕТ ЗА РАМКУ)
  // ===========================================================================
  function wrapText(text, maxWidth, font = '17px monospace') {
    ctx.font = font;
    const paragraphs = String(text).split('\n');
    const lines = [];
    for (const para of paragraphs) {
      const words = para.split(' ');
      let current = '';
      for (const word of words) {
        const test = current ? current + ' ' + word : word;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = test;
        }
      }
      if (current) lines.push(current);
    }
    return lines;
  }

  function paginateText(text, maxWidth, maxLines = 3, font = '17px monospace') {
    const allLines = wrapText(text, maxWidth, font);
    const pages = [];
    for (let i = 0; i < allLines.length; i += maxLines) {
      pages.push(allLines.slice(i, i + maxLines).join('\n'));
    }
    return pages.length ? pages : [''];
  }

  // ===========================================================================
  // СОСТОЯНИЕ ДВИЖКА
  // ===========================================================================
  const engine = {
    screen: 'START', // START, INTRO, OVERWORLD, DIALOG, MENU, BATTLE, TRANSITION
    tick: 0,
    hp: 20,
    maxHp: 20,
    chapterIdx: 0,
    roomId: CHAPTERS[0].startRoom,
    player: { x: CHAPTERS[0].startX, y: CHAPTERS[0].startY, w: 28, h: 36, speed: 3.1, dir: 'down', step: 0, moving: false },
    cam: { x: 0, y: 0 },
    flags: {},
    inventory: JSON.parse(JSON.stringify(window.GAME.InitialInventory)),
    emote: null,

    intro: { slideIdx: 0, charIdx: 0, alpha: 0, phase: 'FADE_IN', pauseTimer: 0, wrapped: '' },

    dialogPages: [],
    dialogPageIdx: 0,
    dialogCharIdx: 0,
    dialogWait: 0,
    onDialogEnd: null,

    cutscene: null,
    menu: { tab: 0, subOpen: false, subIdx: 0 },
    transition: null,
    battle: null,
    ch4Finale: null,

    startCh4Finale() {
      this.resetInputState();
      this.cutscene = null;
      this.dialogPages = [];
      this.dialogPageIdx = 0;
      this.dialogCharIdx = 0;
      this.dialogWait = 0;
      this.onDialogEnd = null;
      this.ch4Finale = {
        phase: 'HUG', // HUG -> TRAIN_ARRIVE -> BOARDING -> TRAIN_DEPART -> END_CARD
        timer: 0,
        trainX: -220,
        cardAlpha: 0
      };
      this.screen = 'CH4_FINALE';
      try { Audio.ping(); } catch (e) {}
    },


    healPlayer(amount) {
      this.hp = Math.min(this.maxHp, this.hp + amount);
    },

    saveGame() {
      try {
        const data = {
          chapterIdx: this.chapterIdx,
          roomId: this.roomId,
          x: this.player.x,
          y: this.player.y,
          hp: this.hp,
          flags: this.flags,
          inventory: this.inventory
        };
        localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      } catch (e) {}
    },

    hasSave() {
      try {
        return !!localStorage.getItem(SAVE_KEY);
      } catch (e) {
        return false;
      }
    },

    loadGame() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        const d = JSON.parse(raw);
        this.chapterIdx = (typeof d.chapterIdx === 'number' && CHAPTERS[d.chapterIdx]) ? d.chapterIdx : 0;
        const ch = getChapter();
        this.roomId = (d.roomId && ch.rooms[d.roomId]) ? d.roomId : ch.startRoom;
        this.player.x = d.x ?? ch.startX;
        this.player.y = d.y ?? ch.startY;
        this.hp = d.hp ?? 20;
        this.flags = d.flags || {};
        this.inventory = d.inventory || JSON.parse(JSON.stringify(window.GAME.InitialInventory));
        return true;
      } catch (e) {
        return false;
      }
    },

    resetInputState() {
      for (const k in keys) keys[k] = false;
      for (const k in pressed) pressed[k] = false;
      document.querySelectorAll('.tbtn.pressed').forEach((b) => b.classList.remove('pressed'));
    },

    startChapter(idx) {
      this.resetInputState();
      this.cutscene = null;
      this.dialogPages = [];
      this.dialogPageIdx = 0;
      this.dialogCharIdx = 0;
      this.dialogWait = 0;
      this.onDialogEnd = null;
      this.menu = { tab: 0, subOpen: false, subIdx: 0 };
      this.emote = null;
      this.player.moving = false;
      this.player.step = 0;
      this.chapterIdx = idx;
      const ch = getChapter();
      this.roomId = ch.startRoom;
      this.player.x = ch.startX;
      this.player.y = ch.startY;
      const r = getRoom();
      this.cam.x = Math.max(0, Math.min(Math.max(0, r.w - 800), this.player.x - 320));
      this.cam.y = Math.max(0, Math.min(Math.max(0, r.h - 600), this.player.y - 240));
      this.screen = 'OVERWORLD';
      if (r.onEnterCutscene) r.onEnterCutscene(this);
    },

    transitionToChapter(idx) {
      if (!CHAPTERS[idx]) return;
      this.resetInputState();
      this.cutscene = null;
      this.dialogPages = [];
      this.dialogPageIdx = 0;
      this.dialogCharIdx = 0;
      this.dialogWait = 0;
      this.onDialogEnd = null;
      this.menu = { tab: 0, subOpen: false, subIdx: 0 };
      this.emote = null;
      this.battle = null;
      this.player.moving = false;
      try { Audio.save(); } catch (e) {}
      const nextCh = CHAPTERS[idx];
      this.transition = {
        alpha: 0.08,
        dir: 1,
        targetChapterIdx: idx,
        targetRoom: nextCh.startRoom,
        nx: nextCh.startX,
        ny: nextCh.startY
      };
      this.screen = 'TRANSITION';
    },

    checkRoom1PhonePing() {
      if (this.flags.checked_printer && this.flags.petted_nil && !this.flags.phone_pinged) {
        this.flags.phone_pinged = true;
        this.runCutscene([
          { type: 'wait', frames: 20 },
          { type: 'sound', name: 'ping' },
          { type: 'emote', target: 'player', text: '!' },
          { type: 'wait', frames: 24 },
          {
            type: 'dialog',
            lines: [
              { speaker: 'SYS', text: '* Динь! Телефон на столе загорелся новым уведомлением. Подойди и проверь его!' }
            ]
          }
        ]);
      }
    },

    startDialog(rawLines, onEnd = null) {
      this.dialogPages = [];
      for (const entry of rawLines) {
        if (!entry) continue;
        if (entry.type === 'action' && typeof entry.fn === 'function') {
          this.dialogPages.push({
            type: 'action',
            fn: entry.fn
          });
          continue;
        }
        if (typeof entry.text !== 'string' || !entry.text.trim()) continue;
        const hasPortrait = entry.speaker && entry.speaker !== 'SYS';
        const maxWidth = hasPortrait ? 444 : 532;
        const pages = paginateText(entry.text, maxWidth, 3, '16px monospace');
        for (const pText of pages) {
          this.dialogPages.push({
            speaker: entry.speaker || 'SYS',
            emotion: entry.emotion || 'normal',
            text: pText
          });
        }
      }
      // Выполняем действия, стоящие в самом начале диалога
      while (this.dialogPages.length > 0 && this.dialogPages[0].type === 'action') {
        const act = this.dialogPages.shift();
        try { act.fn(this); } catch (e) {}
      }
      if (this.dialogPages.length === 0) {
        this.screen = 'OVERWORLD';
        if (onEnd) onEnd();
        return;
      }
      this.dialogPageIdx = 0;
      this.dialogCharIdx = 0;
      this.dialogWait = 0;
      this.onDialogEnd = onEnd;
      this.screen = 'DIALOG';
    },

    runCutscene(steps) {
      this.cutscene = { steps, idx: 0, wait: 0 };
      this.advanceCutscene();
    },

    advanceCutscene() {
      if (!this.cutscene) return;
      if (this.cutscene.idx >= this.cutscene.steps.length) {
        this.cutscene = null;
        if (this.screen !== 'BATTLE' && this.screen !== 'TRANSITION') {
          this.screen = 'OVERWORLD';
        }
        return;
      }
      const step = this.cutscene.steps[this.cutscene.idx];
      if (step.type === 'wait') {
        this.cutscene.wait = step.frames;
        this.screen = 'OVERWORLD';
      } else if (step.type === 'sound') {
        if (Audio[step.name]) Audio[step.name]();
        this.cutscene.idx++;
        this.advanceCutscene();
      } else if (step.type === 'emote') {
        this.emote = { text: step.text, timer: 40 };
        this.cutscene.idx++;
        this.advanceCutscene();
      } else if (step.type === 'dialog') {
        this.cutscene.idx++;
        this.startDialog(step.lines, () => this.advanceCutscene());
      } else if (step.type === 'battle') {
        this.cutscene.idx++;
        this.startBattle(step.key);
      }
    },

    transitionToRoom(targetRoom, nx, ny) {
      Audio.door();
      this.transition = { alpha: 0, dir: 1, targetRoom, nx, ny };
      this.screen = 'TRANSITION';
    },

    startBattle(key) {
      const ch = getChapter();
      const tpl = ch.battles[key];
      this.battle = {
        key,
        enemyName: tpl.enemyName,
        maxMercy: tpl.maxMercy,
        mercy: 0,
        acts: tpl.acts,
        winLines: tpl.winLines,
        phase: 'MENU',
        menuIdx: 0,
        subType: 'ACT',
        subIdx: 0,
        boxText: '* ' + tpl.enemySubtitle,
        soul: { x: 320, y: 310, invuln: 0 },
        bullets: [],
        dodgeTimer: 0
      };
      this.screen = 'BATTLE';
      Audio.select();
    }
  };

  // ===========================================================================
  // ВВОД
  // ===========================================================================
  const keys = {};
  const pressed = {};

  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    if (!keys[e.code]) pressed[e.code] = true;
    keys[e.code] = true;
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  function bindTouch(el, code) {
    const down = (e) => {
      e.preventDefault();
      if (!keys[code]) pressed[code] = true;
      keys[code] = true;
      el.classList.add('pressed');
    };
    const up = (e) => {
      e.preventDefault();
      keys[code] = false;
      el.classList.remove('pressed');
    };
    el.addEventListener('touchstart', down, { passive: false });
    el.addEventListener('touchend', up);
    el.addEventListener('mousedown', down);
    el.addEventListener('mouseup', up);
    el.addEventListener('mouseleave', up);
  }

  document.querySelectorAll('[data-key]').forEach((btn) => {
    bindTouch(btn, btn.getAttribute('data-key'));
  });

  document.getElementById('btn-mute').addEventListener('click', (e) => {
    const m = Audio.toggleMute();
    e.target.textContent = m ? '🔇 Без звука' : '🔊 Звук';
  });

  document.getElementById('btn-menu-top').addEventListener('click', () => {
    Audio.unlock();
    if (engine.screen === 'OVERWORLD' && !engine.cutscene && !engine.transition) {
      pressed['KeyC'] = true;
    } else if (engine.screen === 'MENU') {
      pressed['KeyX'] = true;
    }
  });

  function consume(list) {
    for (const c of list) {
      if (pressed[c]) {
        pressed[c] = false;
        return true;
      }
    }
    return false;
  }

  function clearPressed() {
    for (const k in pressed) pressed[k] = false;
  }

  // ===========================================================================
  // КОЛЛИЗИИ И КАМЕРА
  // ===========================================================================
  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function isBlocked(room, nx, ny) {
    const footBox = { x: nx + 4, y: ny + 22, w: 20, h: 14 };
    for (const w of room.walls) {
      if (rectsOverlap(footBox, w)) return true;
    }
    for (const o of room.objects) {
      if (o.solid && rectsOverlap(footBox, o)) return true;
    }
    return false;
  }

  function updateCamera(room) {
    const targetX = engine.player.x + 14 - canvas.width / 2;
    const targetY = engine.player.y + 18 - canvas.height / 2;
    const maxX = Math.max(0, room.w - canvas.width);
    const maxY = Math.max(0, room.h - canvas.height);
    const clampedX = Math.max(0, Math.min(maxX, targetX));
    const clampedY = Math.max(0, Math.min(maxY, targetY));
    engine.cam.x += (clampedX - engine.cam.x) * 0.14;
    engine.cam.y += (clampedY - engine.cam.y) * 0.14;
  }

  // ===========================================================================
  // ОБНОВЛЕНИЕ ЛОГИКИ (UPDATE)
  // ===========================================================================
  let startChoice = 0;

  function getStartOptions() {
    const opts = [{ id: 'new', label: 'Начать с начала (Глава I + мультфильм)' }];
    if (CHAPTERS.length > 1) {
      opts.push({ id: 'ch2', label: 'Глава II — Октябрь (Огонёк и Lego)' });
    }
    if (CHAPTERS.length > 2) {
      opts.push({ id: 'ch3', label: 'Глава III — Ноябрь (Снег и Арт)' });
    }
    if (CHAPTERS.length > 3) {
      opts.push({ id: 'ch4', label: 'Глава IV — Ирбит и Встреча (Финал)' });
    }
    if (engine.hasSave()) {
      opts.push({ id: 'load', label: 'Продолжить с сохранения' });
    }
    return opts;
  }

  function update() {
    engine.tick++;

    if (engine.emote) {
      engine.emote.timer--;
      if (engine.emote.timer <= 0) engine.emote = null;
    }

    syncMoodForCurrentState();

    // Финальная анимация 4-й главы (объятия -> электричка -> отъезд -> надпись на весь экран)
    if (engine.screen === 'CH4_FINALE') {
      const f = engine.ch4Finale;
      if (!f) {
        engine.screen = 'OVERWORLD';
        clearPressed();
        return;
      }
      f.timer++;
      if (f.phase === 'HUG') {
        if (f.timer === 1 || f.timer === 45) Audio.ping();
        if (f.timer >= 115) {
          f.phase = 'TRAIN_ARRIVE';
          f.timer = 0;
          f.trainX = -220;
          Audio.door();
        }
      } else if (f.phase === 'TRAIN_ARRIVE') {
        f.trainX += 4.2;
        if (f.timer % 18 === 0) Audio.step();
        if (f.trainX >= 255) {
          f.trainX = 255;
          f.phase = 'BOARDING';
          f.timer = 0;
          Audio.door();
        }
      } else if (f.phase === 'BOARDING') {
        if (f.timer >= 55) {
          f.phase = 'TRAIN_DEPART';
          f.timer = 0;
          Audio.door();
        }
      } else if (f.phase === 'TRAIN_DEPART') {
        f.trainX += 4.6;
        if (f.timer % 16 === 0) Audio.step();
        if (f.trainX > 880) {
          f.phase = 'END_CARD';
          f.timer = 0;
          f.cardAlpha = 0;
          Audio.save();
        }
      } else if (f.phase === 'END_CARD') {
        f.cardAlpha = Math.min(1, f.cardAlpha + 0.018);
      }
      clearPressed();
      return;
    }

    // 1. Стартовый экран
    if (engine.screen === 'START') {
      const opts = getStartOptions();
      if (startChoice >= opts.length) startChoice = 0;

      if (consume(['ArrowUp', 'KeyW'])) {
        startChoice = (startChoice + opts.length - 1) % opts.length;
        Audio.move();
      }
      if (consume(['ArrowDown', 'KeyS'])) {
        startChoice = (startChoice + 1) % opts.length;
        Audio.move();
      }

      if (consume(['KeyZ', 'Enter', 'Space'])) {
        Audio.unlock();
        Audio.select();
        const chosen = opts[startChoice].id;
        if (chosen === 'load') {
          engine.loadGame();
          engine.screen = 'OVERWORLD';
          const r = getRoom();
          engine.cam.x = Math.max(0, Math.min(Math.max(0, r.w - 800), engine.player.x - 320));
          engine.cam.y = Math.max(0, Math.min(Math.max(0, r.h - 600), engine.player.y - 240));
        } else if (chosen === 'ch2') {
          engine.startChapter(1);
        } else if (chosen === 'ch3') {
          engine.startChapter(2);
        } else if (chosen === 'ch4') {
          engine.startChapter(3);
        } else {
          engine.intro = {
            slideIdx: 0,
            charIdx: 0,
            alpha: 0,
            phase: 'FADE_IN',
            pauseTimer: 0,
            wrapped: wrapText(IntroSlides[0].text, 540, '18px monospace').join('\n')
          };
          engine.screen = 'INTRO';
          Audio.startIntroMusic();
        }
      }
      clearPressed();
      return;
    }

    // 2. Вступительный мультфильм
    if (engine.screen === 'INTRO') {
      const ins = engine.intro;
      if (consume(['KeyX', 'Escape'])) {
        Audio.stopIntroMusic();
        engine.startChapter(0);
        clearPressed();
        return;
      }

      if (ins.phase === 'FADE_IN') {
        ins.alpha = Math.min(1, ins.alpha + 0.025);
        if (ins.alpha >= 1) ins.phase = 'TYPE';
      } else if (ins.phase === 'TYPE') {
        if (consume(['KeyZ', 'Enter'])) {
          ins.charIdx = ins.wrapped.length;
        }
        if (ins.charIdx < ins.wrapped.length) {
          if (engine.tick % 2 === 0) {
            ins.charIdx++;
            if (ins.charIdx % 3 === 0) Audio.voiceSys();
          }
        } else {
          ins.phase = 'WAIT';
          ins.pauseTimer = 145;
        }
      } else if (ins.phase === 'WAIT') {
        ins.pauseTimer--;
        if (ins.pauseTimer <= 0 || consume(['KeyZ', 'Enter'])) {
          ins.phase = 'FADE_OUT';
        }
      } else if (ins.phase === 'FADE_OUT') {
        ins.alpha = Math.max(0, ins.alpha - 0.03);
        if (ins.alpha <= 0) {
          ins.slideIdx++;
          if (ins.slideIdx >= IntroSlides.length) {
            Audio.stopIntroMusic();
            engine.startChapter(0);
          } else {
            ins.wrapped = wrapText(IntroSlides[ins.slideIdx].text, 540, '18px monospace').join('\n');
            ins.charIdx = 0;
            ins.phase = 'FADE_IN';
          }
        }
      }
      clearPressed();
      return;
    }

    // 3. Переход между комнатами / главами
    if (engine.screen === 'TRANSITION') {
      const tr = engine.transition;
      if (!tr) {
        engine.screen = 'OVERWORLD';
        clearPressed();
        return;
      }
      tr.alpha += 0.08 * tr.dir;
      if (tr.dir === 1 && tr.alpha >= 1) {
        tr.alpha = 1;
        if (typeof tr.targetChapterIdx === 'number') {
          engine.chapterIdx = tr.targetChapterIdx;
        }
        const nextCh = getChapter();
        engine.roomId = (tr.targetRoom && nextCh.rooms[tr.targetRoom]) ? tr.targetRoom : nextCh.startRoom;
        engine.player.x = tr.nx;
        engine.player.y = tr.ny;
        engine.player.moving = false;
        const r = getRoom();
        engine.cam.x = Math.max(0, Math.min(Math.max(0, r.w - 800), engine.player.x - 320));
        engine.cam.y = Math.max(0, Math.min(Math.max(0, r.h - 600), engine.player.y - 240));
        locLabel.textContent = r.name;
        tr.dir = -1;
      } else if (tr.dir === -1 && tr.alpha <= 0) {
        engine.transition = null;
        engine.cutscene = null;
        engine.dialogPages = [];
        engine.dialogPageIdx = 0;
        engine.dialogCharIdx = 0;
        engine.dialogWait = 0;
        engine.onDialogEnd = null;
        engine.menu = { tab: 0, subOpen: false, subIdx: 0 };
        engine.emote = null;
        engine.resetInputState();
        engine.screen = 'OVERWORLD';
        const r = getRoom();
        if (r && r.onEnterCutscene) r.onEnterCutscene(engine);
      }
      clearPressed();
      return;
    }

    const ch = getChapter();
    const room = getRoom();
    locLabel.textContent = room.name;

    for (const o of room.objects) {
      if (o.update) o.update(engine, engine.tick, o);
    }

    // 4. Ожидание таймера внутри катсцены
    if (engine.cutscene && engine.screen === 'OVERWORLD') {
      engine.player.moving = false;
      updateCamera(room);
      if (engine.cutscene.wait > 0) {
        engine.cutscene.wait--;
        if (engine.cutscene.wait <= 0) {
          engine.cutscene.idx++;
          engine.advanceCutscene();
        }
      }
      clearPressed();
      return;
    }

    // 5. Прогулка по комнате
    if (engine.screen === 'OVERWORLD') {
      const p = engine.player;
      let dx = 0, dy = 0;
      if (keys['ArrowLeft'] || keys['KeyA']) { dx -= p.speed; p.dir = 'left'; }
      if (keys['ArrowRight'] || keys['KeyD']) { dx += p.speed; p.dir = 'right'; }
      if (keys['ArrowUp'] || keys['KeyW']) { dy -= p.speed; p.dir = 'up'; }
      if (keys['ArrowDown'] || keys['KeyS']) { dy += p.speed; p.dir = 'down'; }

      p.moving = dx !== 0 || dy !== 0;
      if (p.moving) {
        p.step += 0.12;
        if (Math.floor(engine.tick) % 16 === 0) { if (engine.roomId === 'room_nov_snow' && engine.flags.snow_started) Audio.snowStep(); else Audio.step(); }
        if (dx !== 0 && !isBlocked(room, p.x + dx, p.y)) p.x = Math.max(4, Math.min(room.w - p.w - 4, p.x + dx));
        if (dy !== 0 && !isBlocked(room, p.x, p.y + dy)) p.y = Math.max(4, Math.min(room.h - p.h - 4, p.y + dy));
      }

      updateCamera(room);

      if (room.triggers) {
        for (const t of room.triggers) {
          if (t.once && engine.flags['trig_' + t.id]) continue;
          if (rectsOverlap(p, t)) {
            engine.flags['trig_' + t.id] = true;
            t.onTrigger(engine);
            clearPressed();
            return;
          }
        }
      }

      if (consume(['KeyC', 'Escape'])) {
        Audio.select();
        engine.menu = { tab: 0, subOpen: false, subIdx: 0 };
        engine.screen = 'MENU';
        clearPressed();
        return;
      }

      if (consume(['KeyZ', 'Enter'])) {
        const nearby = findNearestInteractable(room);
        if (nearby && nearby.interact) {
          Audio.select();
          nearby.interact(engine);
        }
      }
      clearPressed();
      return;
    }

    // 6. Диалоги
    if (engine.screen === 'DIALOG') {
      updateCamera(room);
      const page = engine.dialogPages[engine.dialogPageIdx];
      if (!page) {
        engine.screen = 'OVERWORLD';
        const cb = engine.onDialogEnd;
        engine.onDialogEnd = null;
        if (cb) cb();
        clearPressed();
        return;
      }

      if (consume(['KeyX', 'ShiftLeft', 'ShiftRight'])) {
        engine.dialogCharIdx = page.text.length;
      }

      if (engine.dialogCharIdx < page.text.length) {
        if (engine.dialogWait > 0) {
          engine.dialogWait--;
        } else {
          engine.dialogCharIdx++;
          const chr = page.text[engine.dialogCharIdx - 1];
          if ('.!?'.includes(chr)) engine.dialogWait = 8;
          else if (',—:'.includes(chr)) engine.dialogWait = 4;
          else engine.dialogWait = 1;

          if (chr && chr !== ' ' && chr !== '\n' && engine.dialogCharIdx % 2 === 0) {
            if (page.speaker === 'ARINA') Audio.voiceArina();
            else if (page.speaker === 'TIM') Audio.voiceTim();
            else if (page.speaker === 'MOLKA') {
              if (engine.dialogCharIdx % 8 === 0) Audio.barkMolka();
            } else if (page.speaker === 'NIL') {
              if (engine.dialogCharIdx % 8 === 0) Audio.voiceCat();
            } else Audio.voiceSys();
          }
        }
      } else if (consume(['KeyZ', 'Enter'])) {
        engine.dialogPageIdx++;
        while (
          engine.dialogPageIdx < engine.dialogPages.length &&
          engine.dialogPages[engine.dialogPageIdx].type === 'action'
        ) {
          const actPage = engine.dialogPages[engine.dialogPageIdx];
          try { actPage.fn(engine); } catch (e) {}
          engine.dialogPageIdx++;
        }
        engine.dialogCharIdx = 0;
        engine.dialogWait = 0;
        if (engine.dialogPageIdx >= engine.dialogPages.length) {
          const cb = engine.onDialogEnd;
          engine.onDialogEnd = null;
          engine.dialogPages = [];
          if (engine.screen === 'DIALOG') {
            engine.screen = 'OVERWORLD';
          }
          if (cb) cb();
        }
      }
      clearPressed();
      return;
    }

    // 7. Меню паузы (ВЕЩИ / СТАТЫ / ЧАТ ТГ)
    if (engine.screen === 'MENU') {
      const m = engine.menu;
      if (!m.subOpen) {
        if (consume(['ArrowUp', 'KeyW'])) { m.tab = (m.tab + 2) % 3; Audio.move(); }
        if (consume(['ArrowDown', 'KeyS'])) { m.tab = (m.tab + 1) % 3; Audio.move(); }
        if (consume(['KeyX', 'KeyC', 'Escape'])) { Audio.cancel(); engine.screen = 'OVERWORLD'; }
        if (consume(['KeyZ', 'Enter'])) {
          Audio.select();
          if (m.tab === 2) {
            Audio.ping();
            const map = ch.chatMessages || {};
            const msgLines = map[engine.roomId] || Object.values(map)[0] || [];
            const chatHeader = ch.chatTitle || 'my moon ❤️ (Тимоша)';
            engine.startDialog([
              { speaker: 'SYS', text: '* Открыт чат Telegram: ' + chatHeader + '...' },
              ...msgLines
            ]);
          } else {
            m.subOpen = true;
            m.subIdx = 0;
          }
        }
      } else {
        if (consume(['KeyX', 'Escape'])) { Audio.cancel(); m.subOpen = false; }
        if (m.tab === 0 && engine.inventory.length > 0) {
          if (consume(['ArrowUp', 'KeyW'])) { m.subIdx = (m.subIdx + engine.inventory.length - 1) % engine.inventory.length; Audio.move(); }
          if (consume(['ArrowDown', 'KeyS'])) { m.subIdx = (m.subIdx + 1) % engine.inventory.length; Audio.move(); }
          if (consume(['KeyZ', 'Enter'])) {
            const item = engine.inventory[m.subIdx];
            engine.healPlayer(item.heal);
            Audio.heal();
            m.subOpen = false;
            engine.startDialog([{ speaker: 'SYS', text: item.desc }]);
          }
        }
      }
      clearPressed();
      return;
    }

    // 8. Бой
    if (engine.screen === 'BATTLE') {
      updateBattle();
      clearPressed();
    }
  }

  function findNearestInteractable(room) {
    const p = engine.player;
    const px = p.x + p.w / 2;
    const py = p.y + p.h / 2;
    let best = null;
    let bestDist = 66;
    for (const o of room.objects) {
      if (o.visible === false || o.noPrompt) continue;
      const cx = Math.max(o.x, Math.min(px, o.x + o.w));
      const cy = Math.max(o.y, Math.min(py, o.y + o.h));
      const dist = Math.hypot(px - cx, py - cy);
      if (dist < bestDist) {
        bestDist = dist;
        best = o;
      }
    }
    return best;
  }

  function updateBattle() {
    const b = engine.battle;
    if (b.phase === 'MENU') {
      if (consume(['ArrowLeft', 'KeyA'])) { b.menuIdx = (b.menuIdx + 3) % 4; Audio.move(); }
      if (consume(['ArrowRight', 'KeyD'])) { b.menuIdx = (b.menuIdx + 1) % 4; Audio.move(); }
      if (consume(['KeyZ', 'Enter'])) {
        Audio.select();
        if (b.menuIdx === 0) {
          b.boxText = '* Мы не бьём воспоминания! Выбери [ДЕЙСТВИЕ], чтобы победить теплотой.';
          b.phase = 'TEXT';
        } else if (b.menuIdx === 1) {
          b.subType = 'ACT'; b.subIdx = 0; b.phase = 'SUBMENU';
        } else if (b.menuIdx === 2) {
          b.subType = 'ITEM'; b.subIdx = 0; b.phase = 'SUBMENU';
        } else if (b.menuIdx === 3) {
          if (b.mercy >= b.maxMercy) {
            Audio.save();
            const wonKey = b.key;
            if (wonKey === 'ch1_distance') engine.flags.ch1_complete = true;
            if (wonKey === 'ch2_deadline') engine.flags.ch2_complete = true;
            if (wonKey === 'ch3_first_step') engine.flags.ch3_complete = true;

            engine.saveGame();
            engine.battle = null;
            engine.startDialog(b.winLines, () => {
              if (wonKey === 'ch1_distance' && CHAPTERS.length > 1) {
                engine.transitionToChapter(1);
              } else if (wonKey === 'ch2_deadline' && CHAPTERS.length > 2) {
                engine.transitionToChapter(2);
              } else if (wonKey === 'ch3_first_step' && CHAPTERS.length > 3) {
                engine.transitionToChapter(3);
              }
            });
          } else {
            b.boxText = `* Теплота пока ${b.mercy}%. Сначала набери 100% через [ДЕЙСТВИЕ]!`;
            b.phase = 'TEXT';
          }
        }
      }
    } else if (b.phase === 'SUBMENU') {
      const list = b.subType === 'ACT' ? b.acts : engine.inventory;
      if (consume(['ArrowUp', 'KeyW'])) { b.subIdx = (b.subIdx + list.length - 1) % list.length; Audio.move(); }
      if (consume(['ArrowDown', 'KeyS'])) { b.subIdx = (b.subIdx + 1) % list.length; Audio.move(); }
      if (consume(['KeyX', 'Escape'])) { b.phase = 'MENU'; Audio.cancel(); return; }
      if (consume(['KeyZ', 'Enter']) && list.length > 0) {
        if (b.subType === 'ACT') {
          const act = list[b.subIdx];
          b.mercy = Math.min(b.maxMercy, b.mercy + act.gain);
          b.boxText = act.text;
          Audio.select();
        } else {
          const item = list[b.subIdx];
          engine.healPlayer(item.heal);
          b.boxText = item.desc;
          Audio.heal();
        }
        b.phase = 'TEXT';
      }
    } else if (b.phase === 'TEXT') {
      if (consume(['KeyZ', 'Enter'])) {
        b.phase = 'DODGE';
        b.dodgeTimer = 250;
        b.soul.x = 320;
        b.soul.y = 310;
        b.bullets = [];
      }
    } else if (b.phase === 'DODGE') {
      b.dodgeTimer--;
      const midX = Math.round(canvas.width / 2);
      const baseBoxW = 252;
      const baseBoxH = 172;
      const baseBx = Math.round(midX - baseBoxW / 2);
      const baseBy = 244;

      const boss15 = {
        ch1_distance: [
          'b1_trucks',
          'b1_km_pendulum',
          'b1_asphalt_holes',
          'b1_wind_birch',
          'b1_final_km'
        ],
        ch2_deadline: [
          'b2_clock_hands',
          'b2_edits_avalanche',
          'b2_tabs_47',
          'b2_bsod_unsaved',
          'b2_last_minute'
        ],
        ch3_first_step: [
          'b3_pulse_temples',
          'b3_what_if',
          'b3_heavy_thoughts',
          'b3_mirror_expectations',
          'b3_silence_exit'
        ]
      };

      const pool = boss15[b.key] || boss15.ch1_distance;
      if (!b.activePattern) {
        b.activePattern = pool[Math.floor(Math.random() * pool.length)];
        b.patternStep = 0;
        b.soulTrail = [];
        b.puddles = [];
        b.boxScale = 1;
        b.vySoul = 0;
      }
      b.patternStep++;
      const pat = b.activePattern;
      const step = b.patternStep;

      // Динамическое сжатие/расширение коробки в паттерне «Синий экран / Не сохранено»
      if (pat === 'b2_bsod_unsaved') {
        const cycle = (step % 90) / 90;
        b.boxScale = cycle < 0.5 ? (1 - Math.sin(cycle * Math.PI) * 0.24) : (1 - Math.sin((1 - cycle) * Math.PI) * 0.24);
      } else {
        b.boxScale = 1;
      }

      const boxW = Math.round(baseBoxW * b.boxScale);
      const boxH = Math.round(baseBoxH * b.boxScale);
      const bx = Math.round(midX - boxW / 2);
      const by = Math.round(baseBy + (baseBoxH - boxH) / 2);
      b.curBox = { bx, by, boxW, boxH };

      const s = b.soul;
      const spd = 3.9;
      let moveX = 0;
      let moveY = 0;
      if (keys['ArrowLeft'] || keys['KeyA']) moveX -= spd;
      if (keys['ArrowRight'] || keys['KeyD']) moveX += spd;
      if (keys['ArrowUp'] || keys['KeyW']) moveY -= spd;
      if (keys['ArrowDown'] || keys['KeyS']) moveY += spd;

      // Особые механики движения ДУШИ: гравитация/прыжки или боковой ветер
      const hasGravity = (pat === 'b1_asphalt_holes') || (pat === 'b3_heavy_thoughts');
      if (hasGravity) {
        const grav = (pat === 'b3_heavy_thoughts') ? 0.34 : 0.24;
        const jumpPower = (pat === 'b3_heavy_thoughts') ? -5.4 : -5.8;
        const onFloor = s.y >= by + boxH - 15;
        if ((keys['ArrowUp'] || keys['KeyW']) && onFloor) {
          b.vySoul = jumpPower;
        }
        b.vySoul = (b.vySoul || 0) + grav;
        s.x = Math.max(bx + 13, Math.min(bx + boxW - 13, s.x + moveX));
        s.y = Math.max(by + 13, Math.min(by + boxH - 13, s.y + b.vySoul));
        if (s.y >= by + boxH - 13) {
          s.y = by + boxH - 13;
          b.vySoul = 0;
        }
      } else {
        let windX = 0;
        if (pat === 'b1_wind_birch') {
          windX = Math.sin(step * 0.04) * 1.15;
        }
        s.x = Math.max(bx + 13, Math.min(bx + boxW - 13, s.x + moveX + windX));
        s.y = Math.max(by + 13, Math.min(by + boxH - 13, s.y + moveY));
      }

      if (s.invuln > 0) s.invuln--;

      // Записываем след ДУШИ для паттерна «Зеркало ожиданий» (задержка ~1 сек = 55 кадров)
      b.soulTrail = b.soulTrail || [];
      b.soulTrail.push({ x: s.x, y: s.y });
      if (b.soulTrail.length > 90) b.soulTrail.shift();

      // Периодическое зелёное лечебное сердечко (+2 HP)
      if (b.dodgeTimer % 74 === 0) {
        b.bullets.push({
          kind: 'heart',
          x: bx + 26 + Math.random() * Math.max(20, boxW - 52),
          y: by + 12,
          vx: 0,
          vy: 2.0,
          r: 8,
          heal: true
        });
      }

      const cx = bx + boxW / 2;
      const cy = by + boxH / 2;

      // Генерация снарядов/телеграфов по выбранному паттерну
      if (pat === 'b1_trucks') {
        // «Встречная фура»: телеграф знака «!» и полос, затем быстрые прямоугольные фуры с фарами
        if (step % 34 === 1) {
          b.bullets.push({ kind: 'sign_alert', x: cx, y: by + 20, life: 16, text: '!' });
        }
        if (step % 22 === 6) {
          const lanes = 4;
          const laneW = (boxW - 24) / lanes;
          const safeLane = Math.floor(Math.random() * lanes);
          for (let l = 0; l < lanes; l++) {
            if (l === safeLane) continue;
            b.bullets.push({
              kind: 'truck',
              x: bx + 12 + l * laneW + laneW / 2,
              y: by + 8,
              vx: 0,
              vy: 4.1,
              w: Math.max(16, laneW - 8),
              h: 22,
              color: '#334155'
            });
          }
        }
      } else if (pat === 'b1_km_pendulum') {
        // «Километровый маятник»: отметки 45/90/135 от 0 КМ и 180 КМ + капли дождя
        if (step % 26 === 1) {
          const labels = ['45', '90', '135'];
          const lbl = labels[Math.floor(step / 26) % labels.length];
          b.bullets.push({ kind: 'km_tag', x: bx + 16, y: cy - 16, vx: 2.4, vy: 0.35, label: lbl });
          b.bullets.push({ kind: 'km_tag', x: bx + boxW - 16, y: cy + 16, vx: -2.4, vy: -0.35, label: lbl });
        }
        if (step % 18 === 0) {
          b.bullets.push({
            kind: 'drop',
            x: bx + 18 + Math.random() * (boxW - 36),
            y: by + 8,
            vx: 0,
            vy: 2.3,
            r: 4,
            color: '#60a5fa'
          });
        }
      } else if (pat === 'b1_asphalt_holes') {
        // «Уральский асфальт и ямы»: трещины-телеграфы на дне и камешки сверху
        if (step % 36 === 1) {
          b.bullets.push({
            kind: 'crack',
            x: bx + 36 + Math.random() * (boxW - 72),
            y: by + boxH - 8,
            life: 28,
            w: 36,
            h: 6
          });
        }
        if (step % 16 === 0) {
          b.bullets.push({
            kind: 'stone',
            x: bx + 20 + Math.random() * (boxW - 40),
            y: by + 10,
            vx: (Math.random() - 0.5) * 1.1,
            vy: 2.3,
            r: 5,
            color: '#94a3b8'
          });
        }
      } else if (pat === 'b1_wind_birch') {
        // «Боковой ветер и берёзы»: острые листья и шишки с боков при сносе ветром
        if (step % 15 === 0) {
          const fromLeft = step % 30 === 0;
          b.bullets.push({
            kind: fromLeft ? 'cone' : 'leaf',
            x: fromLeft ? bx + 10 : bx + boxW - 10,
            y: by + 20 + Math.random() * (boxH - 40),
            vx: fromLeft ? 2.6 : -2.6,
            vy: (Math.random() - 0.5) * 0.9,
            r: 6,
            color: fromLeft ? '#a16207' : '#4ade80'
          });
        }
      } else if (pat === 'b1_final_km') {
        // «Финишный километр»: разметка, диагональные блики и облака тумана
        if (step % 22 === 0) {
          b.bullets.push({
            kind: 'dash',
            x: bx + 14,
            y: by + 24 + ((step * 19) % Math.max(24, boxH - 48)),
            vx: 2.1,
            vy: 0,
            w: 18,
            h: 4,
            color: '#f8fafc'
          });
        }
        if (step % 17 === 0) {
          b.bullets.push({
            kind: 'glare',
            x: bx + 24 + Math.random() * (boxW - 48),
            y: by + 10,
            vx: (step % 34 === 0) ? 1.5 : -1.5,
            vy: 2.5,
            r: 5,
            color: '#fde047'
          });
        }
        if (step % 45 === 1) {
          b.bullets.push({
            kind: 'fog',
            x: bx + 35 + Math.random() * (boxW - 70),
            y: by + 35 + Math.random() * (boxH - 70),
            w: 68,
            h: 36,
            life: 52
          });
        }
      } else if (pat === 'b2_clock_hands') {
        // «Тикающие секунды»: стрелка делает резкий рывок из угла к центру
        if (step % 32 === 1) {
          const corner = Math.floor(Math.random() * 4);
          const sx = corner % 2 === 0 ? bx + 14 : bx + boxW - 14;
          const sy = corner < 2 ? by + 14 : by + boxH - 14;
          const ang = Math.atan2(s.y - sy, s.x - sx);
          b.bullets.push({
            kind: 'hand_dash',
            x: sx,
            y: sy,
            angle: ang,
            speed: 4.3,
            telegraph: 16,
            age: 0,
            vx: 0,
            vy: 0,
            r: 6,
            color: '#f87171'
          });
        }
      } else if (pat === 'b2_edits_avalanche') {
        // «Лавина правок»: листы с правками, часть меняет курс на полпути
        if (step % 15 === 0) {
          const zig = step % 30 === 0;
          b.bullets.push({
            kind: 'sheet',
            x: bx + 20 + Math.random() * (boxW - 40),
            y: by + 10,
            vx: 0,
            vy: 2.2,
            zig,
            flipped: false,
            w: 14,
            h: 9,
            color: zig ? '#fca5a5' : '#ffffff'
          });
        }
      } else if (pat === 'b2_tabs_47') {
        // «Вкладки открыты (47 штук)»: вспыхивают вкладки и пускают тонкие лучи-уведомления
        if (step % 38 === 1) {
          const tx = bx + 28 + Math.random() * (boxW - 56);
          const ty = by + 24 + Math.random() * (boxH - 48);
          const ang = Math.random() * Math.PI * 2;
          b.bullets.push({
            kind: 'tab_ray',
            x: tx,
            y: ty,
            vx: Math.cos(ang) * 2.9,
            vy: Math.sin(ang) * 2.9,
            r: 5,
            color: '#38bdf8'
          });
        }
      } else if (pat === 'b2_bsod_unsaved') {
        // «Синий экран / Не сохранено»: кольца из символов и знаков вопроса при сжатии коробки
        if (step % 36 === 1) {
          for (let k = 0; k < 8; k++) {
            const ang = (Math.PI * 2 * k) / 8 + step * 0.05;
            b.bullets.push({
              kind: 'glyph',
              x: cx,
              y: cy,
              vx: Math.cos(ang) * 2.1,
              vy: Math.sin(ang) * 2.1,
              r: 6,
              sym: k % 2 === 0 ? '?' : '#',
              color: '#93c5fd'
            });
          }
        }
      } else if (pat === 'b2_last_minute') {
        // «Последняя минута до сдачи»: плотный каскад страниц и лазерные линии сверху/снизу
        if (step % 14 === 0) {
          b.bullets.push({
            kind: 'sheet',
            x: bx + 18 + Math.random() * (boxW - 36),
            y: by + 10,
            vx: (Math.random() - 0.5) * 0.9,
            vy: 2.6,
            w: 12,
            h: 8,
            color: '#fde047'
          });
        }
        if (step % 42 === 1) {
          const topLane = (Math.floor(step / 42) % 2) === 0;
          b.bullets.push({
            kind: 'beam',
            horiz: true,
            pos: topLane ? (by + 24) : (by + boxH - 24),
            warnFrames: 20,
            activeFrames: 16,
            age: 0,
            color: '#f43f5e'
          });
        }
      } else if (pat === 'b3_pulse_temples') {
        // «Пульс в висках»: ритмичные пульсирующие кольца из центра
        if (step % 32 === 1) {
          for (let k = 0; k < 10; k++) {
            const ang = (Math.PI * 2 * k) / 10;
            b.bullets.push({
              kind: 'orb',
              x: cx,
              y: cy,
              vx: Math.cos(ang) * 2.2,
              vy: Math.sin(ang) * 2.2,
              r: 5,
              color: '#ff85b3'
            });
          }
        }
      } else if (pat === 'b3_what_if') {
        // «А что, если...»: фраза-снаряд медленно ползёт, а затем ускоряется к позиции ДУШИ
        if (step % 36 === 1) {
          const fx = bx + 24 + Math.random() * (boxW - 48);
          const fy = by + 22 + Math.random() * (boxH - 44);
          const phrases = ['А вдруг...', 'Что подумают...', 'Не получится...'];
          b.bullets.push({
            kind: 'doubt',
            x: fx,
            y: fy,
            vx: 0,
            vy: 0,
            age: 0,
            dashAt: 22,
            dashed: false,
            r: 7,
            label: phrases[Math.floor(step / 36) % phrases.length],
            color: '#cbd5e1'
          });
        }
      } else if (pat === 'b3_heavy_thoughts') {
        // «Тяжёлые мысли»: облачка роняют тяжёлые капли и оставляют лужи на полу
        if (step % 28 === 1) {
          const dx = bx + 28 + Math.random() * (boxW - 56);
          b.bullets.push({
            kind: 'heavy_drop',
            x: dx,
            y: by + 12,
            vx: 0,
            vy: 2.8,
            r: 6,
            color: '#818cf8'
          });
        }
      } else if (pat === 'b3_mirror_expectations') {
        // «Зеркало ожиданий»: призрачная тень повторяет движения с задержкой и оставляет искры
        if (step % 12 === 0 && b.soulTrail.length > 52) {
          const ghostPos = b.soulTrail[b.soulTrail.length - 52];
          b.bullets.push({
            kind: 'spark',
            x: ghostPos.x,
            y: ghostPos.y,
            vx: 0,
            vy: 0,
            life: 36,
            r: 5,
            color: '#e879f9'
          });
        }
      } else if (pat === 'b3_silence_exit') {
        // «Тишина перед выходом»: сходящееся к центру кольцо с широким просветом для выхода
        if (step % 44 === 1) {
          const gapIdx = Math.floor(Math.random() * 12);
          for (let k = 0; k < 12; k++) {
            if (k === gapIdx || k === (gapIdx + 1) % 12) continue;
            const ang = (Math.PI * 2 * k) / 12;
            const radius = 92;
            b.bullets.push({
              kind: 'orb',
              x: cx + Math.cos(ang) * radius,
              y: cy + Math.sin(ang) * radius,
              vx: -Math.cos(ang) * 1.45,
              vy: -Math.sin(ang) * 1.45,
              r: 5,
              color: '#fde047'
            });
          }
        }
      }

      // Обновление луж на полу (в паттерне «Тяжёлые мысли»)
      b.puddles = b.puddles || [];
      for (let pIdx = b.puddles.length - 1; pIdx >= 0; pIdx--) {
        const pd = b.puddles[pIdx];
        pd.life--;
        if (Math.abs(s.x - pd.x) < 18 && Math.abs(s.y - pd.y) < 10 && s.invuln === 0) {
          engine.hp = Math.max(1, engine.hp - 2);
          s.invuln = 36;
          Audio.hurt();
        }
        if (pd.life <= 0) b.puddles.splice(pIdx, 1);
      }

      // Обновление всех активных объектов/снарядов
      for (let i = b.bullets.length - 1; i >= 0; i--) {
        const bl = b.bullets[i];
        bl.age = (bl.age || 0) + 1;

        if (bl.kind === 'sign_alert' || bl.kind === 'crack' || bl.kind === 'fog' || bl.kind === 'spark') {
          bl.life--;
          if (bl.kind === 'spark' && Math.hypot(bl.x - s.x, bl.y - s.y) < 11 && s.invuln === 0) {
            engine.hp = Math.max(1, engine.hp - 2);
            s.invuln = 36;
            Audio.hurt();
          }
          if (bl.life <= 0) b.bullets.splice(i, 1);
          continue;
        }

        if (bl.kind === 'beam') {
          if (bl.age > bl.warnFrames) {
            const hit = bl.horiz ? Math.abs(s.y - bl.pos) < 8 : Math.abs(s.x - bl.pos) < 8;
            if (hit && s.invuln === 0) {
              engine.hp = Math.max(1, engine.hp - 2);
              s.invuln = 36;
              Audio.hurt();
            }
          }
          if (bl.age >= bl.warnFrames + bl.activeFrames) b.bullets.splice(i, 1);
          continue;
        }

        if (bl.kind === 'hand_dash') {
          if (bl.age < bl.telegraph) {
            continue;
          }
          if (bl.age === bl.telegraph) {
            bl.vx = Math.cos(bl.angle) * bl.speed;
            bl.vy = Math.sin(bl.angle) * bl.speed;
          }
        }

        if (bl.kind === 'doubt') {
          if (bl.age < bl.dashAt) {
            bl.x += (s.x - bl.x) * 0.012;
            bl.y += (s.y - bl.y) * 0.012;
          } else if (!bl.dashed) {
            bl.dashed = true;
            const ang = Math.atan2(s.y - bl.y, s.x - bl.x);
            bl.vx = Math.cos(ang) * 3.8;
            bl.vy = Math.sin(ang) * 3.8;
          }
        }

        if (bl.kind === 'sheet' && bl.zig && !bl.flipped && bl.y > by + boxH * 0.52) {
          bl.flipped = true;
          bl.vx = (bl.x < cx ? 1 : -1) * 2.2;
        }

        bl.x += bl.vx;
        bl.y += bl.vy;

        if (bl.kind === 'heavy_drop' && bl.y >= by + boxH - 10) {
          b.puddles.push({ x: bl.x, y: by + boxH - 6, life: 55 });
          b.bullets.splice(i, 1);
          continue;
        }

        const hitRadius = (bl.r || 6) + 7;
        if (Math.hypot(bl.x - s.x, bl.y - s.y) < hitRadius) {
          if (bl.heal) {
            engine.healPlayer(2);
            Audio.heal();
          } else if (s.invuln === 0) {
            engine.hp = Math.max(1, engine.hp - 2);
            s.invuln = 36;
            Audio.hurt();
          }
          b.bullets.splice(i, 1);
          continue;
        }

        if (bl.y > by + boxH + 14 || bl.y < by - 14 || bl.x < bx - 14 || bl.x > bx + boxW + 14) {
          b.bullets.splice(i, 1);
        }
      }

      if (b.dodgeTimer <= 0) {
        b.activePattern = null;
        b.patternStep = 0;
        b.soulTrail = [];
        b.puddles = [];
        b.boxScale = 1;
        b.phase = 'MENU';
        b.boxText = b.mercy >= b.maxMercy
          ? '* Теплота 100%! Можно нажимать [ПОЩАДА]!'
          : '* Соперник слабеет. Что сделаешь дальше?';
      }
    }
  }

  // ===========================================================================
  // ОТРИСОВКА (RENDER)
  // ===========================================================================
  function render() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    syncMoodForCurrentState();

    // Финальная анимация 4-й главы (объятия -> электричка -> отъезд -> надпись на весь экран)
    if (engine.screen === 'CH4_FINALE') {
      const f = engine.ch4Finale || { phase: 'END_CARD', trainX: 900, cardAlpha: 1 };
      const midX = Math.round(canvas.width / 2);
      const midY = Math.round(canvas.height / 2);

      // Зимний перрон / сквер у вокзала
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, canvas.width, 280);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(0, 280, canvas.width, canvas.height - 280);
      Sprites.drawSnowfall(ctx, canvas.width, canvas.height, engine.tick, 32);

      const platformY = 300;
      const trainY = 254;

      if (f.phase === 'HUG') {
        Sprites.drawHugScene(ctx, midX - 18, platformY - 36, engine.tick);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Тёплые объятия перед отправлением...', midX, 110);
        ctx.textAlign = 'left';
      } else if (f.phase === 'TRAIN_ARRIVE') {
        Sprites.drawArinaWinter(ctx, midX - 70, platformY - 36, 'right', engine.tick * 0.06, false);
        Sprites.drawTimWalker(ctx, midX + 35, platformY - 38, 'left', engine.tick * 0.06, false);
        Sprites.drawCommuterTrain(ctx, f.trainX, trainY, engine.tick);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Прибывает электричка...', midX, 110);
        ctx.textAlign = 'left';
      } else if (f.phase === 'BOARDING') {
        Sprites.drawArinaWinter(ctx, midX - 70, platformY - 36, 'right', engine.tick * 0.06, false);
        Sprites.drawCommuterTrain(ctx, f.trainX, trainY, engine.tick);
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Тимофей садится в электричку...', midX, 110);
        ctx.textAlign = 'left';
      } else if (f.phase === 'TRAIN_DEPART') {
        Sprites.drawArinaWinter(ctx, midX - 70, platformY - 36, 'right', engine.tick * 0.06, false);
        Sprites.drawCommuterTrain(ctx, f.trainX, trainY, engine.tick);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Электричка трогается...', midX, 110);
        ctx.textAlign = 'left';
      } else if (f.phase === 'END_CARD') {
        ctx.save();
        ctx.globalAlpha = f.cardAlpha;
        ctx.fillStyle = '#070812';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        Sprites.drawHeart(ctx, midX, midY - 96, 32, '#ff4d79');
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('КОНЕЦ ГЛАВЫ IV', midX, midY - 22);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('До встречи в новых историях', midX, midY + 26);
        ctx.fillStyle = '#ff9966';
        ctx.font = '16px monospace';
        ctx.fillText('mon petit astre', midX, midY + 68);
        ctx.textAlign = 'left';
        ctx.restore();
      }
      return;
    }

    // 1. Стартовый экран (центрируется по размеру холста)
    if (engine.screen === 'START') {
      const midX = Math.round(canvas.width / 2);
      const boxW = Math.min(680, canvas.width - 60);
      const boxH = Math.min(500, canvas.height - 60);
      const boxX = Math.round((canvas.width - boxW) / 2);
      const boxY = Math.round((canvas.height - boxH) / 2);

      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 4;
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      Sprites.drawHeart(ctx, midX, boxY + 74, 30, '#ffd700');

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 34px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('mon petit astre', midX, boxY + 132);

      ctx.fillStyle = '#ff9966';
      ctx.font = '16px monospace';
      ctx.fillText('Наша история • 3 месяца вместе', midX, boxY + 164);

      const opts = getStartOptions();
      ctx.font = 'bold 17px monospace';
      const listStartY = boxY + 220;
      opts.forEach((opt, i) => {
        ctx.fillStyle = startChoice === i ? '#ffd700' : '#aaa';
        ctx.fillText((startChoice === i ? '♥ ' : '  ') + opt.label, midX, listStartY + i * 38);
      });

      ctx.fillStyle = '#888';
      ctx.font = '13px monospace';
      ctx.fillText('Стрелки Вверх/Вниз — выбор | [Z] или [Enter] — старт', midX, boxY + boxH - 28);
      ctx.textAlign = 'left';
      return;
    }

    // 2. Вступительный мультфильм (центрируется по размеру холста)
    if (engine.screen === 'INTRO') {
      const ins = engine.intro;
      const slide = IntroSlides[ins.slideIdx];
      if (!slide) return;

      const midX = Math.round(canvas.width / 2);
      const artW = 440;
      const artH = 210;
      const artX = Math.round(midX - artW / 2);
      const artY = 56;

      ctx.save();
      ctx.globalAlpha = ins.alpha;
      slide.drawArt(ctx, engine.tick, midX, artY + Math.round(artH / 2));
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.strokeRect(artX, artY, artW, artH);

      const shown = ins.wrapped.slice(0, ins.charIdx);
      const lines = shown.split('\n');
      ctx.fillStyle = '#fff';
      ctx.font = '18px monospace';
      ctx.textAlign = 'center';
      lines.forEach((ln, i) => {
        ctx.fillText(ln, midX, artY + artH + 54 + i * 32);
      });
      ctx.restore();

      ctx.fillStyle = '#777';
      ctx.font = '12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`[${ins.slideIdx + 1}/${IntroSlides.length}]  [Z] дальше  |  [X] пропустить`, midX, canvas.height - 28);
      ctx.textAlign = 'left';
      return;
    }

    // 3. Бой
    if (engine.screen === 'BATTLE') {
      renderBattle();
      return;
    }

    // 4. Игровой мир
    const room = getRoom();
    ctx.fillStyle = room.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(-Math.round(engine.cam.x), -Math.round(engine.cam.y));

    ctx.fillStyle = room.floorColor;
    ctx.fillRect(0, 0, room.w, room.h);
    ctx.fillStyle = room.wallColor;
    for (const w of room.walls) {
      ctx.fillRect(w.x, w.y, w.w, w.h);
    }

    if (room.decor) room.decor(ctx, engine.tick, engine);

    const renderList = [];
    for (const o of room.objects) {
      if (o.draw) renderList.push({ y: o.y + o.h, fn: () => o.draw(ctx, engine.tick, o) });
    }
    renderList.push({
      y: engine.player.y + engine.player.h,
      fn: () => {
        if (engine.chapterIdx === 3 && Sprites.drawTimWalker) {
          Sprites.drawTimWalker(ctx, engine.player.x, engine.player.y, engine.player.dir, engine.player.step, engine.player.moving);
        } else {
          Sprites.drawArina(ctx, engine.player.x, engine.player.y, engine.player.dir, engine.player.step, engine.player.moving);
        }
      }
    });
    renderList.sort((a, b) => a.y - b.y);
    for (const item of renderList) item.fn();

    if (engine.emote) {
      const ex = engine.player.x + 2;
      const ey = engine.player.y - 26;
      ctx.fillStyle = '#fff';
      ctx.fillRect(ex, ey, 26, 20);
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.strokeRect(ex, ey, 26, 20);
      ctx.fillStyle = '#e11d48';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(engine.emote.text, ex + 8, ey + 15);
    }

    if (engine.screen === 'OVERWORLD' && !engine.cutscene) {
      const near = findNearestInteractable(room);
      if (near) {
        const tx = Math.max(10, Math.min(room.w - 110, engine.player.x - 24));
        const ty = engine.player.y - 14;
        ctx.fillStyle = 'rgba(0,0,0,0.75)';
        ctx.fillRect(tx - 4, ty - 14, 106, 18);
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 12px monospace';
        ctx.fillText(near.isDoor ? '[Z] Войти' : '[Z] Осмотреть', tx, ty - 1);
      }
    }

    ctx.restore();

    if (engine.screen === 'DIALOG') renderDialog();
    if (engine.screen === 'MENU') renderMenu();
    if (engine.screen === 'TRANSITION' && engine.transition) {
      ctx.fillStyle = `rgba(0,0,0,${engine.transition.alpha})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }

  function renderDialog() {
    const page = engine.dialogPages[engine.dialogPageIdx];
    if (!page) return;

    const boxW = Math.min(736, canvas.width - 64);
    const boxH = 166;
    const boxX = Math.round((canvas.width - boxW) / 2);
    const boxY = canvas.height - boxH - 22;

    ctx.fillStyle = '#000';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    const hasPortrait = page.speaker !== 'SYS';
    let textX = boxX + 24;

    if (hasPortrait) {
      Sprites.drawPortrait(ctx, page.speaker, page.emotion, boxX + 18, boxY + 42, engine.tick);
      textX = boxX + 114;
    }

    const names = {
      ARINA: { label: 'АРИНА (mon petit astre)', color: '#ff9966' },
      TIM: { label: 'ТИМОФЕЙ (my moon)', color: '#7ab8ff' },
      MOLKA: { label: 'МОЛЬКА (Богиня-Мальтезе ✨)', color: '#ff85b3' },
      NIL: { label: 'ЦАРЬ НИЛ', color: '#93c5fd' },
      SYS: { label: 'ИСТОРИЯ', color: '#ffd700' }
    };
    const meta = names[page.speaker] || names.SYS;
    ctx.fillStyle = meta.color;
    ctx.font = 'bold 14px monospace';
    ctx.fillText(meta.label, boxX + 18, boxY + 26);

    if (page.type === 'action' || typeof page.text !== 'string') return;
    const shown = page.text.slice(0, engine.dialogCharIdx);
    const lines = shown.split('\n');
    ctx.fillStyle = '#fff';
    ctx.font = '16px monospace';
    lines.forEach((ln, i) => {
      ctx.fillText(ln, textX, boxY + 62 + i * 32);
    });

    if (engine.dialogCharIdx >= page.text.length) {
      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 13px monospace';
      const more = engine.dialogPageIdx < engine.dialogPages.length - 1 ? '[Z] ▼' : '[Z] ●';
      ctx.fillText(more, boxX + boxW - 72, boxY + boxH - 14);
    }
  }

  function renderMenu() {
    const m = engine.menu;
    const isTimCh = engine.chapterIdx === 3;
    ctx.fillStyle = '#000';
    ctx.fillRect(24, 24, 185, 112);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, 185, 112);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 18px monospace';
    ctx.fillText(isTimCh ? 'ТИМОФЕЙ' : 'АРИНА', 40, 52);
    ctx.font = '14px monospace';
    ctx.fillText('УР    1', 40, 80);
    ctx.fillText(`HP    ${engine.hp}/${engine.maxHp}`, 40, 102);
    ctx.fillStyle = isTimCh ? '#7ab8ff' : '#ff9966';
    ctx.fillText(isTimCh ? 'РОСТ  184 см' : 'РОСТ  158 см', 40, 122);

    ctx.fillStyle = '#000';
    ctx.fillRect(24, 150, 185, 130);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 150, 185, 130);
    const tabs = ['ВЕЩИ', 'СТАТЫ', 'ЧАТ ТГ'];
    tabs.forEach((t, i) => {
      ctx.fillStyle = m.tab === i ? '#ffd700' : '#fff';
      ctx.font = 'bold 17px monospace';
      ctx.fillText(t, 58, 188 + i * 36);
      if (m.tab === i && !m.subOpen) {
        Sprites.drawHeart(ctx, 42, 182 + i * 36, 12);
      }
    });

    if (m.subOpen) {
      ctx.fillStyle = '#000';
      ctx.fillRect(224, 24, 416, 280);
      ctx.strokeStyle = '#fff';
      ctx.strokeRect(224, 24, 416, 280);

      if (m.tab === 0) {
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 15px monospace';
        ctx.fillText('КАРМАНЫ ([Z] использовать, [X] назад)', 242, 52);
        engine.inventory.forEach((it, idx) => {
          ctx.fillStyle = idx === m.subIdx ? '#ffd700' : '#fff';
          ctx.font = '16px monospace';
          ctx.fillText(it.name, 268, 90 + idx * 32);
          if (idx === m.subIdx) Sprites.drawHeart(ctx, 250, 84 + idx * 32, 11);
        });
      } else if (m.tab === 1) {
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 16px monospace';
        ctx.fillText(isTimCh ? '«my moon» (Ирбит)' : '«mon petit astre»', 246, 56);
        ctx.fillStyle = '#fff';
        ctx.font = '15px monospace';
        if (isTimCh) {
          ctx.fillText('Имя: Тимофей', 246, 94);
          ctx.fillText('Рост: 184 см', 246, 124);
          ctx.fillText('Одежда: Серый свитер, шарф и бини', 246, 154);
          ctx.fillText('Пункт назначения: Сиреневый сквер', 246, 184);
          ctx.fillText('Статус: В пути к mon petit astre', 246, 214);
        } else {
          ctx.fillText('Имя: Арина (Рыжик / Хорёк)', 246, 94);
          ctx.fillText('Оружие: Граф. планшет (54 см)', 246, 124);
          ctx.fillText('Броня: Пастельная кофта', 246, 154);
          ctx.fillText('Суперсила: Сон-час на 4 часа', 246, 184);
          ctx.fillText('Статус: Фанатка Мольки #1 ✨', 246, 214);
        }
        ctx.fillStyle = '#888';
        ctx.fillText('[X] Назад', 246, 280);
      }
    }
  }

  function renderBattle() {
    const b = engine.battle;
    const midX = Math.round(canvas.width / 2);
    const panelW = Math.min(720, canvas.width - 80);
    const panelX = Math.round(midX - panelW / 2);

    // Окно босса по центру сверху
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.strokeRect(midX - 120, 26, 240, 144);
    ctx.fillStyle = '#090b1a';
    ctx.fillRect(midX - 118, 28, 236, 140);

    if (b.key === 'ch2_deadline') {
      Sprites.drawBossDeadline(ctx, midX, 86, engine.tick);
    } else if (b.key === 'ch3_first_step') {
      Sprites.drawSnowfall(ctx, 236, 140, engine.tick, 14);
      Sprites.drawBossNovStep(ctx, midX, 86, engine.tick);
    } else {
      Sprites.drawBoss180Km(ctx, midX, 88, engine.tick);
    }

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.enemyName, midX, 156);
    ctx.textAlign = 'left';

    // Шкала теплоты под окном босса
    ctx.fillStyle = '#2a2a35';
    ctx.fillRect(midX - 120, 180, 240, 18);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(midX - 120, 180, 240 * (b.mercy / b.maxMercy), 18);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`ТЕПЛОТА: ${b.mercy}%`, midX, 193);
    ctx.textAlign = 'left';

    const isDodge = b.phase === 'DODGE';
    const cur = (isDodge && b.curBox) ? b.curBox : { bx: panelX, by: 244, boxW: panelW, boxH: 172 };
    const bx = isDodge ? cur.bx : panelX;
    const bw = isDodge ? cur.boxW : panelW;
    const by = isDodge ? cur.by : 244;
    const bh = isDodge ? cur.boxH : 172;
    ctx.fillStyle = '#000';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.strokeRect(bx, by, bw, bh);

    if (b.phase === 'MENU' || b.phase === 'TEXT') {
      const wrapped = wrapText(b.boxText, bw - 48, '16px monospace');
      ctx.fillStyle = '#fff';
      ctx.font = '16px monospace';
      wrapped.slice(0, 4).forEach((ln, i) => {
        ctx.fillText(ln, bx + 22, by + 34 + i * 28);
      });
      if (b.phase === 'TEXT') {
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 13px monospace';
        ctx.fillText('[Z] Продолжить', bx + bw - 142, by + bh - 14);
      }
    } else if (b.phase === 'SUBMENU') {
      const list = b.subType === 'ACT' ? b.acts : engine.inventory;
      list.forEach((it, idx) => {
        ctx.fillStyle = idx === b.subIdx ? '#ffd700' : '#fff';
        ctx.font = '16px monospace';
        ctx.fillText('* ' + it.name, bx + 44, by + 38 + idx * 30);
        if (idx === b.subIdx) Sprites.drawHeart(ctx, bx + 24, by + 32 + idx * 30, 12);
      });
      ctx.fillStyle = '#888';
      ctx.font = '12px monospace';
      ctx.fillText('[X] Назад', bx + bw - 96, by + bh - 14);
    } else if (isDodge) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(bx + 2, by + 2, bw - 4, bh - 4);
      ctx.clip();

      // Лужи тревоги на полу
      for (const pd of (b.puddles || [])) {
        ctx.fillStyle = 'rgba(129, 140, 248, 0.55)';
        ctx.fillRect(Math.round(pd.x - 16), Math.round(pd.y - 4), 32, 8);
      }

      // Тень ДУШИ в паттерне «Зеркало ожиданий»
      if (b.activePattern === 'b3_mirror_expectations' && b.soulTrail && b.soulTrail.length > 52) {
        const gPos = b.soulTrail[b.soulTrail.length - 52];
        Sprites.drawHeart(ctx, gPos.x, gPos.y, 13, 'rgba(232, 121, 249, 0.55)');
      }

      // Душа игрока
      if (b.soul.invuln % 4 < 2) {
        Sprites.drawHeart(ctx, b.soul.x, b.soul.y, 14, '#ff2a55');
      }

      const fogClouds = [];
      for (const bl of b.bullets) {
        if (bl.heal || bl.kind === 'heart') {
          Sprites.drawHeart(ctx, bl.x, bl.y, 13, '#4dff88');
        } else if (bl.kind === 'fog') {
          fogClouds.push(bl);
        } else if (bl.kind === 'sign_alert') {
          ctx.fillStyle = '#fde047';
          ctx.font = 'bold 18px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(bl.text || '!', bl.x, bl.y);
          ctx.textAlign = 'left';
        } else if (bl.kind === 'crack') {
          ctx.fillStyle = '#475569';
          ctx.fillRect(Math.round(bl.x - bl.w / 2), Math.round(bl.y - bl.h / 2), bl.w, bl.h);
        } else if (bl.kind === 'km_tag') {
          ctx.fillStyle = '#e2e8f0';
          ctx.font = 'bold 11px monospace';
          ctx.fillText(bl.label, Math.round(bl.x), Math.round(bl.y));
        } else if (bl.kind === 'doubt') {
          ctx.fillStyle = bl.dashed ? '#fda4af' : '#94a3b8';
          ctx.font = 'bold 11px monospace';
          ctx.fillText(bl.label, Math.round(bl.x - 24), Math.round(bl.y));
        } else if (bl.kind === 'glyph') {
          ctx.fillStyle = bl.color || '#93c5fd';
          ctx.font = 'bold 14px monospace';
          ctx.fillText(bl.sym || '?', Math.round(bl.x - 4), Math.round(bl.y + 4));
        } else if (bl.kind === 'beam') {
          if (bl.age <= bl.warnFrames) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 2;
            ctx.beginPath();
            if (bl.horiz) {
              ctx.moveTo(bx + 4, bl.pos);
              ctx.lineTo(bx + bw - 4, bl.pos);
            } else {
              ctx.moveTo(bl.pos, by + 4);
              ctx.lineTo(bl.pos, by + bh - 4);
            }
            ctx.stroke();
            ctx.setLineDash([]);
          } else {
            ctx.fillStyle = bl.color || '#fb7185';
            if (bl.horiz) {
              ctx.fillRect(bx + 4, bl.pos - 5, bw - 8, 10);
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(bx + 4, bl.pos - 2, bw - 8, 4);
            } else {
              ctx.fillRect(bl.pos - 5, by + 4, 10, bh - 8);
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(bl.pos - 2, by + 4, 4, bh - 8);
            }
          }
        } else if (bl.kind === 'diamond') {
          const r = bl.r || 6;
          ctx.fillStyle = bl.color || '#c084fc';
          ctx.beginPath();
          ctx.moveTo(bl.x, bl.y - r);
          ctx.lineTo(bl.x + r, bl.y);
          ctx.lineTo(bl.x, bl.y + r);
          ctx.lineTo(bl.x - r, bl.y);
          ctx.closePath();
          ctx.fill();
        } else if (bl.kind === 'truck' || bl.kind === 'sheet' || bl.kind === 'dash') {
          ctx.fillStyle = bl.color || '#f8fafc';
          ctx.fillRect(Math.round(bl.x - bl.w / 2), Math.round(bl.y - bl.h / 2), bl.w, bl.h);
          if (bl.kind === 'truck') {
            ctx.fillStyle = '#fef08a';
            ctx.fillRect(Math.round(bl.x - bl.w / 2 + 2), Math.round(bl.y + bl.h / 2 - 4), 4, 3);
            ctx.fillRect(Math.round(bl.x + bl.w / 2 - 6), Math.round(bl.y + bl.h / 2 - 4), 4, 3);
          }
        } else {
          const r = bl.r || 5;
          ctx.fillStyle = bl.color || '#38bdf8';
          ctx.beginPath();
          ctx.arc(bl.x, bl.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Полупрозрачный туман поверх части снарядов в паттерне «Финишный километр»
      for (const fc of fogClouds) {
        ctx.fillStyle = 'rgba(203, 213, 225, 0.58)';
        ctx.fillRect(Math.round(fc.x - fc.w / 2), Math.round(fc.y - fc.h / 2), fc.w, fc.h);
      }

      ctx.restore();
    }

    // Полоса статуса игрока по центру
    const statusY = by + bh + 22;
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px monospace';
    ctx.fillText(`АРИНА   УР 1   HP ${engine.hp}/${engine.maxHp}`, panelX + 8, statusY + 14);
    ctx.fillStyle = '#ff2a55';
    ctx.fillRect(panelX + 265, statusY, 150, 18);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(panelX + 265, statusY, 150 * (engine.hp / engine.maxHp), 18);

    // Кнопки действий по центру
    const labels = ['БОЙ', 'ДЕЙСТВИЕ', 'ВЕЩИ', 'ПОЩАДА'];
    const btnGap = 14;
    const btnW = Math.floor((panelW - btnGap * 3) / 4);
    const btnY = statusY + 28;
    labels.forEach((lbl, idx) => {
      const x = panelX + idx * (btnW + btnGap);
      const active = b.phase === 'MENU' && b.menuIdx === idx;
      const ready = idx === 3 && b.mercy >= b.maxMercy;
      const col = active || ready ? '#ffd700' : '#ff8800';
      ctx.strokeStyle = col;
      ctx.lineWidth = 3;
      ctx.strokeRect(x, btnY, btnW, 40);
      ctx.fillStyle = col;
      ctx.font = 'bold 15px monospace';
      ctx.fillText(lbl, x + 28, btnY + 25);
      if (active) Sprites.drawHeart(ctx, x + 15, btnY + 20, 12);
    });
  }

  let fatalError = null;

  function loop() {
    if (fatalError) {
      ctx.fillStyle = '#140508';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#ff2a55';
      ctx.lineWidth = 3;
      ctx.strokeRect(20, 20, 600, 440);
      ctx.fillStyle = '#ff6b6b';
      ctx.font = 'bold 16px monospace';
      ctx.fillText('ОШИБКА СКРИПТА:', 40, 60);
      ctx.fillStyle = '#fff';
      ctx.font = '14px monospace';
      const errLines = wrapText(String(fatalError), 550, '14px monospace');
      errLines.slice(0, 12).forEach((ln, i) => ctx.fillText(ln, 40, 92 + i * 22));
      return;
    }
    try {
      update();
      render();
    } catch (err) {
      fatalError = (err && err.stack) ? err.stack : String(err);
      console.error(err);
    }
    requestAnimationFrame(loop);
  }

  loop();
})();
