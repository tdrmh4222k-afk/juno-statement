/* JUNO HAIR Myeongdong — customer-facing menu page.
   Read-only: price list, hair clinic, scalp care and head spa rituals.
   All copy comes from ../data.js (window.JUNO_I18N), four languages. */
(function (global) {
  'use strict';

  var D = global.JUNO_I18N || {};
  var LANGS = ['ko', 'en', 'zh', 'ja'];

  /* Section tabs + hero index, per language (short navigational labels). */
  var NAV = {
    ko: ['가격', '헤어 클리닉', '두피 케어', '헤드 스파'],
    en: ['Price', 'Hair Clinic', 'Scalp Care', 'Head Spa'],
    zh: ['价格', '头发护理', '头皮护理', '头部水疗'],
    ja: ['料金', 'ヘアクリニック', '頭皮ケア', 'ヘッドスパ']
  };

  /* Hair clinic visuals, in the order of the clinic entries in data.js.
     products: in-salon products cropped from the salon's own product photos. */
  var CLINIC_IMG = [
    { src: 'assets/clinic-bunyadi.jpg', w: 622, h: 467, kicker: 'BASIC CARE', products: [] },
    {
      src: 'assets/clinic-shiseido.jpg', w: 1322, h: 991, kicker: 'DEEP REPAIR',
      products: ['shiseido-offclear', 'shiseido-uptex', 'shiseido-infill']
    },
    {
      src: 'assets/clinic-rebuild.jpg', w: 1002, h: 752, kicker: 'PROTEIN CLINIC',
      products: ['rebuild-es', 'rebuild-k', 'rebuild-a', 'rebuild-d', 'rebuild-p']
    }
  ];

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

  function renderClinic(M) {
    var host = $('#m-clinic');
    if (!host) return;
    host.textContent = '';
    (M.clinic || []).forEach(function (item, i) {
      var meta = CLINIC_IMG[i] || {};
      var card = el('article', 'clinic');

      var fig = el('figure', 'media');
      var img = document.createElement('img');
      img.src = meta.src || '';
      img.alt = item.n + ' — ' + (item.t || '');
      if (meta.w) { img.width = meta.w; img.height = meta.h; }
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);
      fig.appendChild(el('span', 'num', ('0' + (i + 1)).slice(-2)));

      var body = el('div', 'clinic-body');
      body.appendChild(el('span', 'clinic-kicker', meta.kicker || ''));
      body.appendChild(el('h3', '', item.n));
      body.appendChild(el('span', 'clinic-sub', item.t || ''));
      body.appendChild(el('p', 'clinic-desc', item.d || ''));

      var products = meta.products || [];
      if (products.length) {
        body.appendChild(el('p', 'lineup-label', 'IN-SALON LINE'));
        var strip = el('div', 'clinic-lineup');
        products.forEach(function (name) {
          var tile = el('figure');
          var pImg = document.createElement('img');
          pImg.src = 'assets/products/' + name + '.png';
          pImg.alt = '';
          pImg.loading = 'lazy';
          pImg.decoding = 'async';
          tile.appendChild(pImg);
          strip.appendChild(tile);
        });
        body.appendChild(strip);
      }

      card.appendChild(fig);
      card.appendChild(body);
      host.appendChild(card);
    });
  }

  function renderSteps(listSel, steps, countSel, M) {
    var ol = $(listSel);
    if (!ol) return;
    ol.textContent = '';
    (steps || []).forEach(function (step, i) {
      var parts = splitStep(step);

      var li = el('li', parts.desc ? '' : 'solo');
      li.appendChild(el('span', 'n', ('0' + (i + 1)).slice(-2)));

      var body = el('span');
      body.appendChild(el('span', 's-name', parts.name));
      if (parts.desc) body.appendChild(el('span', 's-desc', parts.desc));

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

    var index = $('#m-index');
    if (index) {
      index.textContent = '';
      labels.forEach(function (label, i) {
        if (i) index.appendChild(el('em', '', '·'));
        index.appendChild(document.createTextNode(label));
      });
    }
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
    text('#m-scalp-title', M.scalpTitle || '');
    text('#m-headspa-title', M.headSpaTitle || '');

    renderNav();
    renderPrices(M);
    renderClinic(M);
    renderSteps('#m-scalp', M.scalp, '#m-scalp-count', M);
    renderSteps('#m-headspa', M.headSpa, '#m-headspa-count', M);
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
