/* JUNO HAIR Myeongdong — customer-facing menu page.
   Read-only: price list, hair clinic, scalp care and head spa rituals.
   Copy comes from ../data.js (window.JUNO_I18N, four languages) for names,
   steps and prices, and from care.js (window.JUNO_CARE) for the consultation
   layer: who each care is for, how it works, the products used and why each
   step is there. data.js is never written here, so the statement app is safe. */
(function (global) {
  'use strict';

  var D = global.JUNO_I18N || {};
  var C = global.JUNO_CARE || {};
  var LANGS = ['ko', 'en', 'zh', 'ja'];
  var ASSET_V = '?v=20261204i';

  /* Section tabs + hero index, per language (short navigational labels). */
  var NAV = {
    ko: ['가격', '헤어 클리닉', '두피 케어', '헤드 스파'],
    en: ['Price', 'Hair Clinic', 'Scalp Care', 'Head Spa'],
    zh: ['价格', '头发护理', '头皮护理', '头部水疗'],
    ja: ['料金', 'ヘアクリニック', '頭皮ケア', 'ヘッドスパ']
  };

  /* Hair clinic visuals, in the order of the clinic entries in data.js.
     products: in-salon product cuts, same order as the care.js product lists. */
  var CLINIC_IMG = [
    { src: 'assets/clinic-bunyadi.jpg', w: 520, h: 390, kicker: 'BASIC CARE', products: [] },
    {
      src: 'assets/clinic-shiseido.jpg', w: 1322, h: 991, kicker: 'DEEP REPAIR',
      products: ['shiseido-offclear', 'shiseido-uptex', 'shiseido-infill']
    },
    {
      src: 'assets/clinic-rebuild.jpg', w: 1002, h: 752, kicker: 'PROTEIN CLINIC',
      products: ['rebuild-es', 'rebuild-k', 'rebuild-a', 'rebuild-d', 'rebuild-p']
    }
  ];

  /* Signature lines, in the order of the care.js product lists. */
  var SCALP_IMGS = ['hayashi-shampoo', 'hayashi-conditioner', 'hayashi-plus', 'hayashi-ample'];
  var SPA_IMGS = ['spa-shampoo', 'spa-scrub', 'spa-serum', 'spa-tonic', 'spa-oil'];

  var lang = 'ko';
  try {
    var saved = global.localStorage && global.localStorage.getItem('juno.lang');
    if (saved && D[saved]) lang = saved;
  } catch (e) {}

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function text(sel, value, koValue, cls) {
    var node = $(sel);
    if (!node || value == null) return;
    if (lang !== 'ko' && koValue && koValue !== value) {
      node.textContent = '';
      node.appendChild(document.createTextNode(value));
      node.appendChild(el('span', cls || 'ko-blk', koValue));
    } else {
      node.textContent = value;
    }
  }

  function addKo(parent, val, koVal, cls) {
    if (lang !== 'ko' && koVal && koVal !== val) {
      parent.appendChild(el('span', cls || 'ko-sub', koVal));
    }
  }

  function splitStep(step) {
    var s = String(step == null ? '' : step);
    var m = /\s+[–—-]\s+/.exec(s);
    if (!m) return { name: s, desc: '' };
    return { name: s.slice(0, m.index), desc: s.slice(m.index + m[0].length) };
  }

  function el(tag, className, textContent) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (textContent != null) node.textContent = textContent;
    return node;
  }

  function pad(n) { return ('0' + n).slice(-2); }

  function renderPrices(M, Mko) {
    var ul = $('#m-prices');
    if (!ul) return;
    ul.textContent = '';
    var koItems = (Mko && Mko.items) || [];
    (M.items || []).forEach(function (it, idx) {
      var li = el('li', 'price-row');
      var koIt = koItems[idx] || {};

      var name = el('span', 'price-name', it.n);
      addKo(name, it.n, koIt.n, 'ko-sub');
      var dots = el('span', 'dotline');
      dots.setAttribute('aria-hidden', 'true');
      var amount = el('span', 'price-amount', it.p);

      li.appendChild(name);
      li.appendChild(dots);
      li.appendChild(amount);
      ul.appendChild(li);
    });
  }

  function renderClinic(M, care, ui, Mko, careKo, uiKo) {
    var host = $('#m-clinic');
    if (!host) return;
    host.textContent = '';
    var koClinic = (Mko && Mko.clinic) || [];
    var koExtras = (careKo && careKo.clinic) || [];
    (M.clinic || []).forEach(function (item, i) {
      var meta = CLINIC_IMG[i] || {};
      var extra = (care.clinic || [])[i] || {};
      var koItem = koClinic[i] || {};
      var koExtra = koExtras[i] || {};
      var card = el('article', 'clinic');

      var fig = el('figure', 'media');
      var img = document.createElement('img');
      img.src = meta.src ? meta.src + ASSET_V : '';
      img.alt = item.n + ' — ' + (item.t || '');
      if (meta.w) { img.width = meta.w; img.height = meta.h; }
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);
      fig.appendChild(el('span', 'num', pad(i + 1)));

      var body = el('div', 'clinic-body');
      body.appendChild(el('span', 'clinic-kicker', meta.kicker || ''));
      body.appendChild(el('h3', '', item.n));
      var subEl = el('span', 'clinic-sub', item.t || '');
      addKo(subEl, item.t, koItem.t, 'ko-sub');
      body.appendChild(subEl);

      var descEl = el('p', 'clinic-desc', item.d || '');
      addKo(descEl, item.d, koItem.d, 'ko-blk');
      body.appendChild(descEl);

      /* Consultation order: who it is for → why it works → what is used. */
      if (extra.forWho) {
        var who = el('div', 'clinic-block clinic-block--first');
        var whoLbl = el('span', 'micro', ui.recommend || '');
        addKo(whoLbl, ui.recommend, uiKo && uiKo.recommend, 'ko-in');
        who.appendChild(whoLbl);
        var whoP = el('p', 'clinic-text', extra.forWho);
        addKo(whoP, extra.forWho, koExtra.forWho, 'ko-blk');
        who.appendChild(whoP);
        body.appendChild(who);
      }

      if (extra.mechanism) {
        var mech = el('div', 'clinic-block clinic-block--bar');
        var mechLbl = el('span', 'micro', ui.mechanism || '');
        addKo(mechLbl, ui.mechanism, uiKo && uiKo.mechanism, 'ko-in');
        mech.appendChild(mechLbl);
        var mechP = el('p', 'clinic-text', extra.mechanism);
        addKo(mechP, extra.mechanism, koExtra.mechanism, 'ko-blk');
        mech.appendChild(mechP);
        body.appendChild(mech);
      }

      var products = meta.products || [];
      var list = extra.products || [];
      var koList = koExtra.products || [];
      if (products.length && list.length) {
        var block = el('div', 'lineup-block');
        block.appendChild(el('p', 'lineup-label', ui.inSalon || 'IN-SALON LINE'));
        var ul = el('ul', 'clinic-lineup');
        products.forEach(function (name, k) {
          var p = list[k] || {};
          var koP = koList[k] || {};
          var li = el('li');

          var tile = el('span', 'tile');
          var pImg = document.createElement('img');
          pImg.src = 'assets/products/' + name + '.png' + ASSET_V;
          pImg.alt = '';
          pImg.loading = 'lazy';
          pImg.decoding = 'async';
          tile.appendChild(pImg);

          var txt = el('span', 'tile-txt');
          var head = el('span', 'prod-name', p.n || '');
          addKo(head, p.n, koP.n, 'ko-in');
          if (p.s) head.appendChild(el('span', 'prod-step', p.s));
          txt.appendChild(head);
          if (p.role) {
            var roleEl = el('span', 'prod-role', p.role);
            addKo(roleEl, p.role, koP.role, 'ko-blk');
            txt.appendChild(roleEl);
          }

          li.appendChild(tile);
          li.appendChild(txt);
          ul.appendChild(li);
        });
        block.appendChild(ul);
        body.appendChild(block);
      }

      card.appendChild(fig);
      card.appendChild(body);
      host.appendChild(card);
    });
  }

  function renderConsult(hostSel, data, ui, principleTitle, dataKo, uiKo, koPrincipleTitle) {
    var host = $(hostSel);
    if (!host) return;
    host.textContent = '';
    if (!data) return;

    var diag = el('div', 'consult-block');
    var diagLbl = el('span', 'micro', ui.diag || '');
    addKo(diagLbl, ui.diag, uiKo && uiKo.diag, 'ko-in');
    diag.appendChild(diagLbl);
    if (data.types && data.types.length) {
      var ch = el('p', 'consult-head', ui.typesTitle || '');
      addKo(ch, ui.typesTitle, uiKo && uiKo.typesTitle, 'ko-in');
      diag.appendChild(ch);
      var tags = el('ul', 'tags');
      var koTypes = (dataKo && dataKo.types) || [];
      data.types.forEach(function (t, idx) {
        var li = el('li', '', t);
        addKo(li, t, koTypes[idx], 'ko-in');
        tags.appendChild(li);
      });
      diag.appendChild(tags);
    }

    var prin = el('div', 'consult-block consult-block--bar');
    var prinLbl = el('span', 'micro', ui.principleTag || '');
    addKo(prinLbl, ui.principleTag, uiKo && uiKo.principleTag, 'ko-in');
    prin.appendChild(prinLbl);
    var pHead = el('p', 'consult-head', principleTitle || '');
    addKo(pHead, principleTitle, koPrincipleTitle, 'ko-in');
    prin.appendChild(pHead);
    var pText = el('p', 'consult-text', data.principle || '');
    addKo(pText, data.principle, dataKo && dataKo.principle, 'ko-blk');
    prin.appendChild(pText);

    host.appendChild(diag);
    host.appendChild(prin);
  }

  /* Signature line as lookbook cards: product cut, number, name, role, key ingredient. */
  function renderLineup(hostSel, images, data, ui, signatureLabel, dataKo, uiKo, koSignatureLabel) {
    var host = $(hostSel);
    if (!host) return;
    host.textContent = '';
    if (!images || !images.length) return;

    var lbl = el('p', 'lineup-label', signatureLabel || '');
    addKo(lbl, signatureLabel, koSignatureLabel, 'ko-in');
    host.appendChild(lbl);
    var products = (data && data.products) || [];
    var koProducts = (dataKo && dataKo.products) || [];
    var strip = el('div', 'lineup' + (images.length > 4 ? ' lineup--5' : ''));

    images.forEach(function (name, i) {
      var p = products[i] || {};
      var koP = koProducts[i] || {};
      var card = el('article', 'pcard');

      var fig = el('figure', 'pcard-media');
      var img = document.createElement('img');
      img.src = 'assets/products/' + name + '.png' + ASSET_V;
      img.alt = p.n || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);
      fig.appendChild(el('span', 'pn', pad(i + 1)));

      card.appendChild(fig);
      if (p.n) {
        var pn = el('h4', 'pcard-name', p.n);
        addKo(pn, p.n, koP.n, 'ko-blk');
        card.appendChild(pn);
      }
      if (p.role) {
        var pr = el('p', 'pcard-role', p.role);
        addKo(pr, p.role, koP.role, 'ko-blk');
        card.appendChild(pr);
      }
      if (p.ing) {
        var ingTxt = (ui.ingredient || '') + ' · ' + p.ing;
        var koIngTxt = koP.ing ? ((uiKo && uiKo.ingredient) || '') + ' · ' + koP.ing : '';
        var pi = el('p', 'pcard-ing', ingTxt);
        addKo(pi, ingTxt, koIngTxt, 'ko-blk');
        card.appendChild(pi);
      }
      strip.appendChild(card);
    });

    host.appendChild(strip);
  }

  function renderSteps(listSel, steps, countSel, M, whyList, koSteps, koWhyList) {
    var ol = $(listSel);
    if (!ol) return;
    ol.textContent = '';
    (steps || []).forEach(function (step, i) {
      var parts = splitStep(step);
      var koParts = koSteps && koSteps[i] ? splitStep(koSteps[i]) : null;
      var why = whyList && whyList[i] ? whyList[i] : '';
      var koWhy = koWhyList && koWhyList[i] ? koWhyList[i] : '';

      var li = el('li', parts.desc ? '' : 'solo');
      li.appendChild(el('span', 'n', pad(i + 1)));

      var body = el('span');
      var sName = el('span', 's-name', parts.name);
      if (koParts && koParts.name) addKo(sName, parts.name, koParts.name, 'ko-in');
      body.appendChild(sName);
      if (parts.desc) {
        var sDesc = el('span', 's-desc', parts.desc);
        if (koParts && koParts.desc) addKo(sDesc, parts.desc, koParts.desc, 'ko-blk');
        body.appendChild(sDesc);
      }
      if (why) {
        var sWhy = el('span', 's-why', why);
        if (koWhy) addKo(sWhy, why, koWhy, 'ko-blk');
        body.appendChild(sWhy);
      }

      li.appendChild(body);
      ol.appendChild(li);
    });

    var count = $(countSel);
    if (count) {
      var n = (steps || []).length;
      count.textContent = M.stepsFmt ? String(M.stepsFmt).replace('{n}', n) : String(n);
    }
  }

  function renderNav() {
    var labels = NAV[lang] || NAV.ko;
    var keys = ['price', 'clinic', 'scalp', 'headspa'];
    keys.forEach(function (key, i) {
      var tab = $('.tab[data-tab="' + key + '"]');
      if (tab) tab.textContent = labels[i];
    });
  }

  /* Cover contents list: numbers + the same navigational labels as the tabs. */
  function renderContents() {
    var ul = $('#m-contents');
    if (!ul) return;
    var labels = NAV[lang] || NAV.ko;
    var keys = ['price', 'clinic', 'scalp', 'headspa'];
    ul.textContent = '';
    keys.forEach(function (key, i) {
      var li = el('li');
      var a = document.createElement('a');
      a.href = '#' + key;
      a.appendChild(el('i', '', pad(i + 1)));
      a.appendChild(el('span', '', labels[i]));
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  function renderLangs() {
    $$('.lang').forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function render() {
    var bag = D[lang] || D.ko || {};
    var care = (C[lang] || C.ko || {});
    var ui = care.ui || {};
    var M = bag.menu || {};
    var meta = bag.meta || {};

    var bagKo = D.ko || {};
    var careKo = C.ko || {};
    var uiKo = careKo.ui || {};
    var Mko = bagKo.menu || {};
    var metaKo = bagKo.meta || {};

    document.documentElement.setAttribute('lang', lang);
    document.title = 'JUNO HAIR · ' + (M.title || 'Menu');

    $$('[data-i18n="meta.place"]').forEach(function (node) {
      if (!meta.place) return;
      node.textContent = (lang !== 'ko' && metaKo.place && metaKo.place !== meta.place)
        ? meta.place + ' (' + metaKo.place + ')' : meta.place;
    });

    text('#m-kicker', M.kicker || 'JUNO HAIR · MYEONGDONG');
    text('#m-title', M.title || '', Mko.title, 'ko-blk');
    text('#m-sub', M.sub || '', Mko.sub, 'ko-blk');
    text('#m-note', M.priceNote || '', Mko.priceNote, 'ko-blk');
    text('#m-member', M.memberLine || '', Mko.memberLine, 'ko-blk');
    text('#m-clinic-kicker', M.clinicKicker || 'HAIR CLINIC');
    text('#m-clinic-title', M.clinicTitle || '', Mko.clinicTitle, 'ko-in');
    text('#m-clinic-lead', ui.clinicLead || '', uiKo.clinicLead, 'ko-blk');
    text('#m-scalp-title', M.scalpTitle || '', Mko.scalpTitle, 'ko-in');
    text('#m-headspa-title', M.headSpaTitle || '', Mko.headSpaTitle, 'ko-in');

    /* The stylist's name reads in the client's script: 한글 for Korean,
       the roman form already used in the footer for everyone else. */
    var displayName = lang === 'ko' ? '박사무엘' : 'Samuel Park (박사무엘)';
    $$('.lockup .name, .foot-brand .name, .cover-sign .name').forEach(function (node) {
      node.textContent = displayName;
    });

    renderNav();
    renderContents();
    renderPrices(M, Mko);
    renderClinic(M, care, ui, Mko, careKo, uiKo);

    renderConsult('#m-scalp-consult', care.scalp, ui, ui.principleScalp, careKo.scalp, uiKo, uiKo.principleScalp);
    renderLineup('#m-scalp-lineup', SCALP_IMGS, care.scalp, ui, ui.signatureScalp, careKo.scalp, uiKo, uiKo.signatureScalp);
    renderSteps('#m-scalp', M.scalp, '#m-scalp-count', M, care.scalp && care.scalp.steps, Mko.scalp, careKo.scalp && careKo.scalp.steps);

    renderConsult('#m-headspa-consult', care.headSpa, ui, ui.principleSpa, careKo.headSpa, uiKo, uiKo.principleSpa);
    renderLineup('#m-headspa-lineup', SPA_IMGS, care.headSpa, ui, ui.signatureSpa, careKo.headSpa, uiKo, uiKo.signatureSpa);
    renderSteps('#m-headspa', M.headSpa, '#m-headspa-count', M, care.headSpa && care.headSpa.steps, Mko.headSpa, careKo.headSpa && careKo.headSpa.steps);

    renderLangs();
  }

  function setLang(code) {
    if (!D[code]) return;
    lang = code;
    try { if (global.localStorage) global.localStorage.setItem('juno.lang', code); } catch (e) {}
    render();
    updateActiveTab();
  }

  /* ---------------- active section tab ---------------- */

  var sectionIds = ['price', 'clinic', 'scalp', 'headspa'];

  function updateActiveTab() {
    var bar = $('#top-bar');
    var current = sectionIds[0];
    var mark = (bar ? bar.offsetHeight : 96) + 24;
    sectionIds.forEach(function (id) {
      var node = document.getElementById(id);
      if (!node) return;
      if (node.getBoundingClientRect().top - mark <= 0) current = id;
    });
    $$('.tab').forEach(function (tab) {
      tab.classList.toggle('active', tab.getAttribute('data-tab') === current);
    });
  }

  /* The header rides over the dark cover, then turns to ivory paper. */
  function syncHeader() {
    var bar = $('#top-bar');
    var cover = $('.cover');
    if (!bar) return;
    var edge = cover ? cover.offsetHeight - bar.offsetHeight - 8 : 200;
    bar.classList.toggle('is-solid', global.scrollY > edge);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    global.requestAnimationFrame(function () {
      syncHeader();
      updateActiveTab();
      ticking = false;
    });
  }

  function init() {
    $$('.lang').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
    });

    render();
    syncHeader();
    updateActiveTab();
    global.addEventListener('scroll', onScroll, { passive: true });
    global.addEventListener('resize', function () { syncHeader(); updateActiveTab(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
