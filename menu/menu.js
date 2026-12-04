/* JUNO HAIR Myeongdong — customer-facing menu page.
   Read-only: price list, hair clinic, scalp care and head spa steps.
   All text comes from ../data.js (window.JUNO_I18N), four languages. */
(function (global) {
  'use strict';

  var D = global.JUNO_I18N || {};
  var LANGS = ['ko', 'en', 'zh', 'ja'];

  var lang = 'ko';
  try {
    var saved = global.localStorage && global.localStorage.getItem('juno.lang');
    if (saved && D[saved]) lang = saved;
  } catch (e) {}

  function $(sel) { return document.querySelector(sel); }
  function clear(el) { if (el) el.textContent = ''; }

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

  function renderPrices(M) {
    var ul = $('#m-prices');
    if (!ul) return;
    ul.textContent = '';
    (M.items || []).forEach(function (it) {
      var li = document.createElement('li');
      li.className = 'price-row';

      var name = document.createElement('span');
      name.className = 'price-name';
      name.textContent = it.n;

      var dots = document.createElement('span');
      dots.className = 'dotline';
      dots.setAttribute('aria-hidden', 'true');

      var amount = document.createElement('span');
      amount.className = 'price-amount';
      amount.textContent = it.p;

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
      var card = document.createElement('article');
      card.className = 'clinic-card';

      var num = document.createElement('div');
      num.className = 'num';
      num.textContent = '0' + (i + 1);

      var h3 = document.createElement('h3');
      h3.textContent = item.n;

      var sub = document.createElement('div');
      sub.className = 'csub';
      sub.textContent = item.t;

      var p = document.createElement('p');
      p.textContent = item.d;

      card.appendChild(num);
      card.appendChild(h3);
      card.appendChild(sub);
      card.appendChild(p);
      host.appendChild(card);
    });
  }

  function renderSteps(listSel, steps, countSel, M) {
    var ol = $(listSel);
    if (!ol) return;
    ol.textContent = '';
    (steps || []).forEach(function (step, i) {
      var parts = splitStep(step);

      var li = document.createElement('li');
      if (!parts.desc) li.className = 'solo';

      var n = document.createElement('span');
      n.className = 'n';
      n.textContent = String(i + 1).padStart(2, '0');

      var body = document.createElement('span');
      var name = document.createElement('span');
      name.className = 's-name';
      name.textContent = parts.name;
      body.appendChild(name);

      if (parts.desc) {
        var desc = document.createElement('span');
        desc.className = 's-desc';
        desc.textContent = parts.desc;
        body.appendChild(desc);
      }

      li.appendChild(n);
      li.appendChild(body);
      ol.appendChild(li);
    });

    var count = $(countSel);
    if (count) {
      var n = (steps || []).length;
      count.textContent = M.stepsFmt ? String(M.stepsFmt).replace('{n}', n) : String(n);
    }
  }

  function renderLangs() {
    var buttons = document.querySelectorAll('.lang');
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute('data-lang') === lang;
      buttons[i].classList.toggle('active', on);
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function render() {
    var bag = D[lang] || D.ko || {};
    var M = bag.menu || {};
    var meta = bag.meta || {};

    document.documentElement.setAttribute('lang', lang);
    document.title = 'JUNO HAIR · ' + (M.title || 'Menu');

    var place = document.querySelectorAll('[data-i18n="meta.place"]');
    for (var i = 0; i < place.length; i++) if (meta.place) place[i].textContent = meta.place;

    text('#m-kicker', M.kicker || 'JUNO HAIR · OUR MENU');
    text('#m-title', M.title || '');
    text('#m-sub', M.sub || '');
    text('#m-note', M.priceNote || '');
    text('#m-member', M.memberLine || '');
    text('#m-clinic-kicker', M.clinicKicker || 'HAIR CLINIC');
    text('#m-clinic-title', M.clinicTitle || '');
    text('#m-care-title', [M.scalpTitle, M.headSpaTitle].filter(Boolean).join(' · '));
    text('#m-scalp-title', M.scalpTitle || '');
    text('#m-headspa-title', M.headSpaTitle || '');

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
    if (global.scrollTo) global.scrollTo({ top: 0, behavior: 'smooth' });
    else if (global.scrollTo) global.scrollTo(0, 0);
  }

  function init() {
    var buttons = document.querySelectorAll('.lang');
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
      })(buttons[i]);
    }
    render();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(typeof window !== 'undefined' ? window : globalThis);
