/* JUNO HAIR Myeongdong — 도해도 (Hair Design Sheet)
   Instagram-style iPad drawing app: PointerEvent + quadratic bezier strokes,
   non-erasable head-guide layer (opacity adjustable), hairdressing stamps
   (angles · lift · over-direction · perm rods 10–22호 · S/C/CS curls · text),
   treatment recipe drawer, localStorage library, 1600×1200 PNG export. */
(() => {
  'use strict';

  /* ================================================================
     Helpers
  ================================================================ */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // letter-spaced text (canvas letterSpacing is not universal on iPad Safari)
  function spacedText(ctx, str, x, y, sp, align) {
    const chars = Array.from(String(str));
    const ws = chars.map((c) => ctx.measureText(c).width);
    let total = ws.reduce((a, b) => a + b, 0) + sp * Math.max(0, chars.length - 1);
    let cx = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
    const prev = ctx.textAlign;
    ctx.textAlign = 'left';
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], cx, y);
      cx += ws[i] + sp;
    }
    ctx.textAlign = prev;
    return total;
  }

  function wrapText(ctx, text, maxW) {
    const out = [];
    String(text == null ? '' : text).split(/\r?\n/).forEach((para) => {
      const words = para.split(/\s+/).filter(Boolean);
      if (!words.length) { out.push(''); return; }
      let line = '';
      const flush = () => { if (line) out.push(line); line = ''; };
      for (const w of words) {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width <= maxW) { line = test; continue; }
        flush();
        if (ctx.measureText(w).width <= maxW) { line = w; continue; }
        let chunk = '';
        for (const ch of Array.from(w)) {
          if (chunk && ctx.measureText(chunk + ch).width > maxW) { out.push(chunk); chunk = ch; }
          else chunk += ch;
        }
        line = chunk;
      }
      flush();
    });
    return out.length ? out : [''];
  }

  const pad2 = (n) => String(n).padStart(2, '0');
  function todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function fmtDateDot(iso) {
    if (!iso) return '';
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    return m ? m[1] + '. ' + m[2] + '. ' + m[3] : iso;
  }
  function fmtDateTime(d) {
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  /* ================================================================
     Constants
  ================================================================ */
  const SW = 1600, SH = 1200;          // logical headsheet coordinate space (4:3)
  const EXP_W = 1600, EXP_H = 1200;    // exported PNG size
  const EX_SHEET = { x: 36, y: 88, w: 1160, h: 870 };
  const EX_PANEL = { x: 1220, y: 88, w: 344, h: 1044 };

  const SIZES = { S: 4.5, M: 8.5, L: 13.5 };
  const PRESETS = ['슬릭펌', '텍스쳐펌', '리프컷', '하이레이어드컷', '단발컷', '복구매직'];

  const TPLS = {
    quad:  { ko: '4분할 전체 뷰', tag: 'SHEET 01 · FOUR-VIEW' },
    front: { ko: '정면',          tag: 'SHEET 02 · FRONT' },
    side:  { ko: '측면',          tag: 'SHEET 03 · SIDE PROFILE' },
    back:  { ko: '후면',          tag: 'SHEET 04 · BACK' },
    top:   { ko: '탑 뷰',         tag: 'SHEET 05 · TOP VIEW' },
  };

  const RODS = {
    '10': { color: '#e0b23c', ink: '#3a2c05' },
    '12': { color: '#e8802f', ink: '#3b1c02' },
    '14': { color: '#d94a3d', ink: '#ffffff' },
    '16': { color: '#b9509f', ink: '#ffffff' },
    '18': { color: '#6a5ad0', ink: '#ffffff' },
    '20': { color: '#3f7fd6', ink: '#ffffff' },
    '22': { color: '#2f9e6e', ink: '#ffffff' },
  };

  const ANGLE_TINT = '#b0731a';
  const CURL_GREEN = '#2b7d57';

  const RECIPE_FIELDS = [
    ['rcTreatment', 'treatment'], ['rcClient', 'client'], ['rcDate', 'date'],
    ['rcHair', 'hair'], ['rcChem', 'chem'], ['rcTime', 'time'], ['rcHeat', 'heat'],
    ['rcRod', 'rod'], ['rcMemo', 'memo'],
  ];
  function defaultRecipe() {
    return { treatment: '', client: '', date: todayISO(), hair: '', chem: '', time: '', heat: '', rod: '', memo: '' };
  }

  const DRAFT_KEY = 'juno.diagram.draft.v1';
  const LIB_KEY = 'juno.diagram.library.v1';

  /* ================================================================
     Template geometry (canonical head space)
  ================================================================ */
  const INK = '#85765f';        // head outline
  const INK_SOFT = '#9b8c74';   // neck · shoulders · ears · soft features
  const GUIDE = '#b7a685';      // dashed construction guides
  const GOLD_T = '#a8894f';     // gold labels

  const pcache = new Map();
  function P(d) {
    if (typeof d !== 'string') return d;
    if (!pcache.has(d)) pcache.set(d, new Path2D(d));
    return pcache.get(d);
  }
  function mkEllipse(cx, cy, rx, ry) {
    const p = new Path2D();
    p.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    return p;
  }

  const F = {
    face: 'M -152 -40 C -154 -130 -92 -232 0 -232 C 92 -232 154 -130 152 -40 C 150 14 140 52 122 92 C 102 138 62 178 0 190 C -62 178 -102 138 -122 92 C -140 52 -150 14 -152 -40 Z',
    earL: 'M -150 -22 C -174 -30 -186 6 -170 36 C -164 48 -154 50 -148 42',
    earR: 'M 150 -22 C 174 -30 186 6 170 36 C 164 48 154 50 148 42',
    neckL: 'M -66 150 C -66 184 -64 214 -62 242',
    neckR: 'M 66 150 C 66 184 64 214 62 242',
    shL: 'M -62 242 C -118 256 -188 272 -262 306',
    shR: 'M 62 242 C 118 256 188 272 262 306',
    mid: 'M 0 -224 L 0 184',
    eye: 'M -138 -22 L 138 -22',
    brow: 'M -134 -72 Q 0 -88 134 -72',
    nose: 'M 0 -68 C -3 -42 -19 -12 -26 2 C -18 12 -8 14 0 12 C 8 14 18 12 26 2 C 19 -12 3 -42 0 -68',
    mouth: 'M -30 76 Q 0 85 30 76',
    hairline: 'M -124 -130 C -74 -170 74 -170 124 -130',
  };

  const SD = {
    face: 'M 4 -232 C -58 -232 -116 -196 -144 -132 C -150 -116 -154 -100 -158 -86 C -162 -74 -166 -64 -166 -54 C -168 -46 -176 -36 -188 -22 C -198 -12 -204 0 -198 8 C -194 14 -184 14 -176 14 C -172 18 -172 22 -170 26 C -174 30 -172 34 -164 36 C -168 40 -172 46 -168 52 C -164 58 -158 62 -158 68 C -160 78 -162 88 -154 100 C -142 118 -120 130 -96 136 C -70 142 -40 148 -12 150',
    skull: 'M 4 -232 C 78 -232 140 -188 152 -118 C 160 -62 148 2 118 50 C 104 72 94 112 88 148',
    neckF: 'M -96 136 C -72 160 -58 190 -54 232 C -53 242 -53 248 -53 252',
    neckB: 'M 88 148 C 88 190 86 226 86 252',
    shF: 'M -53 252 C -118 266 -188 280 -260 314',
    shB: 'M 86 252 C 150 264 214 280 282 312',
    ear: 'M -6 -14 C 16 -34 48 -24 52 8 C 56 40 34 72 8 70 C -6 68 -10 54 -2 46 C 6 38 18 40 22 30',
    earIn: 'M 12 0 C 30 2 38 20 32 40 C 28 52 18 58 10 52',
    hairline: 'M -116 -184 C -48 -156 28 -136 62 -72 C 78 -40 76 10 68 44 C 62 76 66 112 76 144',
    eyeHint: 'M -152 -48 C -142 -54 -128 -54 -120 -48',
  };

  const B = {
    outline: 'M 0 -232 C 92 -232 154 -142 152 -44 C 150 22 128 92 88 142 C 62 174 30 192 0 194 C -30 192 -62 174 -88 142 C -128 92 -150 22 -152 -44 C -154 -142 -92 -232 0 -232 Z',
    earL: 'M -150 -20 C -174 -28 -184 8 -168 38 C -162 48 -152 48 -148 40',
    earR: 'M 150 -20 C 174 -28 184 8 168 38 C 162 48 152 48 148 40',
    neckL: 'M -62 178 C -62 206 -60 226 -58 244',
    neckR: 'M 62 178 C 62 206 60 226 58 244',
    shL: 'M -58 244 C -116 258 -186 274 -258 308',
    shR: 'M 58 244 C 116 258 186 274 258 308',
    mid: 'M 0 -226 L 0 190',
    earline: 'M -148 -6 L 148 -6',
    nape: 'M -60 148 C -36 166 36 166 60 148',
    occ: 'M -124 34 C -72 66 72 66 124 34',
  };

  const T = {
    skull: mkEllipse(0, 6, 142, 160),
    earL: mkEllipse(-146, 20, 15, 33),
    earR: mkEllipse(146, 20, 15, 33),
    nose: 'M -24 -144 L 0 -194 L 24 -144',
    hairline: 'M -120 -82 C -62 -122 62 -122 120 -82',
    crossV: 'M 0 -222 L 0 186',
    crossH: 'M -182 6 L 182 6',
    crown: mkEllipse(0, 6, 42, 42),
    backArc: 'M -108 88 C -60 150 60 150 108 88',
  };

  const VIEW = {
    front: {
      guide: [F.mid, F.eye, F.brow, F.hairline],
      soft: [F.neckL, F.neckR, F.shL, F.shR, F.nose, F.mouth],
      main: [F.face, F.earL, F.earR],
    },
    side: {
      guide: [SD.hairline, SD.eyeHint],
      soft: [SD.neckF, SD.neckB, SD.shF, SD.shB, SD.ear, SD.earIn],
      main: [SD.face, SD.skull],
    },
    back: {
      guide: [B.mid, B.earline, B.nape, B.occ],
      soft: [B.neckL, B.neckR, B.shL, B.shR, B.earL, B.earR],
      main: [B.outline],
    },
    top: {
      guide: [T.crossV, T.crossH, T.crown, T.hairline, T.backArc],
      soft: [T.earL, T.earR, T.nose],
      main: [T.skull],
    },
  };

  function drawViewKind(ctx, kind, k, opacity) {
    const v = VIEW[kind];
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const stroke = (d, color, lw, dash) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw / k;
      ctx.setLineDash(dash ? dash.map((x) => x / k) : []);
      ctx.stroke(P(d));
    };
    for (const d of v.guide) stroke(d, GUIDE, 2.0, [9, 8]);
    for (const d of v.soft) stroke(d, INK_SOFT, 2.6, null);
    for (const d of v.main) stroke(d, INK, 3.5, null);
    ctx.setLineDash([]);
    ctx.restore();
  }

  function placeView(ctx, kind, ox, oy, k, opacity, mirror) {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(mirror ? -k : k, k);
    drawViewKind(ctx, kind, k, opacity);
    ctx.restore();
  }

  function drawTemplate(ctx, id, opacity) {
    opacity = clamp(opacity, 0, 1);
    if (id === 'quad') {
      // faint gold dividers
      ctx.save();
      ctx.strokeStyle = 'rgba(176,142,84,0.34)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.moveTo(800, 128); ctx.lineTo(800, 1100);
      ctx.moveTo(56, 614); ctx.lineTo(1544, 614);
      ctx.stroke();
      ctx.restore();

      const k = 0.8;
      const rowO = 37 * k; // canonical vertical centre offset
      placeView(ctx, 'front', 420, 359 - rowO, k, opacity, false);
      placeView(ctx, 'side', 1180, 359 - rowO, k, opacity, false);   // facing left = 좌측면
      placeView(ctx, 'side', 420, 869 - rowO, k, opacity, true);     // mirrored = 우측면
      placeView(ctx, 'back', 1180, 869 - rowO, k, opacity, false);
      return;
    }
    if (id === 'front') return placeView(ctx, 'front', 800, 558, 1.52, opacity, false);
    if (id === 'side') return placeView(ctx, 'side', 812, 558, 1.52, opacity, false);
    if (id === 'back') return placeView(ctx, 'back', 800, 558, 1.52, opacity, false);
    if (id === 'top') return placeView(ctx, 'top', 800, 637, 2.05, opacity, false);
  }

  /* ================================================================
     Paper + chrome (header/footer + view labels)
  ================================================================ */
  function drawPaper(ctx) {
    ctx.save();
    const g = ctx.createLinearGradient(0, 0, SW, SH);
    g.addColorStop(0, '#fcf8ef');
    g.addColorStop(0.45, '#f6f0e3');
    g.addColorStop(1, '#ede5d2');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, SW, SH);

    const rg = ctx.createRadialGradient(SW * 0.5, SH * 0.44, 60, SW * 0.5, SH * 0.5, 1080);
    rg.addColorStop(0, 'rgba(255,255,255,0.42)');
    rg.addColorStop(0.5, 'rgba(255,255,255,0)');
    rg.addColorStop(1, 'rgba(118,94,56,0.16)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, SW, SH);

    // subtle paper fibres (deterministic)
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    ctx.globalAlpha = 0.045;
    ctx.strokeStyle = '#806640';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < 110; i++) {
      const x = rnd() * SW, y = rnd() * SH, len = 26 + rnd() * 90;
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y + (rnd() - 0.5) * 5);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;

    // double gold hairline frame
    ctx.strokeStyle = 'rgba(176,142,84,0.6)';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(24, 24, SW - 48, SH - 48);
    ctx.strokeStyle = 'rgba(176,142,84,0.3)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(33, 33, SW - 66, SH - 66);

    // corner diamonds
    ctx.fillStyle = 'rgba(176,142,84,0.85)';
    for (const [x, y] of [[24, 24], [SW - 24, 24], [24, SH - 24], [SW - 24, SH - 24]]) {
      ctx.beginPath();
      ctx.moveTo(x, y - 5); ctx.lineTo(x + 5, y); ctx.lineTo(x, y + 5); ctx.lineTo(x - 5, y);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawChrome(ctx, id) {
    const tpl = TPLS[id] || TPLS.quad;
    ctx.save();
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = GOLD_T;
    ctx.font = '600 25px "Cormorant Garamond", "Noto Serif KR", Georgia, serif';
    spacedText(ctx, 'HAIR DESIGN SHEET', 58, 86, 5.5, 'left');
    ctx.font = '600 19px "Cormorant Garamond", Georgia, serif';
    spacedText(ctx, tpl.tag, SW - 58, 84, 4.2, 'right');

    ctx.fillStyle = 'rgba(137,116,78,0.95)';
    ctx.font = '500 18px "Noto Serif KR", "Cormorant Garamond", serif';
    ctx.textAlign = 'left';
    ctx.fillText('JUNO HAIR × 박사무엘  ·  명동예술극장점', 58, 1150);
    ctx.fillStyle = GOLD_T;
    ctx.font = '600 17px "Cormorant Garamond", Georgia, serif';
    spacedText(ctx, 'STYLIST SAMUEL PARK', SW - 58, 1149, 4.2, 'right');
    ctx.restore();

    drawLabels(ctx, id);
  }

  function drawLabels(ctx, id) {
    ctx.save();
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    if (id === 'quad') {
      const cells = [
        [56, 152, '01', '정면', 'FRONT VIEW'],
        [816, 152, '02', '좌측면', 'LEFT PROFILE'],
        [56, 662, '03', '우측면', 'RIGHT PROFILE'],
        [816, 662, '04', '후면', 'BACK VIEW'],
      ];
      for (const [x, y, num, ko, en] of cells) {
        ctx.fillStyle = GOLD_T;
        ctx.font = 'italic 600 27px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(num, x, y);
        ctx.fillStyle = '#8a7656';
        ctx.font = '500 22px "Noto Serif KR", serif';
        ctx.fillText(ko, x + 42, y);
        const kw = ctx.measureText(ko).width;
        ctx.fillStyle = 'rgba(168,137,79,0.85)';
        ctx.font = '600 14px "Cormorant Garamond", Georgia, serif';
        spacedText(ctx, en, x + 42 + kw + 14, y - 1, 3.4, 'left');
      }
    } else {
      const label = {
        front: ['정면', 'FRONT VIEW'],
        side: ['측면', 'SIDE PROFILE'],
        back: ['후면', 'BACK VIEW'],
        top: ['탑 뷰', 'TOP VIEW · 골격 · 파팅'],
      }[id];
      if (label) {
        const x = 64, y = 150;
        ctx.fillStyle = '#8a7656';
        ctx.font = '500 24px "Noto Serif KR", serif';
        ctx.fillText(label[0], x, y);
        const kw = ctx.measureText(label[0]).width;
        ctx.fillStyle = 'rgba(168,137,79,0.9)';
        ctx.font = '600 15px "Cormorant Garamond", Georgia, serif';
        spacedText(ctx, label[1], x + kw + 14, y - 1, 3.6, 'left');
      }
      if (id === 'top') {
        ctx.fillStyle = 'rgba(168,137,79,0.9)';
        ctx.font = '600 14px "Cormorant Garamond", "Noto Serif KR", serif';
        spacedText(ctx, 'FRONT · 앞', 800, 214, 3, 'center');
        spacedText(ctx, 'BACK · 뒤', 800, 1042, 3, 'center');
      }
    }
    ctx.restore();
  }

  /* ================================================================
     Drawing layer items (strokes · stamps · text)
  ================================================================ */
  function traceStroke(ctx, pts) {
    const n = pts.length;
    ctx.moveTo(pts[0][0], pts[0][1]);
    if (n === 1) return;
    if (n === 2) { ctx.lineTo(pts[1][0], pts[1][1]); return; }
    for (let i = 1; i < n - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    const p = pts[n - 2], l = pts[n - 1];
    ctx.quadraticCurveTo(p[0], p[1], l[0], l[1]);
  }

  function paintStroke(ctx, it) {
    const lw = SIZES[it.size] || SIZES.M;
    const pts = it.pts || [];
    if (!pts.length) return;
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    const build = () => {
      ctx.beginPath();
      if (pts.length === 1) {
        ctx.arc(pts[0][0], pts[0][1], Math.max(1, ctx.lineWidth / 2), 0, TAU);
        return 'dot';
      }
      traceStroke(ctx, pts);
      return 'line';
    };
    if (it.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.fillStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = lw * 2.3;
      const k = build();
      if (k === 'dot') ctx.fill(); else ctx.stroke();
    } else if (it.tool === 'highlighter') {
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = it.color;
      ctx.fillStyle = it.color;
      ctx.lineWidth = lw * 3.4;
      const k = build();
      if (k === 'dot') ctx.fill(); else ctx.stroke();
    } else if (it.tool === 'dashed') {
      ctx.strokeStyle = it.color;
      ctx.fillStyle = it.color;
      ctx.lineWidth = lw;
      ctx.setLineDash([lw * 2.3, lw * 1.9]);
      const k = build();
      if (k === 'dot') ctx.fill(); else ctx.stroke();
    } else {
      ctx.strokeStyle = it.color;
      ctx.fillStyle = it.color;
      ctx.lineWidth = lw;
      const k = build();
      if (k === 'dot') ctx.fill(); else ctx.stroke();
    }
    ctx.restore();
  }

  function arrowHead(ctx, x, y, dx, dy, size, spread) {
    const len = Math.hypot(dx, dy) || 1;
    dx /= len; dy /= len;
    const nx = -dy, ny = dx;
    ctx.beginPath();
    ctx.moveTo(x + dx * size * 0.3, y + dy * size * 0.3);
    ctx.lineTo(x - dx * size + nx * spread, y - dy * size + ny * spread);
    ctx.lineTo(x - dx * size - nx * spread, y - dy * size - ny * spread);
    ctx.closePath();
    ctx.fill();
  }

  const FONT_BOLD = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif';

  function paintAngle(ctx, deg) {
    const rad = (deg * Math.PI) / 180;
    const px = -38, py = 26, L = 74;
    // horizontal reference line
    ctx.strokeStyle = 'rgba(176,115,26,0.42)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(px - 22, py);
    ctx.lineTo(px + 86, py);
    ctx.stroke();
    // arc from 0° to elevation angle
    if (deg > 0) {
      ctx.strokeStyle = 'rgba(176,115,26,0.75)';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(px, py, 32, 0, -rad, true);
      ctx.stroke();
    }
    const ux = Math.cos(rad), uy = -Math.sin(rad);
    const ex = px + ux * L, ey = py + uy * L;
    ctx.strokeStyle = ANGLE_TINT;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.fillStyle = ANGLE_TINT;
    arrowHead(ctx, ex, ey, ux, uy, 20, 8.5);
    ctx.beginPath();
    ctx.arc(px, py, 4.4, 0, TAU);
    ctx.fill();
    // label beyond the arrow tip
    ctx.font = '700 27px ' + FONT_BOLD;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(deg + '°', ex + ux * 28, ey + uy * 28 + 1);
  }

  function paintLift(ctx) {
    ctx.strokeStyle = 'rgba(176,115,26,0.42)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([9, 7]);
    ctx.beginPath();
    ctx.moveTo(-58, 40);
    ctx.lineTo(58, 40);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = ANGLE_TINT;
    ctx.lineWidth = 5.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 40);
    ctx.lineTo(0, -36);
    ctx.stroke();
    ctx.fillStyle = ANGLE_TINT;
    arrowHead(ctx, 0, -50, 0, -1, 20, 9.5);
    // curved lift arc
    ctx.strokeStyle = 'rgba(176,115,26,0.85)';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(58, 40);
    ctx.quadraticCurveTo(60, -14, 20, -34);
    ctx.stroke();
    arrowHead(ctx, 14, -36, -40, -18, 15, 7);
    ctx.fillStyle = ANGLE_TINT;
    ctx.font = '700 24px ' + FONT_BOLD;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('리프트', 0, 74);
  }

  function paintOver(ctx) {
    ctx.strokeStyle = 'rgba(176,115,26,0.36)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.moveTo(-72, 16);
    ctx.lineTo(74, 16);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = ANGLE_TINT;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-58, 16);
    ctx.lineTo(38, 16);
    ctx.stroke();
    ctx.fillStyle = ANGLE_TINT;
    arrowHead(ctx, 52, 16, 1, 0, 20, 9);
    // over-direction arc
    ctx.strokeStyle = ANGLE_TINT;
    ctx.lineWidth = 4;
    const cx = -4, cy = 16, r = 56;
    const a0 = Math.PI * 1.04, a1 = Math.PI * 1.78;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a0, a1);
    ctx.stroke();
    const ex = cx + Math.cos(a1) * r, ey = cy + Math.sin(a1) * r;
    arrowHead(ctx, ex, ey, -Math.sin(a1), Math.cos(a1), 17, 8);
    ctx.fillStyle = ANGLE_TINT;
    ctx.font = '700 23px ' + FONT_BOLD;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('오버디렉션', 0, 66);
  }

  function paintRod(ctx, key) {
    const rod = RODS[key] || RODS['16'];
    const R = 41;
    ctx.save();
    ctx.shadowColor = 'rgba(40,30,10,0.28)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = rod.color;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
    ctx.fill();
    ctx.restore();
    const g = ctx.createRadialGradient(-13, -16, 2, -4, -4, R * 1.15);
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.08)');
    g.addColorStop(1, 'rgba(0,0,0,0.2)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.82)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, R - 8, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = rod.ink;
    ctx.font = '700 25px ' + FONT_BOLD;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(key + '호', 0, 1.5);
  }

  function paintCurl(ctx, key) {
    const W = 124, H = 62;
    ctx.save();
    ctx.shadowColor = 'rgba(30,20,5,0.24)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = 'rgba(252,249,242,0.97)';
    rr(ctx, -W / 2, -H / 2, W, H, H / 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = CURL_GREEN;
    ctx.lineWidth = 2.8;
    rr(ctx, -W / 2, -H / 2, W, H, H / 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(-32, 0);
    ctx.strokeStyle = CURL_GREEN;
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (key === 'C') {
      ctx.moveTo(13, -15);
      ctx.bezierCurveTo(-8, -19, -21, -7, -20, 3);
      ctx.bezierCurveTo(-19, 14, -5, 20, 13, 14);
    } else if (key === 'S') {
      ctx.moveTo(14, -13);
      ctx.bezierCurveTo(2, -20, -16, -17, -14, -6);
      ctx.bezierCurveTo(-12, 4, 12, 0, 13, 10);
      ctx.bezierCurveTo(13, 19, -5, 21, -17, 14);
    } else {
      ctx.moveTo(10, -14);
      ctx.bezierCurveTo(-4, -19, -17, -12, -12, -1);
      ctx.bezierCurveTo(-7, 9, 9, 4, 11, 12);
      ctx.bezierCurveTo(12, 20, -2, 20, -14, 14);
    }
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = CURL_GREEN;
    ctx.font = '700 21px ' + FONT_BOLD;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText({ C: 'C컬', S: 'S컬', CS: 'CS컬' }[key] || 'C컬', 0, 1);
  }

  function paintTextItem(ctx, it) {
    ctx.save();
    ctx.font = '600 36px "Pretendard Variable", Pretendard, "Noto Serif KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(250,246,237,0.92)';
    ctx.lineWidth = 8;
    ctx.fillStyle = it.color || '#17191f';
    ctx.strokeText(it.text, it.x, it.y);
    ctx.fillText(it.text, it.x, it.y);
    ctx.restore();
  }

  function paintItem(ctx, it) {
    if (it.type === 'stroke') return paintStroke(ctx, it);
    if (it.type === 'text') return paintTextItem(ctx, it);
    if (it.type === 'stamp') {
      ctx.save();
      ctx.translate(it.x, it.y);
      if (it.kind === 'angle') {
        if (it.key === 'lift') paintLift(ctx);
        else if (it.key === 'over') paintOver(ctx);
        else paintAngle(ctx, parseFloat(it.key));
      } else if (it.kind === 'rod') paintRod(ctx, String(it.key));
      else if (it.kind === 'curl') paintCurl(ctx, String(it.key));
      ctx.restore();
    }
  }

  function paintItems(ctx, items) {
    for (const it of items) paintItem(ctx, it);
  }

  /* ================================================================
     State · history · storage
  ================================================================ */
  const state = {
    template: 'quad',
    bgOpacity: 0.9,
    tool: 'pen',
    color: '#17191f',
    size: 'M',
    armed: null,        // { kind: 'angle'|'rod'|'curl', key } | { kind:'text' }
    items: [],
    recipe: defaultRecipe(),
    loadedId: null,
  };

  let hist = [];
  let hpos = -1;
  const HISTORY_MAX = 80;

  const snapshot = () => JSON.stringify({ t: state.template, items: state.items });

  function resetHistory() {
    hist = [snapshot()];
    hpos = 0;
    syncHistoryButtons();
  }
  function pushHistory() {
    hist = hist.slice(0, hpos + 1);
    hist.push(snapshot());
    if (hist.length > HISTORY_MAX) hist.shift();
    hpos = hist.length - 1;
    syncHistoryButtons();
    scheduleDraft();
  }
  function applyHistory() {
    const s = JSON.parse(hist[hpos]);
    state.template = s.t;
    state.items = s.items;
    syncTemplateUI();
    renderBg();
    requestDraw();
    syncHistoryButtons();
    scheduleDraft();
  }
  function undo() {
    if (hpos <= 0) return;
    hpos--;
    applyHistory();
    toast('실행 취소');
  }
  function redo() {
    if (hpos >= hist.length - 1) return;
    hpos++;
    applyHistory();
    toast('다시 실행');
  }

  let draftTimer = 0;
  function scheduleDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 350);
  }
  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        v: 1,
        template: state.template,
        bgOpacity: state.bgOpacity,
        items: state.items,
        recipe: state.recipe,
        loadedId: state.loadedId,
        savedAt: Date.now(),
      }));
    } catch (e) { /* storage full or unavailable */ }
  }

  function readLib() {
    try {
      const a = JSON.parse(localStorage.getItem(LIB_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function writeLib(arr) {
    try {
      localStorage.setItem(LIB_KEY, JSON.stringify(arr));
      return true;
    } catch (e) {
      // quota: retry without thumbnails
      try {
        const slim = arr.map((it) => ({ ...it, thumb: '' }));
        localStorage.setItem(LIB_KEY, JSON.stringify(slim));
        return true;
      } catch (e2) { return false; }
    }
  }

  /* ================================================================
     DOM refs
  ================================================================ */
  const app = $('#app');
  const stage = $('#stage');
  const sheetEl = $('#sheet');
  const bgCanvas = $('#bgCanvas');
  const drawCanvas = $('#drawCanvas');
  const armedHint = $('#armedHint');
  const bgOpacityInput = $('#bgOpacity');
  const bgOpacityOut = $('#bgOpacityOut');
  const btnUndo = $('#btnUndo');
  const btnRedo = $('#btnRedo');
  const btnClear = $('#btnClear');
  const btnRecipe = $('#btnRecipe');
  const btnSave = $('#btnSave');
  const btnLibrary = $('#btnLibrary');
  const btnPng = $('#btnPng');
  const recipeDrawer = $('#recipeDrawer');
  const btnRecipeClose = $('#btnRecipeClose');
  const scrim = $('#scrim');
  const presetChips = $('#presetChips');
  const rcTreatment = $('#rcTreatment');
  const rcDate = $('#rcDate');
  const toastEl = $('#toast');
  const textModal = $('#textModal');
  const textMemoInput = $('#textMemoInput');
  const btnTextPlace = $('#btnTextPlace');
  const saveModal = $('#saveModal');
  const saveNameInput = $('#saveNameInput');
  const btnSaveConfirm = $('#btnSaveConfirm');
  const btnSaveNew = $('#btnSaveNew');
  const libraryModal = $('#libraryModal');
  const libList = $('#libList');
  const pngModal = $('#pngModal');
  const pngPreview = $('#pngPreview');
  const pngMeta = $('#pngMeta');
  const pngDownload = $('#pngDownload');
  const btnPngShare = $('#btnPngShare');
  const confirmModal = $('#confirmModal');
  const confirmTitle = $('#confirmTitle');
  const confirmMsg = $('#confirmMsg');
  const btnConfirmYes = $('#btnConfirmYes');
  const btnConfirmNo = $('#btnConfirmNo');

  /* ================================================================
     Toast
  ================================================================ */
  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2100);
  }

  /* ================================================================
     Canvas fit + render
  ================================================================ */
  let sheetW = 0, sheetH = 0;
  let rafPending = false;
  let liveItem = null;      // stroke or stamp being drawn/placed
  let activeId = null;      // pointer id owning the interaction

  function fitSheet() {
    const r = stage.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    const narrow = window.matchMedia('(max-width: 700px)').matches;
    let w;
    if (narrow) {
      // phone: sheet fills stage width; stage hugs the sheet (height from aspect)
      w = Math.max(140, r.width);
    } else {
      const pad = 18;
      const availW = Math.max(140, r.width - pad * 2);
      const availH = Math.max(100, r.height - pad * 2);
      w = Math.min(availW, availH * (SW / SH));
    }
    sheetW = Math.max(120, Math.round(w));
    sheetH = Math.max(90, Math.round(sheetW * SH / SW));
    sheetEl.style.width = sheetW + 'px';
    sheetEl.style.height = sheetH + 'px';
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const bw = Math.max(1, Math.round(sheetW * dpr));
    const bh = Math.max(1, Math.round(sheetH * dpr));
    for (const c of [bgCanvas, drawCanvas]) {
      if (c.width !== bw) c.width = bw;
      if (c.height !== bh) c.height = bh;
    }
    renderBg();
    drawNow();
  }

  function renderBg() {
    const ctx = bgCanvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    ctx.setTransform(bgCanvas.width / SW, 0, 0, bgCanvas.height / SH, 0, 0);
    drawPaper(ctx);
    drawTemplate(ctx, state.template, state.bgOpacity);
    drawChrome(ctx, state.template);
  }

  function requestDraw() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      drawNow();
    });
  }

  function drawNow() {
    const ctx = drawCanvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    ctx.setTransform(drawCanvas.width / SW, 0, 0, drawCanvas.height / SH, 0, 0);
    paintItems(ctx, state.items);
    if (liveItem) paintItem(ctx, liveItem);
  }

  function toSheet(e) {
    const r = drawCanvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * SW,
      y: ((e.clientY - r.top) / r.height) * SH,
    };
  }

  /* ================================================================
     Pointer drawing
  ================================================================ */
  let textAnchor = null;

  drawCanvas.addEventListener('pointerdown', (e) => {
    if (activeId !== null) return;                       // palm rejection: one pointer at a time
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    activeId = e.pointerId;
    try { drawCanvas.setPointerCapture(e.pointerId); } catch (_) {}
    const p = toSheet(e);

    if (state.armed) {
      if (state.armed.kind === 'text') {
        activeId = null;
        try { drawCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
        openTextModal(p);
        return;
      }
      liveItem = { type: 'stamp', kind: state.armed.kind, key: state.armed.key, x: p.x, y: p.y };
      requestDraw();
      return;
    }

    liveItem = {
      type: 'stroke',
      tool: state.tool,
      color: state.color,
      size: state.size,
      pts: [[+p.x.toFixed(1), +p.y.toFixed(1)]],
    };
    requestDraw();
  });

  drawCanvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== activeId || !liveItem) return;
    e.preventDefault();
    let evs = null;
    try {
      const co = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
      if (co && co.length) evs = co;
    } catch (_) { evs = null; }
    if (!evs) evs = [e];
    for (const ev of evs) {
      const p = toSheet(ev);
      if (liveItem.type === 'stamp') {
        liveItem.x = p.x;
        liveItem.y = p.y;
      } else {
        const pts = liveItem.pts;
        const last = pts[pts.length - 1];
        if (!last || Math.hypot(p.x - last[0], p.y - last[1]) >= 1.2) {
          pts.push([+p.x.toFixed(1), +p.y.toFixed(1)]);
        }
      }
    }
    requestDraw();
  });

  function endPointer(e) {
    if (e.pointerId !== activeId) return;
    activeId = null;
    try { drawCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
    if (!liveItem) return;
    const it = liveItem;
    liveItem = null;
    state.items.push(it);
    pushHistory();
    requestDraw();
  }
  drawCanvas.addEventListener('pointerup', endPointer);
  drawCanvas.addEventListener('pointercancel', (e) => {
    if (e.pointerId !== activeId) return;
    activeId = null;
    liveItem = null;
    requestDraw();
  });
  drawCanvas.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('gesturestart', (e) => {
    const t = e.target;
    if (t && t.closest && t.closest('.sheet')) e.preventDefault();
  }, { passive: false });

  /* ================================================================
     UI sync
  ================================================================ */
  function syncHistoryButtons() {
    btnUndo.disabled = hpos <= 0;
    btnRedo.disabled = hpos >= hist.length - 1;
  }

  function syncTemplateUI() {
    $$('.tpl-btn').forEach((b) => {
      const on = b.dataset.tpl === state.template;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function stampLabel(armed) {
    if (armed.kind === 'text') return '텍스트 메모';
    if (armed.kind === 'rod') return armed.key + '호 롯드';
    if (armed.kind === 'curl') return armed.key + '컬';
    if (armed.key === 'lift') return '리프트';
    if (armed.key === 'over') return '오버디렉션';
    return armed.key + '°';
  }

  function syncToolUI() {
    $$('.tool-btn').forEach((b) => {
      const on = b.dataset.tool === state.tool;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $$('.stamp-chip').forEach((b) => {
      const [kind, key] = b.dataset.stamp.split(':');
      const on = !!state.armed && state.armed.kind === kind && String(state.armed.key || '') === String(key || '');
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $$('.color-dot').forEach((b) => {
      const on = b.dataset.color.toLowerCase() === String(state.color).toLowerCase();
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $$('.size-btn').forEach((b) => {
      const on = b.dataset.size === state.size;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (state.armed) {
      armedHint.textContent = state.armed.kind === 'text'
        ? '도화지를 탭해 텍스트를 배치하세요'
        : '‘' + stampLabel(state.armed) + '’ — 도화지를 탭하거나 드래그해 배치하세요';
      armedHint.hidden = false;
    } else {
      armedHint.hidden = true;
    }
    drawCanvas.style.cursor = state.armed ? 'copy' : 'crosshair';
  }

  function syncPresetChips() {
    const t = (state.recipe.treatment || '').trim();
    const isPreset = PRESETS.includes(t);
    $$('.preset', presetChips).forEach((b) => {
      const p = b.dataset.preset;
      const on = p === '__custom' ? (t !== '' && !isPreset) : t === p;
      b.classList.toggle('is-on', on);
    });
  }

  function syncRecipeInputs() {
    for (const [id, key] of RECIPE_FIELDS) {
      const el = document.getElementById(id);
      if (el) el.value = state.recipe[key] || '';
    }
    if (!state.recipe.date) {
      state.recipe.date = todayISO();
      rcDate.value = state.recipe.date;
    }
  }

  function syncAllUI() {
    syncTemplateUI();
    syncToolUI();
    syncPresetChips();
    syncRecipeInputs();
    const pct = Math.round(state.bgOpacity * 100);
    bgOpacityInput.value = String(pct);
    bgOpacityOut.textContent = pct + '%';
    syncHistoryButtons();
  }

  /* ================================================================
     UI wiring — tools · colors · sizes · templates · stamps · opacity
  ================================================================ */
  $$('.tool-btn').forEach((b) => b.addEventListener('click', () => {
    state.tool = b.dataset.tool;
    state.armed = null;
    syncToolUI();
  }));
  $$('.color-dot').forEach((b) => b.addEventListener('click', () => {
    state.color = b.dataset.color;
    syncToolUI();
  }));
  $$('.size-btn').forEach((b) => b.addEventListener('click', () => {
    state.size = b.dataset.size;
    syncToolUI();
  }));
  $$('.tpl-btn').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.tpl;
    if (!TPLS[id] || id === state.template) return;
    state.template = id;
    syncTemplateUI();
    renderBg();
    pushHistory();
  }));
  $$('.stamp-chip').forEach((b) => b.addEventListener('click', () => {
    const seg = b.dataset.stamp.split(':');
    const kind = seg[0], key = seg[1];
    const cur = state.armed;
    if (cur && cur.kind === kind && String(cur.key || '') === String(key || '')) {
      state.armed = null;
    } else {
      state.armed = kind === 'text' ? { kind: 'text' } : { kind, key };
    }
    syncToolUI();
  }));
  bgOpacityInput.addEventListener('input', () => {
    const v = clamp(parseInt(bgOpacityInput.value, 10) || 90, 15, 100);
    state.bgOpacity = v / 100;
    bgOpacityOut.textContent = v + '%';
    renderBg();
    scheduleDraft();
  });

  btnUndo.addEventListener('click', undo);
  btnRedo.addEventListener('click', redo);
  btnClear.addEventListener('click', async () => {
    if (!state.items.length) { toast('지울 도해가 없어요'); return; }
    const ok = await confirmBox('전체 지우기', '도화지에 그린 도해(스탬프·메모 포함)를 모두 지웁니다. 두상 가이드와 레시피는 그대로 남고, 실행 취소로 되돌릴 수 있습니다.', '지우기');
    if (!ok) return;
    state.items = [];
    pushHistory();
    requestDraw();
    toast('도화지를 비웠어요 — 실행 취소로 되돌릴 수 있어요');
  });

  // keyboard shortcuts (desktop)
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA');
    if (e.key === 'Escape') {
      const open = $$('.modal-back').find((m) => !m.hidden);
      if (open) { open.hidden = true; return; }
      if (recipeDrawer.classList.contains('is-open')) setRecipeOpen(false);
      return;
    }
    if (typing) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) redo(); else undo();
    }
  });

  /* ================================================================
     Recipe drawer
  ================================================================ */
  const mqNarrow = window.matchMedia('(max-width: 900px)');
  const mqMobile = window.matchMedia('(max-width: 700px)');
  function setRecipeOpen(open) {
    recipeDrawer.classList.toggle('is-open', open);
    recipeDrawer.setAttribute('aria-hidden', String(!open));
    // 701–900px: overlay drawer with scrim · phone: in-flow docked panel · wide: push stage
    const overlay = open && mqNarrow.matches && !mqMobile.matches;
    app.classList.toggle('recipe-open', open && !mqNarrow.matches);
    scrim.classList.toggle('is-show', overlay);
    btnRecipe.classList.toggle('is-open', open);
    btnRecipe.setAttribute('aria-expanded', String(open));
    if (!open || !mqMobile.matches) setTimeout(fitSheet, 360);
  }
  btnRecipe.addEventListener('click', () => setRecipeOpen(!recipeDrawer.classList.contains('is-open')));
  btnRecipeClose.addEventListener('click', () => setRecipeOpen(false));
  scrim.addEventListener('click', () => setRecipeOpen(false));

  RECIPE_FIELDS.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      state.recipe[key] = el.value;
      if (key === 'treatment') syncPresetChips();
      scheduleDraft();
    });
  });
  $$('.preset', presetChips).forEach((b) => b.addEventListener('click', () => {
    const p = b.dataset.preset;
    if (p === '__custom') {
      rcTreatment.focus();
      rcTreatment.select();
      return;
    }
    rcTreatment.value = p;
    state.recipe.treatment = p;
    syncPresetChips();
    scheduleDraft();
  }));

  /* ================================================================
     Modals
  ================================================================ */
  function openModal(el) { el.hidden = false; }
  function closeModal(el) { el.hidden = true; }

  document.addEventListener('click', (e) => {
    const c = e.target.closest ? e.target.closest('[data-close]') : null;
    if (c) {
      const m = document.getElementById(c.dataset.close);
      if (m) m.hidden = true;
      return;
    }
    if (e.target.classList && e.target.classList.contains('modal-back')) e.target.hidden = true;
  });

  // confirm dialog
  let confirmResolve = null;
  function confirmBox(title, msg, okText) {
    return new Promise((res) => {
      confirmTitle.textContent = title;
      confirmMsg.textContent = msg;
      btnConfirmYes.textContent = okText || '확인';
      confirmResolve = res;
      openModal(confirmModal);
    });
  }
  btnConfirmYes.addEventListener('click', () => {
    closeModal(confirmModal);
    const r = confirmResolve; confirmResolve = null;
    if (r) r(true);
  });
  btnConfirmNo.addEventListener('click', () => {
    closeModal(confirmModal);
    const r = confirmResolve; confirmResolve = null;
    if (r) r(false);
  });

  // text memo modal
  function openTextModal(p) {
    textAnchor = p;
    textMemoInput.value = '';
    openModal(textModal);
    setTimeout(() => textMemoInput.focus(), 70);
  }
  function placeText() {
    const txt = textMemoInput.value.trim();
    if (!txt) { toast('텍스트를 입력해 주세요'); textMemoInput.focus(); return; }
    if (!textAnchor) return;
    state.items.push({ type: 'text', text: txt, x: +textAnchor.x.toFixed(1), y: +textAnchor.y.toFixed(1), color: state.color });
    closeModal(textModal);
    state.armed = null;
    syncToolUI();
    pushHistory();
    requestDraw();
  }
  btnTextPlace.addEventListener('click', placeText);
  textMemoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); placeText(); }
  });

  /* ================================================================
     Save · library
  ================================================================ */
  btnSave.addEventListener('click', () => {
    const def = [state.recipe.client, state.recipe.treatment].filter(Boolean).join(' · ') || ('도해도 ' + (state.recipe.date || todayISO()));
    saveNameInput.value = def;
    const editing = !!(state.loadedId && readLib().some((it) => it.id === state.loadedId));
    btnSaveConfirm.textContent = editing ? '덮어쓰기' : '저장';
    btnSaveNew.hidden = !editing;
    openModal(saveModal);
    setTimeout(() => { saveNameInput.focus(); saveNameInput.select(); }, 70);
  });
  saveNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); doSave(state.loadedId ? 'overwrite' : 'new'); }
  });
  btnSaveConfirm.addEventListener('click', () => doSave(state.loadedId ? 'overwrite' : 'new'));
  btnSaveNew.addEventListener('click', () => doSave('new'));

  async function doSave(mode) {
    const title = saveNameInput.value.trim() || '도해도';
    let thumb = '';
    try {
      await ensureFonts();
      thumb = composeExport(0.3).toDataURL('image/jpeg', 0.78);
    } catch (e) { thumb = ''; }
    const lib = readLib();
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title,
      savedAt: Date.now(),
      template: state.template,
      bgOpacity: state.bgOpacity,
      items: state.items,
      recipe: { ...state.recipe },
      thumb,
    };
    let updated = false;
    if (mode === 'overwrite' && state.loadedId) {
      const i = lib.findIndex((x) => x.id === state.loadedId);
      if (i >= 0) { entry.id = state.loadedId; lib[i] = entry; updated = true; }
    }
    if (!updated) {
      lib.unshift(entry);
      state.loadedId = entry.id;
    }
    while (lib.length > 30) lib.pop();
    if (!writeLib(lib)) { toast('저장 공간이 부족해 저장하지 못했어요'); return; }
    saveDraft();
    closeModal(saveModal);
    toast(updated ? '보관함에 수정 저장했어요' : '보관함에 저장했어요');
  }

  btnLibrary.addEventListener('click', () => { renderLibrary(); openModal(libraryModal); });

  function renderLibrary() {
    const lib = readLib().slice().sort((a, b) => b.savedAt - a.savedAt);
    libList.innerHTML = '';
    if (!lib.length) {
      const empty = document.createElement('div');
      empty.className = 'lib-empty';
      empty.innerHTML = '아직 저장된 도해도가 없어요.<br>상단의 <b>저장</b> 버튼으로 지금 도해도를 보관함에 남겨 보세요.';
      libList.appendChild(empty);
      return;
    }
    for (const it of lib) {
      const row = document.createElement('div');
      row.className = 'lib-item';
      row.dataset.id = it.id;

      const th = document.createElement('div');
      th.className = 'lib-thumb';
      if (it.thumb) {
        const img = document.createElement('img');
        img.alt = '';
        img.src = it.thumb;
        th.appendChild(img);
      }

      const info = document.createElement('div');
      info.className = 'lib-info';
      const title = document.createElement('div');
      title.className = 'lib-title';
      title.textContent = it.title || '도해도';
      const meta = document.createElement('div');
      meta.className = 'lib-meta';
      const t = TPLS[it.template] || TPLS.quad;
      const d = new Date(it.savedAt);
      meta.textContent = t.ko + ' · ' + fmtDateTime(d) + (it.recipe && it.recipe.treatment ? ' · ' + it.recipe.treatment : '') + ' · 도해 ' + (it.items ? it.items.length : 0) + '개';
      info.appendChild(title);
      info.appendChild(meta);

      const btns = document.createElement('div');
      btns.className = 'lib-btns';
      const bLoad = document.createElement('button');
      bLoad.type = 'button';
      bLoad.className = 'lib-load';
      bLoad.textContent = '불러오기';
      bLoad.addEventListener('click', () => loadEntry(it.id));
      const bDel = document.createElement('button');
      bDel.type = 'button';
      bDel.className = 'lib-del';
      bDel.textContent = '삭제';
      bDel.addEventListener('click', async () => {
        const ok = await confirmBox('도해도 삭제', '‘' + (it.title || '도해도') + '’을(를) 보관함에서 삭제할까요?', '삭제');
        if (!ok) return;
        const lib2 = readLib().filter((x) => x.id !== it.id);
        writeLib(lib2);
        if (state.loadedId === it.id) state.loadedId = null;
        renderLibrary();
        toast('삭제했어요');
      });
      btns.appendChild(bLoad);
      btns.appendChild(bDel);

      row.appendChild(th);
      row.appendChild(info);
      row.appendChild(btns);
      libList.appendChild(row);
    }
  }

  function loadEntry(id) {
    const it = readLib().find((x) => x.id === id);
    if (!it) return;
    state.template = TPLS[it.template] ? it.template : 'quad';
    state.items = Array.isArray(it.items) ? it.items : [];
    state.bgOpacity = typeof it.bgOpacity === 'number' ? clamp(it.bgOpacity, 0.15, 1) : 0.9;
    state.recipe = { ...defaultRecipe(), ...(it.recipe || {}) };
    state.loadedId = it.id;
    state.armed = null;
    resetHistory();
    syncAllUI();
    renderBg();
    requestDraw();
    saveDraft();
    closeModal(libraryModal);
    setRecipeOpen(false);
    toast('‘' + (it.title || '도해도') + '’ 불러왔어요');
  }

  /* ================================================================
     PNG export (1600×1200 composite)
  ================================================================ */
  let pngUrl = null;
  let pngBlob = null;
  let pngName = '도해도.png';

  async function ensureFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const ko = '가나다라마바사아자차카타파하시술명고객날짜모질손상도사용약제방치시간열처리롯드호수메모정면측면후면탑뷰분할전체커트라인섹션파팅펌약제도해도박사무엘명동예술극장점스타일리스트직접입력슬릭텍스쳐리프하이레이어드단발복구매직·—×0123456789°';
    const en = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789·×—.,-()';
    const jobs = [
      ['600 28px "Cormorant Garamond"', en],
      ['italic 600 28px "Cormorant Garamond"', en],
      ['500 24px "Noto Serif KR"', ko],
      ['600 24px "Noto Serif KR"', ko],
      ['500 20px "Pretendard Variable"', ko + en],
      ['600 20px "Pretendard Variable"', ko + en],
      ['700 20px "Pretendard Variable"', ko + en],
      ['400 20px "Pretendard Variable"', ko + en],
    ];
    await Promise.all(jobs.map(([f, txt]) => {
      try { if (document.fonts.check(f, txt)) return null; } catch (e) { /* noop */ }
      return document.fonts.load(f, txt).catch(() => {});
    }));
    try { await document.fonts.ready; } catch (e) { /* noop */ }
  }

  function composeExport(scale) {
    scale = scale || 1;
    const cv = document.createElement('canvas');
    cv.width = Math.round(EXP_W * scale);
    cv.height = Math.round(EXP_H * scale);
    const ctx = cv.getContext('2d');
    ctx.scale(scale, scale);
    ctx.textBaseline = 'alphabetic';

    /* ---- backdrop ---- */
    const bg = ctx.createLinearGradient(0, 0, EXP_W, EXP_H);
    bg.addColorStop(0, '#0e1524');
    bg.addColorStop(0.5, '#131b2c');
    bg.addColorStop(1, '#0a0f19');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, EXP_W, EXP_H);
    const glow = ctx.createRadialGradient(520, 320, 60, 520, 320, 1100);
    glow.addColorStop(0, 'rgba(201,180,137,0.11)');
    glow.addColorStop(1, 'rgba(201,180,137,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, EXP_W, EXP_H);
    ctx.strokeStyle = 'rgba(201,180,137,0.55)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(16, 16, EXP_W - 32, EXP_H - 32);
    ctx.strokeStyle = 'rgba(201,180,137,0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(23, 23, EXP_W - 46, EXP_H - 46);

    /* ---- header ---- */
    const tpl = TPLS[state.template] || TPLS.quad;
    ctx.fillStyle = '#efe6d2';
    ctx.font = '600 30px "Noto Serif KR", "Cormorant Garamond", serif';
    const koW = spacedText(ctx, '도해도', 40, 66, 8, 'left');
    ctx.fillStyle = 'rgba(216,196,155,0.92)';
    ctx.font = 'italic 500 21px "Cormorant Garamond", Georgia, serif';
    spacedText(ctx, 'HAIR DIAGRAM', 40 + koW + 22, 64, 4.5, 'left');
    ctx.fillStyle = 'rgba(216,196,155,0.95)';
    ctx.font = '600 20px "Cormorant Garamond", Georgia, serif';
    spacedText(ctx, tpl.tag, EXP_W - 40, 62, 4, 'right');

    /* ---- sheet: shadow + paper + template + chrome + drawing layer ---- */
    const S = EX_SHEET;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = '#f5efe1';
    ctx.fillRect(S.x, S.y, S.w, S.h);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(S.x, S.y, S.w, S.h);
    ctx.clip();
    ctx.translate(S.x, S.y);
    ctx.scale(S.w / SW, S.h / SH);
    drawPaper(ctx);
    drawTemplate(ctx, state.template, state.bgOpacity);
    drawChrome(ctx, state.template);
    ctx.restore();

    // drawing layer rendered on its own canvas so the eraser never cuts the paper
    const layer = document.createElement('canvas');
    layer.width = Math.max(1, Math.round(S.w * scale));
    layer.height = Math.max(1, Math.round(S.h * scale));
    const lctx = layer.getContext('2d');
    lctx.setTransform(layer.width / SW, 0, 0, layer.height / SH, 0, 0);
    paintItems(lctx, state.items);
    ctx.drawImage(layer, S.x, S.y, S.w, S.h);

    /* ---- footer strip under the sheet ---- */
    ctx.fillStyle = 'rgba(201,180,137,0.5)';
    ctx.fillRect(S.x, 980, S.w, 1);
    ctx.fillStyle = '#efe6d2';
    ctx.font = '600 30px "Cormorant Garamond", "Noto Serif KR", Georgia, serif';
    spacedText(ctx, 'JUNO HAIR × 박사무엘', S.x, 1034, 4.5, 'left');
    ctx.fillStyle = '#97a0b3';
    ctx.font = '500 15px "Pretendard Variable", Pretendard, sans-serif';
    spacedText(ctx, 'STYLIST SAMUEL PARK · 명동예술극장점', S.x, 1066, 2.6, 'left');

    // right side of footer: date + template
    const rx = S.x + S.w;
    ctx.fillStyle = 'rgba(201,180,137,0.85)';
    ctx.font = '600 12px "Pretendard Variable", Pretendard, sans-serif';
    spacedText(ctx, 'DATE', rx, 1004, 2.4, 'right');
    ctx.fillStyle = '#efe6d2';
    ctx.font = '500 28px "Cormorant Garamond", Georgia, serif';
    spacedText(ctx, fmtDateDot(state.recipe.date) || '—', rx, 1038, 1.6, 'right');
    ctx.fillStyle = '#97a0b3';
    ctx.font = '500 13px "Pretendard Variable", Pretendard, sans-serif';
    spacedText(ctx, tpl.ko, rx, 1066, 1.8, 'right');

    /* ---- right recipe panel ---- */
    const P = EX_PANEL;
    rr(ctx, P.x, P.y, P.w, P.h, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(201,180,137,0.5)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    rr(ctx, P.x + 7, P.y + 7, P.w - 14, P.h - 14, 11);
    ctx.strokeStyle = 'rgba(201,180,137,0.18)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const px = P.x + 26;
    const pw = P.w - 52;
    let y = P.y + 48;
    ctx.fillStyle = '#c9a96e';
    ctx.font = '600 15px "Cormorant Garamond", Georgia, serif';
    spacedText(ctx, 'TREATMENT RECIPE', px, y, 4, 'left');
    y += 13;
    ctx.fillStyle = 'rgba(201,180,137,0.6)';
    ctx.fillRect(px, y, 44, 1.5);
    y += 42;

    const rc = state.recipe;
    const treatment = (rc.treatment || '').trim();
    ctx.textAlign = 'left';
    if (treatment) {
      let fs = 38;
      ctx.font = '600 ' + fs + 'px "Noto Serif KR", "Cormorant Garamond", serif';
      while (fs > 22 && ctx.measureText(treatment).width > pw) {
        fs -= 2;
        ctx.font = '600 ' + fs + 'px "Noto Serif KR", "Cormorant Garamond", serif';
      }
      ctx.fillStyle = '#f5f0e4';
      const lines = wrapText(ctx, treatment, pw);
      for (const ln of lines.slice(0, 2)) { ctx.fillText(ln, px, y); y += fs * 1.28; }
      y += 10;
    } else {
      ctx.fillStyle = 'rgba(243,239,229,0.32)';
      ctx.font = '500 28px "Noto Serif KR", serif';
      ctx.fillText('시술명 미입력', px, y);
      y += 46;
    }
    ctx.fillStyle = 'rgba(201,180,137,0.32)';
    ctx.fillRect(px, y, pw, 1);
    y += 30;

    const rows = [
      ['고객', rc.client],
      ['날짜', fmtDateDot(rc.date)],
      ['모질 · 손상도', rc.hair],
      ['사용 약제', rc.chem],
      ['방치 시간', rc.time],
      ['열처리', rc.heat],
      ['롯드 호수', rc.rod],
      ['메모', rc.memo],
    ];
    const bottomLimit = P.y + P.h - 232;
    for (const [label, val] of rows) {
      if (y > bottomLimit - 30) break;
      ctx.fillStyle = '#c9a96e';
      ctx.font = '600 12.5px "Pretendard Variable", Pretendard, sans-serif';
      spacedText(ctx, label, px, y, 1.5, 'left');
      y += 24;
      const v = (val == null ? '' : String(val)).trim();
      ctx.font = '500 17px "Pretendard Variable", Pretendard, "Noto Serif KR", sans-serif';
      if (v) {
        ctx.fillStyle = '#e9e4d8';
        const lines = wrapText(ctx, v, pw);
        const maxLines = Math.max(1, Math.floor((bottomLimit - y) / 25) + 1);
        for (const ln of lines.slice(0, maxLines)) { ctx.fillText(ln, px, y); y += 25; }
      } else {
        ctx.fillStyle = 'rgba(233,228,216,0.26)';
        ctx.fillText('—', px, y);
        y += 25;
      }
      y += 16;
    }

    // stylist signature block (bottom of panel)
    const sigNameY = P.y + P.h - 112;
    ctx.fillStyle = 'rgba(201,180,137,0.45)';
    ctx.fillRect(px, sigNameY - 68, 44, 1.5);
    ctx.fillStyle = '#c9a96e';
    ctx.font = '600 12px "Pretendard Variable", Pretendard, sans-serif';
    spacedText(ctx, 'STYLIST', px, sigNameY - 44, 2.2, 'left');
    ctx.fillStyle = '#f1ead9';
    ctx.font = 'italic 500 38px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('Samuel Park', px, sigNameY);
    ctx.fillStyle = 'rgba(243,239,229,0.5)';
    ctx.font = '500 12px "Noto Serif KR", serif';
    ctx.fillText('준오헤어 명동예술극장점 · JUNO HAIR', px, sigNameY + 26);

    // panel footer mark
    const fy = P.y + P.h - 34;
    ctx.fillStyle = 'rgba(201,180,137,0.4)';
    ctx.fillRect(px, fy - 24, pw, 1);
    ctx.fillStyle = '#c9a96e';
    ctx.font = '600 12px "Cormorant Garamond", Georgia, serif';
    spacedText(ctx, 'JUNO HAIR', px, fy, 3, 'left');
    ctx.fillStyle = 'rgba(243,239,229,0.5)';
    ctx.font = '500 11px "Pretendard Variable", Pretendard, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('박사무엘 스타일리스트', P.x + P.w - 26, fy);
    ctx.textAlign = 'left';

    return cv;
  }

  async function openPngModal() {
    if (btnPng.disabled) return;
    btnPng.disabled = true;
    try {
      await ensureFonts();
      const cv = composeExport(1);
      const blob = await new Promise((res) => cv.toBlob(res, 'image/png'));
      if (!blob) throw new Error('이미지를 만들지 못했어요');
      if (pngUrl) URL.revokeObjectURL(pngUrl);
      pngBlob = blob;
      pngUrl = URL.createObjectURL(blob);
      pngPreview.src = pngUrl;

      const base = [state.recipe.client, state.recipe.treatment].filter(Boolean).join('_').replace(/[\\/:*?"<>|\s]+/g, '_') || '도해도';
      const d = (state.recipe.date || todayISO()).replace(/-/g, '');
      pngName = '도해도_' + base + '_' + d + '.png';
      pngDownload.download = pngName;
      pngDownload.href = pngUrl;
      pngMeta.textContent = cv.width + ' × ' + cv.height + ' PNG';

      let canShare = false;
      try {
        const f = new File([blob], pngName, { type: 'image/png' });
        canShare = !!(navigator.canShare && navigator.canShare({ files: [f] }));
      } catch (e) { canShare = false; }
      btnPngShare.hidden = !canShare;

      openModal(pngModal);
    } catch (e) {
      toast('PNG를 만들지 못했어요' + (e && e.message ? ': ' + e.message : ''));
    } finally {
      btnPng.disabled = false;
    }
  }
  btnPng.addEventListener('click', openPngModal);
  btnPngShare.addEventListener('click', async () => {
    if (!pngBlob) return;
    try {
      const f = new File([pngBlob], pngName, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        await navigator.share({ files: [f], title: pngName });
      } else {
        toast('이 브라우저는 공유를 지원하지 않아요 — 파일 다운로드를 눌러주세요');
      }
    } catch (e) {
      if (e && e.name !== 'AbortError') toast('공유를 열지 못했어요 — 파일 다운로드를 눌러주세요');
    }
  });

  /* ================================================================
     Boot
  ================================================================ */
  function boot() {
    let draft = null;
    try { draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch (e) { draft = null; }
    if (draft && typeof draft === 'object') {
      if (TPLS[draft.template]) state.template = draft.template;
      if (Array.isArray(draft.items)) state.items = draft.items;
      if (typeof draft.bgOpacity === 'number') state.bgOpacity = clamp(draft.bgOpacity, 0.15, 1);
      if (draft.recipe && typeof draft.recipe === 'object') state.recipe = { ...defaultRecipe(), ...draft.recipe };
      if (draft.loadedId) state.loadedId = draft.loadedId;
    }
    resetHistory();
    syncAllUI();
    fitSheet();

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => fitSheet()).observe(stage);
    }
    window.addEventListener('resize', () => fitSheet());
    window.addEventListener('orientationchange', () => setTimeout(fitSheet, 280));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { renderBg(); drawNow(); }).catch(() => {});
    }
    window.addEventListener('pagehide', saveDraft);
    document.addEventListener('visibilitychange', () => { if (document.hidden) saveDraft(); });

    // debug hook for QA
    window.__diagram = { state, composeExport, fitSheet };
  }

  boot();
})();
