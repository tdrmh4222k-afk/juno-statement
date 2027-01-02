/* JUNO HAIR × 박사무엘 — /qr/ booking placard
   The QR is generated in the browser (no image API), so it stays sharp and keeps
   working when the page is opened offline or from a printed card. */

(function () {
  'use strict';

  var BASE = 'https://junohair-myeongdong.com/';
  var DEFAULT_LANG = 'zh-hans';

  /* Google "write a review" link for JUNO HAIR Myeongdong Arts Theater. The place ID
     ChIJjc9GGwCjfDURX8maD4olGSg (cid 2889381910832400735, 8 Myeongdong 7-gil 3F) is the one
     the salon's own site (junohair-myeongdong.com) carries for its Google listing. */
  var REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJjc9GGwCjfDURX8maD4olGSg';

  var LANGS = {
    'zh-hans': {
      htmlLang: 'zh-Hans',
      display: '"Noto Serif SC"',
      docTitle: '扫码预约 · 设计师 SAMUEL | JUNO HAIR 明洞艺术剧场店',
      path: 'zh-hans/designers/samuel',
      t: {
        kicker: 'RESERVATION · 预约',
        title: '扫码预约',
        lead: '微信 / 相机扫码，直接进入预约页面',
        designerLabel: '设计师',
        shop: 'JUNO HAIR 明洞艺术剧场店',
        btnPng: '保存高清二维码',
        btnPrint: '打印',
        revKicker: 'GOOGLE REVIEW',
        revTitle: '今天的体验还满意吗？',
        revLead: '欢迎在 Google 留下简短评价，并提到「Samuel」。',
        revBtn: '写 Google 评价',
        revQr: '评价二维码',
        revQrHint: '手机扫码，直接打开 Google 评价',
        revQrAlt: 'Google 评价二维码'
      }
    },
    en: {
      htmlLang: 'en',
      display: '"Cormorant Garamond"',
      docTitle: 'Scan to book · Stylist SAMUEL | JUNO HAIR Myeongdong',
      path: 'en/designers/samuel',
      t: {
        kicker: 'RESERVATION',
        title: 'Scan to book',
        lead: 'Scan with WeChat or your camera to open the booking page',
        designerLabel: 'Stylist',
        shop: 'JUNO HAIR Myeongdong Art Theater',
        btnPng: 'Save HD QR',
        btnPrint: 'Print',
        revKicker: 'GOOGLE REVIEW',
        revTitle: 'Enjoyed your visit?',
        revLead: 'Leave a quick Google review mentioning “Samuel”.',
        revBtn: 'Google Review',
        revQr: 'Review QR',
        revQrHint: 'Scan to open the Google review page',
        revQrAlt: 'Google review QR code'
      }
    },
    ko: {
      htmlLang: 'ko',
      display: '"Noto Serif KR"',
      docTitle: 'QR 스캔 예약 · 디자이너 사무엘 | 준오헤어 명동예술극장점',
      path: 'ko/designers/samuel',
      t: {
        kicker: 'RESERVATION · 예약',
        title: 'QR 스캔 예약',
        lead: '위챗이나 카메라로 스캔하면 예약 페이지로 바로 연결됩니다',
        designerLabel: '디자이너',
        shop: '준오헤어 명동예술극장점',
        btnPng: '고해상도 QR 저장',
        btnPrint: '인쇄',
        revKicker: 'GOOGLE REVIEW',
        revTitle: '방문은 어떠셨나요?',
        revLead: '구글 리뷰에 “Samuel”을 한 줄 남겨 주세요.',
        revBtn: '구글 리뷰 남기기',
        revQr: '리뷰 QR',
        revQrHint: '스캔하면 구글 리뷰 작성 화면이 열립니다',
        revQrAlt: '구글 리뷰 QR 코드'
      }
    },
    ja: {
      htmlLang: 'ja',
      display: '"Noto Serif JP"',
      docTitle: 'QRコードで予約 · スタイリスト SAMUEL | JUNO HAIR 明洞芸術劇場店',
      path: 'ja/designers/samuel',
      t: {
        kicker: 'RESERVATION · 予約',
        title: 'QRコードで予約',
        lead: 'WeChatまたはカメラでスキャンすると予約ページが開きます',
        designerLabel: 'スタイリスト',
        shop: 'JUNO HAIR 明洞芸術劇場店',
        btnPng: '高画質QRを保存',
        btnPrint: '印刷',
        revKicker: 'GOOGLE REVIEW',
        revTitle: 'ご来店はいかがでしたか？',
        revLead: 'Google レビューに「Samuel」とひと言添えてください。',
        revBtn: 'Google レビューを書く',
        revQr: 'レビューQR',
        revQrHint: 'スキャンすると Google レビュー画面が開きます',
        revQrAlt: 'Google レビューQRコード'
      }
    },
    th: {
      htmlLang: 'th',
      display: '"Noto Serif Thai"',
      docTitle: 'สแกนเพื่อจองคิว · ช่างออกแบบ SAMUEL | JUNO HAIR มยองดง',
      path: 'th/designers/samuel',
      t: {
        kicker: 'RESERVATION · จองคิว',
        title: 'สแกนเพื่อจองคิว',
        lead: 'สแกนด้วย WeChat หรือกล้อง เพื่อเปิดหน้าจองโดยตรง',
        designerLabel: 'ช่างออกแบบผม',
        shop: 'JUNO HAIR สาขาโรงละครศิลปะมยองดง',
        btnPng: 'บันทึก QR ความละเอียดสูง',
        btnPrint: 'พิมพ์',
        revKicker: 'GOOGLE REVIEW',
        revTitle: 'ประทับใจในการมาใช้บริการไหม?',
        revLead: 'ฝากรีวิวสั้น ๆ บน Google และเอ่ยถึง “Samuel”',
        revBtn: 'รีวิวบน Google',
        revQr: 'QR รีวิว',
        revQrHint: 'สแกนเพื่อเปิดหน้ารีวิวบน Google',
        revQrAlt: 'QR โค้ดรีวิว Google'
      }
    }
  };

  var ALIASES = {
    zh: 'zh-hans', 'zh-hans': 'zh-hans', 'zh-cn': 'zh-hans', 'zh-sg': 'zh-hans', cn: 'zh-hans',
    en: 'en', 'en-us': 'en', 'en-gb': 'en',
    ko: 'ko', kr: 'ko', 'ko-kr': 'ko',
    ja: 'ja', jp: 'ja', 'ja-jp': 'ja',
    th: 'th', thai: 'th', 'th-th': 'th'
  };

  var QR_MARGIN = 4;          /* quiet zone, in modules */
  var QR_EC = 'Q';            /* error correction: Q (25%) */
  var PNG_W = 2480;           /* 210mm @ 300dpi — A5/A6 print ready */

  var el = {
    qr: document.getElementById('qr'),
    url: document.getElementById('urlLine'),
    save: document.getElementById('saveBtn'),
    print: document.getElementById('printBtn'),
    live: document.getElementById('live'),
    pills: Array.prototype.slice.call(document.querySelectorAll('.pill')),
    i18n: Array.prototype.slice.call(document.querySelectorAll('[data-i18n]')),
    revBtn: document.getElementById('revQrBtn'),
    revWrap: document.getElementById('revQrWrap'),
    revQr: document.getElementById('revQr')
  };

  var current = DEFAULT_LANG;
  var currentQR = null;
  var reviewQR = null;

  /* ---------------- language ---------------- */

  function readLangParam() {
    var raw = '';
    try { raw = new URLSearchParams(window.location.search).get('lang') || ''; } catch (e) { raw = ''; }
    var key = raw.trim().toLowerCase();
    if (!key) {
      var nav = (navigator.language || '').toLowerCase();
      /* a Chinese customer landing here without a parameter still gets Chinese:
         only switch automatically for a clearly other-language device */
      key = '';
    }
    return ALIASES[key] || DEFAULT_LANG;
  }

  function text(k) { return (LANGS[current].t[k] || ''); }
  function bookingURL() { return BASE + LANGS[current].path; }

  function applyLang(code, opts) {
    if (!LANGS[code]) code = DEFAULT_LANG;
    current = code;
    var lang = LANGS[code];

    document.documentElement.lang = lang.htmlLang;
    document.title = lang.docTitle;

    el.i18n.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (lang.t[key]) node.textContent = lang.t[key];
    });

    var href = bookingURL();
    el.url.textContent = href.replace(/^https?:\/\//, '');
    el.url.setAttribute('href', href);

    el.pills.forEach(function (p) {
      var on = p.getAttribute('data-lang') === code;
      p.classList.toggle('is-on', on);
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    currentQR = makeQR(href);
    drawSVG(currentQR);
    el.qr.setAttribute('aria-label', text('title') + ' · SAMUEL PARK QR');
    if (el.revQr && text('revQrAlt')) el.revQr.setAttribute('aria-label', text('revQrAlt'));

    if (opts && opts.push && window.history && history.replaceState) {
      var qs = new URLSearchParams(window.location.search);
      if (code === DEFAULT_LANG) qs.delete('lang'); else qs.set('lang', code);
      var q = qs.toString();
      history.replaceState(null, '', window.location.pathname + (q ? '?' + q : '') + window.location.hash);
    }
  }

  /* ---------------- QR ---------------- */

  function makeQR(data) {
    var qr = qrcode(0, QR_EC);
    qr.addData(data, 'Byte');
    qr.make();
    return qr;
  }

  function drawSVG(qr, target) {
    var svg = target || el.qr;
    var n = qr.getModuleCount();
    var total = n + QR_MARGIN * 2;
    var d = '';
    for (var r = 0; r < n; r++) {
      var run = null;
      for (var c = 0; c <= n; c++) {
        var dark = c < n && qr.isDark(r, c);
        if (dark && run === null) { run = c; }
        else if (!dark && run !== null) {
          d += 'M' + (run + QR_MARGIN) + ' ' + (r + QR_MARGIN) + 'h' + (c - run) + 'v1h-' + (c - run) + 'z';
          run = null;
        }
      }
    }
    svg.setAttribute('viewBox', '0 0 ' + total + ' ' + total);
    svg.innerHTML =
      '<rect width="100%" height="100%" fill="#ffffff"></rect>' +
      '<path d="' + d + '" fill="#15120f" shape-rendering="crispEdges"></path>';
  }

  /* the small review QR is drawn once and revealed by its toggle */
  function ensureReviewQR() {
    if (reviewQR || !el.revQr) return reviewQR;
    reviewQR = makeQR(REVIEW_URL);
    drawSVG(reviewQR, el.revQr);
    return reviewQR;
  }

  /* ---------------- fonts for the exported card ---------------- */

  var FONT_FAMILIES = [
    'Cormorant Garamond', 'Noto Serif SC', 'Noto Serif KR', 'Noto Serif JP', 'Noto Serif Thai',
    'Noto Sans SC', 'Noto Sans KR', 'Noto Sans Thai'
  ];

  function sampleText() {
    var parts = ['JUNO HAIR', 'STYLIST SAMUEL PARK', '박사무엘', '명동예술극장점'];
    Object.keys(LANGS).forEach(function (k) {
      var t = LANGS[k].t;
      parts.push(t.kicker, t.title, t.lead, t.designerLabel, t.shop, t.btnPng, t.btnPrint);
    });
    return parts.join(' ');
  }

  function ensureFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var sample = sampleText();
    var loads = FONT_FAMILIES.map(function (family) {
      return document.fonts.load('500 40px "' + family + '"', sample).catch(function () {});
    });
    return Promise.all(loads)
      .then(function () { return document.fonts.ready; })
      .catch(function () {});
  }

  /* ---------------- the PNG card ---------------- */

  function setFont(ctx, weight, size, family) {
    ctx.font = weight + ' ' + size + 'px ' + family;
  }

  var THAI = /[\u0E00-\u0E7F]/;

  function spacedWidth(ctx, str, spacing) {
    if (!spacing || THAI.test(str)) return ctx.measureText(str).width;
    var chars = Array.from(str);
    var w = 0;
    for (var i = 0; i < chars.length; i++) {
      w += ctx.measureText(chars[i]).width;
      if (i) w += spacing;
    }
    return w;
  }

  function drawSpaced(ctx, str, x, y, spacing, align) {
    /* a script with combining marks (Thai) must be laid out as one run, and a
       run without tracking is drawn whole anyway */
    if (!spacing || THAI.test(str)) {
      var w = ctx.measureText(str).width;
      ctx.textAlign = align === 'center' ? 'center' : 'left';
      ctx.fillText(str, align === 'center' ? x : x, y);
      ctx.textAlign = 'left';
      return w;
    }
    var chars = Array.from(str);
    var total = spacedWidth(ctx, str, spacing);
    var cx = align === 'center' ? x - total / 2 : x;
    for (var i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], cx, y);
      cx += ctx.measureText(chars[i]).width + spacing;
    }
    return total;
  }

  function fit(ctx, str, weight, family, size, maxWidth, spacing) {
    var s = size;
    for (;;) {
      setFont(ctx, weight, s, family);
      var sp = spacing * (s / size);
      if (spacedWidth(ctx, str, sp) <= maxWidth || s <= 14) return s;
      s -= 1;
    }
  }

  function drawQRCanvas(ctx, qr, x, y, box) {
    var n = qr.getModuleCount();
    var total = n + QR_MARGIN * 2;
    var m = Math.max(1, Math.floor(box / total));
    var size = m * total;
    var ox = x + (box - size) / 2;
    var oy = y + (box - size) / 2;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(ox, oy, size, size);

    ctx.fillStyle = '#15120f';
    for (var r = 0; r < n; r++) {
      var run = null;
      for (var c = 0; c <= n; c++) {
        var dark = c < n && qr.isDark(r, c);
        if (dark && run === null) { run = c; }
        else if (!dark && run !== null) {
          ctx.fillRect(ox + (run + QR_MARGIN) * m, oy + (r + QR_MARGIN) * m, (c - run) * m, m);
          run = null;
        }
      }
    }
  }

  function diamond(ctx, cx, cy, r, fill) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = fill;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }

  function hairline(ctx, x1, y, x2, color, w) {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
  }

  function drawCard(ctx, W, H) {
    var lang = LANGS[current];
    var t = lang.t;
    var C = 0.5;
    var SANS = '"Noto Sans SC", "Noto Sans KR", "Noto Sans Thai", sans-serif';
    var SERIF = lang.display + ', "Noto Serif SC", "Noto Serif KR", serif';

    /* paper */
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#fffdf9');
    g.addColorStop(0.58, '#fdf8ef');
    g.addColorStop(1, '#f8f1e2');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    /* warm stone glow */
    var rg = ctx.createRadialGradient(W / 2, H * 0.06, 40, W / 2, H * 0.06, W * 0.95);
    rg.addColorStop(0, 'rgba(255,252,244,0.85)');
    rg.addColorStop(1, 'rgba(255,252,244,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    /* double champagne frame */
    var f1 = Math.round(W * 0.036), f2 = f1 + Math.round(W * 0.012);
    ctx.strokeStyle = 'rgba(169,133,79,0.55)';
    ctx.lineWidth = Math.max(2, W * 0.0016);
    ctx.strokeRect(f1 + C, f1 + C, W - f1 * 2, H - f1 * 2);
    ctx.strokeStyle = 'rgba(169,133,79,0.24)';
    ctx.lineWidth = Math.max(1, W * 0.0008);
    ctx.strokeRect(f2 + C, f2 + C, W - f2 * 2, H - f2 * 2);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    /* --- brand lockup --- */
    var brandSize = Math.round(W * 0.046);
    var nameSize = Math.round(W * 0.033);
    var yBrand = Math.round(H * 0.108);

    setFont(ctx, '500', brandSize, '"Cormorant Garamond"');
    var wBrand = spacedWidth(ctx, 'JUNO HAIR', brandSize * 0.2);
    setFont(ctx, '300', Math.round(nameSize * 1.15), '"Noto Serif KR"');
    var wName = spacedWidth(ctx, '박사무엘', nameSize * 0.06);
    setFont(ctx, '400', Math.round(brandSize * 0.72), SANS);
    var wX = ctx.measureText('×').width;
    var gapA = brandSize * 0.34, gapB = brandSize * 0.34;
    var totalBrand = wBrand + gapA + wX + gapB + wName;
    var bx = (W - totalBrand) / 2;

    setFont(ctx, '500', brandSize, '"Cormorant Garamond"');
    ctx.fillStyle = '#241c14';
    drawSpaced(ctx, 'JUNO HAIR', bx, yBrand, brandSize * 0.2, 'left');
    bx += wBrand + gapA;

    setFont(ctx, '400', Math.round(brandSize * 0.72), SANS);
    ctx.fillStyle = '#a9854f';
    ctx.fillText('×', bx, yBrand - brandSize * 0.06);
    bx += wX + gapB;

    setFont(ctx, '300', Math.round(nameSize * 1.15), '"Noto Serif KR"');
    ctx.fillStyle = '#3a3227';
    drawSpaced(ctx, '박사무엘', bx, yBrand, nameSize * 0.06, 'left');

    /* sub line */
    var subSize = Math.round(W * 0.0165);
    var ySub = yBrand + Math.round(H * 0.026);
    setFont(ctx, '400', subSize, SANS);
    ctx.fillStyle = '#8a8375';
    drawSpaced(ctx, 'STYLIST SAMUEL PARK · 명동예술극장점', W / 2, ySub, subSize * 0.34, 'center');

    /* ornament */
    var yOrn = ySub + Math.round(H * 0.028);
    var ow = W * 0.085;
    hairline(ctx, W / 2 - ow - 26, yOrn, W / 2 - 20, 'rgba(217,196,155,0.9)', 2);
    hairline(ctx, W / 2 + 20, yOrn, W / 2 + ow + 26, 'rgba(217,196,155,0.9)', 2);
    diamond(ctx, W / 2, yOrn, 5, '#a9854f');

    /* kicker */
    var kickerSize = Math.round(W * 0.0155);
    var yKicker = yOrn + Math.round(H * 0.041);
    setFont(ctx, '400', kickerSize, SANS);
    ctx.fillStyle = '#a9854f';
    drawSpaced(ctx, t.kicker, W / 2, yKicker, kickerSize * 0.5, 'center');

    /* title */
    var maxW = W * 0.78;
    var titleSize = fit(ctx, t.title, '600', SERIF, Math.round(W * 0.072), maxW, W * 0.006);
    var yTitle = yKicker + Math.round(H * 0.055);
    setFont(ctx, '600', titleSize, SERIF);
    ctx.fillStyle = '#1c1610';
    drawSpaced(ctx, t.title, W / 2, yTitle, W * 0.006 * (titleSize / (W * 0.072)), 'center');

    /* lead */
    var leadSize = fit(ctx, t.lead, '400', SANS, Math.round(W * 0.0165), W * 0.8, 0);
    var yLead = yTitle + Math.round(H * 0.03);
    setFont(ctx, '400', leadSize, SANS);
    ctx.fillStyle = '#6d6455';
    drawSpaced(ctx, t.lead, W / 2, yLead, 0, 'center');

    /* QR plate */
    var plateTop = Math.round(H * 0.312);
    var platePad = Math.round(W * 0.033);
    var qrBox = Math.round(W * 0.60);
    var n = currentQR.getModuleCount();
    var modulePx = Math.floor(qrBox / (n + QR_MARGIN * 2));
    var qrPx = modulePx * (n + QR_MARGIN * 2);
    var plateSize = qrPx + platePad * 2;
    var plateX = (W - plateSize) / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(50,36,10,0.16)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(plateX, plateTop, plateSize, plateSize);
    ctx.restore();

    ctx.strokeStyle = 'rgba(169,133,79,0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(plateX + 1, plateTop + 1, plateSize - 2, plateSize - 2);

    drawQRCanvas(ctx, currentQR, plateX + platePad, plateTop + platePad, qrPx);

    /* designer / shop / phone */
    var yDesigner = plateTop + plateSize + Math.round(H * 0.050);
    setFont(ctx, '400', Math.round(W * 0.0155), SANS);
    ctx.fillStyle = '#5f5749';
    var label = t.designerLabel;
    setFont(ctx, '600', Math.round(W * 0.0205), '"Cormorant Garamond"');
    var nameW = spacedWidth(ctx, 'SAMUEL PARK', W * 0.0205 * 0.16);
    setFont(ctx, '400', Math.round(W * 0.0155), SANS);
    var labelW = ctx.measureText(label).width;
    var dotW = ctx.measureText(' · ').width;
    var lineW = labelW + dotW + nameW;
    var lx = (W - lineW) / 2;

    setFont(ctx, '400', Math.round(W * 0.0155), SANS);
    ctx.fillStyle = '#5f5749';
    ctx.fillText(label, lx, yDesigner);
    ctx.fillStyle = '#cbb78d';
    ctx.fillText(' · ', lx + labelW, yDesigner);
    setFont(ctx, '600', Math.round(W * 0.0205), '"Cormorant Garamond"');
    ctx.fillStyle = '#241c14';
    drawSpaced(ctx, 'SAMUEL PARK', lx + labelW + dotW, yDesigner, W * 0.0205 * 0.16, 'left');

    var yShop = yDesigner + Math.round(H * 0.025);
    var shopSize = fit(ctx, t.shop, '400', SANS, Math.round(W * 0.018), W * 0.74, 0);
    setFont(ctx, '400', shopSize, SANS);
    ctx.fillStyle = '#4c4438';
    drawSpaced(ctx, t.shop, W / 2, yShop, 0, 'center');

    var yPhone = yShop + Math.round(H * 0.024);
    setFont(ctx, '400', Math.round(W * 0.0165), SANS);
    ctx.fillStyle = '#857c6c';
    drawSpaced(ctx, '02-318-0605', W / 2, yPhone, W * 0.0165 * 0.12, 'center');

    /* bottom: the address to type */
    var yUrl = yPhone + Math.round(H * 0.058);
    diamond(ctx, W / 2, yUrl - Math.round(H * 0.022), 3.2, 'rgba(169,133,79,0.6)');
    var urlSize = Math.round(W * 0.0125);
    setFont(ctx, '400', urlSize, SANS);
    ctx.fillStyle = '#a89f8e';
    drawSpaced(ctx, bookingURL().replace(/^https?:\/\//, ''), W / 2, yUrl, 0, 'center');
  }

  function exportPNG() {
    var H = Math.round(PNG_W * 1.4142); /* A-series proportion */
    var canvas = document.createElement('canvas');
    canvas.width = PNG_W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return Promise.reject(new Error('canvas'));

    drawCard(ctx, PNG_W, H);

    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (!blob) { reject(new Error('blob')); return; }
        var name = 'JUNO_SAMUEL_QR_' + current + '.png';
        var a = document.createElement('a');
        var objURL = URL.createObjectURL(blob);
        a.href = objURL;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(objURL); }, 4000);
        resolve(name);
      }, 'image/png');
    });
  }

  /* exposed so the same card can be rendered for print collateral */
  window.__qrCard = {
    draw: function (canvas) {
      var ctx = canvas.getContext('2d');
      drawCard(ctx, canvas.width, canvas.height);
      return canvas.toDataURL('image/png');
    },
    lang: function (code) { applyLang(code); return current; }
  };

  /* ---------------- wiring ---------------- */

  el.pills.forEach(function (p) {
    p.addEventListener('click', function () {
      applyLang(p.getAttribute('data-lang'), { push: true });
    });
  });

  el.print.addEventListener('click', function () { window.print(); });

  if (el.revBtn && el.revWrap) {
    el.revBtn.addEventListener('click', function () {
      var open = el.revWrap.hidden;
      if (open) ensureReviewQR();
      el.revWrap.hidden = !open;
      el.revBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && el.revWrap.scrollIntoView) {
        try { el.revWrap.scrollIntoView({ block: 'nearest' }); } catch (e) {}
      }
    });
  }

  el.save.addEventListener('click', function () {
    el.save.disabled = true;
    ensureFonts()
      .then(exportPNG)
      .then(function () { el.live.textContent = text('btnPng') + ' ✓'; })
      .catch(function () { el.live.textContent = 'PNG export failed'; })
      .then(function () { setTimeout(function () { el.save.disabled = false; }, 600); });
  });

  applyLang(readLangParam(), { push: false });
})();
