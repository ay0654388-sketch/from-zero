/* From Zero — language-agnostic renderer + study-plan builder.
   All copy comes from window.SITE_CONTENT[lang] (assets/content/<lang>.js).
   Adding a language means adding a content file and one entry in assets/languages.js. */
(function () {
  'use strict';

  var LANGS = window.SITE_LANGS || [];
  var LANG = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase();
  var C = (window.SITE_CONTENT || {})[LANG];
  var STORE_KEY = 'minalsifr.lang';
  var STORE_PLAN = 'minalsifr.lastPlan';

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
    var revStart = -1;
    for (var m = 0; m < days.length; m++) {
      var day = days[m];
      var entry = {
        date: day.date, kind: 'rest', title: '', badge: '',
        hours: hours, learnMin: learnMin, recallMin: recallMin, note: ''
      };
      if (day.rest) {
        entry.title = UI.tool.restTitle;
        out.push(entry);
        continue;
      }
      var isRevision = revision.indexOf(day) !== -1;
      var isLastDay = m === days.length - 1;
      if (isRevision) {
        if (revStart === -1) revStart = out.length;
        if (isLastDay) {
          entry.kind = 'light';
          entry.title = UI.tool.lightTitle;
          entry.badge = UI.tool.badgeLight;
          entry.note = UI.tool.lightMeta;
        } else if (day === mockDay) {
          entry.kind = 'mock';
          entry.title = UI.tool.mockTitle;
          entry.badge = UI.tool.badgeMock;
          entry.note = UI.tool.mockMeta.replace('{h}', n(hours));
        } else {
          var rr = revRanges[reviewDays.indexOf(day)];
          entry.kind = 'review';
          entry.title = rr ? UI.tool.reviewOf + ' ' + rangeLabel(unit, rr[0], rr[1]) : UI.tool.reviewAll;
        }
      } else {
        var r = ranges[studyIndex];
        studyIndex++;
        if (r) {
          entry.kind = 'learn';
          entry.title = rangeLabel(unit, r[0], r[1]);
        } else {
          entry.kind = 'spare';
          entry.title = UI.tool.spareTitle;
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
      revStart: revStart === -1 ? out.length : revStart,
      notes: notes,
      first: days[0].date,
      last: days[days.length - 1].date
    };
  }

  function rangeSpan(a, b) {
    var sameMonth = a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();
    if (sameMonth) return fmtDayMonth.format(a).replace(/[^\d\u0660-\u0669]+.*$/, '').trim() + ' – ' + fmtDayMonth.format(b);
    return fmtDayMonth.format(a) + ' – ' + fmtDayMonth.format(b);
  }

  function chipsHTML(d) {
    var chips = [];
    if (d.kind === 'learn') {
      chips.push(['learn', esc(UI.tool.chipLearn.replace('{m}', n(d.learnMin)))]);
      chips.push(['recall', esc(UI.tool.chipRecall.replace('{m}', n(d.recallMin)))]);
    } else if (d.kind === 'review') {
      if (d.recallMin) chips.push(['recall', esc(UI.tool.chipRecall.replace('{m}', n(d.recallMin)))]);
    }
    if (!chips.length) return '';
    return '<ul class="day-chips">' + chips.map(function (c) {
      return '<li class="dchip dchip--' + c[0] + '">' + c[1] + '</li>';
    }).join('') + '</ul>';
  }

  function dayRow(d) {
    var showTime = d.kind === 'learn' || d.kind === 'review' || d.kind === 'spare';
    var when = '<div class="day-when"><b>' + esc(fmtWeekday.format(d.date)) + '</b>' +
      '<span>' + esc(fmtDayMonth.format(d.date)) + '</span>' +
      (showTime ? '<em>' + n(d.hours) + ' ' + esc(UI.tool.hourUnit) + '</em>' : '') + '</div>';
    if (d.kind === 'rest') {
      return '<li class="day day--rest">' + when +
        '<div class="day-body"><p class="day-rest">' + esc(d.title) + '</p></div></li>';
    }
    var badge = (d.badge && (d.kind === 'mock' || d.kind === 'light'))
      ? '<p class="day-tags"><span class="badge badge--' + d.kind + '">' + esc(d.badge) + '</span></p>'
      : '';
    return '<li class="day day--' + d.kind + '">' + when +
      '<div class="day-body">' + badge +
        '<p class="day-title">' + esc(d.title) + '</p>' +
        chipsHTML(d) +
        (d.note ? '<p class="day-note">' + esc(d.note) + '</p>' : '') +
      '</div></li>';
  }

  function renderPlan(plan) {
    if (plan.error) {
      return '<div class="plan-error"><strong>' + esc(UI.tool.errorTitle) + '</strong>' + esc(plan.error) + '</div>';
    }
    var facts = [
      [UI.tool.statDays, n(plan.totalDays), true],
      [UI.tool.statStudy, n(plan.studyCount), false],
      [UI.tool.statRev, n(plan.revCount), false],
      [UI.tool.statRest, n(plan.restCount), false]
    ];
    var factsHTML = '<dl class="plan-facts">' + facts.map(function (f) {
      return '<div class="fact' + (f[2] ? ' fact--key' : '') + '"><dt>' + esc(f[0]) + '</dt><dd>' + f[1] + '</dd></div>';
    }).join('') + '</dl>';

    var perDay = '<p class="plan-perday">' +
      '<span>' + esc(UI.tool.statPerDay) + ' <b>' + n(plan.perDayUnits) + ' ' + esc(UI.units[plan.unit].short) + '</b></span>' +
      '<span class="sep" aria-hidden="true">·</span>' +
      '<span>' + esc(UI.tool.statHours) + ' <b>' + n(plan.hours) + ' ' + esc(UI.tool.hourUnit) + '</b></span></p>';

    var range = '<p class="plan-range">' + esc(UI.tool.planRange
      .replace('{from}', fmtWeekday.format(plan.first) + ' ' + fmtDayMonthLong.format(plan.first))
      .replace('{to}', fmtWeekday.format(plan.last) + ' ' + fmtDayMonthLong.format(plan.last))) + '</p>';

    var notes = plan.notes.length
      ? '<ul class="plan-notes">' + plan.notes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      : '';

    var revStart = typeof plan.revStart === 'number' ? plan.revStart : plan.days.length;
    var learnDays = plan.days.slice(0, revStart);
    var revDays = plan.days.slice(revStart);

    var weeksHTML = '';
    if (learnDays.length) {
      var weekCount = Math.ceil(learnDays.length / 7);
      var base = Math.floor(learnDays.length / weekCount);
      var extra = learnDays.length % weekCount;
      var weeks = [];
      var cursor = 0;
      for (var i = 0; i < weekCount; i++) {
        var size = base + (i < extra ? 1 : 0);
        weeks.push(learnDays.slice(cursor, cursor + size));
        cursor += size;
      }
      weeksHTML = '<div class="weeks">' + weeks.map(function (week, wi) {
        var a = week[0].date, b = week[week.length - 1].date;
        return '<section class="week">' +
          '<header class="week-head"><h4>' + esc(UI.tool.weekLabel.replace('{n}', n(wi + 1))) + '</h4>' +
          '<span>' + esc(rangeSpan(a, b)) + '</span></header>' +
          '<ol class="days">' + week.map(dayRow).join('') + '</ol>' +
        '</section>';
      }).join('') + '</div>';
    }

    var revHTML = revDays.length
      ? '<section class="rev">' +
          '<header class="rev-head"><h4>' + esc(UI.tool.revBlockTitle) + '</h4>' +
          '<span>' + esc(rangeSpan(revDays[0].date, revDays[revDays.length - 1].date)) + '</span></header>' +
          '<ol class="days">' + revDays.map(dayRow).join('') + '</ol>' +
        '</section>'
      : '';

    return shareBarHTML() + range + factsHTML + perDay + notes + weeksHTML + revHTML;
  }


  /* ---------- the plan as an image ----------
     One control beside the generated plan. The image is drawn in this browser with
     canvas and the site's own fonts, so it works offline. A phone that can share
     files gets the native share sheet; anything else gets a normal download. */

  var imgCache = { key: '', blob: null };
  var imgTimer = 0;
  var IMG_PI = window.PlanImage;

  function bodyFamily() {
    var f = getComputedStyle(document.body).fontFamily || '';
    return (f.split(',')[0] || 'sans-serif').replace(/["']/g, '').trim();
  }

  function weekStart() {
    try {
      var wi = new Intl.Locale(C.locale).weekInfo || new Intl.Locale(C.locale).getWeekInfo();
      return (wi.firstDay || 7) % 7;
    } catch (e) { return LANG === 'ar' ? 6 : 1; }
  }

  function weekLetters(start) {
    var fmt = new Intl.DateTimeFormat(C.locale, { weekday: 'narrow' });
    var out = [];
    for (var i = 0; i < 7; i++) out.push(fmt.format(new Date(2024, 0, 7 + start + i)));
    return out;
  }

  function specFor(plan) {
    var t = UI.tool, s = UI.share.image;
    var exam = addDays(plan.last, 1);
    var kinds = {};
    plan.days.forEach(function (d) { kinds[d.kind === 'light' ? 'review' : d.kind] = true; });
    var legend = [];
    if (kinds.learn) legend.push({ label: s.legendLearn, color: IMG_PI.KIND.learn });
    if (kinds.review || kinds.spare) legend.push({ label: s.legendRev, color: IMG_PI.KIND.review });
    if (kinds.mock) legend.push({ label: s.legendMock, color: IMG_PI.KIND.mock });
    if (kinds.rest) legend.push({ label: s.legendRest, color: IMG_PI.KIND.rest });

    var ws = weekStart();
    var firstCol = (plan.days[0].date.getDay() - ws + 7) % 7;

    return {
      dir: C.dir,
      family: bodyFamily(),
      brand: C.brand,
      brandSub: C.brandSub,
      brandMark: C.brandMark || '0',
      kicker: s.kicker,
      examLine: s.exam.replace('{date}', fmtWeekday.format(exam) + ' ' + fmtDayMonthLong.format(exam)),
      rangeLine: t.planRange
        .replace('{from}', fmtWeekday.format(plan.first) + ' ' + fmtDayMonthLong.format(plan.first))
        .replace('{to}', fmtWeekday.format(plan.last) + ' ' + fmtDayMonthLong.format(plan.last)),
      facts: [
        { value: n(plan.totalDays), label: t.statDays, key: true },
        { value: n(plan.studyCount), label: t.statStudy },
        { value: n(plan.revCount), label: t.statRev },
        { value: n(plan.restCount), label: t.statRest }
      ],
      perDayLine: t.statPerDay + ' ' + n(plan.perDayUnits) + ' ' + UI.units[plan.unit].short +
        '  ·  ' + t.statHours + ' ' + n(plan.hours) + ' ' + t.hourUnit,
      days: plan.days.map(function (d) { return { kind: d.kind }; }),
      firstCol: firstCol,
      weekStart: ws,
      weekdays: weekLetters(ws),
      legend: legend,
      cta: s.cta
    };
  }

  function imageKey(plan) {
    return [plan.totalDays, plan.studyCount, plan.revCount, plan.restCount, plan.perDayUnits,
      plan.hours, plan.unit, plan.first.getTime(), LANG].join('|');
  }

  function fontsReady() {
    var fam = bodyFamily();
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var jobs = [400, 500, 600, 700].map(function (w) {
      return document.fonts.load(w + ' 58px ' + fam).catch(function () {});
    });
    return Promise.all(jobs).then(function () { return document.fonts.ready; });
  }

  function buildImage(plan) {
    if (!IMG_PI) return Promise.reject(new Error('no renderer'));
    var key = imageKey(plan);
    if (imgCache.blob && imgCache.key === key) return Promise.resolve(imgCache.blob);
    return fontsReady().then(function () {
      return IMG_PI.render(specFor(plan));
    }).then(function (blob) {
      imgCache = { key: key, blob: blob };
      return blob;
    });
  }

  function fileName() { return (UI.share.file || 'from-zero-plan') + '.png'; }

  function downloadImage(blob) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = fileName();
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
  }

  function shareBarHTML() {
    var s = UI.share;
    return '<div class="plan-share">' +
      '<button class="btn btn--primary plan-share-btn" type="button" id="plan-image-btn">' +
        '<svg class="plan-share-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
          '<path d="M12 16V4M12 4 7.5 8.5M12 4l4.5 4.5M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5" ' +
          'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<span id="plan-image-label">' + esc(s.button) + '</span>' +
      '</button>' +
      '<p class="plan-share-hint">' + esc(s.hint) + '</p>' +
      '<p class="plan-share-status" id="plan-image-status" role="status" aria-live="polite"></p>' +
      '</div>';
  }

  function wireShare(plan) {
    var btn = document.getElementById('plan-image-btn');
    var label = document.getElementById('plan-image-label');
    var status = document.getElementById('plan-image-status');
    if (!btn || !label || !status || !IMG_PI) return;

    function say(msg) { status.textContent = msg; }
    function busy(on) {
      btn.disabled = !!on;
      label.textContent = on ? UI.share.busy : UI.share.button;
    }

    /* warm the image in the background, so the tap is instant and a phone can open
       the share sheet while the tap is still fresh */
    clearTimeout(imgTimer);
    imgTimer = setTimeout(function () {
      buildImage(plan).catch(function () {});
    }, 700);

    btn.addEventListener('click', function () {
      busy(true);
      say('');
      buildImage(plan).then(function (blob) {
        var file;
        try {
          file = new File([blob], fileName(), { type: 'image/png' });
        } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file], title: UI.share.title, text: UI.share.text })
            .then(function () { say(UI.share.ready); })
            .catch(function (err) {
              if (err && err.name === 'AbortError') { say(UI.share.ready); return; }
              downloadImage(blob);
              say(UI.share.fallback);
            });
        }
        downloadImage(blob);
        say(UI.share.saved);
      }).catch(function () {
        say(UI.share.error);
      }).then(function () { busy(false); });
    });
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
    /* the last plan is kept in this browser only, so a visitor who closes the tab
       comes back to their own plan instead of a default one */
    function savePlan() {
      try { localStorage.setItem(STORE_PLAN, JSON.stringify(read())); } catch (e) {}
    }
    function setField(id, value) {
      var el = document.getElementById(id);
      if (!el || value === undefined || value === null) return;
      var before = el.value;
      el.value = String(value);
      if (el.value !== String(value)) el.value = before; /* option not valid, keep the default */
    }
    function restorePlan() {
      var saved;
      try { saved = JSON.parse(localStorage.getItem(STORE_PLAN) || 'null'); } catch (e) { saved = null; }
      if (!saved || typeof saved !== 'object') return false;
      var ok = false;
      if (typeof saved.exam === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(saved.exam)) {
        var d = parseISO(saved.exam);
        if (!isNaN(d.getTime()) && startOfDay(d) >= startOfDay(new Date())) { exam.value = saved.exam; ok = true; }
      }
      if (!ok) return false;
      setField('f-hours', saved.hours);
      setField('f-units', saved.units);
      setField('f-unit', saved.unit);
      setField('f-rest', saved.rest);
      return true;
    }
    function generate(save) {
      var plan = buildPlan(read());
      out.innerHTML = renderPlan(plan);
      if (!plan.error) wireShare(plan);
      if (!plan.error && save !== false) savePlan();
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
        if (out.querySelector('.plan-error') || out.querySelector('.plan-facts')) generate();
      });
    });

    /* a returning visitor gets their own plan back; a first visit saves nothing
       until the visitor actually builds one or changes a field */
    if (restorePlan()) updateWhen();
    generate(false);
  }


  /* ---------- component layer ----------
     Groups each h3 with the text under it into its own block, marks plain lists as
     checklists, and folds the later blocks of a long section behind a disclosure.
     Nothing is rewritten: nodes are only moved and wrapped. */
  var BREAK_OUT = { OL: 1, UL: 1, TABLE: 1 };

  function decorate() {
    var pros = document.querySelectorAll('main .prose');
    [].forEach.call(pros, function (prose) {
      var kids = [].slice.call(prose.children);
      var current = null;
      kids.forEach(function (el) {
        var isBreakOut = BREAK_OUT[el.tagName] ||
          (el.classList && (el.classList.contains('note') || el.classList.contains('compare') ||
            el.classList.contains('cards') || el.classList.contains('table-wrap')));
        if (el.tagName === 'H3') {
          current = document.createElement('div');
          current.className = 'blk';
          prose.insertBefore(current, el);
          current.appendChild(el);
          return;
        }
        if (isBreakOut) { current = null; return; }
        if (current) current.appendChild(el);
      });

      [].forEach.call(prose.querySelectorAll('ul'), function (ul) {
        if (!ul.classList.contains('steps')) ul.classList.add('checklist');
      });

      var blocks = [].slice.call(prose.querySelectorAll(':scope > .blk'));
      if (blocks.length >= 5) {
        var details = document.createElement('details');
        details.className = 'more';
        var summary = document.createElement('summary');
        summary.textContent = UI.moreLabel;
        details.appendChild(summary);
        prose.insertBefore(details, blocks[2]);
        // move everything from the third block to the end, in order, including
        // tables, notes and comparisons that sit between them
        var node = blocks[2];
        while (node) {
          var next = node.nextElementSibling;
          details.appendChild(node);
          node = next;
        }
      }
    });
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
    decorate();
    wireTool();
  }

  try { localStorage.setItem(STORE_KEY, LANG); } catch (e) {}

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
