/* JUNO HAIR Myeongdong — Membership & Total Care Pass board.
   Four languages (ko · en · zh · ja). Foreign modes keep the Korean original
   beside every line, as on /menu/. The Korean copy is reproduced verbatim from
   the stylist's two cards; nothing beyond them is stated. */
(function () {
  'use strict';

  var CARDS = [
    {
      id: 'premium',
      no: 'N° 01',
      title: 'Premium Membership',
      ko: '프리미엄 회원권',
      name: { zh: '尊享会员', ja: 'プレミアム会員権' },
      tiers: [
        {
          ko: ['200만원 결제 시', '추가 15% 할인 + 케어 A 코스'],
          en: ['KRW 2,000,000 Payment', 'Extra 15% Off + Care Course A'],
          zh: ['支付200万韩元时', '额外15%折扣 + 护理A课程'],
          ja: ['200万ウォンご決済時', '追加15%OFF + ケアAコース']
        },
        {
          ko: ['100만원 결제 시', '추가 15% 할인'],
          en: ['KRW 1,000,000 Payment', 'Extra 15% Off'],
          zh: ['支付100万韩元时', '额外15%折扣'],
          ja: ['100万ウォンご決済時', '追加15%OFF']
        },
        {
          ko: ['50만원 결제 시', '추가 10% 할인'],
          en: ['KRW 500,000 Payment', 'Extra 10% Off'],
          zh: ['支付50万韩元时', '额外10%折扣'],
          ja: ['50万ウォンご決済時', '追加10%OFF']
        }
      ]
    },
    {
      id: 'pass',
      no: 'N° 02',
      title: 'Total Care Pass',
      ko: '토탈 케어 패스권',
      name: { zh: '全效护理通卡', ja: 'トータルケアパス' },
      tiers: [
        {
          ko: ['20회 결제 시', '20% 할인 + 업그레이드 2회'],
          en: ['20 Sessions', '20% Off + 2 Upgrades'],
          zh: ['20次', '20%折扣 + 升级2次'],
          ja: ['20回', '20%OFF + アップグレード2回']
        },
        {
          ko: ['10회 결제 시', '15% 할인 + 업그레이드 1회'],
          en: ['10 Sessions', '15% Off + 1 Upgrade'],
          zh: ['10次', '15%折扣 + 升级1次'],
          ja: ['10回', '15%OFF + アップグレード1回']
        },
        {
          ko: ['5회 결제 시', '10% 할인'],
          en: ['5 Sessions', '10% Off'],
          zh: ['5次', '10%折扣'],
          ja: ['5回', '10%OFF']
        },
        {
          ko: ['3회 결제 시', '10% 추가 할인 + 두피관리제품 증정'],
          en: ['3 Sessions', 'Extra 10% Off + Scalp Care Product Gift'],
          zh: ['3次', '额外9折 + 赠送头皮护理产品'],
          ja: ['3回', '追加10%OFF + 頭皮ケア製品プレゼント']
        }
      ]
    }
  ];

  var UI = {
    ko: {
      title: 'JUNO HAIR · 회원권 & 패스권',
      desc: 'JUNO HAIR 명동예술극장점 · 박사무엘 스타일리스트 — 프리미엄 회원권 & 토탈 케어 패스권',
      heroSub: '프리미엄 회원권 · 토탈 케어 패스권',
      menuLink: '전체 메뉴 보기',
      name: '박사무엘'
    },
    en: {
      title: 'JUNO HAIR · Membership & Pass',
      desc: 'Premium Membership & Total Care Pass — JUNO HAIR Myeongdong Theater, stylist Samuel Park',
      heroSub: 'Premium Membership · Total Care Pass',
      menuLink: 'View Full Menu',
      name: 'Samuel Park (박사무엘)'
    },
    zh: {
      title: 'JUNO HAIR · 会员与护理通卡',
      desc: '尊享会员 & 全效护理通卡 — JUNO HAIR 明洞艺术剧场店 造型师 Samuel Park',
      heroSub: '尊享会员 · 全效护理通卡',
      menuLink: '查看完整菜单',
      name: 'Samuel Park (박사무엘)'
    },
    ja: {
      title: 'JUNO HAIR · 会員権・トータルケアパス',
      desc: 'プレミアム会員権 & トータルケアパス — JUNO HAIR 明洞芸術劇場店 スタイリスト Samuel Park',
      heroSub: 'プレミアム会員権 · トータルケアパス',
      menuLink: 'メニューをすべて見る',
      name: 'Samuel Park (박사무엘)'
    }
  };

  var lang = 'ko';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Wrap discount percentages in a champagne-gold span. */
  var PCT = /(\d+(?:\.\d+)?%)/;
  function rich(node, text) {
    text.split(PCT).forEach(function (part, i) {
      if (!part) return;
      if (i % 2 === 1) node.appendChild(el('span', 'n', part));
      else node.appendChild(document.createTextNode(part));
    });
    return node;
  }

  function build() {
    var host = document.getElementById('cards');
    host.innerHTML = '';

    CARDS.forEach(function (c) {
      var card = el('article', 'card');
      card.setAttribute('data-card', c.id);
      card.setAttribute('aria-labelledby', 'card-title-' + c.id);

      var head = el('header', 'card-head');
      head.appendChild(el('p', 'card-no', c.no));
      var h2 = el('h2', 'card-title', c.title);
      h2.id = 'card-title-' + c.id;
      head.appendChild(h2);

      var sub = el('p', 'card-sub');
      if (lang !== 'ko' && c.name[lang]) {
        sub.appendChild(el('span', 'sub-tr', c.name[lang]));
        sub.appendChild(el('span', 'sub-sep', '·'));
        sub.appendChild(el('span', 'sub-ko', c.ko));
      } else {
        sub.textContent = c.ko;
      }
      head.appendChild(sub);
      card.appendChild(head);

      var well = el('div', 'well');
      var tiers = el('ul', 'tiers');
      c.tiers.forEach(function (t) {
        var li = el('li', 'tier');

        var cond = el('p', 'tier-cond');
        rich(cond, t[lang][0]);
        if (lang !== 'ko') cond.appendChild(el('span', 'ko-sub', t.ko[0]));
        li.appendChild(cond);

        li.appendChild(el('span', 'tier-rule'));

        var ben = el('p', 'tier-benefit');
        rich(ben, t[lang][1]);
        if (lang !== 'ko') ben.appendChild(el('span', 'ko-sub', t.ko[1]));
        li.appendChild(ben);

        tiers.appendChild(li);
      });
      well.appendChild(tiers);
      well.appendChild(el('p', 'wm', 'juno hair'));
      card.appendChild(well);
      host.appendChild(card);
    });
  }

  function apply(code) {
    if (!UI[code]) code = 'ko';
    lang = code;
    var ui = UI[lang];

    document.documentElement.setAttribute('lang', lang);
    document.title = ui.title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', ui.desc);

    var sub = document.getElementById('hero-sub');
    if (sub) sub.textContent = ui.heroSub;

    var link = document.getElementById('foot-link');
    if (link) link.textContent = ui.menuLink;

    var bn = document.getElementById('brand-name');
    if (bn) bn.textContent = ui.name;
    var fn = document.getElementById('foot-name');
    if (fn) fn.textContent = ui.name;

    Array.prototype.forEach.call(document.querySelectorAll('.lang'), function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    build();
  }

  function init() {
    try {
      var saved = window.localStorage && window.localStorage.getItem('juno.lang');
      if (saved && UI[saved]) lang = saved;
    } catch (e) {}

    Array.prototype.forEach.call(document.querySelectorAll('.lang'), function (b) {
      b.addEventListener('click', function () {
        var code = b.getAttribute('data-lang');
        apply(code);
        try { if (window.localStorage) window.localStorage.setItem('juno.lang', code); } catch (e) {}
      });
    });

    apply(lang);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
