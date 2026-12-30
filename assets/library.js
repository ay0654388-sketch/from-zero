/* Resources library renderer. Data comes from assets/content/library-<lang>.js */
(function () {
  'use strict';

  var LANGS = window.SITE_LANGS || [];
  var LANG = (document.documentElement.getAttribute('lang') || 'ar').toLowerCase();
  var D = (window.SITE_LIBRARY || {})[LANG];
  if (!D) {
    document.body.innerHTML = '<p style="padding:24px;font-family:sans-serif">Missing library data for "' + LANG + '".</p>';
    return;
  }

  var UI = D.ui;
  var nf = new Intl.NumberFormat(D.locale);
  var CATS = {};
  D.categories.forEach(function (c) { CATS[c.id] = c.name; });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n(v) { return nf.format(v); }
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[\u0640\u064B-\u0652]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه');
  }

  function head() {
    var links = LANGS.map(function (l) {
      var cur = l.code === LANG;
      return '<a href="../' + l.code + '/library.html" hreflang="' + l.code + '" lang="' + l.code + '"' +
        (cur ? ' aria-current="true"' : '') + '>' + esc(l.name) + '</a>';
    }).join('');
    return '<a class="skip" href="#main">' + esc(UI.skip) + '</a>' +
      '<header class="topbar"><div class="wrap topbar-inner">' +
        '<a class="brand" href="./"><span class="brand-mark" aria-hidden="true">0</span>' +
          '<span><span class="brand-name">' + esc(UI.brand) + '</span>' +
          '<span class="brand-sub">' + esc(UI.brandSub) + '</span></span></a>' +
        '<a class="topnav" href="./">' + esc(UI.guideLink) + '</a>' +
        '<nav class="langs" aria-label="' + esc(UI.langLabel) + '">' + links + '</nav>' +
      '</div></header>';
  }

  function hero() {
    return '<section class="hero lib-hero"><div class="wrap">' +
      '<p class="kicker">' + esc(UI.kicker) + '</p>' +
      '<h1>' + esc(UI.title) + '</h1>' +
      '<p class="hero-lead">' + esc(UI.lead) + '</p>' +
      '<p class="lib-count-row"><span class="lib-count" id="lib-count" aria-live="polite">' +
        esc(UI.count.replace('{n}', n(D.entries.length))) + '</span>' +
        '<button type="button" class="lib-clear" id="lib-clear" hidden>' +
          '<span aria-hidden="true">✕</span>' + esc(UI.clearFilter) + '</button></p>' +
      '</div></section>';
  }

  function controls() {
    return '<div class="lib-controls"><div class="wrap">' +
      '<div class="search">' +
        '<label for="lib-q">' + esc(UI.searchLabel) + '</label>' +
        '<input id="lib-q" type="search" inputmode="search" autocomplete="off" placeholder="' + esc(UI.searchPlaceholder) + '">' +
      '</div>' +
      '<div class="filters" id="lib-cats" role="group" aria-label="' + esc(UI.searchLabel) + '">' +
        '<button type="button" class="chip" data-cat="all" aria-pressed="true">' + esc(UI.all) + '</button>' +
        D.categories.map(function (c) {
          return '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.name) + '</button>';
        }).join('') +
      '</div>' +
    '</div></div>';
  }

  function card(e) {
    return '<li class="res-card" data-cat="' + esc(e.cat) + '">' +
      '<p class="res-cat">' + esc(CATS[e.cat] || '') + '</p>' +
      '<h3 class="res-title"><a href="' + esc(e.url) + '" target="_blank" rel="noopener noreferrer">' + esc(e.title) +
        '<svg class="ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9L9 3M9 3H4.5M9 3v4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a></h3>' +
      '<p class="res-desc">' + esc(e.desc) + '</p>' +
      '<dl class="res-meta">' +
        '<div><dt>' + esc(UI.forLabel) + '</dt><dd>' + esc(e.audience) + '</dd></div>' +
        '<div><dt>' + esc(UI.levelLabel) + '</dt><dd>' + esc(e.level) + '</dd></div>' +
        '<div><dt>' + esc(UI.langOfLabel) + '</dt><dd>' + esc(e.lang) + '</dd></div>' +
        '<div><dt>' + esc(UI.freeLabel) + '</dt><dd>' + esc(e.free) + '</dd></div>' +
      '</dl>' +
      '<a class="res-open" href="' + esc(e.url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(UI.openLabel) + ' <span aria-hidden="true">↗</span>' +
        '<span class="visually-hidden">' + esc(UI.external) + '</span></a>' +
    '</li>';
  }

  function footer() {
    return '<footer class="footer"><div class="wrap">' +
      '<p><span class="foot-brand">' + esc(D.footer.brand) + '</span> ' + esc(D.footer.tagline) + '</p>' +
      D.footer.lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') +
      '<p class="small">' + esc(UI.note) + '</p>' +
      '</div></footer>';
  }

  function render() {
    document.title = D.meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (!desc) { desc = document.createElement('meta'); desc.name = 'description'; document.head.appendChild(desc); }
    desc.content = D.meta.description;

    document.body.insertAdjacentHTML('afterbegin',
      head() + hero() + controls() +
      '<main id="main"><div class="wrap">' +
        '<ul class="res-grid" id="lib-grid">' + D.entries.map(card).join('') + '</ul>' +
        '<p class="lib-empty" id="lib-empty" hidden><strong>' + esc(UI.empty) + '</strong>' + esc(UI.emptyHint) + '</p>' +
      '</div></main>' + footer());

    wire();
  }

  function wire() {
    var q = document.getElementById('lib-q');
    var grid = document.getElementById('lib-grid');
    var empty = document.getElementById('lib-empty');
    var count = document.getElementById('lib-count');
    var clear = document.getElementById('lib-clear');
    var chips = [].slice.call(document.querySelectorAll('.chip'));
    var items = [].slice.call(grid.children).map(function (li) {
      return { el: li, cat: li.getAttribute('data-cat'), text: norm(li.textContent) };
    });
    var activeCat = 'all';
    var STORE_LIB = 'minalsifr.lib';

    function saveState() {
      try { localStorage.setItem(STORE_LIB, JSON.stringify({ cat: activeCat, q: q.value })); } catch (e) {}
    }
    function restoreState() {
      var saved;
      try { saved = JSON.parse(localStorage.getItem(STORE_LIB) || 'null'); } catch (e) { saved = null; }
      if (!saved || typeof saved !== 'object') return;
      if (typeof saved.q === 'string') q.value = saved.q;
      var match = chips.filter(function (c) { return c.getAttribute('data-cat') === saved.cat; })[0];
      if (match) {
        activeCat = saved.cat;
        chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o === match)); });
        revealChip(match);
      }
    }

    /* The filter row scrolls sideways, so a restored filter can sit outside the
       visible strip and the page then looks like it lost most of the list.
       Bring the chip the visitor is filtering by into the middle of the row. */
    function revealChip(chip) {
      var row = chip.parentNode;
      var c = chip.getBoundingClientRect();
      var f = row.getBoundingClientRect();
      if (!f.width) return;
      row.scrollLeft += (c.left - f.left) - (f.width - c.width) / 2;
    }

    function apply() {
      var term = norm(q.value.trim());
      var shown = 0;
      items.forEach(function (it) {
        var ok = (activeCat === 'all' || it.cat === activeCat) && (!term || it.text.indexOf(term) !== -1);
        it.el.hidden = !ok;
        if (ok) shown++;
      });
      empty.hidden = shown !== 0;
      grid.hidden = shown === 0;
      /* The badge is the only place the library's size is stated, so a narrowed
         list always names the total it came from: "6 of 46", never a bare "6"
         that reads like the whole library shrank. */
      var narrowed = activeCat !== 'all' || term !== '';
      count.textContent = narrowed && UI.countOf
        ? UI.countOf.replace('{n}', n(shown)).replace('{total}', n(items.length))
        : (shown === 1 && UI.countOne ? UI.countOne : UI.count.replace('{n}', n(shown)));
      /* a filtered library always offers the way back to all of it */
      clear.hidden = !narrowed;
      saveState();
    }

    q.addEventListener('input', apply);
    clear.addEventListener('click', function () {
      q.value = '';
      activeCat = 'all';
      chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-cat') === 'all')); });
      document.querySelector('.filters').scrollLeft = 0;
      apply();
      q.focus();
    });
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        activeCat = c.getAttribute('data-cat');
        chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o === c)); });
        apply();
      });
    });
    restoreState();
    apply();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
