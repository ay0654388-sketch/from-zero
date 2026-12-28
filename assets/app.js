/* From Zero — language-agnostic renderer + study-plan builder.
   All copy comes from window.SITE_CONTENT[lang] (assets/content/<lang>.js).
   Adding a language means adding a content file and one entry in assets/languages.js. */
(function () {
  'use strict';

  var LANGS = window.SITE_LANGS || [];
  var LANG = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase();
  var C = (window.SITE_CONTENT || {})[LANG];
  var STORE_KEY = 'minalsifr.lang';

  if (!C) {
    document.body.innerHTML = '<p style="padding:24px;font-family:sans-serif">Missing content file for "' + LANG + '".</p>';
    return;
  }

  var UI = C.ui;
  var nf = new Intl.NumberFormat(C.locale, { maximumFractionDigits: 1 });
  var fmtWeekday = new Intl.DateTimeFormat(C.locale, { weekday: 'long' });
  var fmtDayMonth = new Intl.DateTimeFormat(C.locale, { day: 'numeric', month: 'short' });
  var fmtDayMonthLong = new Intl.DateTimeFormat(C.locale, { day: 'numeric', month: 'long' });

  function n(v) { return nf.format(v); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- dates ---------- */

  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, k) { var x = startOfDay(d); x.setDate(x.getDate() + k); return x; }
  function parseISO(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function toISO(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dayDiff(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / 86400000); }

  /* ---------- page shell ---------- */

  function langSwitch() {
    return LANGS.map(function (l) {
      var cur = l.code === LANG;
      return '<a href="../' + l.code + '/" hreflang="' + l.code + '" lang="' + l.code + '"' +
        (cur ? ' aria-current="true"' : '') + '>' + esc(l.name) + '</a>';
    }).join('');
  }

  function brandMark() {
    return '<span class="brand-mark" aria-hidden="true">' + esc(C.brandMark || '0') + '</span>';
  }

  function heroHTML() {
    var h = C.hero;
    return '' +
      '<section class="hero" aria-labelledby="hero-title">' +
        '<div class="wrap">' +
          '<svg class="hero-art" viewBox="0 0 320 220" aria-hidden="true" focusable="false">' +
            '<path d="M8 196 C 74 190, 96 140, 150 128 S 250 96, 312 40" fill="none" stroke="#11604b" stroke-width="1.6" stroke-dasharray="5 9" stroke-linecap="round" opacity=".5"/>' +
            '<circle cx="8" cy="196" r="5" fill="#11604b" opacity=".55"/>' +
            '<circle cx="150" cy="128" r="5" fill="#11604b" opacity=".55"/>' +
            '<circle cx="312" cy="40" r="7" fill="#a9631a" opacity=".45"/>' +
            '<circle cx="244" cy="176" r="34" fill="none" stroke="#11604b" stroke-width="1" opacity=".16"/>' +
            '<circle cx="244" cy="176" r="56" fill="none" stroke="#11604b" stroke-width="1" opacity=".1"/>' +
          '</svg>' +
          '<p class="kicker">' + esc(h.kicker) + '</p>' +
          '<h1 id="hero-title">' + esc(h.title) + '</h1>' +
          '<p class="hero-lead">' + esc(h.lead) + '</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn--primary" href="#plan">' + esc(h.primary) + '</a>' +
            '<a class="btn btn--ghost" href="#' + esc(C.sections[0].id) + '">' + esc(h.secondary) + '</a>' +
          '</div>' +
          '<ul class="chips">' + h.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
      '</section>';
  }

  function tocHTML() {
    return '' +
      '<nav class="toc wrap" aria-label="' + esc(C.tocTitle) + '">' +
        '<h2>' + esc(C.tocTitle) + '</h2>' +
        '<ol>' + C.sections.map(function (s) {
          return '<li><a href="#' + s.id + '">' + esc(s.nav) + '</a></li>';
        }).join('') + '</ol>' +
      '</nav>';
  }

  function sectionHead(s, i) {
    return '<div class="sec-head">' +
      '<span class="sec-num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<h2>' + esc(s.title) + '</h2>' +
      (s.kicker ? '<p class="sec-kicker">' + esc(s.kicker) + '</p>' : '') +
      '</div>';
  }

  function sectionsHTML() {
    return C.sections.map(function (s, i) {
      return '<section class="section" id="' + s.id + '" aria-labelledby="h-' + s.id + '">' +
        '<div class="wrap">' +
          sectionHead(s, i).replace('<h2>', '<h2 id="h-' + s.id + '">') +
          (s.html ? '<div class="prose">' + s.html + '</div>' : '') +
          (s.tool ? toolHTML() : '') +
        '</div>' +
      '</section>';
    }).join('');
  }

  function footerHTML() {
    return '<footer class="footer"><div class="wrap">' +
      '<p><span class="foot-brand">' + esc(C.footer.brand) + '</span> ' + esc(C.footer.tagline) + '</p>' +
      C.footer.lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') +
      '<p class="small">' + esc(C.footer.note) + '</p>' +
      '</div></footer>';
  }

  /* ---------- study plan builder ---------- */

  var UNIT_KEYS = ['chapters', 'pages', 'lectures', 'topics'];

  function toolHTML() {
    var t = UI.tool;
    return '' +
      '<div class="tool" id="tool">' +
        '<div class="tool-head">' +
          '<h3>' + esc(t.heading) + '</h3>' +
          '<p>' + esc(t.intro) + '</p>' +
        '</div>' +
        '<form class="form" id="plan-form" novalidate>' +
          '<div class="field">' +
            '<label for="f-exam">' + esc(t.examLabel) + '</label>' +
            '<input id="f-exam" name="exam" type="date" required>' +
            '<p class="hint">' + esc(t.examHint) + '</p>' +
            '<p class="hint" id="exam-when" aria-live="polite"></p>' +
          '</div>' +
          '<div class="field">' +
            '<label for="f-hours">' + esc(t.hoursLabel) + '</label>' +
            '<input id="f-hours" name="hours" type="number" inputmode="decimal" min="0.5" max="12" step="0.5" value="2" required>' +
            '<p class="hint">' + esc(t.hoursHint) + '</p>' +
          '</div>' +
          '<div class="field">' +
            '<label for="f-units">' + esc(t.unitsLabel) + '</label>' +
            '<input id="f-units" name="units" type="number" inputmode="numeric" min="1" max="500" step="1" value="12" required>' +
            '<p class="hint">' + esc(t.unitsHint) + '</p>' +
          '</div>' +
          '<div class="field">' +
            '<label for="f-unit">' + esc(t.unitLabel) + '</label>' +
            '<select id="f-unit" name="unit">' +
              UNIT_KEYS.map(function (k) {
                return '<option value="' + k + '">' + esc(t.unitOptions[k]) + '</option>';
              }).join('') +
            '</select>' +
            '<p class="hint">' + esc(t.unitHint) + '</p>' +
          '</div>' +
          '<div class="field field--wide">' +
            '<label for="f-rest">' + esc(t.restLabel) + '</label>' +
            '<select id="f-rest" name="rest">' +
              [['5', t.restOptions.fri], ['6', t.restOptions.sat], ['0', t.restOptions.sun], ['none', t.restOptions.none]]
                .map(function (o) { return '<option value="' + o[0] + '">' + esc(o[1]) + '</option>'; }).join('') +
            '</select>' +
            '<p class="hint">' + esc(t.restHint) + '</p>' +
          '</div>' +
          '<div class="form-actions field--wide">' +
            '<button class="btn btn--primary" type="submit">' + esc(t.submit) + '</button>' +
            '<button class="btn btn--ghost" type="reset">' + esc(t.reset) + '</button>' +
          '</div>' +
        '</form>' +
        '<p class="form-note">' + esc(t.privacy) + '</p>' +
        '<div class="plan" id="plan-out" aria-live="polite">' +
          '<div class="plan-empty"><strong>' + esc(t.emptyTitle) + '</strong><p>' + esc(t.emptyBody) + '</p></div>' +
        '</div>' +
      '</div>';
  }

  var UNIT_LIMITS = { chapters: 3, lectures: 3, topics: 6, pages: 45 };

  function rangeLabel(unit, a, b) {
    var u = UI.units[unit];
    if (a === b) return u.one + ' ' + n(a);
    return [u.many, u.rangeFrom, n(a), u.rangeTo, n(b)].filter(Boolean).join(' ');
  }

  function buildPlan(input) {
    var today = startOfDay(new Date());
    if (!input.exam) return { error: UI.tool.errDate };
    var exam = parseISO(input.exam);
    if (isNaN(exam.getTime())) return { error: UI.tool.errDate };
    var totalDays = dayDiff(today, exam);
    if (totalDays <= 0) return { error: UI.tool.errPast };

    var hours = Math.min(12, Math.max(0.5, Number(input.hours) || 2));
    var units = Math.max(1, Math.min(500, Math.round(Number(input.units) || 1)));
    var unit = UNIT_LIMITS[input.unit] ? input.unit : 'chapters';
    var restWeekday = input.rest === 'none' ? null : Number(input.rest);

    var days = [];
    for (var i = 0; i < totalDays; i++) {
      var d = addDays(today, i);
      days.push({ date: d, rest: restWeekday !== null && d.getDay() === restWeekday });
    }
    days[days.length - 1].rest = false;           // never rest the day before the exam
    var studyDays = days.filter(function (x) { return !x.rest; });

    var finalCount = Math.round(studyDays.length * 0.18);
    finalCount = Math.max(1, Math.min(6, finalCount));
    if (studyDays.length <= 3) finalCount = 1;
    if (finalCount >= studyDays.length) finalCount = studyDays.length - 1;

    var learning = studyDays.slice(0, studyDays.length - finalCount);
    var revision = studyDays.slice(studyDays.length - finalCount);
    var learnN = learning.length;
    var per = units / learnN;
    var minutes = Math.round(hours * 60);
    var learnMin = Math.round(minutes * 0.7 / 5) * 5;
    var recallMin = minutes - learnMin;

    var ranges = [];
    if (units >= learnN) {
      for (var j = 0; j < learnN; j++) {
        var start = Math.floor(j * per) + 1;
        var end = Math.floor((j + 1) * per);
        ranges.push([start, Math.max(start, end)]);
      }
      ranges[learnN - 1][1] = units;
    } else {
      for (var k = 0; k < learnN; k++) ranges.push(k < units ? [k + 1, k + 1] : null);
    }

    var finalDay = days[days.length - 1];
    var mockDay = null;
    for (var q = revision.length - 1; q >= 0; q--) {
      if (revision[q] !== finalDay) { mockDay = revision[q]; break; }
    }
    var reviewDays = revision.filter(function (d) { return d !== finalDay && d !== mockDay; });
    var revRanges = reviewDays.map(function (d, i) {
      var rs = Math.floor(i * units / reviewDays.length) + 1;
      var re = Math.floor((i + 1) * units / reviewDays.length);
      return re >= rs ? [rs, re] : null;
    });

    var out = [];
    var studyIndex = 0;
    for (var m = 0; m < days.length; m++) {
      var day = days[m];
      var entry = { date: day.date, kind: 'rest', title: '', meta: '', badge: '' };
      if (day.rest) {
        entry.title = UI.tool.restTitle;
        entry.meta = UI.tool.restMeta;
        entry.badge = '';
        out.push(entry);
        continue;
      }
      var isRevision = revision.indexOf(day) !== -1;
      var isLastDay = m === days.length - 1;
      if (isRevision) {
        var ri = revision.indexOf(day);
        if (isLastDay) {
          entry.kind = 'light';
          entry.title = UI.tool.lightTitle;
          entry.meta = UI.tool.lightMeta;
          entry.badge = UI.tool.badgeLight;
        } else if (day === mockDay) {
          entry.kind = 'mock';
          entry.title = UI.tool.mockTitle;
          entry.meta = UI.tool.mockMeta.replace('{h}', n(hours));
          entry.badge = UI.tool.badgeMock;
        } else {
          var rr = revRanges[reviewDays.indexOf(day)];
          entry.kind = 'review';
          entry.title = rr ? UI.tool.reviewOf + ' ' + rangeLabel(unit, rr[0], rr[1]) : UI.tool.reviewAll;
          entry.meta = UI.tool.reviewMeta.replace('{h}', n(hours)).replace('{m}', n(recallMin));
          entry.badge = UI.tool.badgeRev;
        }
      } else {
        var r = ranges[studyIndex];
        studyIndex++;
        if (r) {
          entry.kind = 'learn';
          entry.title = rangeLabel(unit, r[0], r[1]);
          entry.meta = UI.tool.learnMeta
            .replace('{h}', n(hours)).replace('{lm}', n(learnMin)).replace('{rm}', n(recallMin));
        } else {
          entry.kind = 'review';
          entry.title = UI.tool.spareTitle;
          entry.meta = UI.tool.spareMeta.replace('{h}', n(hours));
          entry.badge = UI.tool.badgeRev;
        }
      }
      out.push(entry);
    }

    var spare = units < learnN ? learnN - units : 0;
    var notes = [];
    var perDayUnits = units >= learnN ? Math.round((units / Math.max(1, learnN)) * 10) / 10 : 1;
    if (perDayUnits > UNIT_LIMITS[unit]) {
      notes.push(UI.tool.warnHeavy
        .replace('{n}', n(perDayUnits)).replace('{unit}', UI.units[unit].per || UI.units[unit].short)
        .replace('{max}', n(UNIT_LIMITS[unit])).replace('{days}', n(learnN)));
    }
    if (totalDays < 7) notes.push(UI.tool.warnShort.replace('{n}', n(totalDays)));
    if (restWeekday === null) notes.push(UI.tool.warnNoRest);
    if (hours > 6) notes.push(UI.tool.warnHours);
    if (units < learnN) notes.push(UI.tool.warnSpare.replace('{n}', n(learnN - units)));
    if (totalDays > 120) notes.push(UI.tool.warnLong);

    return {
      totalDays: totalDays,
      studyCount: studyDays.length,
      restCount: days.length - studyDays.length,
      revCount: revision.length + spare,
      perDayUnits: perDayUnits,
      unit: unit,
      hours: hours,
      days: out,
      notes: notes,
      first: days[0].date,
      last: days[days.length - 1].date
    };
  }

  function renderPlan(plan) {
    if (plan.error) {
      return '<div class="plan-error"><strong>' + esc(UI.tool.errorTitle) + '</strong>' + esc(plan.error) + '</div>';
    }
    var stats = [
      [UI.tool.statDays, n(plan.totalDays)],
      [UI.tool.statStudy, n(plan.studyCount)],
      [UI.tool.statRev, n(plan.revCount)],
      [UI.tool.statRest, n(plan.restCount)],
      [UI.tool.statPerDay, n(plan.perDayUnits) + ' <span>' + esc(UI.units[plan.unit].short) + '</span>'],
      [UI.tool.statHours, n(plan.hours) + ' <span>' + esc(UI.tool.hourUnit) + '</span>']
    ];
    var summary = '<dl class="plan-summary">' + stats.map(function (s, i) {
      return '<div class="stat' + (i === 0 ? ' stat--accent' : '') + '"><dt>' + esc(s[0]) + '</dt><dd>' + s[1] + '</dd></div>';
    }).join('') + '</dl>';

    var head = '<p class="small" style="margin:0 0 12px">' +
      esc(UI.tool.planRange
        .replace('{from}', fmtWeekday.format(plan.first) + ' ' + fmtDayMonthLong.format(plan.first))
        .replace('{to}', fmtWeekday.format(plan.last) + ' ' + fmtDayMonthLong.format(plan.last))) +
      '</p>';

    var notes = plan.notes.length
      ? '<ul class="plan-notes">' + plan.notes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      : '';

    var weeks = [];
    for (var i = 0; i < plan.days.length; i += 7) weeks.push(plan.days.slice(i, i + 7));
    var weeksHTML = weeks.map(function (week, wi) {
      var a = week[0].date, b = week[week.length - 1].date;
      var rows = week.map(function (d) {
        var cls = 'day' + (d.kind === 'rest' ? ' is-rest' : '') + (d.kind === 'light' || d.kind === 'mock' ? ' is-milestone' : '');
        return '<li class="' + cls + '">' +
          '<div class="day-date"><b>' + esc(fmtWeekday.format(d.date)) + '</b>' + esc(fmtDayMonth.format(d.date)) + '</div>' +
          '<div class="day-main">' +
            (d.badge ? '<p class="day-tags"><span class="badge badge--' + (d.kind === 'rest' ? 'rest' : d.kind === 'mock' ? 'mock' : 'rev') + '">' + esc(d.badge) + '</span></p>' : '') +
            '<p class="day-title">' + esc(d.title) + '</p>' +
            '<p class="day-meta">' + esc(d.meta) + '</p>' +
          '</div>' +
        '</li>';
      }).join('');
      return '<div class="week">' +
        '<div class="week-head"><h4>' + esc(UI.tool.weekLabel.replace('{n}', n(wi + 1))) + '</h4>' +
        '<span>' + esc(fmtDayMonth.format(a) + ' – ' + fmtDayMonth.format(b)) + '</span></div>' +
        '<ul class="days">' + rows + '</ul>' +
      '</div>';
    }).join('');

    return head + summary + notes + weeksHTML;
  }

  function wireTool() {
    var form = document.getElementById('plan-form');
    var out = document.getElementById('plan-out');
    if (!form || !out) return;

    var exam = document.getElementById('f-exam');
    var today = startOfDay(new Date());
    exam.min = toISO(today);
    exam.value = toISO(addDays(today, 35));

    var when = document.getElementById('exam-when');
    function updateWhen() {
      if (!when) return;
      var v = exam.value ? parseISO(exam.value) : null;
      when.textContent = v && !isNaN(v.getTime())
        ? UI.tool.examWhen.replace('{date}', fmtWeekday.format(v) + ' ' + fmtDayMonthLong.format(v))
        : '';
    }
    function read() {
      return {
        exam: exam.value,
        hours: document.getElementById('f-hours').value,
        units: document.getElementById('f-units').value,
        unit: document.getElementById('f-unit').value,
        rest: document.getElementById('f-rest').value
      };
    }
    function generate() {
      var plan = buildPlan(read());
      out.innerHTML = renderPlan(plan);
      if (!plan.error) {
        try { localStorage.setItem('minalsifr.lastPlan', JSON.stringify(read())); } catch (e) {}
      }
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); generate(); });
    exam.addEventListener('change', updateWhen);
    exam.addEventListener('input', updateWhen);
    updateWhen();
    form.addEventListener('reset', function () {
      setTimeout(function () {
        exam.value = toISO(addDays(startOfDay(new Date()), 35));
        out.innerHTML = '<div class="plan-empty"><strong>' + esc(UI.tool.emptyTitle) + '</strong><p>' + esc(UI.tool.emptyBody) + '</p></div>';
      }, 0);
    });
    ['change', 'input'].forEach(function (ev) {
      form.addEventListener(ev, function (e) {
        if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'number') return;
        if (out.querySelector('.plan-error') || out.querySelector('.plan-summary')) generate();
      });
    });
    generate();
  }

  /* ---------- head / meta ---------- */

  function setMeta() {
    document.title = C.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (!desc) { desc = document.createElement('meta'); desc.name = 'description'; document.head.appendChild(desc); }
    desc.content = C.meta.description;

    var pageUrl = location.href;
    var base = new URL('../', pageUrl);
    function add(rel, attrs) {
      var l = document.createElement('link');
      l.rel = rel;
      Object.keys(attrs).forEach(function (k) { l.setAttribute(k, attrs[k]); });
      document.head.appendChild(l);
    }
    add('canonical', { href: pageUrl });
    LANGS.forEach(function (l) {
      add('alternate', { hreflang: l.code, href: new URL(l.code + '/', base).href });
    });
    add('alternate', { hreflang: 'x-default', href: base.href });
  }

  function render() {
    setMeta();
    var top = '<a class="skip" href="#main">' + esc(UI.skip) + '</a>' +
      '<header class="topbar"><div class="wrap topbar-inner">' +
        '<a class="brand" href="./">' + brandMark() +
          '<span><span class="brand-name">' + esc(C.brand) + '</span>' +
          '<span class="brand-sub">' + esc(C.brandSub) + '</span></span>' +
        '</a>' +
        '<a class="topnav" href="library.html">' + esc(UI.libraryLink) + '</a>' +
        '<nav class="langs" aria-label="' + esc(UI.langLabel) + '">' + langSwitch() + '</nav>' +
      '</div></header>';

    document.body.insertAdjacentHTML('afterbegin',
      top + heroHTML() + tocHTML() + '<main id="main">' + sectionsHTML() + '</main>' + footerHTML());
    wireTool();
  }

  try { localStorage.setItem(STORE_KEY, LANG); } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
