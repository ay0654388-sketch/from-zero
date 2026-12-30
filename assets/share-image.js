/* From Zero — the plan as an image.
   Draws the plan the visitor just built onto a 1080x1350 canvas and returns a PNG.
   No library, no network: canvas 2D, the site's own fonts and colours, so it works
   offline exactly like the rest of the site. app.js prepares the numbers. */
(function () {
  'use strict';

  var W = 1080, H = 1350, PAD = 72, CW = W - PAD * 2;
  var ADDRESS = 'ay0654388-sketch.github.io/from-zero';

  var COL = {
    bg: '#f7f4ee', surface: '#fffdf8', surface2: '#fbf8f1',
    ink: '#17150f', muted: '#5f584c', line: '#e6ded0', lineStrong: '#d6ccba',
    accent: '#11604b', accentDeep: '#0c4436', accentSoft: '#e6f0ea',
    warm: '#a9631a', warmSoft: '#f8ecd9', mock: '#4a3a75',
    cream: '#fffdf8', creamMuted: 'rgba(255,253,248,.72)'
  };

  var KIND = {
    learn: COL.accent,
    spare: COL.warm,
    review: COL.warm,
    light: '#c08a3e',
    mock: COL.mock,
    rest: '#e3dac9'
  };

  function rr(ctx, x, y, w, h, r) {
    var k = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + k, y);
    ctx.arcTo(x + w, y, x + w, y + h, k);
    ctx.arcTo(x + w, y + h, x, y + h, k);
    ctx.arcTo(x, y + h, x, y, k);
    ctx.arcTo(x, y, x + w, y, k);
    ctx.closePath();
  }

  function font(weight, size, family) { return weight + ' ' + size + 'px ' + family; }

  /* one text call: sets everything, so nothing leaks between draws */
  function txt(ctx, s, x, y, o) {
    ctx.save();
    ctx.font = font(o.weight || 400, o.size, o.family);
    ctx.fillStyle = o.color || COL.ink;
    ctx.direction = o.dir || 'ltr';
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'alphabetic';
    if (o.spacing && 'letterSpacing' in ctx) ctx.letterSpacing = o.spacing;
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  function width(ctx, s, o) {
    ctx.save();
    ctx.font = font(o.weight || 400, o.size, o.family);
    if (o.spacing && 'letterSpacing' in ctx) ctx.letterSpacing = o.spacing;
    var w = ctx.measureText(s).width;
    ctx.restore();
    return w;
  }

  /* largest size at or below max that keeps s inside maxW */
  function fit(ctx, s, o, maxW, max, min) {
    var probe = 100;
    var w100 = width(ctx, s, { weight: o.weight, family: o.family, size: probe, spacing: o.spacing });
    var size = Math.floor(maxW / (w100 / probe));
    return Math.max(min, Math.min(max, size));
  }

  function draw(spec) {
    var rtl = spec.dir === 'rtl';
    var fam = spec.family;
    var c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    var ctx = c.getContext('2d');

    /* start-edge coordinate: 0 is the left margin in English, the right one in Arabic */
    function X(off) { return rtl ? W - PAD - off : PAD + off; }
    function boxX(off, w) { return rtl ? W - PAD - off - w : PAD + off; }
    function text(s, off, y, o) {
      o = Object.assign({}, o, { family: fam, dir: o.dir || spec.dir, align: rtl ? 'right' : 'left' });
      txt(ctx, s, X(off), y, o);
    }
    function startBox(off, y, w, h, r, fill, stroke) {
      rr(ctx, boxX(off, w), y, w, h, r);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
    }

    ctx.fillStyle = COL.bg;
    ctx.fillRect(0, 0, W, H);

    /* ---- brand ---- */
    startBox(0, 72, 68, 68, 20, COL.accent);
    txt(ctx, spec.brandMark, boxX(0, 68) + 34, 72 + 36, {
      family: fam, size: 34, weight: 600, color: COL.cream, align: 'center', baseline: 'middle', dir: 'ltr'
    });
    text(spec.brand, 88, 104, { size: 38, weight: 600 });
    text(spec.brandSub, 88, 138, { size: 23, weight: 400, color: COL.muted });

    /* ---- kicker ---- */
    var kSize = 23;
    var kw = width(ctx, spec.kicker, { weight: 600, family: fam, size: kSize, spacing: rtl ? '0px' : '1.2px' }) + 40;
    startBox(0, 176, kw, 46, 23, COL.accentSoft, '#cfe0d7');
    txt(ctx, spec.kicker, rtl ? X(0) - 20 : X(0) + 20, 176 + 24, {
      family: fam, size: kSize, weight: 600, color: COL.accentDeep,
      align: rtl ? 'right' : 'left', baseline: 'middle', dir: spec.dir, spacing: rtl ? '0px' : '1.2px'
    });

    /* ---- headline: the exam date, the one deadline in the plan ---- */
    text(spec.examLine, 0, 306, { size: 58, weight: 700 });
    text(spec.rangeLine, 0, 362, { size: 25, weight: 400, color: COL.muted });

    /* ---- the four facts, same numbers as the page ---- */
    var gapF = 14, fw = (CW - gapF * 3) / 4, fy = 414, fh = 148;
    spec.facts.forEach(function (f, i) {
      var off = i * (fw + gapF);
      startBox(off, fy, fw, fh, 16, f.key ? COL.accentSoft : COL.surface, f.key ? '#cfe0d7' : COL.line);
      text(f.value, off + 22, fy + 84, {
        size: 62, weight: 700, color: f.key ? COL.accentDeep : COL.ink, dir: 'ltr', align: rtl ? 'right' : 'left'
      });
      text(f.label, off + 22, fy + 124, { size: 21, weight: 400, color: COL.muted });
    });

    text(spec.perDayLine, 0, 618, { size: 26, weight: 400, color: COL.muted });

    paint({ canvas: c, ctx: ctx, X: X, boxX: boxX, text: text, startBox: startBox, rtl: rtl, fam: fam }, spec);
    return c;
  }

  /* the shape of the weeks: one row per week, one cell per day, aligned to the
     weekday so the rest day reads as a clean column and the revision run-up as a
     warm tail. Every cell is a real day of this plan. */
  function paint(o, spec) {
    var ctx = o.ctx, rtl = o.rtl, fam = o.fam;
    var days = spec.days, firstCol = spec.firstCol, weekStart = spec.weekStart;
    var colW = CW / 7, gap = 6, top = 712, availH = 1002 - top;
    var rows = Math.max(1, Math.ceil((firstCol + days.length) / 7));
    var cellH = Math.max(9, Math.min(80, availH / rows - gap));
    var cellW = colW - gap;

    /* weekday letters over the columns */
    spec.weekdays.forEach(function (letter, c) {
      txt(ctx, letter, o.boxX(c * colW, cellW) + cellW / 2, top - 22, {
        family: fam, size: 21, weight: 600, color: COL.muted, align: 'center', dir: spec.dir
      });
    });

    days.forEach(function (d, i) {
      var pos = firstCol + i;
      var col = pos % 7, row = Math.floor(pos / 7);
      var y = top + row * (cellH + gap);
      rr(ctx, o.boxX(col * colW, cellW), y, cellW, cellH, Math.min(9, cellH / 3));
      ctx.fillStyle = KIND[d.kind] || COL.line;
      ctx.fill();
    });

    /* legend, one swatch per kind that is actually in this plan */
    var ly = 1042;
    var lx = 0;
    spec.legend.forEach(function (item) {
      var lw = width(ctx, item.label, { weight: 500, family: fam, size: 23 });
      o.startBox(lx, ly, 24, 24, 7, item.color);
      txt(ctx, item.label, rtl ? o.X(lx + 34) : o.X(lx + 34), ly + 13, {
        family: fam, size: 23, weight: 500, color: COL.muted,
        align: rtl ? 'right' : 'left', baseline: 'middle', dir: spec.dir
      });
      lx += 34 + lw + 34;
    });

    /* the address, as large as the width allows: it is the whole point of the image */
    var bandY = 1112;
    ctx.fillStyle = COL.accentDeep;
    ctx.fillRect(0, bandY, W, H - bandY);
    o.text(spec.cta, 0, bandY + 56, { size: 25, weight: 500, color: COL.creamMuted });
    var urlSize = fit(ctx, ADDRESS, { weight: 600, family: fam }, CW, 60, 30);
    txt(ctx, ADDRESS, rtl ? o.X(0) : o.X(0), bandY + 56 + urlSize + 26, {
      family: fam, size: urlSize, weight: 600, color: COL.cream,
      align: rtl ? 'right' : 'left', dir: 'ltr'
    });
  }

  function render(spec) {
    return new Promise(function (resolve, reject) {
      var canvas = draw(spec);
      if (!canvas.toBlob) { reject(new Error('toBlob unavailable')); return; }
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob); else reject(new Error('empty blob'));
      }, 'image/png');
    });
  }

  window.PlanImage = { render: render, draw: draw, ADDRESS: ADDRESS, COL: COL, KIND: KIND, W: W, H: H, PAD: PAD, CW: CW, font: font, txt: txt, width: width, fit: fit, rr: rr };
})();
