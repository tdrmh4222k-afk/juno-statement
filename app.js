/* JUNO HAIR Myeongdong — menu, detailed order statement, Apple Pencil signature.
   Pure helpers are exposed on window.Juno so they can be checked outside the page. */
(function (global) {
  'use strict';

  var I18N = global.JUNO_I18N || {};
  var LANGS = ['ko', 'en', 'zh', 'ja'];

  var SANS = '"Pretendard Variable", Pretendard, -apple-system, "Apple SD Gothic Neo", "Hiragino Sans", "PingFang SC", sans-serif';
  var SERIF = '"Bodoni Moda", Georgia, "Times New Roman", serif';

  var MEMBERSHIP = [
    { key: 'none', rate: 0 },
    { key: 'blue', rate: 0.10 },
    { key: 'red', rate: 0.15 },
    { key: 'black', rate: 0.20 }
  ];

  var PREMIUM = [
    { key: 'none', rate: 0, amount: 0 },
    { key: 'p2m', rate: 0.15, amount: 2000000 },
    { key: 'p1m', rate: 0.15, amount: 1000000 },
    { key: 'p500', rate: 0.10, amount: 500000 }
  ];

  var PACKAGE = [
    { key: 'none', rate: 0 },
    { key: 's20', rate: 0.20 },
    { key: 's10', rate: 0.15 },
    { key: 's5', rate: 0.10 }
  ];

  /* One statement, one table: a premium membership and a session package both take a
     share off the cover price of a line, so the single benefit column offers them
     together (premium first, then the session packages). */
  var BENEFITS = PREMIUM.concat(PACKAGE.filter(function (o) { return o.key !== 'none'; }));

  function benefitMeta(key, lang) {
    var f = (I18N[lang] || I18N.ko || {}).form || {};
    var fko = (I18N.ko || {}).form || {};
    var groups = f.benefitGroups || {};
    var groupsKo = fko.benefitGroups || {};
    for (var pi = 0; pi < PREMIUM.length; pi++) {
      if (PREMIUM[pi].key === key) {
        return {
          kind: 'premium', index: pi, rate: PREMIUM[pi].rate, amount: PREMIUM[pi].amount,
          group: groups.premium || 'Premium', groupKo: groupsKo.premium || '프리미엄 회원권',
          label: (f.premiumOptions || [])[pi] || key,
          labelKo: (fko.premiumOptions || [])[pi] || ''
        };
      }
    }
    for (var si = 0; si < PACKAGE.length; si++) {
      if (PACKAGE[si].key === key) {
        return {
          kind: 'package', index: si, rate: PACKAGE[si].rate, amount: 0,
          group: groups.package || 'Package', groupKo: groupsKo.package || '트리트먼트 시술 횟수권',
          label: (f.packageOptions || [])[si] || key,
          labelKo: (fko.packageOptions || [])[si] || ''
        };
      }
    }
    return null;
  }

  /* Treatments and care rituals, each with its own price. The defaults come from the
     brief; the stylist's own numbers live in this browser (see treatPrices below),
     so every treatment price can be set separately. */
  var TREATS = [
    { key: 'treat:0', price: 150000 },
    { key: 'treat:1', price: 200000 },
    { key: 'treat:2', price: 300000 },
    { key: 'treat:3', price: 300000 },
    { key: 'headSpa', price: 200000 }
  ];

  /* The quick rates offered for a single line, plus a free entry. */
  var DISCOUNTS = [0, 5, 10, 15, 20, 25, 30, 40, 50];

  /* ---------------- pure helpers ---------------- */

  function nf(n) {
    var v = Math.round(Number(n) || 0);
    return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function parseMoney(value) {
    var s = String(value == null ? '' : value).replace(/[^\d]/g, '');
    if (!s) return 0;
    if (s.length > 12) s = s.slice(0, 12);
    return parseInt(s, 10) || 0;
  }

  function findOption(list, key) {
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return list[0];
  }

  function membershipRate(key) {
    return findOption(MEMBERSHIP, key).rate;
  }

  function clipRate(value) {
    var n = Math.round(Number(value) || 0);
    return Math.max(0, Math.min(100, n));
  }

  /* "12", "12.5", "12,5" all read as a rate; money parsing would turn 12.5 into 125. */
  function parsePercent(value) {
    var s = String(value == null ? '' : value).replace(',', '.').replace(/[^\d.]/g, '');
    var n = parseFloat(s);
    if (!isFinite(n)) return 0;
    return clipRate(n);
  }

  function computeRow(row, memRate) {
    var base = Math.max(0, Math.round(Number(row && row.base) || 0));
    var memDisc = Math.round(base * (memRate || 0));
    var key = row && row.benKey;
    var opt = null;
    for (var bi = 0; bi < BENEFITS.length; bi++) if (BENEFITS[bi].key === key) opt = BENEFITS[bi];
    var benDisc = Math.round(base * (opt ? opt.rate : 0));
    var discRate = clipRate(row && row.disc);
    var itemDisc = Math.round(base * discRate / 100);
    var after = (row && row.manual)
      ? Math.max(0, Math.round(Number(row.after) || 0))
      : Math.max(0, base - memDisc - benDisc - itemDisc);
    return {
      base: base, memDisc: memDisc, benDisc: benDisc,
      discRate: discRate, itemDisc: itemDisc,
      after: after, benefit: opt ? opt.key : 'none'
    };
  }

  function computeTotals(rows, membershipKey) {
    var rate = membershipRate(membershipKey);
    var total = 0;
    for (var i = 0; i < (rows || []).length; i++) total += computeRow(rows[i], rate).after;
    return { treatment: total };
  }

  /* A saved statement carries its own amounts; only fill gaps by calculating. */
  function normalizeRow(row) {
    if (!row) return null;
    var base = Math.max(0, Math.round(Number(row.base) || 0));
    var key = row.benKey || (row.premKey && row.premKey !== 'none' ? row.premKey : '') ||
      (row.pkgKey && row.pkgKey !== 'none' ? row.pkgKey : '') || 'none';
    var meta = benefitMeta(key, 'ko');
    var memDisc = row.memDisc != null ? Math.max(0, Math.round(Number(row.memDisc) || 0)) : 0;
    var benDisc = row.benDisc != null ? Math.max(0, Math.round(Number(row.benDisc) || 0)) : Math.round(base * (meta ? meta.rate : 0));
    var discRate = clipRate(row.disc);
    /* the line discount is always the rate on the cover price, so a saved record
       recomputed later comes out the same */
    var itemDisc = Math.round(base * discRate / 100);
    var after = row.after != null ? Math.max(0, Math.round(Number(row.after) || 0)) : Math.max(0, base - memDisc - benDisc - itemDisc);
    return {
      svc: String(row.svc || ''), svcKey: row.svcKey || '', base: base, memDisc: memDisc, benDisc: benDisc,
      disc: discRate, itemDisc: itemDisc, after: after, benKey: key
    };
  }

  function inferSvcKey(name) {
    var target = String(name || '').trim();
    if (!target) return '';
    for (var ti = 0; ti < TREATS.length; ti++) {
      if (svcByKey(TREATS[ti].key, 'ko') === target) return TREATS[ti].key;
      for (var tl = 0; tl < LANGS.length; tl++) {
        var tf = (I18N[LANGS[tl]] || {}).form;
        if (tf && (tf.treats || [])[ti] === target) return TREATS[ti].key;
      }
    }
    for (var li = 0; li < LANGS.length; li++) {
      var m = (I18N[LANGS[li]] || {}).menu;
      if (!m) continue;
      if (m.scalpTitle === target) return 'scalp';
      if (m.headSpaTitle === target) return 'headSpa';
      for (var i = 0; i < (m.items || []).length; i++) {
        if (m.items[i].n === target) return 'item:' + i;
      }
      for (var j = 0; j < (m.clinic || []).length; j++) {
        if (m.clinic[j].n === target) return 'clinic:' + j;
      }
      for (var pj = 0; pj < (m.partial || []).length; pj++) {
        if (m.partial[pj].n === target) return 'partial:' + pj;
      }
    }
    return '';
  }

  function svcByKey(key, lang) {
    var pack = (I18N[lang] || I18N.ko) || {};
    var m = pack.menu;
    if (!m || !key) return '';
    if (key.indexOf('treat:') === 0) {
      var tIdx = parseInt(key.slice(6), 10);
      var treats = (pack.form && pack.form.treats) || [];
      return treats[tIdx] || '';
    }
    if (key === 'scalp') return m.scalpTitle || '';
    if (key === 'headSpa') return m.headSpaTitle || '';
    if (key.indexOf('item:') === 0) {
      var idx = parseInt(key.slice(5), 10);
      return (m.items && m.items[idx] && m.items[idx].n) || '';
    }
    if (key.indexOf('clinic:') === 0) {
      var cidx = parseInt(key.slice(7), 10);
      return (m.clinic && m.clinic[cidx] && m.clinic[cidx].n) || '';
    }
    if (key.indexOf('partial:') === 0) {
      var pidx = parseInt(key.slice(8), 10);
      return (m.partial && m.partial[pidx] && m.partial[pidx].n) || '';
    }
    return '';
  }

  function koNameOf(name, svcKey) {
    var key = svcKey || inferSvcKey(name);
    if (!key) return '';
    return svcByKey(key, 'ko');
  }

  function sumRows(rows) {
    var total = 0;
    for (var i = 0; i < (rows || []).length; i++) total += Math.max(0, Math.round(Number(rows[i] && rows[i].after) || 0));
    return total;
  }

  function t(path, lang) {
    var code = lang || 'ko';
    var node = I18N[code] || I18N.ko || {};
    var parts = String(path).split('.');
    for (var i = 0; i < parts.length; i++) {
      if (node == null) break;
      node = node[parts[i]];
    }
    if (node == null && I18N.ko) {
      node = I18N.ko;
      for (var j = 0; j < parts.length; j++) {
        if (node == null) break;
        node = node[parts[j]];
      }
    }
    return node;
  }

  function dateParts(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
    if (!m) return null;
    return { y: +m[1], m: +m[2], d: +m[3] };
  }

  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function formatDate(iso, lang) {
    var p = dateParts(iso);
    if (!p) return '';
    if (lang === 'en') return MON[p.m - 1] + ' ' + p.d + ', ' + p.y;
    if (lang === 'ko') return p.y + '년 ' + p.m + '월 ' + p.d + '일';
    return p.y + '年' + p.m + '月' + p.d + '日';
  }

  function isoToday() {
    var d = new Date();
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + mm + '-' + dd;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function fill(str, vars) {
    return String(str == null ? '' : str).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] != null ? vars[k] : m;
    });
  }

  /* ---------------- statement → PNG ---------------- */

  function setFont(c, size, weight, family, italic) {
    c.font = (italic ? 'italic ' : '') + (weight || 400) + ' ' + size + 'px ' + family;
  }

  function wrapText(c, text, maxW, size, weight, family) {
    setFont(c, size, weight || 400, family || SANS);
    var lines = [];
    String(text == null ? '' : text).split(/\n/).forEach(function (paragraph) {
      var words = paragraph.split(/\s+/).filter(function (w) { return w.length; });
      if (!words.length) { lines.push(''); return; }
      var line = '';
      for (var i = 0; i < words.length; i++) {
        var word = words[i];
        var candidate = line ? line + ' ' + word : word;
        if (c.measureText(candidate).width <= maxW) { line = candidate; continue; }

        if (c.measureText(word).width > maxW) {
          /* a token wider than the box (CJK sentence, long word): break it by character,
             continuing from whatever is already on this line */
          var chars = Array.from(word);
          var cursor = line ? line + ' ' : '';
          for (var j = 0; j < chars.length; j++) {
            if (cursor && c.measureText(cursor + chars[j]).width > maxW) {
              lines.push(cursor.replace(/\s+$/, ''));
              cursor = '';
            }
            cursor += chars[j];
          }
          line = cursor;
          continue;
        }

        lines.push(line);
        line = word;
      }
      if (line) lines.push(line);
    });
    return lines;
  }

  function fitText(c, text, maxW, size, weight, family) {
    setFont(c, size, weight || 400, family || SANS);
    var str = String(text == null ? '' : text);
    if (c.measureText(str).width <= maxW) return str;
    var out = str;
    while (out.length > 1 && c.measureText(out + '…').width > maxW) out = out.slice(0, -1);
    return out + '…';
  }

  function drawStatement(rec, opts) {
    opts = opts || {};
    var lang = I18N[rec.lang] ? rec.lang : 'ko';
    var L = I18N[lang] || {};
    var F = L.form || {};
    var Lko = I18N.ko || {};
    var Fko = Lko.form || {};
    var showKo = lang !== 'ko';
    function biLabel(val, koVal, sep) {
      val = val || '';
      if (!showKo || !koVal || koVal === val) return val;
      return val + (sep || ' · ') + koVal;
    }
    var scale = opts.scale || 2;
    var make = opts.makeCanvas || function () { return document.createElement('canvas'); };
    var sigImg = opts.signatureImage || null;

    var INK = '#1d1d1b', INK2 = '#3d3a34', MUTED = '#8b8578', GOLD = '#a9854f',
      GOLD_SOFT = '#d9c49b', LINE = '#ded3bd', LINE_SOFT = '#e9e0cd',
      BAND = '#f7f2e6', PAPER = '#fffdf8';

    var W = 1240, MARGIN = 64, CW = W - MARGIN * 2;

    /* measurement */
    var probe = make();
    probe.width = 8; probe.height = 8;
    var pc = probe.getContext('2d');

    var memRate = membershipRate(rec.membership);
    /* every line of the one table; older statements kept two separate lists */
    var rows = (rec.rows1 || []).concat(rec.rows2 || []).slice(0, 10).map(function (r) { return normalizeRow(r); });
    if (!rows.length) rows = [null];
    while (rows.length < 4) rows.push(null);

    var noteW = 404;
    var note1 = wrapText(pc, F.note1 || '', noteW, 10, 400, SANS);
    var note1Ko = showKo && Fko.note1 ? wrapText(pc, Fko.note1, noteW, 9, 400, SANS) : [];
    var note2 = wrapText(pc, F.note2 || '', noteW, 10, 400, SANS);
    var note2Ko = showKo && Fko.note2 ? wrapText(pc, Fko.note2, noteW, 9, 400, SANS) : [];
    var memoText = String(rec.memo || '').trim();
    var memoLines = memoText ? wrapText(pc, memoText, noteW, 10.5, 400, SANS).slice(0, 5) : [];

    var agreeLines = wrapText(pc, F.agreement || '', CW - 160, 14.5, 600, SANS);
    var agreeKoLines = showKo && Fko.agreement ? wrapText(pc, Fko.agreement, CW - 160, 11.5, 500, SANS) : [];
    var legalLines = wrapText(pc, F.legal || '', CW - 40, 9.5, 400, SANS);
    var legalKoLines = showKo && Fko.legal ? wrapText(pc, Fko.legal, CW - 40, 8.5, 400, SANS) : [];

    var THEAD = showKo ? 64 : 56, ROW = 46, TFOOT = 44, GAP = 26;

    var yBrand = MARGIN;
    var yRule = yBrand + 92;
    var yInfo = yRule + 32;
    var yTable = yInfo + 70;
    var yTotal = yTable + THEAD + rows.length * ROW + GAP;
    var yPay = yTotal + 58 + 26;

    var payH = 34 + 3 * 40 + 44;
    var notesH = 8 + note1.length * 14 + note1Ko.length * 12 + 8 + note2.length * 14 + note2Ko.length * 12 + 22 + 16 + Math.max(3, memoLines.length) * 16 + 16;
    var blockH = Math.max(payH, notesH);

    var yAgree = yPay + blockH + 34;
    var agreeH = agreeLines.length * 21 + (agreeKoLines.length ? 4 + agreeKoLines.length * 16 : 0);
    var ySign = yAgree + Math.max(60, agreeH + 26);
    var yLegal = ySign + 128;
    var legalH = legalLines.length * 13 + (legalKoLines.length ? 4 + legalKoLines.length * 12 : 0);
    var yFooter = yLegal + Math.max(36, legalH + 14);
    var height = yFooter + 64;

    var cvs = make();
    cvs.width = Math.round(W * scale);
    cvs.height = Math.round(height * scale);
    var c = cvs.getContext('2d');
    c.scale(scale, scale);
    c.fillStyle = PAPER;
    c.fillRect(0, 0, W, height);

    /* ---- text helpers ---- */
    function txt(str, x, y, o) {
      o = o || {};
      setFont(c, o.size || 12, o.weight || 400, o.family || SANS, o.italic);
      c.fillStyle = o.color || INK;
      c.textBaseline = 'alphabetic';
      c.textAlign = 'left';
      var tracking = o.tracking || 0;
      if (!tracking) {
        c.textAlign = o.align || 'left';
        c.fillText(String(str), x, y);
        return;
      }
      var chars = Array.from(String(str));
      var total = 0, i;
      for (i = 0; i < chars.length; i++) total += c.measureText(chars[i]).width + (i < chars.length - 1 ? tracking : 0);
      var cx = o.align === 'right' ? x - total : o.align === 'center' ? x - total / 2 : x;
      for (i = 0; i < chars.length; i++) {
        c.fillText(chars[i], cx, y);
        cx += c.measureText(chars[i]).width + tracking;
      }
    }

    function hline(x1, x2, y, color, width) {
      c.beginPath();
      c.moveTo(x1, y);
      c.lineTo(x2, y);
      c.strokeStyle = color || LINE;
      c.lineWidth = width || 1;
      c.stroke();
    }

    function goldRule(y) {
      var g = c.createLinearGradient(MARGIN, 0, W - MARGIN, 0);
      g.addColorStop(0, GOLD);
      g.addColorStop(0.55, GOLD);
      g.addColorStop(1, 'rgba(169,133,79,0.12)');
      c.beginPath();
      c.moveTo(MARGIN, y);
      c.lineTo(W - MARGIN, y);
      c.strokeStyle = g;
      c.lineWidth = 1.4;
      c.stroke();
    }

    function scissors(x, y, s) {
      c.save();
      c.strokeStyle = GOLD;
      c.lineWidth = 1.25;
      c.beginPath(); c.arc(x + s * 0.2, y + s * 0.78, s * 0.19, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(x + s * 0.2, y + s * 0.22, s * 0.19, 0, Math.PI * 2); c.stroke();
      c.beginPath();
      c.moveTo(x + s * 0.33, y + s * 0.71); c.lineTo(x + s * 0.94, y + s * 0.07);
      c.moveTo(x + s * 0.33, y + s * 0.29); c.lineTo(x + s * 0.94, y + s * 0.93);
      c.stroke();
      c.restore();
    }

    /* ---- brand lockup ---- */
    scissors(MARGIN, yBrand + 4, 22);

    var brandX = MARGIN + 30;
    var brandSize = 42;
    setFont(c, brandSize, 600, SERIF);
    txt('JUNO HAIR', brandX, yBrand + 40, { size: brandSize, weight: 600, family: SERIF, tracking: 2.4 });
    var brandW = 0;
    Array.from('JUNO HAIR').forEach(function (ch, i, arr) {
      brandW += c.measureText(ch).width + (i < arr.length - 1 ? 2.4 : 0);
    });

    var xMark = brandX + brandW + 22;
    txt('×', xMark, yBrand + 34, { size: 22, family: SERIF, color: GOLD });

    setFont(c, 23, 700, SANS);
    var timesW = 22;
    txt(L.meta ? L.meta.stylistKo || '박사무엘' : '박사무엘', xMark + timesW + 14, yBrand + 38, { size: 23, weight: 700, family: SANS, color: INK });

    txt('STYLIST ' + ((L.meta && L.meta.stylistEn) || 'SAMUEL PARK') + '  ·  ' + biLabel(L.meta && L.meta.place, Lko.meta && Lko.meta.place),
      brandX, yBrand + 68, { size: 9.5, weight: 600, color: GOLD, tracking: 2.2 });

    /* document title, right */
    txt(F.title || '', W - MARGIN, yBrand + 28, { size: 24, weight: 700, align: 'right' });
    if (showKo && Fko.title && Fko.title !== F.title) {
      txt(Fko.title, W - MARGIN, yBrand + 46, { size: 12.5, weight: 500, color: MUTED, align: 'right' });
    }
    txt(formatDate(rec.date, lang), W - MARGIN, yBrand + 66, { size: 11.5, color: MUTED, align: 'right' });

    goldRule(yRule);

    /* ---- client / stylist / membership / date ---- */
    function drawImageInBox(img, bx, by, bw, bh, align) {
      if (!img || !img.width || !img.height) return;
      var ratio = Math.min(bw / img.width, bh / img.height);
      var dw = img.width * ratio, dh = img.height * ratio;
      var dx = align === 'right' ? bx + bw - dw : bx;
      var dy = by + (bh - dh) / 2;
      c.drawImage(img, dx, dy, dw, dh);
    }

    function infoCell(x, y, label, value, w, img) {
      txt(label, x, y, { size: 9, weight: 600, color: MUTED, tracking: 1.0 });
      if (img && img.width) {
        drawImageInBox(img, x, y + 4, w, 28, 'left');
      } else {
        txt(fitText(c, value, w, 14.5, 600, SANS), x, y + 26, { size: 14.5, weight: 600 });
      }
      hline(x, x + w, y + 34, LINE);
    }

    var infoW = (CW - 40) / 2;
    infoCell(MARGIN, yInfo, biLabel(F.designer, Fko.designer), rec.designer || '', infoW, opts.designerImage);

    var memLabel = biLabel(F.none || 'None', Fko.none || '없음');
    if (rec.membership === 'blue') memLabel = 'Blue 10%';
    if (rec.membership === 'red') memLabel = 'Red 15%';
    if (rec.membership === 'black') memLabel = 'Black 20%';
    infoCell(MARGIN + infoW + 40, yInfo, biLabel(F.membership, Fko.membership), memLabel, infoW);

    /* ---- tables ---- */
    var COLS = [
      { w: 330, align: 'left' },
      { w: 136, align: 'right' },
      { w: 170, align: 'right' },
      { w: 200, align: 'right' },
      { w: 130, align: 'right' },
      { w: 146, align: 'right' }
    ];

    function colX(cols, index) {
      var x = MARGIN;
      for (var i = 0; i < index; i++) x += cols[i].w;
      return x;
    }

    function drawTable(yTop, cols, headers, rows, kind) {
      var x = MARGIN;
      var wsum = 0;
      cols.forEach(function (col) { wsum += col.w; });

      c.fillStyle = BAND;
      c.fillRect(x, yTop, wsum, THEAD);

      for (var i = 0; i < cols.length; i++) {
        var hx = colX(cols, i);
        var col = cols[i];
        var pad = 10;
        var tx = col.align === 'right' ? hx + col.w - pad : hx + pad;
        var lines = String(headers[i] || '').split('\n');
        var lineH = 12;
        var baseY = yTop + THEAD / 2 - ((lines.length - 1) * lineH) / 2 + 3.5;
        for (var li = 0; li < lines.length; li++) {
          txt(fitText(c, lines[li], col.w - 16, 9.5, 600, SANS), tx, baseY + li * lineH, { size: 9.5, weight: 600, color: MUTED, align: col.align === 'right' ? 'right' : 'left' });
        }
      }

      hline(MARGIN, MARGIN + wsum, yTop, LINE);
      hline(MARGIN, MARGIN + wsum, yTop + THEAD, '#cbbfa5', 1.2);

      for (var r = 0; r < rows.length; r++) {
        var ry = yTop + THEAD + r * ROW;
        var row = rows[r];
        var mid = ry + ROW / 2;
        if (r % 2 === 1) {
          c.fillStyle = 'rgba(247, 242, 230, 0.42)';
          c.fillRect(MARGIN, ryRounded(ry), wsum, ROW);
        }
        if (row && (row.svc || row.base || row.after)) {
          /* service (+ Korean sub-label when in foreign language mode) */
          var koSub = lang !== 'ko' ? koNameOf(row.svc, row.svcKey) : '';
          if (koSub && koSub !== row.svc) {
            var svcMain = fitText(c, row.svc || '', cols[0].w - 20, 12, 500, SANS);
            txt(svcMain, MARGIN + 10, mid - 1, { size: 12, weight: 500 });
            txt(fitText(c, koSub, cols[0].w - 20, 9.5, 500, SANS), MARGIN + 10, mid + 13, { size: 9.5, weight: 500, color: MUTED });
          } else {
            var svc = fitText(c, row.svc || '', cols[0].w - 20, 12.5, 500, SANS);
            txt(svc, MARGIN + 10, mid + 4.5, { size: 12.5, weight: 500 });
          }

          var base = Math.max(0, Math.round(Number(row.base) || 0));

          /* base amount */
          var bx = colX(cols, 1) + cols[1].w - 10;
          txt(base ? nf(base) : '', bx, mid + 4.5, { size: 12.5, align: 'right', color: base ? INK : MUTED });

          /* membership discount */
          var mx = colX(cols, 2) + cols[2].w - 10;
          var memDisc = Math.max(0, Math.round(Number(row.memDisc) || 0));
          txt(memDisc ? '-' + nf(memDisc) : '–', mx, mid + 4.5, { size: 12, align: 'right', color: memDisc ? INK2 : MUTED });

          /* membership / session benefit */
          var bxp = colX(cols, 3) + cols[3].w - 10;
          var meta = benefitMeta(row.benKey, lang);
          var ben = Math.max(0, Math.round(Number(row.benDisc) || 0));
          if (meta && meta.kind && row.benKey !== 'none') {
            var benLabel = meta.label;
            if (showKo && meta.labelKo && meta.labelKo !== benLabel) benLabel = benLabel;
            txt(fitText(c, benLabel, cols[3].w - 20, 8.5, 500, SANS), bxp, mid - 3, { size: 8.5, weight: 500, color: GOLD, align: 'right' });
            txt('-' + nf(ben), bxp, mid + 12, { size: 12, align: 'right', color: INK2 });
          } else {
            txt('–', bxp, mid + 4.5, { size: 12, align: 'right', color: MUTED });
          }

          /* this row's own discount rate */
          var dx = colX(cols, 4) + cols[4].w - 10;
          var itemDisc = Math.max(0, Math.round(Number(row.itemDisc) || 0));
          var rate = Math.max(0, Math.min(100, Math.round(Number(row.disc) || 0)));
          if (rate > 0) {
            txt(rate + '%', dx, mid - 3, { size: 8.5, weight: 500, color: GOLD, align: 'right' });
            txt('-' + nf(itemDisc), dx, mid + 12, { size: 12, align: 'right', color: INK2 });
          } else {
            txt('–', dx, mid + 4.5, { size: 12, align: 'right', color: MUTED });
          }

          /* after */
          var ax = colX(cols, 5) + cols[5].w - 10;
          var after = Math.max(0, Math.round(Number(row.after) || 0));
          txt(after ? nf(after) : '', ax, mid + 4.5, { size: 13, weight: 700, align: 'right' });
        }
        hline(MARGIN, MARGIN + wsum, ry + ROW, LINE_SOFT);
      }
    }

    /* odd row tint helper (rounded float guard) */
    function ryRounded(v) { return v; }

    var totals = { treatment: sumRows(rows) };

    function hdr(val, koVal) { return biLabel(val, koVal, '\n'); }

    drawTable(yTable, COLS,
      [hdr(F.col.service, Fko.col.service), hdr(F.col.base, Fko.col.base), hdr(F.col.mem, Fko.col.mem), hdr(F.col.benefit, Fko.col.benefit), hdr(F.col.disc, Fko.col.disc), hdr(F.col.after, Fko.col.after)],
      rows);

    /* ---- grand total ---- */
    c.fillStyle = '#f1e8d6';
    c.fillRect(MARGIN, yTotal, CW, 54);
    hline(MARGIN, MARGIN + CW, yTotal, '#c9bda2', 1.2);
    hline(MARGIN, MARGIN + CW, yTotal + 54, '#c9bda2', 1.2);
    txt(biLabel(F.totalTreatment, Fko.totalTreatment), MARGIN + 18, yTotal + 34, { size: 12.5, weight: 600, color: INK2 });
    txt(nf(totals.treatment) + '  ' + (F.unit || ''), MARGIN + CW - 18, yTotal + 36, { size: 19, weight: 700, align: 'right' });

    /* ---- payments + notes ---- */
    var payW = 588;
    var payX = MARGIN;
    var notesX = MARGIN + payW + 24;
    var notesW = CW - payW - 24;

    c.strokeStyle = LINE;
    c.lineWidth = 1;
    c.strokeRect(payX, yPay, payW, payH);

    c.fillStyle = BAND;
    c.fillRect(payX + 0.5, yPay + 0.5, payW - 1, 33);

    txt(biLabel(F.payment, Fko.payment), payX + 12, yPay + 22, { size: 10, weight: 700, color: INK2 });
    txt(biLabel(F.amount, Fko.amount), payX + payW - 12, yPay + 22, { size: 10, weight: 700, color: INK2, align: 'right' });

    var payRows = [
      [biLabel(F.regular, Fko.regular), (rec.payments && rec.payments.regular) || 0],
      [biLabel(F.premiumPay, Fko.premiumPay), (rec.payments && rec.payments.premium) || 0],
      [biLabel(F.packagePay, Fko.packagePay), (rec.payments && rec.payments.package) || 0]
    ];

    for (var pi = 0; pi < payRows.length; pi++) {
      var py = yPay + 34 + pi * 40;
      if (pi < payRows.length) hline(payX, payX + payW, py, LINE_SOFT);
      txt(payRows[pi][0] || '', payX + 12, py + 25, { size: 11, color: INK2 });
      txt(payRows[pi][1] ? nf(payRows[pi][1]) : '', payX + payW - 12, py + 25, { size: 12, weight: 600, align: 'right' });
    }

    var totalPay = (Number(rec.payments && rec.payments.regular) || 0) +
      (Number(rec.payments && rec.payments.premium) || 0) +
      (Number(rec.payments && rec.payments.package) || 0);

    var pty = yPay + 34 + 3 * 40;
    hline(payX, payX + payW, pty, '#cbbfa5', 1);
    c.fillStyle = '#faf4e7';
    c.fillRect(payX + 0.5, pty + 0.5, payW - 1, 43);
    txt(biLabel(F.totalPay, Fko.totalPay), payX + 12, pty + 27, { size: 11, weight: 700 });
    txt(nf(totalPay) + '  ' + (F.unit || ''), payX + payW - 12, pty + 28, { size: 14.5, weight: 700, align: 'right' });

    /* notes */
    c.strokeStyle = LINE;
    c.strokeRect(notesX, yPay, notesW, payH);
    var ny = yPay + 20;
    note1.forEach(function (line) { txt(line, notesX + 12, ny, { size: 10, color: INK2 }); ny += 14; });
    note1Ko.forEach(function (line) { txt(line, notesX + 12, ny, { size: 9, color: MUTED }); ny += 12; });
    ny += 6;
    note2.forEach(function (line) { txt(line, notesX + 12, ny, { size: 10, color: INK2 }); ny += 14; });
    note2Ko.forEach(function (line) { txt(line, notesX + 12, ny, { size: 9, color: MUTED }); ny += 12; });

    ny += 18;
    txt(biLabel(F.memo || 'MEMO', Fko.memo || '메모') + (rec.ack ? '   ✓ ' + biLabel(F.ack, Fko.ack) : ''), notesX + 12, ny, { size: 9.5, weight: 700, color: MUTED, tracking: 0.6 });
    ny += 10;
    if (rec.memoMode !== 'text' && opts.memoImage && opts.memoImage.width) {
      var memoBoxH = Math.max(46, yPay + payH - ny - 10);
      drawImageInBox(opts.memoImage, notesX + 12, ny, notesW - 24, memoBoxH, 'left');
    } else if (memoLines.length) {
      ny += 6;
      memoLines.forEach(function (line) {
        txt(line, notesX + 12, ny, { size: 10.5, color: INK2 });
        ny += 16;
      });
    } else {
      ny += 6;
      for (var ml = 0; ml < 3; ml++) {
        hline(notesX + 12, notesX + notesW - 12, ny + 1, LINE_SOFT);
        ny += 16;
      }
    }

    /* ---- agreement ---- */
    setFont(c, 14.5, 600, SANS);
    var agreeTop = yAgree;
    agreeLines.forEach(function (line, i) {
      txt(line, W / 2, agreeTop + i * 21, { size: 14.5, weight: 600, align: 'center' });
    });
    if (agreeKoLines.length) {
      var koAgreeTop = agreeTop + agreeLines.length * 21 + 4;
      agreeKoLines.forEach(function (line, i) {
        txt(line, W / 2, koAgreeTop + i * 16, { size: 11.5, weight: 500, color: MUTED, align: 'center' });
      });
    }

    /* ---- signature block ---- */
    var sigBoxW = 330, sigBoxH = 118;
    var sigX = W - MARGIN - sigBoxW;
    var sigY = ySign;

    /* the amount being agreed to, where the customer signs */
    var amtLabel = biLabel(F.totalTreatment, Fko.totalTreatment) + ' : ';
    txt(amtLabel, MARGIN, sigY + 17, { size: 11.5, weight: 600, color: INK2 });
    setFont(c, 11.5, 600, SANS);
    var amtLabelW = c.measureText(amtLabel).width;
    txt(nf(totals.treatment) + ' ' + (F.unit || ''), MARGIN + amtLabelW + 3, sigY + 18, { size: 15.5, weight: 700 });

    c.strokeStyle = LINE;
    c.strokeRect(sigX, sigY, sigBoxW, sigBoxH);
    txt(biLabel(F.signature || 'Signature', Fko.signature || '서명'), sigX + 10, sigY + 17, { size: 8.5, color: MUTED, tracking: 0.8 });

    if (sigImg && sigImg.width) {
      var pad = 8;
      var availW = sigBoxW - pad * 2;
      var availH = sigBoxH - 26 - pad;
      var ratio = Math.min(availW / sigImg.width, availH / sigImg.height);
      var dw = sigImg.width * ratio, dh = sigImg.height * ratio;
      c.drawImage(sigImg, sigX + (sigBoxW - dw) / 2, sigY + 22 + (availH - dh) / 2, dw, dh);
    }

    txt(biLabel(F.date, Fko.date) + ' : ' + formatDate(rec.date, lang), MARGIN, sigY + 48, { size: 12, color: INK2 });
    /* one name field: the customer writes it here, by hand or by typing */
    var namePrefix = biLabel(F.customer, Fko.customer) + ' : ';
    var nameImg = opts.customerImage || null;
    var nameText = String(rec.customer || rec.signName || '').trim();
    if (nameImg && nameImg.width) {
      txt(namePrefix, MARGIN, sigY + 82, { size: 13, weight: 600 });
      setFont(c, 13, 600, SANS);
      var namePrefixW = c.measureText(namePrefix).width;
      drawImageInBox(nameImg, MARGIN + namePrefixW + 4, sigY + 60, 240, 30, 'left');
      txt(F.sealMark || '', MARGIN + namePrefixW + 250, sigY + 82, { size: 13, weight: 600 });
    } else {
      txt(namePrefix + nameText + (F.sealMark || ''), MARGIN, sigY + 82, { size: 13, weight: 600 });
    }

    /* ---- legal + footer ---- */
    legalLines.forEach(function (line, i) {
      txt(line, W / 2, yLegal + i * 13, { size: 9.5, color: MUTED, align: 'center' });
    });
    if (legalKoLines.length) {
      var koLegalTop = yLegal + legalLines.length * 13 + 4;
      legalKoLines.forEach(function (line, i) {
        txt(line, W / 2, koLegalTop + i * 12, { size: 8.5, color: MUTED, align: 'center' });
      });
    }

    goldRule(yFooter);
    txt('JUNO HAIR', W / 2 - 42, yFooter + 26, { size: 11, weight: 600, family: SERIF, tracking: 1.6, color: INK, align: 'right' });
    txt('×', W / 2, yFooter + 26, { size: 10, family: SERIF, color: GOLD, align: 'center' });
    txt((L.meta && L.meta.stylistKo) || '박사무엘', W / 2 + 42, yFooter + 26, { size: 11, weight: 700, color: INK });

    return cvs;
  }

  global.Juno = {
    LANGS: LANGS,
    MEMBERSHIP: MEMBERSHIP,
    PREMIUM: PREMIUM,
    PACKAGE: PACKAGE,
    TREATS: TREATS,
    DISCOUNTS: DISCOUNTS,
    nf: nf,
    parseMoney: parseMoney,
    clipRate: clipRate,
    membershipRate: membershipRate,
    findOption: findOption,
    computeRow: computeRow,
    computeTotals: computeTotals,
    formatDate: formatDate,
    drawStatement: drawStatement,
    wrapText: wrapText
  };

  /* =========================================================
     DOM app
     ========================================================= */

  if (typeof document === 'undefined' || !document.getElementById) return;

  var D = I18N;
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function lsGet(k) { try { return global.localStorage ? global.localStorage.getItem(k) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { if (global.localStorage) global.localStorage.setItem(k, v); } catch (e) {} }
  function ssGet(k) { try { return global.sessionStorage ? global.sessionStorage.getItem(k) : null; } catch (e) { return null; } }
  function ssSet(k, v) { try { if (global.sessionStorage) global.sessionStorage.setItem(k, v); } catch (e) {} }

  var lang = lsGet('juno.lang');
  if (!D[lang]) lang = 'ko';

  var state = {
    lang: lang,
    tab: ssGet('juno.tab') || 'menu',
    customer: '',
    designer: '박사무엘 (Samuel Park)',
    membership: 'none',
    date: isoToday(),
    dateAuto: true,
    rows1: [],
    pay: { regular: 0, premium: 0, package: 0, premiumAuto: true, regularAuto: true },
    memo: '',
    memoMode: 'draw',
    memoDrawing: null,
    customerMode: 'text',
    customerDrawing: null,
    designerMode: 'text',
    designerDrawing: null,
    ack: false,
    signature: null,
    thumb: null,
    sigImg: null,
    total1: 0,
    total2: 0,
    lastSavedId: null,
    savedCount: 0,
    savedTotal: 0,
    lastSaved: []
  };

  var uid = 0;
  function newRow() {
    uid += 1;
    return {
      key: 'r' + Date.now().toString(36) + '-' + uid,
      svc: '', svcKey: '', base: 0, benKey: 'none',
      manual: false, after: 0, memDisc: 0, benDisc: 0, disc: 0, itemDisc: 0
    };
  }

  /* ---------------- treatment prices ---------------- */

  var TREAT_LS = 'juno.treat.price.v1';
  var treatPrices = {};

  function defaultTreatPrice(key) {
    for (var i = 0; i < TREATS.length; i++) if (TREATS[i].key === key) return TREATS[i].price;
    return 0;
  }

  function loadTreatPrices() {
    var stored = null;
    try { stored = JSON.parse(lsGet(TREAT_LS) || 'null'); } catch (e) { stored = null; }
    TREATS.forEach(function (t) {
      var v = stored && stored[t.key] != null ? Math.round(Number(stored[t.key]) || 0) : t.price;
      treatPrices[t.key] = v >= 0 ? v : t.price;
    });
  }

  function treatPrice(key) {
    if (treatPrices[key] == null) loadTreatPrices();
    return treatPrices[key] == null ? defaultTreatPrice(key) : treatPrices[key];
  }

  function setTreatPrice(key, value) {
    treatPrices[key] = Math.max(0, Math.round(Number(value) || 0));
    try { lsSet(TREAT_LS, JSON.stringify(treatPrices)); } catch (e) {}
  }

  function T(path) { return t(path, state.lang); }
  function F() { return (D[state.lang] || D.ko).form || {}; }

  /* ---------------- static text ---------------- */

  var BLK_KEYS = {
    'form.title': 1, 'form.note1': 1, 'form.note2': 1, 'form.agreement': 1,
    'form.legal': 1, 'form.memoHint': 1, 'form.signHint': 1,
    'form.tableTitle': 1, 'menu.partialTitle': 1, 'menu.partialNote': 1,
    'saved.sub': 1, 'saved.device': 1
  };
  var SKIP_KO_KEYS = { 'form.unit': 1, 'tabs.menu': 1, 'tabs.form': 1, 'tabs.saved': 1, 'nav.menu': 1 };

  function applyI18n(root) {
    var showKo = state.lang !== 'ko';
    $$('[data-i18n]', root).forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = T(key);
      if (typeof val !== 'string') return;
      var koVal = showKo && !SKIP_KO_KEYS[key] ? t(key, 'ko') : '';
      if (koVal && koVal !== val) {
        var cls = BLK_KEYS[key] ? 'ko-blk' : 'ko-in';
        el.innerHTML = esc(val) + '<span class="' + cls + '">' + esc(koVal) + '</span>';
      } else {
        el.textContent = val;
      }
    });
    document.documentElement.setAttribute('lang', state.lang);
    if (D[state.lang] && D[state.lang].meta) document.title = D[state.lang].meta.title;
  }

  function renderLangButtons() {
    $$('.lang').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  /* ---------------- menu ---------------- */

  /* The price list on the statement tab. The salon sells the treatment as four tiers
     and the two care rituals on their own, so 트리트먼트 opens into one line per tier
     (at the stylist's own price, set below) and every line carries its own +. */
  function priceEntries() {
    var M = (D[state.lang] || D.ko).menu;
    var Mko = D.ko.menu;
    var unit = F().unit || '';
    /* 150,000원 in Korean, 150,000 KRW elsewhere — the same shape the price list uses */
    function amountText(v) { return nf(v) + (state.lang === 'ko' ? '' : ' ') + unit; }
    var out = [];

    (M.items || []).forEach(function (it, idx) {
      var koIt = (Mko.items || [])[idx] || {};

      if (koIt.n === '트리트먼트') {
        /* the four treatment tiers; head spa has its own row below */
        TREATS.filter(function (t) { return t.key.indexOf('treat:') === 0; }).forEach(function (t) {
          var name = svcByKey(t.key, state.lang) || svcByKey(t.key, 'ko') || t.key;
          var amount = treatPrice(t.key);
          out.push({
            name: name, ko: svcByKey(t.key, 'ko'), svcKey: t.key,
            amount: amount, text: amountText(amount), sub: true
          });
        });
        return;
      }

      var isSpa = koIt.n === '헤드 스파';
      var spaAmount = isSpa ? treatPrice('headSpa') : 0;
      out.push({
        name: it.n, ko: koIt.n,
        svcKey: isSpa ? 'headSpa' : 'item:' + idx,
        amount: isSpa ? spaAmount : it.min,
        text: isSpa ? amountText(spaAmount) : it.p,
        magic: koIt.n === '복구매직'
      });
    });

    return out;
  }

  /* Point services (앞머리 펌, 옆뒤머리 매직 …): one short line each, added the
     same way as every other price. */
  function partialEntries() {
    var M = (D[state.lang] || D.ko).menu;
    var Mko = D.ko.menu;
    var out = [];
    (M.partial || []).forEach(function (it, idx) {
      var koIt = (Mko.partial || [])[idx] || {};
      out.push({
        name: it.n, ko: koIt.n, svcKey: 'partial:' + idx,
        amount: it.min || 0, text: it.p || '', kind: 'partial'
      });
    });
    return out;
  }

  function priceRowNode(entry, M) {
    var showKo = state.lang !== 'ko';
    var li = document.createElement('li');
    var row = document.createElement('div');
    row.className = 'price-row' + (entry.sub ? ' sub' : '');

    var name = document.createElement('span');
    name.className = 'price-name';
    name.textContent = entry.name;
    if (showKo && entry.ko && entry.ko !== entry.name) {
      var sub = document.createElement('span');
      sub.className = 'ko-sub';
      sub.textContent = entry.ko;
      name.appendChild(sub);
    }

    var dots = document.createElement('span');
    dots.className = 'dotline';

    var amount = document.createElement('span');
    amount.className = 'price-amount';
    amount.textContent = entry.text;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'add-btn';
    btn.textContent = '+';
    btn.setAttribute('aria-label', M.add + ' — ' + entry.name);
    btn.addEventListener('click', function () {
      var ranged = entry.svcKey.indexOf('item:') === 0 && String(entry.text).indexOf('~') >= 0;
      addFromMenu(entry.name, entry.amount, ranged, entry.svcKey);
    });

    row.appendChild(name);
    row.appendChild(dots);
    row.appendChild(amount);
    row.appendChild(btn);
    li.appendChild(row);

    /* 복구매직 carries its own consultation under the row: the + still adds it, the
       gold line opens what the treatment does and how long it lasts. */
    if (entry.magic) {
      var mg = (D[state.lang] || D.ko).menu.magic || {};
      var mgKo = D.ko.menu.magic || {};
      var open = document.createElement('button');
      open.type = 'button';
      open.className = 'magic-link';
      open.setAttribute('aria-haspopup', 'dialog');

      var ico = document.createElement('span');
      ico.className = 'magic-link__ico';
      ico.textContent = 'ⓘ';

      var txt = document.createElement('span');
      txt.className = 'magic-link__t';
      txt.textContent = mg.link || '';
      if (showKo && mgKo.link && mgKo.link !== mg.link) {
        var txtKo = document.createElement('span');
        txtKo.className = 'ko-sub';
        txtKo.textContent = mgKo.link;
        txt.appendChild(txtKo);
      }

      var go = document.createElement('span');
      go.className = 'magic-link__go';
      go.textContent = mg.cta || '';

      open.appendChild(ico);
      open.appendChild(txt);
      open.appendChild(go);
      open.addEventListener('click', function () { openMagicDetail(entry); });
      li.appendChild(open);
    }
    return li;
  }

  /* 복구매직 detail, read before the customer signs: how the keratin bonds, who it
     is for, the four steps, and the three months the result is kept. */
  function openMagicDetail(entry) {
    var M = (D[state.lang] || D.ko).menu;
    var Mko = D.ko.menu;
    var g = M.magic || Mko.magic || {};
    var gKo = Mko.magic || {};
    var showKo = state.lang !== 'ko';
    var title = g.name || entry.name;

    $('#modal-title').textContent = title +
      (showKo && gKo.name && gKo.name !== title ? '  ·  ' + gKo.name : '');

    var body = $('#modal-body');
    body.innerHTML = '';

    var wrap = document.createElement('div');
    wrap.className = 'mdet';

    function add(node) { wrap.appendChild(node); return node; }

    function para(text, cls, ko) {
      var p = document.createElement('p');
      p.className = cls || 'mdet-p';
      p.textContent = text || '';
      if (showKo && ko && ko !== text) {
        var k = document.createElement('span');
        k.className = 'ko-sub';
        k.textContent = ko;
        p.appendChild(k);
      }
      return p;
    }

    function label(text, ko) {
      var s = document.createElement('span');
      s.className = 'mdet-label';
      s.textContent = text || '';
      if (showKo && ko && ko !== text) {
        var k = document.createElement('span');
        k.className = 'ko-in';
        k.textContent = ko;
        s.appendChild(k);
      }
      return s;
    }

    function section(labelText, labelKo, cls) {
      var sec = document.createElement('section');
      sec.className = 'mdet-sec' + (cls ? ' ' + cls : '');
      if (labelText) sec.appendChild(label(labelText, labelKo));
      return add(sec);
    }

    /* price + time, on the gold band */
    var meta = document.createElement('div');
    meta.className = 'mdet-meta';

    var priceWrap = document.createElement('div');
    priceWrap.className = 'mdet-meta-i';
    var priceK = document.createElement('span');
    priceK.className = 'mdet-k';
    priceK.textContent = 'PRICE';
    var priceV = document.createElement('strong');
    priceV.className = 'mdet-v';
    priceV.textContent = entry.text;
    priceWrap.appendChild(priceK);
    priceWrap.appendChild(priceV);
    meta.appendChild(priceWrap);

    if (g.dur) {
      var durWrap = document.createElement('div');
      durWrap.className = 'mdet-meta-i';
      var durK = document.createElement('span');
      durK.className = 'mdet-k';
      durK.textContent = 'TIME';
      var durV = document.createElement('span');
      durV.className = 'mdet-v mdet-v--sm';
      durV.textContent = g.dur;
      if (showKo && gKo.dur && gKo.dur !== g.dur) {
        var durKo = document.createElement('span');
        durKo.className = 'ko-in';
        durKo.textContent = gKo.dur;
        durV.appendChild(durKo);
      }
      durWrap.appendChild(durK);
      durWrap.appendChild(durV);
      meta.appendChild(durWrap);
    }
    wrap.appendChild(meta);

    if (g.lead) add(para(g.lead, 'mdet-lead', gKo.lead));

    /* 시술 원리 */
    var s1 = section(g.principleLabel, gKo.principleLabel);
    (g.principle || []).forEach(function (t, i) {
      s1.appendChild(para(t, 'mdet-p', (gKo.principle || [])[i]));
    });
    if (g.free) {
      var chip = document.createElement('span');
      chip.className = 'mdet-free';
      var dot = document.createElement('span');
      dot.className = 'mdet-free__dot';
      var chipT = document.createElement('span');
      chipT.className = 'mdet-free__t';
      chipT.textContent = g.free;
      chip.appendChild(dot);
      chip.appendChild(chipT);
      if (showKo && gKo.free && gKo.free !== g.free) {
        var fk = document.createElement('span');
        fk.className = 'ko-in';
        fk.textContent = gKo.free;
        chip.appendChild(fk);
      }
      s1.appendChild(chip);
    }

    /* 추천 대상 */
    var s2 = section(g.forLabel, gKo.forLabel);
    var ul = document.createElement('ul');
    ul.className = 'mdet-list';
    (g.forWho || []).forEach(function (t, i) {
      var li = document.createElement('li');
      li.appendChild(para(t, 'mdet-li', (gKo.forWho || [])[i]));
      ul.appendChild(li);
    });
    s2.appendChild(ul);

    /* 시술 과정 */
    var s3 = section(g.stepsLabel, gKo.stepsLabel);
    var ol = document.createElement('ol');
    ol.className = 'mdet-steps';
    (g.steps || []).forEach(function (st, i) {
      var li = document.createElement('li');
      var n = document.createElement('span');
      n.className = 'mdet-n';
      n.textContent = ('0' + (i + 1)).slice(-2);
      var txt = document.createElement('span');
      txt.className = 'mdet-step-t';
      txt.appendChild(para(st.t, 'mdet-step-n', ((gKo.steps || [])[i] || {}).t));
      txt.appendChild(para(st.d, 'mdet-step-d', ((gKo.steps || [])[i] || {}).d));
      li.appendChild(n);
      li.appendChild(txt);
      ol.appendChild(li);
    });
    s3.appendChild(ol);

    /* 유지 효과 & 홈케어 */
    var s4 = section(g.keepLabel, gKo.keepLabel, 'mdet-sec--keep');
    if (g.keepBadge) {
      var badge = document.createElement('span');
      badge.className = 'mdet-badge';
      badge.textContent = g.keepBadge;
      if (showKo && gKo.keepBadge && gKo.keepBadge !== g.keepBadge) {
        var bk = document.createElement('span');
        bk.className = 'ko-in';
        bk.textContent = gKo.keepBadge;
        badge.appendChild(bk);
      }
      s4.appendChild(badge);
      s4.classList.add('has-badge');
    }
    var kul = document.createElement('ul');
    kul.className = 'mdet-list mdet-list--keep';
    (g.keep || []).forEach(function (t, i) {
      var li = document.createElement('li');
      li.appendChild(para(t, 'mdet-li', (gKo.keep || [])[i]));
      kul.appendChild(li);
    });
    s4.appendChild(kul);

    if (g.note) add(para(g.note, 'mdet-note', gKo.note));

    body.appendChild(wrap);
    body.scrollTop = 0;

    var actions = $('#modal-actions');
    actions.innerHTML = '';

    var addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-gold';
    addBtn.textContent = '＋ ' + ((D[state.lang] || D.ko).menu.add || 'Add');
    addBtn.addEventListener('click', function () {
      closeModal();
      addFromMenu(entry.name, entry.amount, true, entry.svcKey);
    });

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-ghost';
    closeBtn.textContent = ((D[state.lang] || D.ko).saved || {}).close || 'Close';
    closeBtn.addEventListener('click', closeModal);

    actions.appendChild(addBtn);
    actions.appendChild(closeBtn);
    $('#modal').hidden = false;
  }

  function renderPriceList() {
    var ul = $('#price-list');
    if (!ul) return;
    var M = (D[state.lang] || D.ko).menu;
    ul.innerHTML = '';
    priceEntries().forEach(function (entry) {
      ul.appendChild(priceRowNode(entry, M));
    });
  }

  function renderPartialList() {
    var ul = $('#partial-list');
    if (!ul) return;
    var M = (D[state.lang] || D.ko).menu;
    ul.innerHTML = '';
    partialEntries().forEach(function (entry) {
      ul.appendChild(priceRowNode(entry, M));
    });
  }

  function renderMenu() {
    var M = (D[state.lang] || D.ko).menu;
    var Mko = D.ko.menu;
    var showKo = state.lang !== 'ko';

    renderPriceList();
    renderPartialList();

    var noteEl = $('#price-note');
    noteEl.textContent = M.priceNote;
    if (showKo && Mko.priceNote && Mko.priceNote !== M.priceNote) {
      var nk = document.createElement('span');
      nk.className = 'ko-blk';
      nk.textContent = Mko.priceNote;
      noteEl.appendChild(nk);
    }

    var memEl = $('#member-line');
    memEl.textContent = M.memberLine;
    if (showKo && Mko.memberLine && Mko.memberLine !== M.memberLine) {
      var mk = document.createElement('span');
      mk.className = 'ko-blk';
      mk.textContent = Mko.memberLine;
      memEl.appendChild(mk);
    }

    var grid = $('#clinic-grid');
    grid.innerHTML = '';
    M.clinic.forEach(function (item, i) {
      var koItem = Mko.clinic[i] || {};
      var card = document.createElement('article');
      card.className = 'clinic-card';

      var num = document.createElement('div');
      num.className = 'num';
      num.textContent = '0' + (i + 1);

      var h3 = document.createElement('h3');
      h3.textContent = item.n;

      var sub = document.createElement('div');
      sub.className = 'sub';
      sub.textContent = item.t;

      var p = document.createElement('p');
      p.textContent = item.d;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ghost';
      btn.textContent = '＋ ' + M.add;
      btn.addEventListener('click', function () { addFromMenu(item.n, 0, false, 'clinic:' + i); });

      card.appendChild(num);
      card.appendChild(h3);
      card.appendChild(sub);
      if (showKo && koItem.t && koItem.t !== item.t) {
        var koSub = document.createElement('div');
        koSub.className = 'ko-sub';
        koSub.textContent = koItem.n + ' · ' + koItem.t;
        card.appendChild(koSub);
      }
      card.appendChild(p);
      card.appendChild(btn);
      grid.appendChild(card);
    });

    $('#care-title').textContent = M.scalpTitle + ' · ' + M.headSpaTitle;

    var care = $('#care-grid');
    care.innerHTML = '';
    care.appendChild(careCard(M.scalpTitle, M.scalp, 150000, M, 'scalp', Mko.scalpTitle, Mko.scalp));
    care.appendChild(careCard(M.headSpaTitle, M.headSpa, treatPrice('headSpa'), M, 'headSpa', Mko.headSpaTitle, Mko.headSpa));

    renderTreats();

    function careCard(title, steps, price, MM, svcKey, koTitle, koSteps) {
      var card = document.createElement('article');
      card.className = 'care';

      var top = document.createElement('div');
      top.className = 'care-top';

      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'care-toggle';
      toggle.setAttribute('aria-expanded', 'false');

      var h3 = document.createElement('h3');
      h3.textContent = title;
      if (showKo && koTitle && koTitle !== title) {
        var koT = document.createElement('span');
        koT.className = 'ko-sub';
        koT.textContent = koTitle;
        h3.appendChild(koT);
      }

      var count = document.createElement('span');
      count.className = 'steps-n';
      count.textContent = fill(MM.stepsFmt, { n: steps.length });

      var chev = document.createElement('span');
      chev.className = 'chev';
      chev.textContent = '▾';

      toggle.appendChild(h3);
      toggle.appendChild(count);
      toggle.appendChild(chev);

      var priceEl = document.createElement('div');
      priceEl.className = 'care-price';
      priceEl.textContent = nf(price) + (F().unit || '');

      var add = document.createElement('button');
      add.type = 'button';
      add.className = 'add-btn';
      add.textContent = '+';
      add.setAttribute('aria-label', MM.add + ' — ' + title);
      add.addEventListener('click', function () { addFromMenu(title, price, true, svcKey); });

      top.appendChild(toggle);
      top.appendChild(priceEl);
      top.appendChild(add);

      var body = document.createElement('div');
      body.className = 'care-body';
      body.hidden = true;

      var ol = document.createElement('ol');
      ol.className = 'steps';
      steps.forEach(function (s, sidx) {
        var li = document.createElement('li');
        li.textContent = s;
        if (showKo && koSteps && koSteps[sidx] && koSteps[sidx] !== s) {
          var sk = document.createElement('span');
          sk.className = 'step-ko';
          sk.textContent = koSteps[sidx];
          li.appendChild(sk);
        }
        ol.appendChild(li);
      });

      body.appendChild(ol);

      toggle.addEventListener('click', function () {
        var open = !card.classList.contains('open');
        card.classList.toggle('open', open);
        body.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      card.appendChild(top);
      card.appendChild(body);
      return card;
    }
  }

  /* Treatment prices, each set on its own and kept in this browser. Tapping + drops the
     ritual into the statement at exactly the price shown here. */
  function renderTreats() {
    var host = $('#treat-grid');
    if (!host) return;
    var f = F();
    var showKo = state.lang !== 'ko';
    host.innerHTML = '';

    TREATS.forEach(function (t) {
      var name = svcByKey(t.key, state.lang) || svcByKey(t.key, 'ko') || t.key;
      var koName = svcByKey(t.key, 'ko');
      var price = treatPrice(t.key);
      var isDefault = price === defaultTreatPrice(t.key);

      var card = document.createElement('div');
      card.className = 'treat-card';

      var head = document.createElement('div');
      head.className = 'treat-name';
      head.textContent = name;
      if (showKo && koName && koName !== name) {
        var sub = document.createElement('span');
        sub.className = 'ko-sub';
        sub.textContent = koName;
        head.appendChild(sub);
      }

      var line = document.createElement('div');
      line.className = 'treat-line';

      var box = document.createElement('span');
      box.className = 'moneybox treat-money';
      var input = document.createElement('input');
      input.type = 'text';
      input.className = 'in num js-treat-price';
      input.setAttribute('inputmode', 'numeric');
      input.setAttribute('autocomplete', 'off');
      input.setAttribute('aria-label', name + ' ' + (f.treatPrice || ''));
      input.setAttribute('data-treat', t.key);
      input.value = nf(price);
      var won = document.createElement('span');
      won.className = 'unit';
      won.textContent = f.unit || '';
      box.appendChild(input);
      box.appendChild(won);

      var add = document.createElement('button');
      add.type = 'button';
      add.className = 'add-btn';
      add.textContent = '+';
      add.setAttribute('aria-label', name + ' — ' + (f.treatAdd || ''));
      add.addEventListener('click', function () {
        addFromMenu(name, treatPrice(t.key), false, t.key);
      });

      line.appendChild(box);
      line.appendChild(add);
      card.appendChild(head);
      card.appendChild(line);

      if (!isDefault) {
        var reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'treat-reset';
        reset.textContent = '↺ ' + (f.treatReset || '') + ' ' + nf(defaultTreatPrice(t.key));
        reset.addEventListener('click', function () {
          setTreatPrice(t.key, defaultTreatPrice(t.key));
          renderTreats();
          renderPriceList();
        });
        card.appendChild(reset);
      }

      host.appendChild(card);
    });
  }

  function onTreatPriceInput(e) {
    var input = e.target;
    if (!input || !input.classList || !input.classList.contains('js-treat-price')) return;
    var key = input.getAttribute('data-treat');
    if (!key) return;
    setTreatPrice(key, parseMoney(input.value));
  }

  function onTreatPriceChange(e) {
    var input = e.target;
    if (!input || !input.classList || !input.classList.contains('js-treat-price')) return;
    var key = input.getAttribute('data-treat');
    if (!key) return;
    setTreatPrice(key, parseMoney(input.value));
    renderTreats();
    renderPriceList();
    toast(fill(T('toast.treatSaved'), { name: svcByKey(key, state.lang) || svcByKey(key, 'ko') || key }));
  }

  function renderDiscBulk() {
    var host = $('#disc-chips');
    if (!host) return;
    var f = F();
    var fko = D.ko.form || {};
    var showKo = state.lang !== 'ko';
    var used = state.rows1.filter(function (r) { return r.svc || r.base; });
    var shared = used.length ? clipRate(used[0].disc) : -1;
    var uniform = used.length > 0 && used.every(function (r) { return clipRate(r.disc) === shared; });
    host.innerHTML = '';
    DISCOUNTS.forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      var on = uniform && shared === v;
      b.className = 'chip' + (on ? ' active' : '');
      var lbl = v === 0 ? (f.none || '—') : v + '%';
      if (v === 0 && showKo && fko.none && fko.none !== lbl) lbl += ' (' + fko.none + ')';
      b.textContent = lbl;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.rows1.forEach(function (r) {
          if (r.svc || r.base) { r.disc = v; r.manual = false; }
        });
        buildRows();
        recalcAll();
        renderDiscBulk();
        saveDraftSoon();
        toast(v === 0 ? T('toast.bulkCleared') : fill(T('toast.bulkApplied'), { n: v }));
      });
      host.appendChild(b);
    });
  }

  function addFromMenu(name, price, hasPrice, svcKey) {
    var row = null;
    for (var i = 0; i < state.rows1.length; i++) {
      var candidate = state.rows1[i];
      if (!candidate.svc && !candidate.base) { row = candidate; break; }
    }
    if (!row) {
      row = newRow();
      state.rows1.push(row);
    }
    row.svc = name;
    row.svcKey = svcKey || inferSvcKey(name);
    row.base = price || 0;
    row.manual = false;
    buildTable();
    recalcAll();
    renderDiscBulk();
    saveDraftSoon();
    flashRow(row.key);
    var msg = fill(T('toast.added'), { name: name });
    if (hasPrice) msg += '\n' + T('toast.rangeFilled');
    toast(msg);
  }

  /* the line that just landed in the statement lights up once, so the stylist sees
     what the + on the price list did */
  function flashRow(key) {
    var host = $('#rows1');
    if (!host || !key) return;
    var el = host.querySelector('[data-key="' + key + '"]');
    if (!el) return;
    el.classList.remove('just-added');
    void el.offsetWidth;
    el.classList.add('just-added');
    if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    setTimeout(function () { el.classList.remove('just-added'); }, 1600);
  }

  /* ---------------- form tables ---------------- */

  function renderThead() {
    var f = F();
    var fko = D.ko.form || {};
    var showKo = state.lang !== 'ko';
    var cols = [f.col.service, f.col.base, f.col.mem, f.col.benefit, f.col.disc, f.col.after, ''];
    var koCols = [fko.col.service, fko.col.base, fko.col.mem, fko.col.benefit, fko.col.disc, fko.col.after, ''];
    var host = $('#thead1');
    if (!host) return;
    host.innerHTML = '';
    cols.forEach(function (label, idx) {
      var d = document.createElement('div');
      d.textContent = label;
      if (showKo && koCols[idx] && koCols[idx] !== label) {
        var s = document.createElement('span');
        s.className = 'ko-blk';
        s.textContent = koCols[idx];
        d.appendChild(s);
      }
      host.appendChild(d);
    });
  }

  function optionsHTML(row) {
    var f = F();
    var fko = D.ko.form || {};
    var showKo = state.lang !== 'ko';
    var key = row.benKey || 'none';
    function optHTML(opt, kind) {
      var meta = benefitMeta(opt.key, state.lang);
      var lbl = meta ? meta.label : opt.key;
      if (showKo && meta && meta.labelKo && meta.labelKo !== lbl) lbl += ' · ' + meta.labelKo;
      return '<option value="' + opt.key + '"' + (opt.key === key ? ' selected' : '') + '>' + esc(lbl) + '</option>';
    }
    var noneLbl = f.none || '—';
    if (showKo && fko.none && fko.none !== noneLbl) noneLbl += ' (' + fko.none + ')';
    var html = '<optgroup label="' + esc(f.benefitNoneGroup || (f.none || '—')) + '">' +
      '<option value="none"' + (key === 'none' ? ' selected' : '') + '>' + esc(noneLbl) + '</option></optgroup>';
    html += '<optgroup label="' + esc((f.benefitGroups || {}).premium || 'Premium') + '">' +
      PREMIUM.filter(function (o) { return o.key !== 'none'; }).map(function (o) { return optHTML(o, 'premium'); }).join('') + '</optgroup>';
    html += '<optgroup label="' + esc((f.benefitGroups || {}).package || 'Package') + '">' +
      PACKAGE.filter(function (o) { return o.key !== 'none'; }).map(function (o) { return optHTML(o, 'package'); }).join('') + '</optgroup>';
    return html;
  }

  function discOptionsHTML(row) {
    var f = F();
    var fko = D.ko.form || {};
    var showKo = state.lang !== 'ko';
    var rate = clipRate(row && row.disc);
    var inList = DISCOUNTS.indexOf(rate) >= 0;
    var html = DISCOUNTS.map(function (v) {
      var lbl = v === 0 ? (f.none || '—') : v + '%';
      if (v === 0 && showKo && fko.none && fko.none !== lbl) lbl += ' (' + fko.none + ')';
      return '<option value="' + v + '"' + (v === rate ? ' selected' : '') + '>' + esc(lbl) + '</option>';
    }).join('');
    html += '<option value="custom"' + (inList ? '' : ' selected') + '>' + esc(f.discCustom || '') + '</option>';
    return html;
  }

  function rowNode(row) {
    var f = F();
    var fko = D.ko.form || {};
    var showKo = state.lang !== 'ko';
    var koSub = showKo ? koNameOf(row.svc, row.svcKey) : '';
    var showSub = koSub && koSub !== row.svc;
    var ph = f.svcPlaceholder || '';
    if (showKo && fko.svcPlaceholder && fko.svcPlaceholder !== ph) ph += ' (' + fko.svcPlaceholder + ')';
    function cellLbl(val, koVal) {
      return esc(val) + (showKo && koVal && koVal !== val ? '<span class="ko-in">' + esc(koVal) + '</span>' : '');
    }
    var el = document.createElement('div');
    el.className = 'row';
    el.setAttribute('data-key', row.key);
    el.innerHTML =
      '<div class="cell c-svc"><label>' + cellLbl(f.col.service, fko.col.service) + '</label>' +
      '<input class="in js-svc" type="text" placeholder="' + esc(ph) + '" value="' + esc(row.svc) + '" aria-label="' + esc(f.col.service) + '">' +
      '<div class="svc-ko"' + (showSub ? '' : ' hidden') + '>' + esc(showSub ? koSub : '') + '</div></div>' +
      '<div class="cell c-base"><label>' + cellLbl(f.col.base, fko.col.base) + '</label>' +
      '<div class="moneybox"><input class="in num js-base" inputmode="numeric" value="' + (row.base ? nf(row.base) : '') + '" aria-label="' + esc(f.col.base) + '"><span class="unit">' + esc(f.unit || '') + '</span></div></div>' +
      '<div class="cell c-mem"><label>' + cellLbl(f.col.mem, fko.col.mem) + '</label><span class="calc js-memdisc">–</span></div>' +
      '<div class="cell c-benefit"><label>' + cellLbl(f.col.benefit, fko.col.benefit) + '</label>' +
      '<div class="benefit-cell"><span class="selwrap"><select class="sel js-benefit" aria-label="' + esc(f.col.benefit) + '">' + optionsHTML(row) + '</select></span>' +
      '<span class="benefit-amt js-benamt">–</span></div></div>' +
      '<div class="cell c-disc"><label>' + cellLbl(f.col.disc, fko.col.disc) + '</label>' +
      '<div class="disc-cell">' +
      '<span class="selwrap"><select class="sel js-disc" aria-label="' + esc(f.col.disc) + '">' + discOptionsHTML(row) + '</select></span>' +
      '<div class="moneybox disc-custom"' + (DISCOUNTS.indexOf(clipRate(row.disc)) >= 0 ? ' hidden' : '') + '>' +
      '<input class="in num js-discnum" inputmode="numeric" value="' + (DISCOUNTS.indexOf(clipRate(row.disc)) >= 0 ? '' : clipRate(row.disc)) + '" aria-label="' + esc(f.disc) + '">' +
      '<span class="unit">%</span></div>' +
      '<span class="disc-amt js-discamt' + (row.itemDisc ? '' : ' zero') + '">' + (row.itemDisc ? '−' + nf(row.itemDisc) : '–') + '</span>' +
      '</div></div>' +
      '<div class="cell c-after"><label>' + cellLbl(f.col.after, fko.col.after) + '</label>' +
      '<div class="moneybox"><input class="in num js-after" inputmode="numeric" value="' + (row.after ? nf(row.after) : '') + '" aria-label="' + esc(f.col.after) + '"><span class="unit">' + esc(f.unit || '') + '</span></div></div>' +
      '<div class="cell c-del"><button type="button" class="x js-del" aria-label="' + esc(f.delRow) + '">×</button></div>';
    return el;
  }

  function buildTable() {
    var host = $('#rows1');
    if (!host) return;
    host.innerHTML = '';
    state.rows1.forEach(function (row) { host.appendChild(rowNode(row)); });
    renderThead();
  }

  function buildRows() {
    buildTable();
  }

  function findRow(key) {
    var rows = state.rows1;
    for (var i = 0; i < rows.length; i++) if (rows[i].key === key) return rows[i];
    return null;
  }

  function rowOf(el) {
    var rowEl = el.closest ? el.closest('.row') : null;
    if (!rowEl) return null;
    var row = findRow(rowEl.getAttribute('data-key'));
    return row ? { n: 1, row: row, el: rowEl } : null;
  }

  function renderMembership() {
    var f = F();
    var noneLbl = (f.none || 'None') + (state.lang !== 'ko' && D.ko.form.none && D.ko.form.none !== f.none ? ' (' + D.ko.form.none + ')' : '');
    var host = $('#member-chips');
    host.innerHTML = '';
    [[ 'none', noneLbl ], [ 'blue', 'Blue 10%' ], [ 'red', 'Red 15%' ], [ 'black', 'Black 20%' ]].forEach(function (pair) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (state.membership === pair[0] ? ' active' : '');
      b.textContent = pair[1];
      b.setAttribute('aria-pressed', state.membership === pair[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.membership = pair[0];
        state.rows1.forEach(function (r) { r.manual = false; });
        renderMembership();
        recalcAll();
        saveDraftSoon();
      });
      host.appendChild(b);
    });
  }

  /* ---------------- calculations ---------------- */

  function setMoney(sel, value) {
    var el = $(sel);
    if (el) el.textContent = nf(value);
  }

  function paymentTotal() {
    return (state.pay.regular || 0) + (state.pay.premium || 0) + (state.pay.package || 0);
  }

  /* The statement total is the money taken today, so the ordinary payment line
     carries whatever the membership and ticket payments do not cover. It follows
     every change until the stylist types an amount there by hand. */
  function syncRegularPay(treatmentTotal) {
    if (!state.pay.regularAuto) return;
    var rest = Math.max(0, (treatmentTotal || 0) - (state.pay.premium || 0) - (state.pay.package || 0));
    state.pay.regular = rest;
    var el = $('#pay-regular');
    if (el && document.activeElement !== el) el.value = rest ? nf(rest) : '';
  }

  function biField(lang, key) {
    var f = F();
    var lbl = f[key] || '';
    if (lang !== 'ko') {
      var ko = (D.ko.form || {})[key];
      if (ko && ko !== lbl) lbl += ' (' + ko + ')';
    }
    return lbl;
  }

  /* The amount the customer is about to sign, right on the signature card, plus
     the payment total when it differs from it (a membership bought today). */
  function syncSignatureAmount(treatmentTotal) {
    var pay = paymentTotal();
    var el = $('#sign-pay');
    if (!el) return;
    if (pay && pay !== treatmentTotal) {
      el.textContent = biField(state.lang, 'totalPay') + ' ' + nf(pay) + (F().unit || '');
      el.hidden = false;
    } else {
      el.textContent = '';
      el.hidden = true;
    }
  }

  function renderPayAuto() {
    var btn = $('#pay-auto-btn');
    if (!btn) return;
    var on = !!state.pay.regularAuto;
    btn.textContent = biField(state.lang, on ? 'payAutoOn' : 'payAutoOff');
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.title = F().payAutoHint || '';
  }

  function recalcAll() {
    var rate = membershipRate(state.membership);

    state.rows1.forEach(function (row) {
      var c = computeRow(row, rate);
      row.memDisc = c.memDisc; row.benDisc = c.benDisc; row.itemDisc = c.itemDisc; row.after = c.after;
    });

    syncPremiumPay();

    var totals = computeTotals(state.rows1, state.membership);
    state.total1 = totals.treatment;

    syncRegularPay(totals.treatment);

    setMoney('#total-treatment', totals.treatment);
    setMoney('#sign-total', totals.treatment);
    setMoney('#pay-total', paymentTotal());
    syncSignatureAmount(totals.treatment);
    renderPayAuto();

    updateTabCount();
    reflectRows();
    refreshUnits();
    renderDiscBulk();
  }

  function refreshUnits() {
    $$('.moneybox').forEach(function (box) {
      var input = box.querySelector('input');
      if (!input) return;
      box.classList.toggle('is-empty', !String(input.value || '').trim());
    });
  }

  function updateTabCount() {
    var badge = $('#tab-count');
    if (!badge) return;
    var used = state.rows1.filter(function (r) { return r.svc || r.base; }).length;
    badge.textContent = used ? String(used) : '';
    badge.hidden = !used;
  }

  function reflectRows() {
    var host = $('#rows1');
    if (!host) return;
    state.rows1.forEach(function (row) {
      var el = host.querySelector('[data-key="' + row.key + '"]');
      if (!el) return;
      var mem = el.querySelector('.js-memdisc');
      if (mem) {
        mem.textContent = row.memDisc ? '-' + nf(row.memDisc) : '–';
        mem.classList.toggle('zero', !row.memDisc);
      }
      var ben = el.querySelector('.js-benamt');
      if (ben) {
        ben.textContent = row.benDisc ? '-' + nf(row.benDisc) : '–';
        ben.classList.toggle('zero', !row.benDisc);
      }
      var discAmt = el.querySelector('.js-discamt');
      if (discAmt) {
        discAmt.textContent = row.itemDisc ? '−' + nf(row.itemDisc) : '–';
        discAmt.classList.toggle('zero', !row.itemDisc);
      }
      var discSel = el.querySelector('.js-disc');
      var discNum = el.querySelector('.js-discnum');
      var discBox = el.querySelector('.disc-custom');
      var discCell = el.querySelector('.disc-cell');
      var editing = discCell && discCell.contains(document.activeElement);
      var customRate = DISCOUNTS.indexOf(clipRate(row.disc)) < 0;
      if (!editing) {
        if (discSel) discSel.value = customRate ? 'custom' : String(clipRate(row.disc));
        if (discBox) discBox.hidden = !customRate;
        if (discNum) discNum.value = customRate ? String(clipRate(row.disc)) : '';
      }
      var benSel = el.querySelector('.js-benefit');
      if (benSel && document.activeElement !== benSel) benSel.value = row.benKey || 'none';
      var after = el.querySelector('.js-after');
      if (after && document.activeElement !== after) after.value = row.after ? nf(row.after) : '';
    });
  }

  /* A premium membership bought today is a payment of its own; its amount follows the
     tier picked on the statement lines. */
  function syncPremiumPay() {
    var tiers = {};
    state.rows1.forEach(function (row) {
      var meta = benefitMeta(row.benKey, state.lang);
      if (meta && meta.kind === 'premium' && meta.amount) tiers[meta.amount] = true;
    });
    var keys = Object.keys(tiers);
    var suggested = keys.length === 1 ? Number(keys[0]) : 0;
    if (state.pay.premiumAuto) {
      state.pay.premium = suggested;
      var el = $('#pay-premium');
      if (el && document.activeElement !== el) el.value = suggested ? nf(suggested) : '';
    }
  }

  /* ---------------- draft ---------------- */

  var draftTimer = null;
  function saveDraftSoon() {
    if (draftTimer) clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 350);
  }

  function saveDraft() {
    try {
      ssSet('juno.draft.v1', JSON.stringify({
        customer: state.customer,
        designer: state.designer,
        membership: state.membership,
        date: state.date,
        dateAuto: state.dateAuto,
        savedDay: isoToday(),
        rows1: state.rows1,
        pay: state.pay,
        memo: state.memo,
        memoMode: state.memoMode,
        memoDrawing: state.memoDrawing,
        customerMode: state.customerMode,
        customerDrawing: state.customerDrawing,
        designerMode: state.designerMode,
        designerDrawing: state.designerDrawing,
        ack: state.ack
      }));
    } catch (e) {}
  }

  function restoreDraft() {
    var raw = ssGet('juno.draft.v1');
    if (!raw) return;
    try {
      var d = JSON.parse(raw);
      if (!d) return;
      ['customer', 'designer', 'membership', 'memo', 'memoMode', 'customerMode', 'designerMode'].forEach(function (k) {
        if (typeof d[k] === 'string') state[k] = d[k];
      });
      /* a draft written before the two name fields became one kept the name in
         signName; carry it into the single field instead of dropping it */
      if (!state.customer && typeof d.signName === 'string') state.customer = d.signName;
      if (typeof d.date === 'string' && d.date) state.date = d.date;
      if (typeof d.dateAuto === 'boolean') state.dateAuto = d.dateAuto;
      /* A statement belongs to the day it is written. A draft the stylist left in this
         tab on an earlier day opens on today's date; a date they picked by hand stays
         only for the rest of the day they picked it. */
      var today = isoToday();
      if (!d.savedDay || d.savedDay !== today || state.dateAuto) {
        state.date = today;
        state.dateAuto = true;
      }
      ['memoDrawing', 'customerDrawing', 'designerDrawing'].forEach(function (k) {
        if (typeof d[k] === 'string' || d[k] === null) state[k] = d[k];
      });
      if (!state.customerDrawing && typeof d.signNameDrawing === 'string') state.customerDrawing = d.signNameDrawing;
      if (typeof d.ack === 'boolean') state.ack = d.ack;
      if (d.pay && typeof d.pay === 'object') {
        state.pay.regular = Number(d.pay.regular) || 0;
        state.pay.premium = Number(d.pay.premium) || 0;
        state.pay.package = Number(d.pay.package) || 0;
        state.pay.premiumAuto = d.pay.premiumAuto !== false;
        /* a draft written before the payment followed the statement keeps the amount
           the stylist typed there instead of losing it to the first recalculation */
        state.pay.regularAuto = typeof d.pay.regularAuto === 'boolean'
          ? d.pay.regularAuto
          : !(Number(d.pay.regular) > 0);
      }
      if (Array.isArray(d.rows1) && d.rows1.length) state.rows1 = d.rows1.map(hydrateRow);
      /* statements written while the sheet had two tables kept the session-package
         lines in rows2; they belong in the one table now */
      if (Array.isArray(d.rows2) && d.rows2.length) {
        var carried = d.rows2.map(hydrateRow).filter(function (r) { return r.svc || r.base; });
        var blanks = state.rows1.filter(function (r) { return !r.svc && !r.base; });
        if (carried.length > blanks.length) {
          var extra = carried.length - blanks.length;
          for (var ei = 0; ei < extra; ei++) state.rows1.push(newRow());
        }
        var slot = state.rows1.filter(function (r) { return !r.svc && !r.base; });
        carried.forEach(function (r, ri) {
          if (!slot[ri]) return;
          var target = slot[ri];
          target.svc = r.svc; target.svcKey = r.svcKey; target.base = r.base;
          target.benKey = r.benKey; target.manual = r.manual; target.after = r.after;
          target.disc = r.disc; target.itemDisc = r.itemDisc;
        });
      }
    } catch (e) {}
  }

  function hydrateRow(r) {
    var row = newRow();
    row.svc = String(r.svc || '');
    row.svcKey = String(r.svcKey || inferSvcKey(row.svc));
    row.base = Math.max(0, Number(r.base) || 0);
    row.benKey = hydrateBenefitKey(r);
    row.manual = !!r.manual;
    row.after = Math.max(0, Number(r.after) || 0);
    row.disc = clipRate(r.disc);
    row.itemDisc = Math.max(0, Number(r.itemDisc) || 0);
    return row;
  }

  /* rows written while the two benefits had a column each carry premKey / pkgKey */
  function hydrateBenefitKey(r) {
    if (r && typeof r.benKey === 'string' && benefitMeta(r.benKey, 'ko')) return r.benKey;
    if (r && r.premKey && r.premKey !== 'none' && benefitMeta(r.premKey, 'ko')) return r.premKey;
    if (r && r.pkgKey && r.pkgKey !== 'none' && benefitMeta(r.pkgKey, 'ko')) return r.pkgKey;
    return 'none';
  }

  /* ---------------- inputs ---------------- */

  function syncInputs() {
    $('#f-customer').value = state.customer;
    $('#f-designer').value = state.designer;
    $('#f-date').value = state.date;
    $('#f-memo').value = state.memo;
    $('#f-ack').checked = !!state.ack;
    $('#pay-regular').value = state.pay.regular ? nf(state.pay.regular) : '';
    $('#pay-premium').value = state.pay.premium ? nf(state.pay.premium) : '';
    $('#pay-package').value = state.pay.package ? nf(state.pay.package) : '';
    renderDocDate();
  }

  function renderDocDate() {
    var el = $('#doc-date');
    if (el) el.textContent = formatDate(state.date, state.lang);
  }

  /* The desk tablet keeps this page open all day, so the date has to move on by
     itself: when the page comes back after midnight (or out of Safari's page cache
     or the app switcher) it shows today's date again. A date the stylist typed in
     by hand is left alone until the next statement. */
  function refreshTodayIfNeeded() {
    if (!state.dateAuto) return;
    var today = isoToday();
    if (state.date === today) return;
    state.date = today;
    var input = $('#f-date');
    if (input) input.value = today;
    renderDocDate();
    saveDraftSoon();
  }

  function watchToday() {
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) refreshTodayIfNeeded();
    });
    global.addEventListener('pageshow', refreshTodayIfNeeded);
    global.addEventListener('focus', refreshTodayIfNeeded);
    global.setInterval(refreshTodayIfNeeded, 60000);
  }

  function onRowsInput(e) {
    var input = e.target;
    if (!input || !input.classList) return;
    var ctx = rowOf(input);
    if (!ctx) return;

    if (input.classList.contains('js-svc')) {
      ctx.row.svc = input.value;
      ctx.row.svcKey = inferSvcKey(input.value);
      var koEl = ctx.el.querySelector('.svc-ko');
      if (koEl) {
        var koSub = state.lang !== 'ko' ? koNameOf(ctx.row.svc, ctx.row.svcKey) : '';
        var showSub = !!(koSub && koSub !== ctx.row.svc);
        koEl.textContent = showSub ? koSub : '';
        koEl.hidden = !showSub;
      }
      saveDraftSoon();
      return;
    }
    if (input.classList.contains('js-discnum')) {
      ctx.row.disc = parsePercent(input.value);
      ctx.row.manual = false;
      recalcAll();
      saveDraftSoon();
      return;
    }
    if (input.classList.contains('js-base')) {
      ctx.row.base = parseMoney(input.value);
      ctx.row.manual = false;
      recalcAll();
      saveDraftSoon();
      return;
    }
    if (input.classList.contains('js-after')) {
      ctx.row.after = parseMoney(input.value);
      ctx.row.manual = true;
      recalcAll();
      saveDraftSoon();
    }
  }

  function onRowsChange(e) {
    var target = e.target;
    if (!target) return;

    if (target.classList && target.classList.contains('js-benefit')) {
      var ctx = rowOf(target);
      if (!ctx) return;
      ctx.row.benKey = target.value;
      ctx.row.manual = false;
      recalcAll();
      saveDraftSoon();
      return;
    }

    if (target.classList && target.classList.contains('js-disc')) {
      var dctx = rowOf(target);
      if (!dctx) return;
      if (target.value === 'custom') {
        var dbox = dctx.el.querySelector('.disc-custom');
        var dnum = dbox ? dbox.querySelector('input') : null;
        if (dbox) dbox.hidden = false;
        if (dnum) {
          if (!dnum.value) dnum.value = dctx.row.disc ? String(dctx.row.disc) : '';
          dnum.focus();
          if (dnum.select) dnum.select();
        }
        return;
      }
      dctx.row.disc = clipRate(target.value);
      dctx.row.manual = false;
      var dbox2 = dctx.el.querySelector('.disc-custom');
      if (dbox2) dbox2.hidden = true;
      recalcAll();
      saveDraftSoon();
      return;
    }

    if (target.classList && target.classList.contains('js-discnum')) {
      var nctx = rowOf(target);
      if (!nctx) return;
      var nrate = parsePercent(target.value);
      nctx.row.disc = nrate;
      nctx.row.manual = false;
      var nsel = nctx.el.querySelector('.js-disc');
      var nbox = nctx.el.querySelector('.disc-custom');
      var known = DISCOUNTS.indexOf(nrate) >= 0;
      if (nsel) nsel.value = known ? String(nrate) : 'custom';
      if (nbox) nbox.hidden = known;
      if (target.value !== String(nrate)) target.value = String(nrate);
      recalcAll();
      saveDraftSoon();
      return;
    }

    if (target.classList && (target.classList.contains('js-base') || target.classList.contains('js-after'))) {
      var value = parseMoney(target.value);
      target.value = value ? nf(value) : '';
    }
  }

  function onRowsClick(e) {
    var btn = e.target.closest ? e.target.closest('.js-del') : null;
    if (!btn) return;
    var ctx = rowOf(btn);
    if (!ctx) return;
    var rows = state.rows1;
    if (rows.length <= 1) {
      /* keep at least one line, just empty it */
      ctx.row.svc = '';
      ctx.row.base = 0;
      ctx.row.after = 0;
      ctx.row.manual = false;
      recalcAll();
      buildTable();
      saveDraftSoon();
      return;
    }
    var idx = rows.indexOf(ctx.row);
    if (idx >= 0) rows.splice(idx, 1);
    buildTable();
    recalcAll();
    saveDraftSoon();
  }

  /* ---------------- signature pad ---------------- */

  var pad = {
    canvas: null,
    ctx: null,
    strokes: [],
    current: null,
    dpr: 1,
    w: 300,
    h: 190,
    ready: false,

    init: function () {
      this.canvas = $('#pad');
      if (!this.canvas || !this.canvas.getContext) return;
      this.ctx = this.canvas.getContext('2d');
      this.ready = true;
      var self = this;
      this.resize();
      if (global.ResizeObserver) {
        new global.ResizeObserver(function () { self.resize(); }).observe(this.canvas);
      }
      global.addEventListener('resize', function () { self.resize(); });
      global.addEventListener('orientationchange', function () { setTimeout(function () { self.resize(); }, 250); });

      this.canvas.addEventListener('pointerdown', function (e) { self.down(e); });
      this.canvas.addEventListener('pointermove', function (e) { self.move(e); });
      this.canvas.addEventListener('pointerup', function (e) { self.up(e); });
      this.canvas.addEventListener('pointercancel', function (e) { self.up(e); });
      this.canvas.addEventListener('pointerleave', function (e) { self.up(e); });
      this.canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    },

    resize: function () {
      if (!this.ready) return;
      var rect = this.canvas.getBoundingClientRect();
      var dpr = Math.min(3, Math.max(1, global.devicePixelRatio || 1));
      var w = Math.max(1, Math.round(rect.width));
      var h = Math.max(1, Math.round(rect.height));
      if (!w || !h) return;
      if ((w !== this.w || h !== this.h) && this.strokes.length) {
        var sx = w / (this.w || w);
        var sy = h / (this.h || h);
        this.strokes.forEach(function (stroke) {
          stroke.forEach(function (p) { p.x *= sx; p.y *= sy; });
        });
      }
      this.w = w;
      this.h = h;
      this.dpr = dpr;
      var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
      if (this.canvas.width !== pw || this.canvas.height !== ph) {
        this.canvas.width = pw;
        this.canvas.height = ph;
      }
      this.redraw();
    },

    point: function (e) {
      var rect = this.canvas.getBoundingClientRect();
      var pressure = null;
      if (e.pointerType === 'pen' && typeof e.pressure === 'number' && e.pressure > 0) pressure = e.pressure;
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        t: (e.timeStamp || (global.performance ? global.performance.now() : Date.now())),
        pr: pressure,
        w: 2.1
      };
    },

    widthFor: function (prev, p) {
      var w;
      if (p.pr != null) {
        w = 1.0 + 2.8 * Math.min(1, Math.max(0, p.pr));
      } else if (prev) {
        var dt = Math.max(1, p.t - prev.t);
        var dist = Math.sqrt(Math.pow(p.x - prev.x, 2) + Math.pow(p.y - prev.y, 2));
        var v = dist / dt;
        w = 2.8 - 1.15 * Math.min(1, v * 1.6);
      } else {
        w = 2.1;
      }
      if (prev && prev.w) w = prev.w * 0.6 + w * 0.4;
      return Math.max(0.85, Math.min(3.8, w));
    },

    down: function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      if (this.canvas.setPointerCapture) {
        try { this.canvas.setPointerCapture(e.pointerId); } catch (err) {}
      }
      var p = this.point(e);
      p.w = this.widthFor(null, p);
      this.current = [p];
      this.strokes.push(this.current);
      this.redraw();
      markSigned(true);
    },

    move: function (e) {
      if (!this.current) return;
      e.preventDefault();
      var events = (e.getCoalescedEvents && e.pointerType !== 'mouse') ? e.getCoalescedEvents() : [e];
      for (var i = 0; i < events.length; i++) {
        var p = this.point(events[i]);
        var prev = this.current[this.current.length - 1];
        p.w = this.widthFor(prev, p);
        this.current.push(p);
      }
      this.redraw();
    },

    up: function (e) {
      if (!this.current) return;
      this.current = null;
      if (this.hasInk()) {
        this.capture();
      }
      markSigned(this.hasInk());
    },

    hasInk: function () {
      for (var i = 0; i < this.strokes.length; i++) if (this.strokes[i].length) return true;
      return false;
    },

    clear: function () {
      this.strokes = [];
      this.current = null;
      this.redraw();
      state.signature = null;
      state.thumb = null;
      state.sigImg = null;
      markSigned(false);
    },

    redraw: function () {
      if (!this.ready) return;
      var c = this.ctx;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, this.canvas.width, this.canvas.height);
      for (var i = 0; i < this.strokes.length; i++) this.drawStroke(c, this.strokes[i], this.dpr);
    },

    drawStroke: function (c, pts, scale) {
      if (!pts || !pts.length) return;
      c.strokeStyle = '#1b1a17';
      c.fillStyle = '#1b1a17';
      c.lineCap = 'round';
      c.lineJoin = 'round';

      if (pts.length === 1) {
        c.beginPath();
        c.arc(pts[0].x * scale, pts[0].y * scale, Math.max(1, pts[0].w * scale * 0.45), 0, Math.PI * 2);
        c.fill();
        return;
      }

      for (var i = 1; i < pts.length; i++) {
        var p0 = pts[i - 1], p1 = pts[i];
        var mx = ((p0.x + p1.x) / 2) * scale;
        var my = ((p0.y + p1.y) / 2) * scale;
        c.beginPath();
        c.lineWidth = ((p0.w + p1.w) / 2) * scale;
        if (i === 1) {
          c.moveTo(p0.x * scale, p0.y * scale);
        } else {
          var pp = pts[i - 2];
          c.moveTo(((pp.x + p0.x) / 2) * scale, ((pp.y + p0.y) / 2) * scale);
        }
        c.quadraticCurveTo(p0.x * scale, p0.y * scale, mx, my);
        c.stroke();
      }

      var last = pts[pts.length - 1];
      var prev = pts[pts.length - 2];
      c.beginPath();
      c.lineWidth = last.w * scale;
      c.moveTo(((prev.x + last.x) / 2) * scale, ((prev.y + last.y) / 2) * scale);
      c.lineTo(last.x * scale, last.y * scale);
      c.stroke();
    },

    capture: function () {
      var sig = this.exportSignature(1000);
      var thumb = this.exportThumb(120);
      if (!sig) return;
      state.signature = sig;
      state.thumb = thumb;
      var img = new global.Image();
      img.src = sig;
      state.sigImg = img;
      updateSignState(true);
    },

    exportSignature: function (maxW) {
      var box = this.inkBox(10);
      if (!box) return null;
      var scale = Math.min((maxW || 1000) / box.w, 3);
      var out = document.createElement('canvas');
      out.width = Math.max(1, Math.round(box.w * scale));
      out.height = Math.max(1, Math.round(box.h * scale));
      var c = out.getContext('2d');
      /* transparent background: only the ink is kept, so the signature sits on the
         statement's paper without a white box around it */
      c.setTransform(scale, 0, 0, scale, -box.x * scale, -box.y * scale);
      for (var i = 0; i < this.strokes.length; i++) this.drawStroke(c, this.strokes[i], 1);
      return out.toDataURL('image/png');
    },

    inkBox: function (pad) {
      var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (var i = 0; i < this.strokes.length; i++) {
        for (var j = 0; j < this.strokes[i].length; j++) {
          var p = this.strokes[i][j];
          if (p.x < minX) minX = p.x;
          if (p.y < minY) minY = p.y;
          if (p.x > maxX) maxX = p.x;
          if (p.y > maxY) maxY = p.y;
        }
      }
      if (!isFinite(minX)) return null;
      var padPx = pad == null ? 8 : pad;
      minX = Math.max(0, minX - padPx);
      minY = Math.max(0, minY - padPx);
      maxX = Math.min(this.w || maxX, maxX + padPx);
      maxY = Math.min(this.h || maxY, maxY + padPx);
      return { x: minX, y: minY, w: Math.max(1, maxX - minX), h: Math.max(1, maxY - minY) };
    },

    exportThumb: function (w) {
      var box = this.inkBox(8);
      if (!box) return null;
      var width = w || 120;
      var scale = width / box.w;
      var out = document.createElement('canvas');
      out.width = width;
      out.height = Math.max(1, Math.round(box.h * scale));
      var c = out.getContext('2d');
      c.fillStyle = '#ffffff';
      c.fillRect(0, 0, out.width, out.height);
      c.setTransform(scale, 0, 0, scale, -box.x * scale, -box.y * scale);
      for (var i = 0; i < this.strokes.length; i++) this.drawStroke(c, this.strokes[i], 1);
      return out.toDataURL('image/jpeg', 0.65);
    }
  };

  function updateSignState(signed) {
    var f = F();
    var wrap = $('#padwrap');
    var label = $('#sign-state');
    if (wrap) wrap.classList.toggle('signed', !!signed);
    if (label) {
      var mainLbl = signed ? (f.signDone || 'Signed') : (f.signEmpty || '');
      var koLbl = state.lang !== 'ko' ? (signed ? (D.ko.form.signDone || '') : (D.ko.form.signEmpty || '')) : '';
      label.textContent = koLbl && koLbl !== mainLbl ? mainLbl + ' (' + koLbl + ')' : mainLbl;
      label.classList.toggle('ok', !!signed);
    }
  }

  function markSigned(signed) {
    updateSignState(signed);
  }

  /* ---------------- free handwriting pads (memo / customer / designer / signname) ---------------- */

  function createFreePad(canvasId, wrapEl, onInkChange) {
    var obj = {
      canvas: null,
      ctx: null,
      wrap: wrapEl || null,
      dpr: 1,
      ready: false,
      strokes: [],
      current: null,
      bgImg: null,
      init: function () {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        this.ready = true;
        var self = this;
        global.addEventListener('resize', function () { self.resize(); });
        this.canvas.addEventListener('pointerdown', function (e) { self.down(e); });
        this.canvas.addEventListener('pointermove', function (e) { self.move(e); });
        this.canvas.addEventListener('pointerup', function (e) { self.up(e); });
        this.canvas.addEventListener('pointercancel', function (e) { self.up(e); });
        this.canvas.addEventListener('touchstart', function (e) { if (e.touches.length === 1) e.preventDefault(); }, { passive: false });
      },
      resize: function () {
        if (!this.canvas) return;
        var rect = this.canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var dpr = Math.min(global.devicePixelRatio || 1, 3);
        var w = Math.max(1, Math.round(rect.width * dpr));
        var h = Math.max(1, Math.round(rect.height * dpr));
        if (this.canvas.width !== w || this.canvas.height !== h) {
          this.canvas.width = w;
          this.canvas.height = h;
        }
        this.dpr = dpr;
        this.redraw();
      },
      loadDataUrl: function (url) {
        if (!url) { this.bgImg = null; this.redraw(); return; }
        var self = this;
        var img = new global.Image();
        img.onload = function () { self.bgImg = img; self.redraw(); };
        img.src = url;
      },
      point: function (e) {
        var rect = this.canvas.getBoundingClientRect();
        var pr = (e.pointerType === 'pen' && typeof e.pressure === 'number' && e.pressure > 0) ? e.pressure : null;
        return { x: e.clientX - rect.left, y: e.clientY - rect.top, t: e.timeStamp || Date.now(), pr: pr, w: 1.9 };
      },
      widthFor: function (prev, p) {
        var w = p.pr != null ? (0.9 + 2.4 * Math.min(1, Math.max(0, p.pr))) : 1.9;
        if (prev && prev.w) w = prev.w * 0.6 + w * 0.4;
        return Math.max(0.8, Math.min(3.2, w));
      },
      down: function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        e.preventDefault();
        if (this.canvas.setPointerCapture) {
          try { this.canvas.setPointerCapture(e.pointerId); } catch (err) {}
        }
        var p = this.point(e);
        p.w = this.widthFor(null, p);
        this.current = [p];
        this.strokes.push(this.current);
        this.redraw();
        if (this.wrap) this.wrap.classList.add('signed');
      },
      move: function (e) {
        if (!this.current) return;
        e.preventDefault();
        var events = (e.getCoalescedEvents && e.pointerType !== 'mouse') ? e.getCoalescedEvents() : [e];
        for (var i = 0; i < events.length; i++) {
          var p = this.point(events[i]);
          var prev = this.current[this.current.length - 1];
          p.w = this.widthFor(prev, p);
          this.current.push(p);
        }
        this.redraw();
      },
      up: function () {
        if (!this.current) return;
        this.current = null;
        if (onInkChange) onInkChange(this.hasInk() ? this.exportPng() : null);
      },
      hasInk: function () {
        return !!(this.bgImg || this.strokes.some(function (s) { return s.length > 0; }));
      },
      clear: function () {
        this.strokes = [];
        this.current = null;
        this.bgImg = null;
        this.redraw();
        if (this.wrap) this.wrap.classList.remove('signed');
        if (onInkChange) onInkChange(null);
      },
      redraw: function () {
        if (!this.canvas || !this.ctx) return;
        var c = this.ctx;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, this.canvas.width, this.canvas.height);
        if (this.bgImg && this.bgImg.width) {
          c.drawImage(this.bgImg, 0, 0, this.canvas.width, this.canvas.height);
        }
        for (var i = 0; i < this.strokes.length; i++) pad.drawStroke(c, this.strokes[i], this.dpr);
      },
      exportPng: function () {
        if (!this.canvas || !this.hasInk()) return null;
        return this.canvas.toDataURL('image/png');
      }
    };
    return obj;
  }

  var freePads = {};

  function setPencilFieldMode(name, mode) {
    var modeKey = name + 'Mode';
    state[modeKey] = mode;
    var field = $('[data-pencil-field="' + name + '"]');
    if (!field) return;
    var input = field.querySelector('input');
    var padWrap = field.querySelector('[data-mini-pad="' + name + '"]');
    var btn = field.querySelector('[data-pencil-btn="' + name + '"]');
    var isDraw = mode === 'draw';
    if (input) input.hidden = isDraw;
    if (padWrap) padWrap.hidden = !isDraw;
    if (btn) {
      btn.classList.toggle('active', isDraw);
      btn.setAttribute('aria-pressed', isDraw ? 'true' : 'false');
      btn.textContent = isDraw ? '⌨️ 텍스트' : '✍️ 손글씨';
    }
    if (isDraw && freePads[name]) {
      global.requestAnimationFrame(function () {
        freePads[name].resize();
      });
    }
    saveDraftSoon();
  }

  function setMemoMode(mode) {
    state.memoMode = mode;
    var isDraw = mode !== 'text';
    var padWrap = $('#memo-padwrap');
    var textarea = $('#f-memo');
    var modeBtn = $('#memo-mode-btn');
    var clearBtn = $('#memo-clear-btn');
    if (padWrap) padWrap.hidden = !isDraw;
    if (textarea) textarea.hidden = isDraw;
    if (clearBtn) clearBtn.hidden = !isDraw;
    if (modeBtn) {
      modeBtn.classList.toggle('active', isDraw);
      modeBtn.setAttribute('aria-pressed', isDraw ? 'true' : 'false');
      modeBtn.textContent = isDraw ? '⌨️ 텍스트' : '✍️ 손글씨';
    }
    if (isDraw && freePads.memo) {
      global.requestAnimationFrame(function () {
        freePads.memo.resize();
      });
    }
    saveDraftSoon();
  }

  function initFreePads() {
    freePads.memo = createFreePad('memo-pad', $('#memo-padwrap'), function (url) {
      state.memoDrawing = url;
      saveDraftSoon();
    });
    freePads.customer = createFreePad('pad-customer', $('[data-mini-pad="customer"]'), function (url) {
      state.customerDrawing = url;
      saveDraftSoon();
    });
    freePads.designer = createFreePad('pad-designer', $('[data-mini-pad="designer"]'), function (url) {
      state.designerDrawing = url;
      saveDraftSoon();
    });

    Object.keys(freePads).forEach(function (k) { freePads[k].init(); });

    if (state.memoDrawing) {
      freePads.memo.loadDataUrl(state.memoDrawing);
      if ($('#memo-padwrap')) $('#memo-padwrap').classList.add('signed');
    }
    if (state.customerDrawing) freePads.customer.loadDataUrl(state.customerDrawing);
    if (state.designerDrawing) freePads.designer.loadDataUrl(state.designerDrawing);

    setMemoMode(state.memoMode || 'draw');
    setPencilFieldMode('customer', state.customerMode || 'text');
    setPencilFieldMode('designer', state.designerMode || 'text');
  }

  /* ---------------- toast ---------------- */

  var toastTimer = null;
  function toast(message) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ---------------- record ---------------- */

  function buildRecord() {
    var totals = computeTotals(state.rows1, state.membership);
    var payments = {
      regular: state.pay.regular || 0,
      premium: state.pay.premium || 0,
      package: state.pay.package || 0
    };
    return {
      customer: (state.customer || '').trim(),
      designer: (state.designer || '').trim(),
      membership: state.membership,
      lang: state.lang,
      date: state.date,
      rows1: state.rows1.map(function (r) {
        return { svc: r.svc, svcKey: r.svcKey || '', base: r.base, memDisc: r.memDisc, benKey: r.benKey || 'none', benDisc: r.benDisc, disc: r.disc || 0, itemDisc: r.itemDisc || 0, after: r.after };
      }),
      payments: payments,
      memo: state.memo || '',
      memoMode: state.memoMode || 'draw',
      memoDrawing: state.memoDrawing || null,
      customerMode: state.customerMode || 'text',
      customerDrawing: state.customerDrawing || null,
      designerMode: state.designerMode || 'text',
      designerDrawing: state.designerDrawing || null,
      ack: !!state.ack,
      /* the same name, kept in the older key as well so a statement printed from
         the archive still shows it */
      signName: (state.customer || '').trim(),
      signature: state.signature || null,
      thumb: state.thumb || null,
      totalTreatment: totals.treatment,
      totalPayment: payments.regular + payments.premium + payments.package,
      savedAt: new Date().toISOString()
    };
  }

  function saveRecord() {
    var f = F();
    var hasCustomer = !!((state.customer || '').trim() || (state.customerMode === 'draw' && state.customerDrawing));
    if (!hasCustomer) {
      toast(T('toast.needName'));
      var cust = $('#f-customer');
      if (cust && !cust.hidden) { cust.focus(); cust.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      else if ($('[data-pencil-field="customer"]')) $('[data-pencil-field="customer"]').scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    if (!pad.hasInk() || !state.signature) {
      toast(T('toast.needSign'));
      var canvas = $('#pad');
      if (canvas) canvas.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }

    var rec = buildRecord();
    var btn = $('#btn-save');
    btn.disabled = true;

    /* Static build: the statement goes into this browser's own storage (IndexedDB),
       never to a server. Same promise shape the Flask route answered. */
    global.JunoStore.add(rec).then(function (out) {
      if (!out || !out.ok) throw new Error((out && out.error) || 'save_failed');
      state.lastSavedId = out.id;
      toast(T('toast.saved'));
    }).catch(function () {
      toast(T('toast.saveFail'));
    }).then(function () {
      btn.disabled = false;
    });
  }

  function fileName(rec) {
    var d = String(rec.date || isoToday()).replace(/-/g, '');
    var safe = String(rec.customer || 'statement').replace(/[\\/:*?"<>|\s]/g, '_');
    return 'JUNO_HAIR_' + d + '_' + safe + '.png';
  }

  function downloadCanvas(canvas, name) {
    var a = $('#dl');
    if (!a) return;
    try {
      a.href = canvas.toDataURL('image/png');
      a.setAttribute('download', name);
      a.hidden = false;
      a.click();
    } catch (e) {
      toast(T('toast.saveFail'));
    }
  }

  function ensureSignatureImage(cb) {
    if (state.sigImg && state.sigImg.complete && state.sigImg.naturalWidth) {
      cb(state.sigImg);
      return;
    }
    if (!state.signature) { cb(null); return; }
    var img = new global.Image();
    img.onload = function () { state.sigImg = img; cb(img); };
    img.onerror = function () { cb(null); };
    img.src = state.signature;
  }

  function loadOptionalImage(dataUrl, cb) {
    if (!dataUrl) { cb(null); return; }
    var img = new global.Image();
    img.onload = function () { cb(img); };
    img.onerror = function () { cb(null); };
    img.src = dataUrl;
  }

  function exportStatement(rec, done) {
    ensureSignatureImage(function (img) {
      loadOptionalImage(rec.memoMode !== 'text' ? rec.memoDrawing : null, function (memoImg) {
        loadOptionalImage(rec.customerMode === 'draw' ? rec.customerDrawing : null, function (custImg) {
          loadOptionalImage(rec.designerMode === 'draw' ? rec.designerDrawing : null, function (desImg) {
            var canvas;
            try {
              canvas = drawStatement(rec, {
                scale: 2,
                signatureImage: img,
                memoImage: memoImg,
                customerImage: custImg,
                designerImage: desImg
              });
            } catch (e) {
              toast(T('toast.saveFail'));
              return;
            }
            downloadCanvas(canvas, fileName(rec));
            if (done) done();
          });
        });
      });
    });
  }

  function doReset() {
    state.customer = '';
    state.designer = '박사무엘 (Samuel Park)';
    state.membership = 'none';
    state.date = isoToday();
    state.dateAuto = true;
    state.rows1 = [newRow(), newRow(), newRow()];
    state.pay = { regular: 0, premium: 0, package: 0, premiumAuto: true, regularAuto: true };
    state.memo = '';
    state.memoDrawing = null;
    state.customerDrawing = null;
    state.designerDrawing = null;
    state.ack = false;
    state.signature = null;
    state.thumb = null;
    state.sigImg = null;
    state.lastSavedId = null;
    if (pad.ready) pad.clear();
    Object.keys(freePads).forEach(function (k) { if (freePads[k] && freePads[k].ready) freePads[k].clear(); });
    syncInputs();
    renderMembership();
    buildRows();
    recalcAll();
    updateSignState(false);
    ssSet('juno.draft.v1', '');
    toast(T('toast.resetDone'));
  }

  /* ---------------- saved archive ---------------- */

  function loadSaved(offset) {
    offset = offset || 0;
    var host = $('#saved-list');
    var empty = $('#saved-empty');
    if (!host) return;
    if (offset === 0) {
      host.innerHTML = '<div class="skel"></div><div class="skel"></div>';
      empty.hidden = true;
    }

    global.JunoStore.list({ limit: 20, offset: offset })
      .then(function (json) {
        if (!json || !json.ok) throw new Error('bad');
        var records = json.records || [];
        state.savedTotal = json.total != null ? json.total : records.length;
        state.lastSaved = offset === 0 ? records : state.lastSaved.concat(records);
        state.savedCount = state.lastSaved.length;
        renderSaved();
      })
      .catch(function () {
        host.innerHTML = '';
        empty.hidden = false;
        empty.textContent = T('saved.fail');
        $('#saved-sub').textContent = T('saved.sub');
      });
  }

  function renderSaved() {
    var host = $('#saved-list');
    var empty = $('#saved-empty');
    var S = (D[state.lang] || D.ko).saved;
    host.innerHTML = '';

    $('#saved-sub').textContent = S.sub + (state.savedTotal ? '  ·  ' + fill(S.countFmt, { n: state.savedTotal }) : '');

    if (!state.lastSaved.length) {
      empty.hidden = false;
      empty.textContent = S.empty;
      return;
    }
    empty.hidden = true;

    state.lastSaved.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rec';

      var thumb = document.createElement('div');
      thumb.className = 'rec-thumb';
      if (item.thumb) {
        var img = document.createElement('img');
        img.src = item.thumb;
        img.alt = '';
        thumb.appendChild(img);
      } else {
        var none = document.createElement('span');
        none.className = 'none';
        none.textContent = S.noSignature;
        thumb.appendChild(none);
      }

      var main = document.createElement('div');
      main.className = 'rec-main';

      var name = document.createElement('div');
      name.className = 'rec-name';
      name.textContent = item.customer || '—';

      var meta = document.createElement('div');
      meta.className = 'rec-meta';
      var memLabel = item.membership === 'blue' ? 'Blue 10%' : item.membership === 'red' ? 'Red 15%' : item.membership === 'black' ? 'Black 20%' : '';
      meta.textContent = formatDate(item.visit_date, state.lang) + (memLabel ? ' · ' + memLabel : '');

      var amt = document.createElement('div');
      amt.className = 'rec-amt';
      amt.textContent = nf(item.total_treatment || 0) + ' ';
      var cur = document.createElement('span');
      cur.className = 'cur';
      cur.textContent = F().unit || '';
      amt.appendChild(cur);

      main.appendChild(name);
      main.appendChild(meta);
      main.appendChild(amt);

      btn.appendChild(thumb);
      btn.appendChild(main);
      btn.addEventListener('click', function () { openRecord(item.id); });
      host.appendChild(btn);
    });

    if (state.savedTotal > state.lastSaved.length) {
      var more = document.createElement('button');
      more.type = 'button';
      more.className = 'ghost more';
      more.textContent = S.more || 'More';
      more.addEventListener('click', function () {
        more.disabled = true;
        loadSaved(state.lastSaved.length);
      });
      host.appendChild(more);
    }
  }

  function openRecord(id) {
    global.JunoStore.get(id)
      .then(function (json) {
        if (!json || !json.ok || !json.record) throw new Error('bad');
        showRecord(json.record);
      })
      .catch(function () { toast(T('saved.fail')); });
  }

  function showRecord(record) {
    var rec = record.payload || {};
    var S = (D[state.lang] || D.ko).saved;
    var f = F();
    var name = String(rec.customer || rec.signName || '').trim();

    $('#modal-title').textContent = (name || '—') + '  ·  ' + formatDate(rec.date, state.lang);

    var body = $('#modal-body');
    body.innerHTML = '';

    var wrap = document.createElement('div');
    wrap.className = 'dsum';

    /* info */
    var sec1 = document.createElement('div');
    sec1.className = 'dsec';
    var nameCell = name;
    if (!nameCell && rec.customerDrawing) {
      nameCell = '<img class="dname" alt="" src="' + rec.customerDrawing + '">';
    }
    sec1.innerHTML = '<h4>' + esc(f.title) + '</h4>' +
      '<div class="dkv"><span class="k">' + esc(f.customer) + '</span><span class="v">' + (name ? esc(name) : nameCell) + '</span></div>' +
      kv(f.designer, rec.designer) +
      kv(f.membership, membershipLabel(rec.membership, f)) +
      kv(f.date, formatDate(rec.date, state.lang));
    wrap.appendChild(sec1);

    /* rows — a statement saved with two tables still shows all of its lines */
    var sec2 = document.createElement('div');
    sec2.className = 'dsec';
    var html = '<h4>' + esc(f.col.service) + '</h4>';
    var recRows = (rec.rows1 || []).concat(rec.rows2 || []);
    recRows.forEach(function (r) {
      if (!r.svc && !r.base) return;
      html += '<div class="dline"><span class="nm">' + esc(r.svc || '—') +
        (r.memDisc ? '<span class="disc">' + esc(f.col.mem) + ' −' + nf(r.memDisc) + '</span>' : '') +
        (r.benDisc ? '<span class="disc">' + esc(f.col.benefit) + ' −' + nf(r.benDisc) + '</span>' : '') +
        (r.itemDisc ? '<span class="disc">' + esc(f.col.disc) + ' ' + clipRate(r.disc) + '% −' + nf(r.itemDisc) + '</span>' : '') +
        '</span><span class="am">' + nf(r.after) + '</span></div>';
    });
    html += '<div class="dtotal"><span>' + esc(f.totalTreatment) + '</span><span>' + nf(rec.totalTreatment) + ' ' + esc(f.unit) + '</span></div>';
    sec2.innerHTML = html;
    wrap.appendChild(sec2);

    /* payments */
    var sec3 = document.createElement('div');
    sec3.className = 'dsec';
    sec3.innerHTML = '<h4>' + esc(f.payment) + '</h4>' +
      kv(f.regular, nf((rec.payments && rec.payments.regular) || 0) + ' ' + f.unit) +
      kv(f.premiumPay, nf((rec.payments && rec.payments.premium) || 0) + ' ' + f.unit) +
      kv(f.packagePay, nf((rec.payments && rec.payments.package) || 0) + ' ' + f.unit) +
      '<div class="dtotal"><span>' + esc(f.totalPay) + '</span><span>' + nf(rec.totalPayment) + ' ' + esc(f.unit) + '</span></div>';
    wrap.appendChild(sec3);

    /* memo + ack */
    if (rec.memo || rec.ack) {
      var sec4 = document.createElement('div');
      sec4.className = 'dsec';
      sec4.innerHTML = '<h4>' + esc(f.memo) + '</h4>' +
        (rec.memo ? '<div class="dkv"><span class="v" style="text-align:left;font-weight:400;white-space:pre-wrap">' + esc(rec.memo) + '</span></div>' : '') +
        (rec.ack ? kv(f.ack, '✓') : '');
      wrap.appendChild(sec4);
    }

    /* signature */
    var sec5 = document.createElement('div');
    sec5.className = 'dsec';
    sec5.innerHTML = '<h4>' + esc(f.signature) + '</h4>' +
      (rec.signature ? '<div class="dsign"><img alt="signature" src="' + rec.signature + '"></div>' : '<div class="dkv"><span class="v">' + esc(S.noSignature) + '</span></div>');
    wrap.appendChild(sec5);

    body.appendChild(wrap);

    /* actions */
    var actions = $('#modal-actions');
    actions.innerHTML = '';

    var exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'btn btn-gold';
    exportBtn.textContent = '🖼️ ' + S.exportPng;
    exportBtn.addEventListener('click', function () {
      ensureRecordSignature(rec, function (img) {
        loadOptionalImage(rec.customerMode === 'draw' ? rec.customerDrawing : null, function (custImg) {
          var canvas = drawStatement(rec, { scale: 2, signatureImage: img, customerImage: custImg });
          downloadCanvas(canvas, fileName(rec));
          toast(T('toast.exported'));
        });
      });
    });

    var delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-danger';
    delBtn.textContent = S.delete;
    var armed = false;
    delBtn.addEventListener('click', function () {
      if (!armed) {
        armed = true;
        delBtn.textContent = S.confirmDelete;
        return;
      }
      global.JunoStore.remove(rec.id)
        .then(function (json) {
          if (!json || !json.ok) throw new Error('bad');
          closeModal();
          toast(T('toast.deleted'));
          loadSaved();
        })
        .catch(function () { toast(T('saved.fail')); });
    });

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-ghost';
    closeBtn.textContent = S.close;
    closeBtn.addEventListener('click', closeModal);

    actions.appendChild(exportBtn);
    actions.appendChild(delBtn);
    actions.appendChild(closeBtn);

    $('#modal').hidden = false;

    /* decode the signature now so "Save PNG" can run inside the tap itself */
    if (rec.signature) ensureRecordSignature(rec, function () {});

    function kv(k, v) {
      return '<div class="dkv"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + '</span></div>';
    }
  }

  function membershipLabel(key, f) {
    if (key === 'blue') return 'Blue 10%';
    if (key === 'red') return 'Red 15%';
    if (key === 'black') return 'Black 20%';
    return f.none || '—';
  }

  function ensureRecordSignature(rec, cb) {
    if (!rec.signature) { cb(null); return; }
    if (state.lastLoadedSig === rec.signature && state.sigImg && state.sigImg.complete) {
      cb(state.sigImg);
      return;
    }
    var img = new global.Image();
    img.onload = function () { state.sigImg = img; state.lastLoadedSig = rec.signature; cb(img); };
    img.onerror = function () { cb(null); };
    img.src = rec.signature;
  }

  function closeModal() {
    $('#modal').hidden = true;
    $('#modal-body').innerHTML = '';
    $('#modal-actions').innerHTML = '';
  }

  /* ---------------- tabs / language ---------------- */

  function setTab(name) {
    if (['menu', 'form', 'saved'].indexOf(name) < 0) name = 'menu';
    state.tab = name;
    applyDual();
    syncViewVisibility();
    $$('.tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    ssSet('juno.tab', name);
    if (name === 'saved') loadSaved();
    if (pad.ready) pad.resize();
    Object.keys(freePads).forEach(function (k) { if (freePads[k] && freePads[k].ready) freePads[k].resize(); });
    if (global.scrollTo && !dualOn) global.scrollTo(0, 0);
  }

  function setLang(code) {
    if (!D[code]) return;
    state.lang = code;
    lsSet('juno.lang', code);
    state.rows1.forEach(function (r) {
      if (r.svcKey) {
        var translated = svcByKey(r.svcKey, code);
        if (translated) r.svc = translated;
      }
    });
    applyI18n(document);
    renderLangButtons();
    renderMenu();
    renderMembership();
    buildRows();
    syncInputs();
    recalcAll();
    renderSaved();
    updateSignState(pad.hasInk());
    setMemoMode(state.memoMode || 'draw');
    ['customer', 'designer'].forEach(function (n) {
      setPencilFieldMode(n, state[n + 'Mode'] || 'text');
    });
    var resetBtn = $('#btn-reset');
    if (resetBtn && !resetBtn.dataset.armed) resetBtn.textContent = T('form.reset');
    $('#saved-sub').textContent = T('saved.sub') + (state.savedTotal ? '  ·  ' + fill(T('saved.countFmt'), { n: state.savedTotal }) : '');
    measureTop();
  }

  /* ---------------- landscape dual view ---------------- */

  /* A tablet held sideways shows the price list on the left and the statement on the
     right, so the stylist taps + on a price and watches the line land in the sheet
     without switching tabs. Narrower screens and portrait keep the tab bar. */
  var dualMQ = global.matchMedia ? global.matchMedia('(min-width: 900px) and (orientation: landscape)') : null;
  var dualOn = false;

  function dualActive() {
    return !!(dualMQ && dualMQ.matches);
  }

  function applyDual() {
    var body = document.body;
    if (!body) return;
    var on = dualActive() && state.tab !== 'saved';
    var changed = on !== dualOn;
    dualOn = on;
    body.classList.toggle('dual', on);
    document.documentElement.classList.toggle('dual-on', on);
    if (changed) {
      syncViewVisibility();
      measureTop();
      if (pad.ready) pad.resize();
      Object.keys(freePads).forEach(function (k) { if (freePads[k] && freePads[k].ready) freePads[k].resize(); });
    }
  }

  function syncViewVisibility() {
    var dual = state.tab !== 'saved' && dualActive();
    var menu = $('#view-menu'), form = $('#view-form'), saved = $('#view-saved');
    if (saved) saved.hidden = state.tab !== 'saved';
    if (menu) menu.hidden = !(dual || state.tab === 'menu');
    if (form) form.hidden = !(dual || state.tab === 'form');
  }

  /* the sticky header shrinks as the page scrolls, so its height is measured */
  function measureTop() {
    var top = $('.top');
    if (!top) return;
    var h = Math.round(top.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--top-h', h + 'px');
  }

  function watchDual() {
    if (dualMQ) {
      if (dualMQ.addEventListener) dualMQ.addEventListener('change', function () { applyDual(); syncViewVisibility(); });
      else if (dualMQ.addListener) dualMQ.addListener(function () { applyDual(); syncViewVisibility(); });
    }
    var onResize = function () {
      measureTop();
      applyDual();
      syncViewVisibility();
    };
    global.addEventListener('resize', onResize);
    global.addEventListener('orientationchange', function () { setTimeout(onResize, 260); });
    global.addEventListener('scroll', function () { measureTop(); }, { passive: true });
  }

  /* the sheet lays its rows out as cards whenever its own column is narrower than the
     table needs — a phone, or the right-hand column of the dual view */
  function watchSheetWidth() {
    var sheet = $('#statement');
    if (!sheet) return;
    var apply = function () {
      var w = sheet.getBoundingClientRect().width;
      if (!w) return;
      sheet.classList.toggle('stack', w < 760);
      sheet.classList.toggle('tile', w >= 430 && w < 760);
    };
    apply();
    if (global.ResizeObserver) new global.ResizeObserver(apply).observe(sheet);
    else global.addEventListener('resize', apply);
  }

  /* ---------------- events ---------------- */

  function bindEvents() {
    $$('.lang').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    $$('.tab').forEach(function (b) {
      b.addEventListener('click', function () {
        var name = b.getAttribute('data-tab');
        /* in the dual view the archive tab is the only one left: it opens the
           archive, and pressing it again comes back to the sheet */
        if (name === 'saved' && state.tab === 'saved') name = 'form';
        setTab(name);
      });
    });

    $$('[data-add]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.rows1.push(newRow());
        buildTable();
        recalcAll();
        saveDraftSoon();
      });
    });

    var treatHost = $('#treat-grid');
    if (treatHost) {
      treatHost.addEventListener('input', onTreatPriceInput);
      treatHost.addEventListener('change', onTreatPriceChange);
    }

    var rowsHost = document.getElementById('rows1');
    if (rowsHost) {
      rowsHost.addEventListener('input', onRowsInput);
      rowsHost.addEventListener('change', onRowsChange);
      rowsHost.addEventListener('click', onRowsClick);
    }

    $('#f-customer').addEventListener('input', function (e) {
      state.customer = e.target.value;
      saveDraftSoon();
    });

    $('#f-designer').addEventListener('input', function (e) {
      state.designer = e.target.value;
      saveDraftSoon();
    });

    $('#f-date').addEventListener('change', function (e) {
      state.date = e.target.value || isoToday();
      state.dateAuto = state.date === isoToday();
      renderDocDate();
      saveDraftSoon();
    });

    $('#f-memo').addEventListener('input', function (e) {
      state.memo = e.target.value;
      saveDraftSoon();
    });

    if ($('#memo-mode-btn')) {
      $('#memo-mode-btn').addEventListener('click', function () {
        setMemoMode(state.memoMode === 'text' ? 'draw' : 'text');
      });
    }
    if ($('#memo-clear-btn')) {
      $('#memo-clear-btn').addEventListener('click', function () {
        if (freePads.memo) freePads.memo.clear();
      });
    }

    [['customer', '#f-customer'], ['designer', '#f-designer']].forEach(function (pair) {
      var name = pair[0], sel = pair[1];
      var input = $(sel);
      var btn = $('[data-pencil-btn="' + name + '"]');
      var clr = $('[data-mini-clear="' + name + '"]');
      if (btn) {
        btn.addEventListener('click', function () {
          setPencilFieldMode(name, state[name + 'Mode'] === 'draw' ? 'text' : 'draw');
        });
      }
      if (clr) {
        clr.addEventListener('click', function () {
          if (freePads[name]) freePads[name].clear();
        });
      }
      if (input) {
        input.addEventListener('pointerdown', function (e) {
          if (e.pointerType === 'pen') {
            e.preventDefault();
            if (input.blur) input.blur();
            setPencilFieldMode(name, 'draw');
          }
        });
      }
    });

    /* a keyboard that leaves a field gives the statement back to the stylist, and
       a name typed here is saved right away even if they close the page */
    $('#f-customer').addEventListener('blur', saveDraftSoon);

    $('#f-ack').addEventListener('change', function (e) {
      state.ack = e.target.checked;
      saveDraftSoon();
    });

    ['regular', 'premium', 'package'].forEach(function (key) {
      var el = $('#pay-' + key);
      if (!el) return;
      el.addEventListener('input', function (e) {
        state.pay[key] = parseMoney(e.target.value);
        if (key === 'regular' && state.pay.regularAuto) {
          state.pay.regularAuto = false;
          toast(T('toast.autoOffPay'));
        }
        if (key === 'premium') state.pay.premiumAuto = false;
        recalcAll();
        saveDraftSoon();
      });
      el.addEventListener('blur', function (e) {
        var v = parseMoney(e.target.value);
        e.target.value = v ? nf(v) : '';
      });
    });

    var autoBtn = $('#pay-auto-btn');
    if (autoBtn) {
      autoBtn.addEventListener('click', function () {
        state.pay.regularAuto = !state.pay.regularAuto;
        recalcAll();
        saveDraftSoon();
        toast(state.pay.regularAuto ? T('toast.autoOnPay') : T('toast.autoOffPay'));
      });
    }

    $('#statement').addEventListener('submit', function (e) {
      e.preventDefault();
      saveRecord();
    });

    /* Enter moves to the next field instead of submitting the statement */
    $('#statement').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var t = e.target;
      if (!t || t.tagName !== 'INPUT' || t.type === 'checkbox') return;
      e.preventDefault();
      var inputs = $$('#statement input').filter(function (i) { return i.type !== 'checkbox' && !i.hidden; });
      var idx = inputs.indexOf(t);
      if (idx >= 0 && inputs[idx + 1]) inputs[idx + 1].focus();
      else t.blur();
    });

    $('#btn-png').addEventListener('click', function () {
      if (!pad.hasInk() || !state.signature) {
        toast(T('toast.needSign'));
        return;
      }
      exportStatement(buildRecord(), function () { toast(T('toast.exported')); });
    });

    $('#btn-reset').addEventListener('click', function () {
      var btn = $('#btn-reset');
      var armed = btn.dataset.armed === '1';
      if (!armed) {
        btn.dataset.armed = '1';
        btn.textContent = T('toast.confirmReset');
        setTimeout(function () {
          if (btn.dataset.armed) {
            delete btn.dataset.armed;
            btn.textContent = T('form.reset');
          }
        }, 3200);
        return;
      }
      delete btn.dataset.armed;
      btn.textContent = T('form.reset');
      doReset();
    });

    $('#pad-clear').addEventListener('click', function () {
      pad.clear();
      toast(T('toast.cleared'));
    });

    $('#btn-refresh').addEventListener('click', loadSaved);
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal').addEventListener('click', function (e) {
      if (e.target === $('#modal')) closeModal();
    });

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && state.tab === 'saved') loadSaved();
    });

    var lastScrolled = false;
    global.addEventListener('scroll', function () {
      var on = (global.scrollY || 0) > 36;
      if (on !== lastScrolled) {
        lastScrolled = on;
        document.body.classList.toggle('scrolled', on);
      }
    }, { passive: true });
  }

  /* ---------------- start ---------------- */

  function init() {
    loadTreatPrices();
    state.rows1 = [newRow(), newRow(), newRow()];

    restoreDraft();

    applyI18n(document);
    renderLangButtons();
    renderMenu();
    renderMembership();
    buildRows();
    syncInputs();
    refreshTodayIfNeeded();
    recalcAll();
    bindEvents();
    watchToday();
    pad.init();
    initFreePads();
    updateSignState(false);
    setTab(state.tab);
    watchDual();
    watchSheetWidth();
    measureTop();
    $('#saved-sub').textContent = T('saved.sub');
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { if (pad.ready) pad.redraw(); measureTop(); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
