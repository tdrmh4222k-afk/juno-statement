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

  function text(sel, value) {
    var el = $(sel);
    if (el && value != null) el.textContent = value;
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

  function renderPrices(M) {
    var ul = $('#m-prices');
    if (!ul) return;
    ul.textContent = '';
    (M.items || []).forEach(function (it) {
      var li = el('li', 'price-row');

      var name = el('span', 'price-name', it.n);
      var dots = el('span', 'dotline');
      dots.setAttribute('aria-hidden', 'true');
      var amount = el('span', 'price-amount', it.p);

      li.appendChild(name);
      li.appendChild(dots);
      li.appendChild(amount);
      ul.appendChild(li);
    });
  }

  function renderClinic(M, care, ui) {
    var host = $('#m-clinic');
    if (!host) return;
    host.textContent = '';
    (M.clinic || []).forEach(function (item, i) {
      var meta = CLINIC_IMG[i] || {};
      var extra = (care.clinic || [])[i] || {};
      var card = el('article', 'clinic');

      var fig = el('figure', 'media');
      var img = document.createElement('img');
      img.src = meta.src || '';
      img.alt = item.n + ' — ' + (item.t || '');
      if (meta.w) { img.width = meta.w; img.height = meta.h; }
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);
      fig.appendChild(el('span', 'num', pad(i + 1)));

      var body = el('div', 'clinic-body');
      body.appendChild(el('span', 'clinic-kicker', meta.kicker || ''));
      body.appendChild(el('h3', '', item.n));
      body.appendChild(el('span', 'clinic-sub', item.t || ''));
      body.appendChild(el('p', 'clinic-desc', item.d || ''));

      /* Consultation order: who it is for → why it works → what is used. */
      if (extra.forWho) {
        var who = el('div', 'clinic-block clinic-block--first');
        who.appendChild(el('span', 'micro', ui.recommend || ''));
        who.appendChild(el('p', 'clinic-text', extra.forWho));
        body.appendChild(who);
      }

      if (extra.mechanism) {
        var mech = el('div', 'clinic-block clinic-block--bar');
        mech.appendChild(el('span', 'micro', ui.mechanism || ''));
        mech.appendChild(el('p', 'clinic-text', extra.mechanism));
        body.appendChild(mech);
      }

      var products = meta.products || [];
      var list = extra.products || [];
      if (products.length && list.length) {
        var block = el('div', 'lineup-block');
        block.appendChild(el('p', 'lineup-label', ui.inSalon || 'IN-SALON LINE'));
        var ul = el('ul', 'clinic-lineup');
        products.forEach(function (name, k) {
          var p = list[k] || {};
          var li = el('li');

          var tile = el('span', 'tile');
          var pImg = document.createElement('img');
          pImg.src = 'assets/products/' + name + '.png';
          pImg.alt = '';
          pImg.loading = 'lazy';
          pImg.decoding = 'async';
          tile.appendChild(pImg);

          var txt = el('span', 'tile-txt');
          var head = el('span', 'prod-name', p.n || '');
          if (p.s) head.appendChild(el('span', 'prod-step', p.s));
          txt.appendChild(head);
          if (p.role) txt.appendChild(el('span', 'prod-role', p.role));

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

  function renderConsult(hostSel, data, ui, principleTitle) {
    var host = $(hostSel);
    if (!host) return;
    host.textContent = '';
    if (!data) return;

    var diag = el('div', 'consult-block');
    diag.appendChild(el('span', 'micro', ui.diag || ''));
    if (data.types && data.types.length) {
      diag.appendChild(el('p', 'consult-head', ui.typesTitle || ''));
      var tags = el('ul', 'tags');
      data.types.forEach(function (t) { tags.appendChild(el('li', '', t)); });
      diag.appendChild(tags);
    }

    var prin = el('div', 'consult-block consult-block--bar');
    prin.appendChild(el('span', 'micro', ui.principleTag || ''));
    prin.appendChild(el('p', 'consult-head', principleTitle || ''));
    prin.appendChild(el('p', 'consult-text', data.principle || ''));

    host.appendChild(diag);
    host.appendChild(prin);
  }

  function renderLineup(hostSel, images, data, ui, signatureLabel) {
    var host = $(hostSel);
    if (!host) return;
    host.textContent = '';
    if (!images || !images.length) return;

    host.appendChild(el('p', 'lineup-label', signatureLabel || ''));
    var strip = el('div', 'lineup' + (images.length > 4 ? ' lineup--5' : ''));
    images.forEach(function (name, i) {
      var fig = el('figure');
      var img = document.createElement('img');
      img.src = 'assets/products/' + name + '.png';
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);
      fig.appendChild(el('span', 'pn', pad(i + 1)));
      strip.appendChild(fig);
    });
    host.appendChild(strip);

    var products = (data && data.products) || [];
    if (products.length) {
      var ul = el('ul', 'prod-list');
      products.forEach(function (p, i) {
        var li = el('li', 'prod');
        li.appendChild(el('span', 'prod-n', pad(i + 1)));

        var txt = el('div', 'prod-txt');
        txt.appendChild(el('p', 'prod-name', p.n || ''));
        if (p.role) txt.appendChild(el('p', 'prod-role', p.role));
        if (p.ing) txt.appendChild(el('p', 'prod-ing', (ui.ingredient || '') + ' · ' + p.ing));
        li.appendChild(txt);
        ul.appendChild(li);
      });
      host.appendChild(ul);
    }
  }

  function renderSteps(listSel, steps, countSel, M, whyList) {
    var ol = $(listSel);
    if (!ol) return;
    ol.textContent = '';
    (steps || []).forEach(function (step, i) {
      var parts = splitStep(step);
      var why = whyList && whyList[i] ? whyList[i] : '';

      var li = el('li', parts.desc ? '' : 'solo');
      li.appendChild(el('span', 'n', pad(i + 1)));

      var body = el('span');
      body.appendChild(el('span', 's-name', parts.name));
      if (parts.desc) body.appendChild(el('span', 's-desc', parts.desc));
      if (why) body.appendChild(el('span', 's-why', why));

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

    document.documentElement.setAttribute('lang', lang);
    document.title = 'JUNO HAIR · ' + (M.title || 'Menu');

    $$('[data-i18n="meta.place"]').forEach(function (node) {
      if (meta.place) node.textContent = meta.place;
    });

    text('#m-kicker', M.kicker || 'JUNO HAIR · MYEONGDONG');
    text('#m-title', M.title || '');
    text('#m-sub', M.sub || '');
    text('#m-note', M.priceNote || '');
    text('#m-member', M.memberLine || '');
    text('#m-clinic-kicker', M.clinicKicker || 'HAIR CLINIC');
    text('#m-clinic-title', M.clinicTitle || '');
    text('#m-clinic-lead', ui.clinicLead || '');
    text('#m-scalp-title', M.scalpTitle || '');
    text('#m-headspa-title', M.headSpaTitle || '');

    renderNav();
    renderPrices(M);
    renderClinic(M, care, ui);

    renderConsult('#m-scalp-consult', care.scalp, ui, ui.principleScalp);
    renderLineup('#m-scalp-lineup', SCALP_IMGS, care.scalp, ui, ui.signatureScalp);
    renderSteps('#m-scalp', M.scalp, '#m-scalp-count', M, care.scalp && care.scalp.steps);

    renderConsult('#m-headspa-consult', care.headSpa, ui, ui.principleSpa);
    renderLineup('#m-headspa-lineup', SPA_IMGS, care.headSpa, ui, ui.signatureSpa);
    renderSteps('#m-headspa', M.headSpa, '#m-headspa-count', M, care.headSpa && care.headSpa.steps);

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
    var current = sectionIds[0];
    var mark = 130;
    sectionIds.forEach(function (id) {
      var node = document.getElementById(id);
      if (!node) return;
      if (node.getBoundingClientRect().top - mark <= 0) current = id;
    });
    $$('.tab').forEach(function (tab) {
      tab.classList.toggle('active', tab.getAttribute('data-tab') === current);
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    global.requestAnimationFrame(function () {
      updateActiveTab();
      ticking = false;
    });
  }

  function init() {
    $$('.lang').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
    });

    render();
    updateActiveTab();
    global.addEventListener('scroll', onScroll, { passive: true });
    global.addEventListener('resize', updateActiveTab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
