/* Sayat Nova website concept. No framework, no build step.
   Edit the facts in the CONFIG and MENU blocks below. */
(function () {
  'use strict';

  /* ================= FACTS: edit here ================= */

  var CONFIG = {
    // Reservations. The restaurant's Tock page, as linked from its current site.
    tockBase: 'https://www.exploretock.com/sayatnova',
    // Tock takes parties of 1 to this number online.
    maxOnlineParty: 11,
    // Open days. 0 is Sunday. Each entry is [open hour, open minute, close hour, close minute].
    hours: {
      0: [16, 0, 21, 0],
      3: [16, 0, 21, 0],
      4: [16, 0, 21, 0],
      5: [16, 0, 21, 0],
      6: [16, 0, 21, 0]
    },
    // Reservation times offered in the picker: first, last, step in minutes.
    firstSlot: 16 * 60,
    lastSlot: 20 * 60 + 45,
    slotStep: 15,
    defaultSlot: 18 * 60 + 30,
    timeZone: 'America/Chicago'
  };

  /* Menu. Source: the dinner menu PDF on sayatnovachicago.com, read December 1, 2026.
     v = vegetarian, s = can be prepared spicy, r = raw or undercooked notice. */
  var MENU = [
    {
      id: 'chilled', title: 'Chilled mezza', note: 'Served with pita', items: [
        { n: 'Hummus', p: '9', d: 'Chickpea, tahini, olive oil, parsley', v: 1 },
        { n: 'Baba gannouj', p: '9', d: 'Smoked eggplant, tahini, lemon juice, olive oil, parsley', v: 1 },
        { n: 'Labneh', p: '9', d: 'Strained yogurt dip, fresh mint, olive oil', v: 1 },
        { n: 'Raw kibbee', p: '20', d: 'Steak tartare, cracked wheat, onions, tomatoes, parsley, olive oil', s: 1, r: 1 },
        { n: 'Olives & cheese', p: '9', d: 'Assorted olives, Armenian string cheese', v: 1 },
        { n: 'Yalanchi sarma', p: '10', d: '3 stuffed grape leaves, rice, white raisins, almonds, tomatoes, olive oil, lemon', v: 1 },
        { n: 'Vegetarian eggplant', p: '10', d: 'Sautéed with peppers, onions', v: 1 },
        { n: 'Armenian spinach', p: '9', d: 'Sautéed, onions, chilled, lemon wedge', v: 1 },
        { n: 'Tourshee', p: '9', d: 'Assorted pickled vegetables', v: 1 },
        { n: 'Taboule', p: '9', d: 'Tomato, onion, parsley, mint, bulgur, lemon', v: 1 },
        { n: 'Jajic', p: '9', d: 'Crisp cucumbers, garlic yogurt, mint', v: 1 },
        { n: 'Red cabbage', p: '8', d: 'Pickled in lemon vinaigrette', v: 1 },
        { n: 'House salad', p: '8', d: 'Greens, red cabbage, house vinaigrette', v: 1 }
      ]
    },
    {
      id: 'hot', title: 'Hot mezza', items: [
        { n: 'Cheese boereg', p: '11', d: '2 philo triangles, cheese, green onion', v: 1 },
        { n: 'Spinach boereg', p: '11', d: '2 philo triangles, cheese, spinach', v: 1 },
        { n: 'Red lentil soup', p: '7', d: 'Red lentils, onions, carrots, celery' },
        { n: 'Lamajoun', p: '15', d: 'Flatbread with ground beef, onions, peppers, spices' },
        { n: 'Plaki', p: '9', d: 'White beans and onions simmered in tomato and olive oil broth', v: 1 },
        { n: 'Sarma', p: '10', d: '3 stuffed grape leaves, lamb, vegetables, garlic sauce' },
        { n: 'Stuffed eggplant', p: '10', d: 'Lamb, spices, vegetables, simmered in tomato broth' },
        { n: 'Falafel', p: '9', d: 'Chickpea flour, red cabbage, tahini', v: 1 },
        { n: 'Fries', p: '7', d: 'Thin cut, sea salt' }
      ]
    },
    {
      id: 'sampler', title: 'Mezza sampler', note: 'Choose 3 for 18',
      picks: ['Hummus', 'Baba gannouj', 'Labneh', 'Armenian spinach', 'Plaki', 'Taboule', 'Jajic', 'Sarma', 'Yalanchi sarma', 'Red cabbage', 'Tourshee']
    },
    {
      id: 'originals', title: 'The originals', note: 'Served with rice pilaf. Sub any side +3', items: [
        { n: 'Beef kebab', p: '26', d: 'Cubed beef filet, spices, herbs', r: 1 },
        { n: 'Shish kebab', p: '30', d: 'Cubed lamb, spices, herbs', r: 1 },
        { n: 'Chicken kebab', p: '22', d: 'Cubed breast, spices, herbs', r: 1 },
        { n: 'Lulla kebab', p: '25', d: 'Lamb and beef mix, or chicken', r: 1 },
        { n: 'Shrimp kebab', p: '28', d: 'Jumbo shrimp, garlic, herbs', r: 1 },
        { n: 'Kebab combo', p: '28', d: '3 pieces of beef, 3 pieces of chicken, 1 piece of lulla', r: 1 }
      ]
    },
    {
      id: 'specialties', title: 'Specialties', items: [
        { n: 'Kufta', p: '26', d: 'Diced lamb meatball, hot yogurt mint soup' },
        { n: 'Armenian combo', p: '26', d: 'Choice of sarma, choice of boereg, kufta, eggplant' },
        { n: 'Sautéed lamb', p: '30', d: 'Bite-sized pieces, peppers, onions, tomatoes. Served with rice pilaf', s: 1 },
        { n: 'Sautéed chicken', p: '25', d: 'Bite-sized pieces, peppers, onions. Served with rice pilaf', s: 1 },
        { n: 'Sautéed shrimp', p: '28', d: 'Jumbo shrimp, peppers, onions, garlic. Served with rice pilaf', s: 1 },
        { n: 'Trout + herbs', p: '30', d: 'Whole trout, stuffed, lemon juice, olive oil. Served with rice pilaf' },
        { n: 'Lamb chops', p: '55', d: 'Colorado grass fed. Served with rice pilaf', r: 1 }
      ]
    },
    {
      id: 'meat', title: 'Just the meat', note: 'By the piece', meat: [
        { n: 'Beef kebab', r: 1, sizes: [['3 piece', '14'], ['6 piece', '24'], ['12 piece', '45']] },
        { n: 'Shish kebab', r: 1, sizes: [['3 piece', '15'], ['6 piece', '27'], ['12 piece', '48']] },
        { n: 'Chicken kebab', r: 1, sizes: [['3 piece', '10'], ['6 piece', '20'], ['12 piece', '36']] },
        { n: 'Shrimp kebab', r: 1, sizes: [['3 piece', '14'], ['6 piece', '25'], ['12 piece', '47']] },
        { n: 'Lulla kebab', r: 1, sizes: [['2 piece', '14'], ['4 piece', '27'], ['8 piece', '47']] },
        { n: 'Chicken lulla', r: 1, sizes: [['2 piece', '13'], ['4 piece', '25'], ['8 piece', '46']] },
        { n: 'Sharwarma', r: 1, sizes: [['4 oz', '14'], ['8 oz', '24']] },
        { n: 'Lamb chops', r: 1, sizes: [['2 piece', '35'], ['4 piece', '68'], ['8 piece', '130']] }
      ]
    },
    {
      id: 'sides', title: 'Something on the side', compact: true, items: [
        { n: 'Hummus', p: '5' }, { n: 'Baba gannouj', p: '5' }, { n: 'Labneh', p: '5' },
        { n: 'Fries', p: '5' }, { n: 'Taboule', p: '5' }, { n: 'Plaki', p: '5' },
        { n: 'Red cabbage', p: '5' }, { n: 'Tourshee', p: '5' }, { n: 'Jajic', p: '5' },
        { n: 'Cheese boereg', p: '6' }, { n: 'Spinach boereg', p: '6' }, { n: 'Sarma (2)', p: '7' },
        { n: 'Yalanchi sarma (2)', p: '7' }, { n: 'Veggie skewer', p: '6' }, { n: 'Rice pilaf', p: '5' }
      ]
    },
    {
      id: 'sweet', title: 'Something sweet', items: [
        { n: 'Paklava', p: '6', d: 'Philo pastry, walnut filling' },
        { n: 'Mahalabeya', p: '7', d: 'Milk custard pudding, light syrup, walnut topped' },
        { n: 'Knafi', p: '8', d: 'Shredded philo, creamy custard filling' }
      ]
    },
    {
      id: 'cocktails', title: 'Custom cocktails', drink: true, items: [
        { n: 'Armeni-tini', p: '15', d: 'Armenia vodka, pomegranate liqueur, fresh citrus' },
        { n: 'Armenian Sazerac', p: '14', d: 'Hye-Land 12, demerara sugar, bitters, lemon twist' },
        { n: 'Armenian sangria', p: '14', d: 'Pomegranate wine, vodka, splash of soda, fresh fruit' },
        { n: 'Armenian kiss', p: '14', d: 'Armenian brandy, berry liquor, lemon, splash of Armenian sparkling' }
      ]
    },
    {
      id: 'red', title: 'Red wine', note: 'Prices as printed on the menu', drink: true, compact: true, items: [
        { n: 'Pomegranate wine, Armenia', p: '13 / 52' },
        { n: 'Armas Keerk, Armenia', p: '13 / 52' },
        { n: 'Massaya Classic, Lebanon', p: '13 / 52' },
        { n: 'Tushpa, Armenia', p: '15 / 58' },
        { n: 'Trinity Noir, Armenia', p: '14 / 56' },
        { n: 'Yacobian & Hobbs, Armenia', p: '70' },
        { n: 'Armas Karmahyut Reserve, Armenia', p: '67' }
      ]
    },
    {
      id: 'white', title: 'White, rosé, sparkling', note: 'Prices as printed on the menu', drink: true, compact: true, items: [
        { n: 'Trinity Eh, Armenia', p: '14 / 56' },
        { n: 'Massaya Classic, Lebanon', p: '13 / 52' },
        { n: 'Armas Keerk White, Armenia', p: '13 / 52' },
        { n: 'Trinity Rosé, Armenia', p: '13 / 52' },
        { n: 'Winter Village Sparkling, Armenia', p: '13 / 50' }
      ]
    },
    {
      id: 'beer', title: 'Beer', drink: true, compact: true, items: [
        { n: 'Erebuni lager', p: '10' },
        { n: 'Kotayk lager', p: '9' },
        { n: 'Almaza pilsner', p: '9' },
        { n: 'Daisy Cutter, 16 oz can', p: '9' },
        { n: 'Kilikia, lager or dark', p: '10' }
      ]
    },
    {
      id: 'coffee', title: 'Soda, coffee, tea', drink: true, items: [
        { n: 'Jones cane sugar soda', p: '4', d: 'Berry lemonade, orange cream, cola, lemon lime, ginger ale' },
        { n: 'Armenian coffee', p: '4', d: 'Dark, double roasted, grounds, sugar' },
        { n: 'Loose leaf teas', p: '4', d: 'Armenian mint, ginger peach, chamomile, mango black' }
      ]
    }
  ];

  /* ================= Helpers ================= */

  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // Current date and time in Chicago, whatever the visitor's own time zone is.
  function chicagoNow() {
    var now = new Date();
    try {
      var parts = {};
      new Intl.DateTimeFormat('en-US', {
        timeZone: CONFIG.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short'
      }).formatToParts(now).forEach(function (p) { parts[p.type] = p.value; });
      var dow = DAYS_SHORT.indexOf(parts.weekday);
      if (dow < 0) throw new Error('weekday');
      return { ymd: parts.year + '-' + parts.month + '-' + parts.day, dow: dow, mins: (parseInt(parts.hour, 10) % 24) * 60 + parseInt(parts.minute, 10) };
    } catch (e) {
      return { ymd: now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()), dow: now.getDay(), mins: now.getHours() * 60 + now.getMinutes() };
    }
  }

  function parseYmd(ymd) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || '');
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
    if (d.getUTCMonth() !== +m[2] - 1) return null;
    return d;
  }
  function toYmd(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function addDays(ymd, n) { var d = parseYmd(ymd); d.setUTCDate(d.getUTCDate() + n); return toYmd(d); }
  function dowOf(ymd) { return parseYmd(ymd).getUTCDay(); }
  function longDate(ymd) { var d = parseYmd(ymd); return DAYS[d.getUTCDay()] + ', ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate(); }
  function clock(mins) {
    var h = Math.floor(mins / 60), m = mins % 60, ap = h >= 12 ? 'PM' : 'AM', h12 = h % 12 || 12;
    return h12 + (m ? ':' + pad(m) : '') + ' ' + ap;
  }
  function isOpenDay(dow) { return !!CONFIG.hours[dow]; }
  function nextOpenDay(ymd, includeSame) {
    var d = ymd;
    if (!includeSame) d = addDays(d, 1);
    for (var i = 0; i < 8; i++) { if (isOpenDay(dowOf(d))) return d; d = addDays(d, 1); }
    return ymd;
  }

  /* ================= Open or closed ================= */

  function openStatus() {
    var now = chicagoNow();
    var h = CONFIG.hours[now.dow];
    if (h) {
      var open = h[0] * 60 + h[1], close = h[2] * 60 + h[3];
      if (now.mins >= open && now.mins < close) {
        return { state: 'open', long: 'Open now until ' + clock(close), short: 'Open until ' + clock(close) };
      }
      if (now.mins < open) {
        return { state: 'closed', long: 'Closed right now. Opens today at ' + clock(open), short: 'Opens ' + clock(open) + ' today' };
      }
    }
    var next = nextOpenDay(now.ymd, false);
    var nh = CONFIG.hours[dowOf(next)];
    var nopen = clock(nh[0] * 60 + nh[1]);
    var tomorrow = next === addDays(now.ymd, 1);
    return {
      state: 'closed',
      long: 'Closed right now. Opens ' + (tomorrow ? 'tomorrow' : DAYS[dowOf(next)]) + ' at ' + nopen,
      short: 'Opens ' + (tomorrow ? 'tomorrow' : DAYS_SHORT[dowOf(next)]) + ' ' + nopen
    };
  }

  function paintStatus() {
    var st = openStatus();
    $$('[data-open-status]').forEach(function (n) {
      n.textContent = n.getAttribute('data-open-status') === 'short' ? st.short : st.long;
      n.setAttribute('data-state', st.state);
    });
  }

  function paintHours() {
    var today = chicagoNow().dow;
    $$('[data-hours]').forEach(function (list) {
      list.textContent = '';
      [3, 4, 5, 6, 0, 1, 2].forEach(function (dow) {
        var li = el('li');
        var h = CONFIG.hours[dow];
        li.appendChild(el('span', null, DAYS[dow]));
        li.appendChild(el('span', null, h ? clock(h[0] * 60 + h[1]) + ' to ' + clock(h[2] * 60 + h[3]) : 'Closed'));
        if (dow === today) li.setAttribute('data-today', '');
        list.appendChild(li);
      });
    });
  }

  /* ================= Reservation planner ================= */

  var plan = { party: '2', date: '', time: CONFIG.defaultSlot };
  var planners = [];

  function tockUrl() {
    return CONFIG.tockBase + '/search?date=' + plan.date + '&size=' + plan.party +
      '&time=' + encodeURIComponent(pad(Math.floor(plan.time / 60)) + ':' + pad(plan.time % 60));
  }

  function initPlan() {
    var now = chicagoNow();
    var todayOk = isOpenDay(now.dow) && now.mins < CONFIG.lastSlot;
    plan.date = todayOk ? now.ymd : nextOpenDay(now.ymd, false);
    if (todayOk && now.mins > plan.time) {
      plan.time = Math.min(CONFIG.lastSlot, Math.ceil((now.mins + 15) / CONFIG.slotStep) * CONFIG.slotStep);
    }
  }

  function buildPlanner(root) {
    var p = {
      root: root,
      party: $('[data-f="party"]', root),
      date: $('[data-f="date"]', root),
      time: $('[data-f="time"]', root),
      go: $('[data-f="go"]', root),
      msg: $('[data-f="msg"]', root)
    };
    for (var i = 1; i <= CONFIG.maxOnlineParty; i++) {
      var o = el('option', null, i + (i === 1 ? ' guest' : ' guests'));
      o.value = String(i);
      p.party.appendChild(o);
    }
    var big = el('option', null, (CONFIG.maxOnlineParty + 1) + ' or more');
    big.value = 'large';
    p.party.appendChild(big);
    for (var t = CONFIG.firstSlot; t <= CONFIG.lastSlot; t += CONFIG.slotStep) {
      var ot = el('option', null, clock(t));
      ot.value = String(t);
      p.time.appendChild(ot);
    }
    p.date.min = chicagoNow().ymd;
    p.party.addEventListener('change', function () { plan.party = p.party.value; paintPlanners(); });
    p.date.addEventListener('change', function () { plan.date = p.date.value; paintPlanners(); });
    p.time.addEventListener('change', function () { plan.time = parseInt(p.time.value, 10); paintPlanners(); });
    p.go.addEventListener('click', function (e) {
      if (p.go.getAttribute('aria-disabled') === 'true') { e.preventDefault(); p.date.focus(); }
    });
    planners.push(p);
  }

  function paintPlanners() {
    var now = chicagoNow();
    var d = parseYmd(plan.date);
    var problem = null;
    if (!d) problem = { text: 'Pick a date to see tables.' };
    else if (plan.date < now.ymd) problem = { text: 'That date has passed. Pick today or later.', fix: nextOpenDay(now.ymd, true) };
    else if (!isOpenDay(d.getUTCDay())) problem = { text: 'Sayat Nova is closed on Mondays and Tuesdays.', fix: nextOpenDay(plan.date, false) };

    planners.forEach(function (p) {
      p.party.value = plan.party;
      if (p.date.value !== plan.date) p.date.value = plan.date;
      $$('option', p.time).forEach(function (o) {
        o.disabled = plan.date === now.ymd && parseInt(o.value, 10) < now.mins;
      });
      p.time.value = String(plan.time);
      p.msg.textContent = '';
      p.msg.removeAttribute('data-tone');
      p.go.removeAttribute('aria-disabled');
      p.go.removeAttribute('data-large');

      if (problem) {
        p.msg.setAttribute('data-tone', 'warn');
        p.msg.appendChild(el('span', null, problem.text));
        if (problem.fix) {
          var b = el('button', null, 'Use ' + longDate(problem.fix));
          b.type = 'button';
          b.addEventListener('click', function () { plan.date = problem.fix; paintPlanners(); p.date.focus(); });
          p.msg.appendChild(b);
        }
        p.go.textContent = 'Find a table on Tock';
        p.go.setAttribute('aria-disabled', 'true');
        p.go.setAttribute('href', CONFIG.tockBase);
        p.go.setAttribute('target', '_blank');
        return;
      }
      if (plan.party === 'large') {
        p.msg.appendChild(el('span', null, 'Online booking stops at ' + CONFIG.maxOnlineParty + ' guests. Larger parties go to a request form.'));
        p.go.textContent = 'Ask about a large party';
        p.go.setAttribute('href', '#events');
        p.go.removeAttribute('target');
        p.go.setAttribute('data-large', '');
        return;
      }
      p.msg.appendChild(el('span', null, 'Table for ' + plan.party + ' on ' + longDate(plan.date) + ' at ' + clock(plan.time) + '.'));
      p.go.textContent = 'Find a table on Tock';
      p.go.setAttribute('href', tockUrl());
      p.go.setAttribute('target', '_blank');
    });
  }

  /* ================= Menu ================= */

  function tagEl(kind) {
    var map = { v: ['V', 'Vegetarian'], s: ['S', 'Can be prepared spicy'], r: ['*', 'Raw or undercooked notice applies'] };
    var t = el('span', 'tag tag--' + kind, map[kind][0]);
    t.title = map[kind][1];
    t.setAttribute('aria-label', map[kind][1]);
    return t;
  }

  function itemEl(it) {
    var li = el('li', 'menu-item');
    if (it.v) li.setAttribute('data-v', '');
    if (it.s) li.setAttribute('data-s', '');
    var row = el('div', 'row');
    var name = el('span', 'name', it.n);
    row.appendChild(name);
    ['v', 's', 'r'].forEach(function (k) { if (it[k]) { row.appendChild(document.createTextNode(' ')); row.appendChild(tagEl(k)); } });
    row.appendChild(el('span', 'dots'));
    row.appendChild(el('span', 'cost', it.p));
    li.appendChild(row);
    if (it.d) li.appendChild(el('p', 'desc', it.d));
    return li;
  }

  function buildMenu() {
    var root = $('#menu-root'), chips = $('#menu-chips');
    if (!root) return;
    MENU.forEach(function (sec) {
      var s = el('section', 'menu-sec');
      s.id = 'menu-' + sec.id;
      s.setAttribute('aria-labelledby', 'menu-h-' + sec.id);
      if (sec.items && !sec.drink && !sec.compact) s.setAttribute('data-filterable', '');
      var head = el('div', 'menu-sec-head');
      var h = el('h2', null, sec.title);
      h.id = 'menu-h-' + sec.id;
      h.tabIndex = -1;
      head.appendChild(h);
      if (sec.note) head.appendChild(el('p', null, sec.note));
      s.appendChild(head);

      if (sec.items) {
        var ul = el('ul', 'menu-items' + (sec.compact ? ' menu-items--compact' : ''));
        sec.items.forEach(function (it) { ul.appendChild(itemEl(it)); });
        s.appendChild(ul);
      }
      if (sec.picks) {
        var pl = el('ul', 'pick-list');
        sec.picks.forEach(function (n) { pl.appendChild(el('li', null, n)); });
        s.appendChild(pl);
      }
      if (sec.meat) {
        var ml = el('ul', 'meat');
        sec.meat.forEach(function (m) {
          var li = el('li');
          var nm = el('span', 'name', m.n);
          if (m.r) { nm.appendChild(document.createTextNode(' ')); nm.appendChild(tagEl('r')); }
          li.appendChild(nm);
          var dl = el('dl');
          m.sizes.forEach(function (sz) { dl.appendChild(el('dt', null, sz[0])); dl.appendChild(el('dd', null, sz[1])); });
          li.appendChild(dl);
          ml.appendChild(li);
        });
        s.appendChild(ml);
      }
      root.appendChild(s);

      var chip = el('button', 'chip', sec.title);
      chip.type = 'button';
      chip.addEventListener('click', function () {
        if (s.hidden) { $('#f-veg').checked = false; $('#f-spicy').checked = false; applyFilters(); }
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); }
      });
      chips.appendChild(chip);
    });
    var empty = el('p', 'menu-empty', 'No dishes are marked both vegetarian and spicy. Clear one filter to see more.');
    empty.id = 'menu-empty';
    empty.hidden = true;
    root.appendChild(empty);
    $('#f-veg').addEventListener('change', applyFilters);
    $('#f-spicy').addEventListener('change', applyFilters);
  }

  function applyFilters() {
    var veg = $('#f-veg').checked, spicy = $('#f-spicy').checked, on = veg || spicy, shown = 0;
    $$('.menu-sec').forEach(function (sec) {
      if (!sec.hasAttribute('data-filterable')) { sec.hidden = on; return; }
      var any = false;
      $$('.menu-item', sec).forEach(function (li) {
        var ok = (!veg || li.hasAttribute('data-v')) && (!spicy || li.hasAttribute('data-s'));
        li.hidden = !ok;
        if (ok) { any = true; shown++; }
      });
      sec.hidden = !any;
    });
    $('#menu-empty').hidden = !(on && shown === 0);
    var label = veg && spicy ? 'vegetarian dishes that can be made spicy' : veg ? 'vegetarian dishes' : 'dishes that can be made spicy';
    $('#filter-count').textContent = on ? 'Showing ' + shown + ' ' + label + '. Sides, drinks and by-the-piece meats are hidden while a filter is on.' : '';
  }

  /* ================= Demo inbox (localStorage, this browser only) ================= */

  var STORE_KEY = 'sayatnova.concept.inbox.v1';
  var memory = [];
  function loadInbox() {
    try { var raw = window.localStorage.getItem(STORE_KEY); if (raw) return JSON.parse(raw); } catch (e) { /* storage blocked */ }
    return memory.slice();
  }
  function saveInbox(list) {
    memory = list.slice();
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* keep in memory only */ }
  }
  function addEntry(kind, fields, sample) {
    var list = loadInbox();
    list.unshift({ id: Date.now() + '-' + Math.floor(Math.random() * 1e6), kind: kind, at: new Date().toISOString(), fields: fields, handled: false, sample: !!sample });
    saveInbox(list);
  }

  function validContact(v) { return /\S+@\S+\.\S+/.test(v) || v.replace(/\D/g, '').length >= 7; }

  function setError(input, bad) {
    var err = document.getElementById(input.id + '-err');
    if (bad) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    if (err) err.hidden = !bad;
  }

  function wireForm(form) {
    var sent = document.getElementById(form.id.replace('-form', '-sent'));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null, fields = [];
      $$('input, select, textarea', form).forEach(function (input) {
        var v = (input.value || '').trim();
        var bad = (input.required && !v) || (input.hasAttribute('data-contact') && v && !validContact(v));
        setError(input, bad);
        if (bad && !firstBad) firstBad = input;
        if (v) fields.push([input.name, input.type === 'date' && parseYmd(v) ? longDate(v) + ', ' + v.slice(0, 4) : v]);
      });
      if (firstBad) { firstBad.focus(); return; }
      addEntry(form.getAttribute('data-inbox'), fields, false);
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    });
    $$('input, textarea', form).forEach(function (input) {
      input.addEventListener('input', function () { if (input.getAttribute('aria-invalid')) setError(input, false); });
    });
  }

  function wireResets() {
    $$('[data-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var form = document.getElementById(btn.getAttribute('data-reset'));
        form.reset();
        btn.closest('.sent').hidden = true;
        form.hidden = false;
        var first = $('input', form);
        if (first) first.focus();
      });
    });
  }

  /* ================= Demo staff inbox page ================= */

  var clearArmed = false;

  function renderAdmin() {
    var listEl = $('#admin-list'), countEl = $('#admin-count');
    if (!listEl) return;
    var list = loadInbox();
    listEl.textContent = '';
    var open = list.filter(function (x) { return !x.handled; }).length;
    countEl.textContent = list.length ? list.length + (list.length === 1 ? ' entry, ' : ' entries, ') + open + ' open' : '';
    if (!list.length) {
      var empty = el('div', 'admin-empty');
      empty.appendChild(el('b', null, 'Nothing here yet.'));
      empty.appendChild(el('p', null, 'Send a request from the Private events page or a question from the Visit page and it will show up here. Or add two sample requests to see how the list looks.'));
      listEl.appendChild(empty);
      return;
    }
    list.forEach(function (entry) {
      var art = el('article', 'entry');
      art.setAttribute('data-handled', String(!!entry.handled));
      var head = el('div', 'entry-head');
      head.appendChild(el('h2', null, entry.kind));
      var when = el('time', null, new Date(entry.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }));
      when.dateTime = entry.at;
      head.appendChild(when);
      if (entry.sample) head.appendChild(el('span', 'sample', 'Sample'));
      if (entry.handled) head.appendChild(el('span', 'sample', 'Handled'));
      art.appendChild(head);
      var dl = el('dl');
      entry.fields.forEach(function (f) { dl.appendChild(el('dt', null, f[0])); dl.appendChild(el('dd', null, f[1])); });
      art.appendChild(dl);
      var actions = el('div', 'entry-actions');
      var done = el('button', 'btn btn--ghost-ink btn--small', entry.handled ? 'Mark as open' : 'Mark as handled');
      done.type = 'button';
      done.addEventListener('click', function () {
        var l = loadInbox();
        l.forEach(function (x) { if (x.id === entry.id) x.handled = !x.handled; });
        saveInbox(l); renderAdmin();
      });
      var del = el('button', 'btn btn--ghost-ink btn--small', 'Delete');
      del.type = 'button';
      del.addEventListener('click', function () {
        saveInbox(loadInbox().filter(function (x) { return x.id !== entry.id; }));
        renderAdmin();
      });
      actions.appendChild(done); actions.appendChild(del);
      art.appendChild(actions);
      listEl.appendChild(art);
    });
  }

  function wireAdmin() {
    var sample = $('#admin-sample'), clear = $('#admin-clear');
    if (!sample) return;
    sample.addEventListener('click', function () {
      addEntry('Question', [['Name', 'Sample guest'], ['Contact', 'guest@example.com'], ['Message', 'Sample entry. Do you have vegetarian options for a group?']], true);
      addEntry('Event or large party request', [['Name', 'Sample host'], ['Contact', '312-555-0100'], ['Request', 'Private event in the lounge'], ['Guests', '24'], ['Notes', 'Sample entry. Birthday dinner, mezza for the table and kebabs.']], true);
      renderAdmin();
    });
    clear.addEventListener('click', function () {
      if (!clearArmed) {
        clearArmed = true;
        clear.textContent = 'Press again to clear everything';
        window.setTimeout(function () { clearArmed = false; clear.textContent = 'Clear the inbox'; }, 4000);
        return;
      }
      clearArmed = false;
      clear.textContent = 'Clear the inbox';
      saveInbox([]);
      renderAdmin();
    });
  }

  /* ================= Pages (hash routing, no server rewrites) ================= */

  var ROUTES = ['home', 'menu', 'reserve', 'events', 'story', 'visit', 'admin'];
  var current = null;

  function parseRoute(hash) {
    var h = String(hash || '').replace(/^#\/?/, '').replace(/\/$/, '').toLowerCase();
    if (h === '') return 'home';
    return ROUTES.indexOf(h) > -1 ? h : null;
  }

  function show(route, moveFocus) {
    if (!route) return;
    var changed = route !== current;
    current = route;
    $$('.page').forEach(function (pg) { pg.hidden = pg.getAttribute('data-page') !== route; });
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === route) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var page = $('#page-' + route);
    if (page && page.getAttribute('data-title')) document.title = page.getAttribute('data-title');
    if (route === 'admin') renderAdmin();
    if (changed) window.scrollTo(0, 0);
    if (moveFocus && page) {
      var h1 = $('h1', page);
      if (h1) { try { h1.focus({ preventScroll: true }); } catch (e) { h1.focus(); } }
    }
  }

  function go(route) {
    var target = '#' + route;
    try {
      if (window.history && window.history.pushState) window.history.pushState(null, '', target);
      else window.location.hash = target;
    } catch (e) {
      try { window.location.hash = target; } catch (e2) { /* stay in page */ }
    }
    show(route, true);
  }

  function prefillLargeParty() {
    var kind = $('#ev-kind'), guests = $('#ev-guests'), date = $('#ev-date');
    if (kind) kind.value = 'Large party in the dining room';
    if (guests && !guests.value) guests.value = String(CONFIG.maxOnlineParty + 1);
    if (date && !date.value && parseYmd(plan.date)) date.value = plan.date;
  }

  function wireRouting() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a || e.defaultPrevented) return;
      var href = a.getAttribute('href');
      if (href === '#main') {
        e.preventDefault();
        var main = $('#main');
        main.focus();
        main.scrollIntoView();
        return;
      }
      var route = parseRoute(href);
      if (!route) return;
      e.preventDefault();
      var dlg = $('#about');
      if (dlg && dlg.open) dlg.close();
      if (a.hasAttribute('data-large')) prefillLargeParty();
      go(route);
    });
    window.addEventListener('hashchange', function () { var r = parseRoute(window.location.hash); if (r) show(r, false); });
    window.addEventListener('popstate', function () { var r = parseRoute(window.location.hash); if (r) show(r, false); });
    show(parseRoute(window.location.hash) || 'home', false);
  }

  /* ================= About this concept ================= */

  function wireAbout() {
    var dlg = $('#about'), openBtn = $('#about-open'), closeBtn = $('#about-close');
    if (!dlg || !openBtn) return;
    openBtn.addEventListener('click', function () {
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    });
    closeBtn.addEventListener('click', function () {
      if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
      openBtn.focus();
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg && typeof dlg.close === 'function') dlg.close(); });

    var tabs = $$('.tab', dlg);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      dlg.scrollTop = 0;
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  }

  /* ================= Start ================= */

  function measureHeader() {
    var head = $('#site-head');
    if (head) document.documentElement.style.setProperty('--head-h', head.offsetHeight + 'px');
  }

  function start() {
    paintStatus();
    paintHours();
    initPlan();
    $$('[data-planner]').forEach(buildPlanner);
    paintPlanners();
    buildMenu();
    $$('form[data-inbox]').forEach(wireForm);
    wireResets();
    wireAdmin();
    wireAbout();
    wireRouting();
    measureHeader();
    window.addEventListener('resize', measureHeader);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureHeader);
    window.setInterval(function () { paintStatus(); }, 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
