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
  function wrapText(text, maxWidth, font = '17px Courier New') {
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

  function paginateText(text, maxWidth, maxLines = 3, font = '17px Courier New') {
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
      this.cam.x = Math.max(0, Math.min(Math.max(0, r.w - 640), this.player.x - 320));
      this.cam.y = Math.max(0, Math.min(Math.max(0, r.h - 480), this.player.y - 240));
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
        const pages = paginateText(entry.text, maxWidth, 3, '17px Courier New');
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
          engine.cam.x = Math.max(0, Math.min(Math.max(0, r.w - 640), engine.player.x - 320));
          engine.cam.y = Math.max(0, Math.min(Math.max(0, r.h - 480), engine.player.y - 240));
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
            wrapped: wrapText(IntroSlides[0].text, 540, '18px Courier New').join('\n')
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
            ins.wrapped = wrapText(IntroSlides[ins.slideIdx].text, 540, '18px Courier New').join('\n');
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
        engine.cam.x = Math.max(0, Math.min(Math.max(0, r.w - 640), engine.player.x - 320));
        engine.cam.y = Math.max(0, Math.min(Math.max(0, r.h - 480), engine.player.y - 240));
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
            engine.startDialog([
              { speaker: 'SYS', text: '* Открыт чат Telegram: my moon ❤️ (Тимоша)...' },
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
      const s = b.soul;
      const spd = 3.5;
      if (keys['ArrowLeft'] || keys['KeyA']) s.x -= spd;
      if (keys['ArrowRight'] || keys['KeyD']) s.x += spd;
      if (keys['ArrowUp'] || keys['KeyW']) s.y -= spd;
      if (keys['ArrowDown'] || keys['KeyS']) s.y += spd;
      s.x = Math.max(230, Math.min(410, s.x));
      s.y = Math.max(242, Math.min(374, s.y));
      if (s.invuln > 0) s.invuln--;

      if (b.dodgeTimer % 16 === 0) {
        const isHeal = Math.random() < 0.25;
        const fromSide = !isHeal && Math.random() < 0.35;
        if (fromSide) {
          const left = Math.random() < 0.5;
          b.bullets.push({
            x: left ? 222 : 418,
            y: 245 + Math.random() * 125,
            vx: left ? 2.4 : -2.4,
            vy: 0,
            heal: false
          });
        } else {
          b.bullets.push({
            x: 228 + Math.random() * 184,
            y: 234,
            vx: (Math.random() - 0.5) * 0.8,
            vy: 2.1 + Math.random() * 1.4,
            heal: isHeal
          });
        }
      }

      for (let i = b.bullets.length - 1; i >= 0; i--) {
        const bl = b.bullets[i];
        bl.x += bl.vx;
        bl.y += bl.vy;
        if (Math.hypot(bl.x - s.x, bl.y - s.y) < 11) {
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
        if (bl.y > 385 || bl.x < 214 || bl.x > 426) b.bullets.splice(i, 1);
      }

      if (b.dodgeTimer <= 0) {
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
    ctx.fillRect(0, 0, 640, 480);

    syncMoodForCurrentState();

    // 1. Стартовый экран
    if (engine.screen === 'START') {
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, 600, 440);

      Sprites.drawHeart(ctx, 320, 108, 28, '#ffd700');

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 34px Courier New';
      ctx.textAlign = 'center';
      ctx.fillText('mon petit astre', 320, 175);

      ctx.fillStyle = '#ff9966';
      ctx.font = '17px Courier New';
      ctx.fillText('Наша история • 3 месяца вместе', 320, 208);

      const opts = getStartOptions();
      ctx.font = 'bold 18px Courier New';
      opts.forEach((opt, i) => {
        ctx.fillStyle = startChoice === i ? '#ffd700' : '#aaa';
        ctx.fillText((startChoice === i ? '♥ ' : '  ') + opt.label, 320, 285 + i * 38);
      });

      ctx.fillStyle = '#777';
      ctx.font = '13px Courier New';
      ctx.fillText('Стрелки Вверх/Вниз — выбор | [Z] или [Enter] — старт', 320, 425);
      ctx.textAlign = 'left';
      return;
    }

    // 2. Вступительный мультфильм
    if (engine.screen === 'INTRO') {
      const ins = engine.intro;
      const slide = IntroSlides[ins.slideIdx];
      if (!slide) return;

      ctx.save();
      ctx.globalAlpha = ins.alpha;
      slide.drawArt(ctx, engine.tick);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.strokeRect(100, 44, 440, 210);

      const shown = ins.wrapped.slice(0, ins.charIdx);
      const lines = shown.split('\n');
      ctx.fillStyle = '#fff';
      ctx.font = '18px Courier New';
      lines.forEach((ln, i) => {
        ctx.fillText(ln, 50, 310 + i * 30);
      });
      ctx.restore();

      ctx.fillStyle = '#666';
      ctx.font = '12px Courier New';
      ctx.fillText(`[${ins.slideIdx + 1}/${IntroSlides.length}]  [Z] дальше  |  [X] пропустить`, 50, 456);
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
    ctx.fillRect(0, 0, 640, 480);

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
      ctx.font = 'bold 14px Courier New';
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
        ctx.font = 'bold 12px Courier New';
        ctx.fillText(near.isDoor ? '[Z] Войти' : '[Z] Осмотреть', tx, ty - 1);
      }
    }

    ctx.restore();

    if (engine.screen === 'DIALOG') renderDialog();
    if (engine.screen === 'MENU') renderMenu();
    if (engine.screen === 'TRANSITION' && engine.transition) {
      ctx.fillStyle = `rgba(0,0,0,${engine.transition.alpha})`;
      ctx.fillRect(0, 0, 640, 480);
    }
  }

  function renderDialog() {
    const page = engine.dialogPages[engine.dialogPageIdx];
    if (!page) return;

    const boxX = 24, boxY = 318, boxW = 592, boxH = 144;
    ctx.fillStyle = '#000';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    const hasPortrait = page.speaker !== 'SYS';
    let textX = boxX + 22;

    if (hasPortrait) {
      Sprites.drawPortrait(ctx, page.speaker, page.emotion, boxX + 18, boxY + 34, engine.tick);
      textX = boxX + 112;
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
    ctx.font = 'bold 14px Courier New';
    ctx.fillText(meta.label, boxX + 18, boxY + 24);

    if (page.type === 'action' || typeof page.text !== 'string') return;
    const shown = page.text.slice(0, engine.dialogCharIdx);
    const lines = shown.split('\n');
    ctx.fillStyle = '#fff';
    ctx.font = '17px Courier New';
    lines.forEach((ln, i) => {
      ctx.fillText(ln, textX, boxY + 56 + i * 28);
    });

    if (engine.dialogCharIdx >= page.text.length) {
      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 13px Courier New';
      const more = engine.dialogPageIdx < engine.dialogPages.length - 1 ? '[Z] ▼' : '[Z] ●';
      ctx.fillText(more, boxX + boxW - 62, boxY + boxH - 14);
    }
  }

  function renderMenu() {
    const m = engine.menu;
    ctx.fillStyle = '#000';
    ctx.fillRect(24, 24, 175, 110);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, 175, 110);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 18px Courier New';
    ctx.fillText('АРИНА', 40, 52);
    ctx.font = '14px Courier New';
    ctx.fillText('УР    1', 40, 80);
    ctx.fillText(`HP    ${engine.hp}/${engine.maxHp}`, 40, 102);
    ctx.fillStyle = '#ff9966';
    ctx.fillText('РОСТ  158 см', 40, 122);

    ctx.fillStyle = '#000';
    ctx.fillRect(24, 148, 175, 130);
    ctx.strokeStyle = '#fff';
    ctx.strokeRect(24, 148, 175, 130);
    const tabs = ['ВЕЩИ', 'СТАТЫ', 'ЧАТ ТГ'];
    tabs.forEach((t, i) => {
      ctx.fillStyle = m.tab === i ? '#ffd700' : '#fff';
      ctx.font = 'bold 17px Courier New';
      ctx.fillText(t, 56, 186 + i * 36);
      if (m.tab === i && !m.subOpen) {
        Sprites.drawHeart(ctx, 40, 180 + i * 36, 12);
      }
    });

    if (m.subOpen) {
      ctx.fillStyle = '#000';
      ctx.fillRect(216, 24, 396, 280);
      ctx.strokeStyle = '#fff';
      ctx.strokeRect(216, 24, 396, 280);

      if (m.tab === 0) {
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 15px Courier New';
        ctx.fillText('КАРМАНЫ ([Z] использовать, [X] назад)', 234, 52);
        engine.inventory.forEach((it, idx) => {
          ctx.fillStyle = idx === m.subIdx ? '#ffd700' : '#fff';
          ctx.font = '16px Courier New';
          ctx.fillText(it.name, 260, 90 + idx * 32);
          if (idx === m.subIdx) Sprites.drawHeart(ctx, 242, 84 + idx * 32, 11);
        });
      } else if (m.tab === 1) {
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 16px Courier New';
        ctx.fillText('«mon petit astre»', 238, 56);
        ctx.fillStyle = '#fff';
        ctx.font = '15px Courier New';
        ctx.fillText('Имя: Арина (Рыжик / Хорёк)', 238, 94);
        ctx.fillText('Оружие: Граф. планшет (54 см)', 238, 124);
        ctx.fillText('Броня: Пастельная кофта', 238, 154);
        ctx.fillText('Суперсила: Сон-час на 4 часа', 238, 184);
        ctx.fillText('Статус: Фанатка Мольки #1 ✨', 238, 214);
        ctx.fillStyle = '#888';
        ctx.fillText('[X] Назад', 238, 280);
      }
    }
  }

  function renderBattle() {
    const b = engine.battle;

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.strokeRect(210, 26, 220, 134);
    ctx.fillStyle = '#090b1a';
    ctx.fillRect(212, 28, 216, 130);

    if (b.key === 'ch2_deadline') {
      const bob = Math.sin(engine.tick * 0.08) * 3;
      Sprites.drawPracticeBook(ctx, 268, 66 + bob);
      Sprites.drawRobonyasha(ctx, 336, 66 - bob, engine.tick);
    } else if (b.key === 'ch3_first_step') {
      Sprites.drawSnowfall(ctx, 216, 130, engine.tick, 14);
      Sprites.drawNuggetCrystal(ctx, 304, 70, engine.tick);
    } else {
      const drift = Math.sin(engine.tick * 0.05) * 4;
      ctx.fillStyle = '#ff9966';
      ctx.beginPath(); ctx.arc(268 + drift, 86, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7ab8ff';
      ctx.beginPath(); ctx.arc(372 - drift, 86, 20, 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText(b.enemyName, 320, 144);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#2a2a35';
    ctx.fillRect(210, 170, 220, 16);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(210, 170, 220 * (b.mercy / b.maxMercy), 16);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Courier New';
    ctx.fillText(`ТЕПЛОТА: ${b.mercy}%`, 276, 182);

    const isDodge = b.phase === 'DODGE';
    const bx = isDodge ? 220 : 32;
    const bw = isDodge ? 200 : 576;
    const by = 216;
    const bh = 166;
    ctx.fillStyle = '#000';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.strokeRect(bx, by, bw, bh);

    if (b.phase === 'MENU' || b.phase === 'TEXT') {
      const wrapped = wrapText(b.boxText, 536, '17px Courier New');
      ctx.fillStyle = '#fff';
      ctx.font = '17px Courier New';
      wrapped.slice(0, 5).forEach((ln, i) => {
        ctx.fillText(ln, 52, 250 + i * 26);
      });
      if (b.phase === 'TEXT') {
        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 13px Courier New';
        ctx.fillText('[Z] Продолжить', 474, 368);
      }
    } else if (b.phase === 'SUBMENU') {
      const list = b.subType === 'ACT' ? b.acts : engine.inventory;
      list.forEach((it, idx) => {
        ctx.fillStyle = idx === b.subIdx ? '#ffd700' : '#fff';
        ctx.font = '17px Courier New';
        ctx.fillText('* ' + it.name, 76, 256 + idx * 30);
        if (idx === b.subIdx) Sprites.drawHeart(ctx, 56, 250 + idx * 30, 12);
      });
      ctx.fillStyle = '#888';
      ctx.font = '12px Courier New';
      ctx.fillText('[X] Назад', 520, 368);
    } else if (isDodge) {
      if (b.soul.invuln % 4 < 2) {
        Sprites.drawHeart(ctx, b.soul.x, b.soul.y, 14, '#ff2a55');
      }
      for (const bl of b.bullets) {
        if (bl.heal) {
          Sprites.drawHeart(ctx, bl.x, bl.y, 12, '#4dff88');
        } else {
          ctx.fillStyle = '#fff';
          ctx.fillRect(bl.x - 4, bl.y - 4, 8, 8);
        }
      }
    }

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 15px Courier New';
    ctx.fillText(`АРИНА   УР 1   HP ${engine.hp}/${engine.maxHp}`, 34, 410);
    ctx.fillStyle = '#ff2a55';
    ctx.fillRect(272, 396, 130, 16);
    ctx.fillStyle = '#ffd700';
    ctx.fillRect(272, 396, 130 * (engine.hp / engine.maxHp), 16);

    const labels = ['БОЙ', 'ДЕЙСТВИЕ', 'ВЕЩИ', 'ПОЩАДА'];
    labels.forEach((lbl, idx) => {
      const x = 32 + idx * 148;
      const y = 426;
      const active = b.phase === 'MENU' && b.menuIdx === idx;
      const ready = idx === 3 && b.mercy >= b.maxMercy;
      const col = active || ready ? '#ffd700' : '#ff8800';
      ctx.strokeStyle = col;
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, 132, 38);
      ctx.fillStyle = col;
      ctx.font = 'bold 16px Courier New';
      ctx.fillText(lbl, x + 28, y + 24);
      if (active) Sprites.drawHeart(ctx, x + 15, y + 19, 12);
    });
  }

  let fatalError = null;

  function loop() {
    if (fatalError) {
      ctx.fillStyle = '#140508';
      ctx.fillRect(0, 0, 640, 480);
      ctx.strokeStyle = '#ff2a55';
      ctx.lineWidth = 3;
      ctx.strokeRect(20, 20, 600, 440);
      ctx.fillStyle = '#ff6b6b';
      ctx.font = 'bold 16px Courier New';
      ctx.fillText('ОШИБКА СКРИПТА:', 40, 60);
      ctx.fillStyle = '#fff';
      ctx.font = '14px Courier New';
      const errLines = wrapText(String(fatalError), 550, '14px Courier New');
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
