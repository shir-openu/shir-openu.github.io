/* Danit's tour of this page: somebody comes in, and she shows what is here. Every card glows while she speaks of it, and she goes
 * for a moment into the pages behind the cards.
 *
 * NEW FILE, 2026-12-31. The same tour as on PrimingToolbox (https://github.com/shir-openu/PrimingToolbox/blob/master/js/intro_fab.js),
 * made for this page. The page as it was before: https://github.com/shir-openu/shir-openu.github.io/blob/a1962ca/index.html
 *
 * THE CLOCK   is the film of Danit, intro/danit_tour.webm. SAY holds the time of every word in it, the plan says what happens at which word.
 * THE PAGES   that open are short silent films of the real pages, so nothing is loaded, counted or saved there.
 * BY ITSELF   once in a visit, in a wide window, when the address holds nothing but the words of a link or of an advertisement;
 *             never when the visitor has already begun, never for a search engine or a program that tests the site.
 * IT ENDS     at a click, at the Escape key or at "Skip". A click on a card also opens that card.
 * HER VOICE   most browsers wait for a click before a page may speak: then the first click on an empty place, or any key, gives it.
 */
(function () {
  'use strict';

  /* times of Danit's film, written by put_tour_times.py from the list of words that came with it */
  const SAY = /*SAY*/[
    {"id": "t1", "from": 1.44, "to": 7.51, "words": [["Hi,", 1.44], ["I'm", 1.67], ["Danit.", 1.84], ["Welcome", 3.17], ["to", 3.62], ["Shir", 3.77], ["Sivroni's", 4.01], ["page.", 4.54], ["Let", 5.87], ["me", 6.04], ["show", 6.21], ["you", 6.42], ["around.", 6.57]]},
    {"id": "t2", "from": 8.44, "to": 14.76, "words": [["Mathematics,", 8.44], ["brain", 9.49], ["research,", 9.79], ["computer", 10.31], ["science.", 10.81], ["Shir", 12.19], ["turns", 12.56], ["them", 12.87], ["into", 12.99], ["tools", 13.24], ["you", 13.56], ["can", 13.66], ["try.", 13.84]]},
    {"id": "t3", "from": 15.87, "to": 19.81, "words": [["Type", 15.87], ["a", 16.21], ["differential", 16.32], ["equation,", 16.82], ["and", 17.71], ["watch", 17.84], ["its", 18.11], ["solutions", 18.24], ["flow.", 18.89]]},
    {"id": "t4", "from": 22.14, "to": 26.36, "words": [["In", 22.14], ["these", 22.34], ["lessons", 22.59], ["the", 23.07], ["pictures", 23.16], ["move,", 23.64], ["and", 24.36], ["the", 24.46], ["idea", 24.61], ["becomes", 24.96], ["clear.", 25.41]]},
    {"id": "t5", "from": 28.19, "to": 31.89, "words": [["This", 28.19], ["small", 28.54], ["network", 28.91], ["finds", 29.44], ["its", 29.71], ["way", 29.84], ["back", 30.04], ["to", 30.44], ["what", 30.54], ["it", 30.66], ["remembers.", 30.74]]},
    {"id": "t6", "from": 33.49, "to": 42.09, "words": [["These", 33.49], ["three", 33.81], ["are", 34.04], ["for", 34.14], ["texts.", 34.27], ["Tag", 35.66], ["research", 36.04], ["papers,", 36.49], ["tag", 37.34], ["Hasidic", 37.59], ["stories,", 37.97], ["and", 38.81], ["see", 38.97], ["the", 39.14], ["exact", 39.29], ["sentence", 39.81], ["behind", 40.29], ["every", 40.79], ["score.", 41.16]]},
    {"id": "t7", "from": 43.72, "to": 46.59, "words": [["Choose", 43.72], ["a", 44.02], ["point,", 44.14], ["and", 44.81], ["its", 44.91], ["neighborhood", 45.09], ["lights", 45.56], ["up.", 45.84]]},
    {"id": "t8", "from": 48.62, "to": 51.98, "words": [["Res-Quill", 48.62], ["checks", 49.24], ["your", 49.49], ["t-test", 49.62], ["before", 50.29], ["anyone", 50.59], ["else", 50.87], ["does.", 51.14]]},
    {"id": "t9", "from": 53.69, "to": 57.76, "words": [["With", 53.69], ["PrimingToolbox,", 53.94], ["you", 55.27], ["run", 55.41], ["a", 55.56], ["real", 55.69], ["psychology", 56.04], ["experiment.", 56.62]]},
    {"id": "t10", "from": 59.77, "to": 64.44, "words": [["Here", 59.77], ["are", 60.04], ["Shir's", 60.22], ["publications,", 60.56], ["small", 61.74], ["demos,", 62.06], ["and", 62.66], ["math", 62.79], ["games", 63.09], ["for", 63.41], ["kids.", 63.54]]},
    {"id": "t11", "from": 65.94, "to": 70.58, "words": [["And", 65.94], ["this", 66.17], ["is", 66.49], ["my", 66.64], ["corner.", 66.81], ["Talk", 68.17], ["with", 68.47], ["me,", 68.61], ["or", 69.06], ["read", 69.19], ["a", 69.36], ["book", 69.44], ["with", 69.67], ["me.", 69.84]]},
    {"id": "t12", "from": 72.29, "to": 76.96, "words": [["It", 72.29], ["all", 72.49], ["opens", 72.84], ["in", 73.22], ["your", 73.29], ["browser.", 73.42], ["So,", 74.89], ["where", 75.47], ["do", 75.59], ["you", 75.69], ["want", 75.77], ["to", 75.92], ["start?", 76.02]]}
  ]/*END*/;
  const LENGTH = /*LENGTH*/79.97/*END*/;

  const HERE = document.currentScript.src.replace(/tour\.js.*$/, '');
  const FILM = HERE + 'danit_tour.webm';
  const SEEN = 'landing_tour_seen';
  const NARROW = 1000, LOW = 540;

  const card = name => '.project-card[data-danit="card-' + name + '"]';
  const PLACES = {
    danit:        ['Danit, an AI guide', '#c4b5fd', '.profile-text .headline'],
    profile:      ['Shir Sivroni, PhD', '#c4b5fd', '.profile-inner'],
    ode:          ['Differential Equations', '#4aa8ff', card('ode')],
    first:        ['First-Order ODE', '#b98cff', card('first-order')],
    hopfield:     ['Hopfield Neural Networks', '#2fd4c4', card('hopfield')],
    diversity:    ['DIVERSITY Tagger', '#ff6fae', card('diversity')],
    hasidic:      ['Hasidic Stories Tagger', '#ff9b4a', card('hasidic')],
    meta:         ['Meta-Tagging Platform', '#ffc53d', card('meta-tagging')],
    uphill:       ['Uphill Topology Explorer', '#8fa2ff', card('uphill')],
    resquill:     ['Res-Quill', '#35d6e6', card('res-quill')],
    priming:      ['PrimingToolbox', '#ea5cd5', card('priming')],
    publications: ['Scientific Publications', '#61a3ed', card('publications')],
    demos:        ['Small Demos', '#39d461', card('demos')],
    kids:         ['Kids Math Games', '#ffb020', card('kids')],
    avatar:       ['Talk with Danit', '#c4b5fd', card('avatar')],
    books:        ['Books with Danit', '#ff7ad1', card('books')],
    texts:        ['Three tools for texts', '#ff6fae', card('diversity')],
    all:          ['Where do you want to start?', '#c4b5fd', '.profile-text .headline']
  };
  const CARDS = ['ode', 'first', 'hopfield', 'diversity', 'hasidic', 'meta', 'uphill', 'resquill', 'priming', 'publications', 'demos', 'kids', 'avatar', 'books'];

  const element = q => document.querySelector(q);
  const mix = (a, b, p) => a + (b - a) * p;
  const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const part = (t, from, to) => Math.max(0, Math.min(1, (t - from) / (to - from)));
  const middle = r => [r.x + r.w / 2, r.y + r.h / 2];
  const beat = t => .68 + .32 * Math.cos(t * 2 * Math.PI / .95);

  let running = null, shown = false;

  function make(kind, name, where) {
    const e = document.createElement(kind);
    if (name) e.className = name;
    if (where) where.appendChild(e);
    return e;
  }

  /* ------------------------------------------------------------------ the tour itself */

  function start() {
    if (running || !SAY.length) return;
    shown = true;

    const page = element('.page'), before = { x: window.scrollX, y: window.scrollY, focus: document.activeElement };
    const asleep = [page, element('.footer')].filter(Boolean);
    const root = make('div', 'intro', document.body);
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Danit shows this page');
    root.tabIndex = -1;

    const dim = make('div', 'intro-dim', root), hole = make('div', 'intro-hole', root);
    const glows = {};
    Object.keys(PLACES).forEach(k => { glows[k] = make('div', 'intro-glow', root); glows[k].style.color = PLACES[k][1]; });
    const wins = make('div', 'intro-wins', root);
    const side = make('div', 'intro-side', root), figure = make('div', 'intro-figure', side), film = make('video', '', figure);
    const loud = make('button', 'intro-loud', side), name = make('div', 'intro-name', side), text = make('div', 'intro-say', side);
    const line = make('div', 'intro-line', root), skip = make('button', 'intro-skip', root);
    const pointer = make('div', 'intro-pointer', root), ripple = make('div', 'intro-ripple', root);
    pointer.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 1 L4 17 L9 13 L14 21 L17 19 L12 11 L18 11 Z"/></svg>';
    loud.type = skip.type = 'button';
    loud.textContent = 'Click to hear Danit';
    loud.hidden = true;
    skip.textContent = 'Skip';
    film.playsInline = true;
    film.preload = 'auto';
    film.setAttribute('aria-label', 'Danit, an AI guide');

    const I = running = { root, film, side, clips: [], at: [innerWidth * .4, innerHeight * .7], raf: 0, time: 0 };
    let W, H, column, area, more = 0;                        // more: the height of the button for her voice, while it is there

    function measure() {
      W = innerWidth; H = innerHeight;
      column = Math.max(250, Math.min(380, W * .19));
      const wide = Math.min(W - column - 48, (H - 36) * 1.6), high = wide / 1.6;     // the films are 1280 x 800
      area = { x: 18 + (W - column - 48 - wide) / 2, y: (H - high) / 2, w: wide, h: high };
      for (const width of [1160, 1240, 1320, 1400, 1480, 1560, 1660, 1780, 1900]) {     // as large as possible, with all the cards in the window
        const scale = (W - column - 24) / width;
        page.style.setProperty('--intro-width', width + 'px');
        page.style.setProperty('--intro-scale', scale.toFixed(4));
        page.style.setProperty('--intro-height', Math.ceil(H / scale) + 'px');
        if (CARDS.every(k => { const e = element(PLACES[k][2]); return !e || e.getBoundingClientRect().bottom < H - 20; })) break;
      }
      side.style.width = column + 'px';
      side.style.fontSize = (column * .069).toFixed(1) + 'px';
      I.clips.forEach(w => Object.assign(w.box.style, { width: area.w + 'px', height: area.h + 'px' }));
    }

    /* ---- the pages that open: short films of the real ones ---- */
    function clip(file, start) {                             // start: the second of the film that is shown first
      const w = { box: make('div', 'intro-win', wins), begun: -1, start: start || 0 };
      w.film = make('video', '', w.box);
      w.film.muted = w.film.playsInline = true;
      w.film.preload = 'none';
      w.film.tabIndex = -1;
      w.film.src = HERE + file;
      I.clips.push(w);
      return w;
    }
    const load = w => { if (w.film.preload !== 'auto') { w.film.preload = 'auto'; w.film.load(); } };

    /* ---- where things are ---- */
    function where(key) {
      const e = element(PLACES[key][2]);
      if (!e) return { x: W * .3, y: H * .4, w: 10, h: 10 };
      const r = e.getBoundingClientRect(), more = /profile|danit|all/.test(key) ? 9 : 0;
      return { x: r.left - more, y: r.top - more, w: r.width + 2 * more, h: r.height + 2 * more };
    }

    /* ---- the plan: what happens at which word ---- */
    const acts = [], spots = [], lights = [], names = [];
    const said = id => SAY.find(x => x.id === id);
    const at = (id, word, n) => {
      const same = said(id).words.filter(w => w[0].toLowerCase().replace(/[^a-z0-9]/g, '') === word);
      return (same[n || 0] || same[0] || [0, said(id).from])[1];
    };
    const every = SAY.map(x => x.id);
    const next = id => { const n = said(every[every.indexOf(id) + 1]); return n ? n.from : LENGTH; };
    const once = (from, run) => acts.push({ from, run });
    const during = (from, to, draw) => acts.push({ from, to: Math.max(to, from + .02), draw });
    function spot(from, key) { spots.push({ from, key }); names.push({ from, key }); }
    function light(from, to, key) { lights.push({ from, to, key }); }
    function go(from, to, place) {
      let begin = null;
      during(from, to, p => {
        const goal = place();
        begin = begin || I.at.slice();
        I.at = [mix(begin[0], goal[0], ease(p)), mix(begin[1], goal[1], ease(p))];
      });
    }
    function click(from) {
      during(from, from + .45, p => {
        ripple.style.transform = 'translate(' + I.at[0] + 'px,' + I.at[1] + 'px) scale(' + mix(.25, 1.5, p) + ')';
        ripple.style.opacity = p < 1 ? 1 - p : 0;
        pointer.style.setProperty('--press', p < .4 ? .84 : 1);
      });
    }
    const put = (w, p) => {
      w.box.style.transform = 'translate(' + mix(w.from.x, area.x, p) + 'px,' + mix(w.from.y, area.y, p) + 'px) scale(' + mix(w.from.w / area.w, 1, p) + ')';
      w.box.style.opacity = Math.min(1, p * 3);
    };
    let level = 2;
    const hide = w => { w.box.style.visibility = 'hidden'; w.begun = -1; w.film.pause(); if (!I.clips.some(x => x.begun >= 0)) pointer.classList.remove('intro-away'); };
    function open(w, key, from, to, covered) {               // the film grows out of its card, and goes back into it, or the next one covers it
      once(from, () => {
        w.box.style.color = PLACES[key][1];
        w.box.style.zIndex = level++;
        w.from = where(key);
        w.box.style.visibility = 'visible';
        w.begun = I.now;
        pointer.classList.add('intro-away');
        if (!window.__introClock) { try { w.film.currentTime = w.start; } catch (e) { } w.film.play().catch(() => { }); }
      });
      during(from, from + .5, p => put(w, ease(p)));
      if (covered) once(to, () => hide(w));
      else during(to, to + .35, p => { put(w, 1 - ease(p)); if (p === 1) hide(w); });
    }
    /** She speaks of a card from a, opens it and is out again at the end z. */
    function visit(w, key, a, z) {
      spot(a - .1, key);
      go(a - .1, a + .4, () => middle(where(key)));
      click(a + .45);
      open(w, key, a + .52, z - .4);
    }

    /** Several cards in one sentence: a film for each, at its own word a, the next one over the last; the end is z. */
    function chain(list, z) {
      list.forEach(([w, key, a], i) => {
        const after = list[i + 1], last = spots[spots.length - 1];
        if (!last || last.key !== key) spot(a - .1, key);    // it may stand in the light since the sentence began
        if (!i) { go(a - .6, a - .12, () => middle(where(key))); click(a - .1); }
        open(w, key, a, after ? after[2] + .55 : z - .4, !!after);
      });
    }

    document.body.classList.add('intro-on');
    const C = {};
    ['ode', 'first', 'hopfield', 'diversity', 'hasidic', 'meta', 'uphill', 'resquill', 'priming', 'publications', 'demos', 'kids', 'avatar', 'books'].forEach(k => { C[k] = clip(k + '.mp4', { diversity: .3, hasidic: .4, publications: .5, demos: .3 }[k]); });   // those four are seen for a moment only
    measure();

    const fly = at('t1', 'let') - .15;                       // from the middle of the window to her corner
    names.push({ from: 0, key: 'danit' }, { from: at('t1', 'welcome') - .1, key: 'profile' });
    CARDS.forEach((k, i) => light(fly + .45 + i * .09, fly + 1.25 + i * .09, k));
    CARDS.forEach((k, i) => once(.6 + i * 1.1, () => load(C[k])));          // one after the other, each long before it is shown

    /* 2. who made all this */
    {
      const a = said('t2').from, turn = at('t2', 'shir') + .5;
      spot(a - .2, 'profile');
      CARDS.forEach((k, i) => light(turn + i * .1, turn + .95 + i * .1, k));
    }
    /* 3, 4, 5. equations, lessons, a network */
    visit(C.ode, 'ode', said('t3').from, next('t3'));
    visit(C.first, 'first', said('t4').from, next('t4'));
    visit(C.hopfield, 'hopfield', said('t5').from, next('t5'));
    /* 6. three tools for texts */
    {
      const a = said('t6').from, one = at('t6', 'tag', 0), two = at('t6', 'tag', 1), three = at('t6', 'see') - .15;
      spot(a - .1, 'texts');
      ['diversity', 'hasidic', 'meta'].forEach((k, i) => light(a + i * .22, one + (i ? .1 : .6), k));
      chain([[C.diversity, 'diversity', one], [C.hasidic, 'hasidic', two], [C.meta, 'meta', three]], next('t6'));
    }
    /* 7, 8, 9. a topology, a t-test, an experiment */
    visit(C.uphill, 'uphill', said('t7').from, next('t7'));
    visit(C.resquill, 'resquill', said('t8').from, next('t8'));
    visit(C.priming, 'priming', said('t9').from, next('t9'));
    /* 10. three more, quickly */
    {
      spot(said('t10').from - .1, 'publications');
      const one = at('t10', 'publications') - .35, two = at('t10', 'small') - .1, three = at('t10', 'math') - .1;
      chain([[C.publications, 'publications', one], [C.demos, 'demos', two], [C.kids, 'kids', three]], next('t10'));
    }
    /* 11. her own corner */
    {
      const a = said('t11').from, talk = at('t11', 'talk') - .2, read = at('t11', 'read') - .3;
      spot(a - .1, 'avatar');
      light(a + .15, talk, 'books');
      chain([[C.avatar, 'avatar', talk], [C.books, 'books', read]], next('t11'));
    }
    /* 12. all of them, and the choice is the visitor's */
    {
      const a = said('t12').from, ask = at('t12', 'where') - .1;
      spot(a - .15, 'all');
      CARDS.forEach((k, i) => light(a + .1 + i * .1, a + 1 + i * .1, k));
      CARDS.forEach(k => light(ask, LENGTH + 1, k));
      during(ask - .3, ask, p => { pointer.style.opacity = 1 - p; });
      once(LENGTH - .15, () => stop());
    }
    acts.sort((a, b) => a.from - b.from);

    /* ---- one picture ---- */
    let caption = null;
    function draw(t) {
      I.now = t;
      acts.forEach(a => {
        if (a.over || t < a.from) return;
        if (a.run) { a.over = true; a.run(); return; }
        const p = part(t, a.from, a.to);
        a.draw(p);
        if (p === 1) a.over = true;
      });
      if (running !== I) return;

      // her place: large in the middle, then in the upper right corner; she never stands quite still
      const big = 1 - ease(part(t, fly, fly + .95)), high = column * 1.44 + more;
      const S = Math.min(1.8, (H - 30) / high), s = mix(1, S, big);
      const left = big * (W - 10 - (W / 2 + column * S / 2)), down = big * ((H - high * S) / 2 - 6);
      side.style.transform = 'translate(' + -left + 'px,' + down + 'px) scale(' + s + ')';
      figure.style.transform = 'translateY(' + (Math.sin(t * 1.7) * column * .014) + 'px) rotate(' + (Math.sin(t * 1.1) * .45) + 'deg)';
      side.style.opacity = part(t, 0, .4);

      // the card that is being explained stands in the light
      let i = -1;
      while (i + 1 < spots.length && spots[i + 1].from <= t) i++;
      dim.style.opacity = i < 0 ? mix(.3, .92, big) * part(t, 0, .4) : 0;
      if (i >= 0) {
        const now = where(spots[i].key), old = i ? where(spots[i - 1].key) : { x: 0, y: 0, w: W, h: H }, p = ease(part(t, spots[i].from, spots[i].from + .45));
        const last = spots[i].key === 'all' ? 1 - part(t, spots[i].from, spots[i].from + .5) : 1;
        Object.assign(hole.style, { transform: 'translate(' + mix(old.x, now.x, p) + 'px,' + mix(old.y, now.y, p) + 'px)', width: mix(old.w, now.w, p) + 'px', height: mix(old.h, now.h, p) + 'px', opacity: last });
      }
      Object.keys(glows).forEach(k => {
        let o = 0;
        lights.forEach(l => { if (l.key === k && t >= l.from && t < l.to) o = Math.max(o, Math.min(part(t, l.from, l.from + .25), 1 - part(t, l.to - .3, l.to)) * beat(t - l.from)); });
        if (i >= 0 && spots[i].key === k && k !== 'all') o = Math.max(o, part(t, spots[i].from + .1, spots[i].from + .4) * beat(t - spots[i].from));
        const g = glows[k];
        if (o) { const r = where(k); Object.assign(g.style, { transform: 'translate(' + r.x + 'px,' + r.y + 'px)', width: r.w + 'px', height: r.h + 'px' }); }
        g.style.opacity = o;
      });

      // her words, one after the other
      let n = SAY.findIndex((x, j) => t < (SAY[j + 1] ? SAY[j + 1].from - .25 : 1e9));
      if (n < 0) n = SAY.length - 1;
      if (caption !== n) {
        caption = n;
        text.textContent = '';
        SAY[n].words.forEach(w => { const e = make('span', '', text); e.textContent = w[0]; text.append(' '); });
      }
      [].forEach.call(text.children, (e, j) => e.classList.toggle('said', SAY[n].words[j][1] <= t + .04));
      let k = names[0];
      names.forEach(x => { if (x.from <= t) k = x; });
      if (name.textContent !== PLACES[k.key][0]) name.textContent = PLACES[k.key][0];
      name.style.color = PLACES[k.key][1];

      pointer.style.transform = 'translate(' + I.at[0] + 'px,' + I.at[1] + 'px) scale(var(--press, 1))';
      if (t < said('t3').from - .6) pointer.style.opacity = 0; else if (t < at('t12', 'where') - .4) pointer.style.opacity = part(t, said('t3').from - .6, said('t3').from - .2);
      line.style.transform = 'scaleX(' + part(t, 0, LENGTH) + ')';
      if (window.__introClock) I.clips.forEach(w => { if (w.begun >= 0 && w.film.readyState) w.film.currentTime = Math.min(w.film.duration - .04, w.start + t - w.begun); });
      I.time = t;
    }

    /* ---- the clock: her film, smoothed between its pictures ---- */
    let zero = null, alone = null;
    function clock(now) {
      if (window.__introClock) return window.__introClock();
      if (alone !== null) return (now - alone) / 1000;       // her film did not come: the page goes on without her
      const v = film.currentTime;
      if (film.paused || film.readyState < 3 || zero === null) { zero = now - v * 1000; return Math.max(I.time, v); }
      const guess = (now - zero) / 1000, off = v - guess;
      zero = Math.abs(off) > .3 ? now - v * 1000 : zero - off * 60;
      return Math.max(I.time, (now - zero) / 1000);
    }
    function frame(now) {
      if (running !== I) return;
      draw(clock(now));
      if (running === I) I.raf = requestAnimationFrame(frame);
    }

    function hush() {                                        // most browsers let a page speak only after a click
      film.muted = true;
      loud.hidden = false;
      more = loud.offsetHeight + 8;
      return film.play();
    }
    loud.addEventListener('click', e => {
      e.stopPropagation();
      film.muted = false;
      loud.hidden = true;
      more = 0;
      if (I.time < said('t2').from + .5) {                   // hardly anything has happened yet: she begins again
        film.currentTime = 0; I.time = 0; zero = null; caption = null;
        acts.forEach(a => { a.over = false; });
      }
      film.play().catch(() => { });
    });
    figure.addEventListener('click', e => { e.stopPropagation(); if (!loud.hidden) loud.click(); });
    skip.addEventListener('click', e => { e.stopPropagation(); stop(); });
    root.addEventListener('click', e => {                    // a click into the page: the visitor has chosen
      const open = I.clips.some(w => w.box.contains(e.target)), now = spots.filter(x => x.from <= I.time).pop();
      let under = open && now && element(PLACES[now.key][2]);
      if (!open) {                                           // looked up while the page still stands as it was seen
        root.style.pointerEvents = 'none';
        asleep.forEach(x => { x.inert = false; });
        under = document.elementFromPoint(e.clientX, e.clientY);
      }
      const wanted = under && under.closest('.project-card, .credentials a[href]');
      if (!wanted && !loud.hidden) {                         // the browser waited for a click: this is it
        root.style.pointerEvents = '';
        asleep.forEach(x => { x.inert = true; });
        return loud.click();
      }
      stop();
      if (wanted) wanted.click();
    });
    const keys = e => {
      if (e.key === 'Escape') { e.preventDefault(); stop(); }
      else if (!loud.hidden && e.target !== loud && e.target !== skip && !/^(Tab|Shift|Control|Alt|AltGraph|Meta|CapsLock)$/.test(e.key)) loud.click();
    };
    let rolled = 0;
    const wheel = e => { e.preventDefault(); rolled += Math.abs(e.deltaY); if (rolled > 350) stop(); };     // the page stays at its top
    const away = () => { if (document.hidden) film.pause(); else if (!film.ended) film.play().catch(() => { }); };
    document.addEventListener('keydown', keys, true);
    document.addEventListener('visibilitychange', away);
    root.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('resize', measure);

    I.end = () => {
      cancelAnimationFrame(I.raf);
      document.removeEventListener('keydown', keys, true);
      document.removeEventListener('visibilitychange', away);
      window.removeEventListener('resize', measure);
      [film].concat(I.clips.map(w => w.film)).forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
      root.remove();
      asleep.forEach(e => { e.inert = false; });
      document.body.classList.add('intro-over');             // at once, not in the moment that the cards take for a change
      document.body.classList.remove('intro-on');
      ['--intro-width', '--intro-scale', '--intro-height'].forEach(p => page.style.removeProperty(p));
      if (!page.getAttribute('style')) page.removeAttribute('style');
      void page.offsetHeight;
      document.body.classList.remove('intro-over');
      window.scrollTo(before.x, before.y);
      if (before.focus && before.focus !== document.body && before.focus.focus) before.focus.focus({ preventScroll: true });
    };

    asleep.forEach(e => { e.inert = true; });
    window.scrollTo(0, 0);
    root.focus({ preventScroll: true });
    draw(0);

    film.addEventListener('loadeddata', () => {              // Safari does not know the transparency: there she stands in a frame
      try {
        const c = document.createElement('canvas');
        c.width = c.height = 8;
        const g = c.getContext('2d', { willReadFrequently: true });
        g.drawImage(film, 0, 0, 40, 40, 0, 0, 8, 8);
        if (g.getImageData(0, 0, 1, 1).data[3] > 250) figure.classList.add('boxed');
      } catch (e) { }
    });
    film.addEventListener('error', () => { if (running === I && alone === null) { figure.hidden = true; loud.hidden = true; more = 0; alone = performance.now() - I.time * 1000; } });
    film.src = FILM;
    if (window.__introClock) { film.muted = true; film.pause(); }
    else film.play().catch(() => hush().catch(() => { }));
    I.raf = requestAnimationFrame(frame);
    I.draw = draw;
    I.plan = { acts, spots, lights };
  }

  function stop() {
    const I = running;
    if (!I) return;
    running = null;
    I.end();
    seen();
    const again = element('#replay-intro');
    if (again) {
      again.classList.remove('intro-blink');
      void again.offsetWidth;
      again.classList.add('intro-blink');
    }
  }

  /* ------------------------------------------------------------------ when it begins by itself */

  function seen(ask) {
    try {
      if (ask) return sessionStorage.getItem(SEEN) === '1';
      sessionStorage.setItem(SEEN, '1');
    } catch (e) { return !!ask; }
  }

  let begun = false;
  const begin = e => { if (e.isTrusted) begun = true; };
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(k => document.addEventListener(k, begin, { capture: true, passive: true }));

  function may() {
    const words = new URLSearchParams(location.search), asked = words.get('intro') === '1';
    if (![...words.keys()].every(w => /^(intro|owner|utm_\w+|gclid|gbraid|wbraid|gad_\w+|fbclid|msclkid)$/.test(w))) return false;
    if (innerWidth < NARROW || innerHeight < LOW) return false;
    if (asked) return true;
    return words.get('intro') === null && !begun && !seen(true) && !location.hash && !document.hidden && window === window.top && !navigator.webdriver &&
      !/bot|crawl|spider|slurp|lighthouse|inspection|headless/i.test(navigator.userAgent) && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  window.addEventListener('load', () => {
    const again = element('#replay-intro');
    if (again) again.addEventListener('click', start);
    const come = () => setTimeout(() => { if (may()) start(); }, 700);
    come();
    if (document.hidden) document.addEventListener('visibilitychange', come, { once: true });
  });

  window.LandingTour = { start, stop, isRunning: () => !!running, hasRun: () => shown, _state: () => running };
})();
