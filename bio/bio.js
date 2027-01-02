/* JUNO HAIR Myeongdong — 박사무엘 designer link page.
   Four languages, one WeChat QR dialog. No dependencies. */

(function () {
  "use strict";

  var T = {
    ko: {
      htmlLang: "ko",
      title: "박사무엘 디자이너 · JUNO HAIR 명동예술극장점",
      name: "박사무엘",
      role: "디자이너",
      latin: "JUNO HAIR · SAMUEL PARK",
      branch: "준오헤어 명동예술극장점",
      bookK: "NAVER BOOKING",
      bookT: "네이버 예약",
      bookS: "실시간 예약 · 바로 확인",
      globalK: "GLOBAL BOOKING",
      globalT: "Global Booking",
      globalS: "International Guests · 외국인 고객 영어 예약",
      guideK: "GUIDE · EN / JA / 繁中",
      guideT: "헤드스파 · 복구 클리닉 가이드",
      guideS: "외국인 고객용 안내 · English / 日本語 / 繁體中文",
      menuK: "SALON MENU",
      menuT: "살롱 메뉴 · 가격표",
      menuS: "4개 국어 · 시술 가격 안내",
      instaT: "인스타그램",
      tiktokT: "틱톡",
      youtubeT: "유튜브",
      wechatT: "위챗",
      wechatS: "WeChat · QR로 친구 추가",
      whatsappT: "왓츠앱",
      kakaoT: "카카오톡",
      kakaoS: "KakaoTalk · ID 복사해서 추가",
      copy: "아이디 복사",
      copied: "복사됐어요",
      kakaoModalT: "카카오톡 아이디",
      kakaoModalD: "아래 아이디를 복사해 카카오톡에서 친구 추가하세요.",
      kakaoHint: "카카오톡 앱 → 친구 → 친구 추가에서 이 아이디를 검색하세요.",
      lineT: "라인",
      lineS: "LINE · QR 또는 ID로 친구 추가",
      lineModalT: "LINE으로 친구 추가",
      lineModalD: "QR 코드를 스캔하거나 LINE ID를 복사해 박사무엘 디자이너를 친구로 추가하세요.",
      lineAdd: "LINE에서 친구 추가",
      lineHint: "LINE 앱이 열리면 바로 친구로 추가할 수 있습니다.",
      lineQrAlt: "박사무엘 디자이너 LINE QR 코드",
      xhsT: "샤오홍슈",
      xhsS: "小红书 · ID 복사해서 검색",
      xhsModalT: "샤오홍슈 아이디",
      xhsModalD: "아래 아이디를 복사해 샤오홍슈 앱에서 검색하세요.",
      xhsHint: "샤오홍슈 앱 → 검색에서 이 아이디를 입력하세요.",
      staffT: "디자이너 포털",
      staffS: "STAFF ONLY",
      foot: "JUNO HAIR · 박사무엘",
      modalT: "위챗으로 친구 추가",
      modalD: "QR 코드를 스캔하면 위챗에서 박사무엘 디자이너를 친구로 추가할 수 있습니다.",
      save: "QR 이미지 저장",
      hint: "휴대폰에서는 이미지를 길게 눌러 저장할 수 있습니다.",
      close: "닫기",
      portraitAlt: "박사무엘 디자이너 프로필 사진",
      qrAlt: "박사무엘 디자이너 위챗 QR 코드",
      links: "링크"
    },
    en: {
      htmlLang: "en",
      title: "Samuel Park · Hair Designer · JUNO HAIR Myeongdong",
      name: "Samuel Park",
      role: "Hair Designer",
      latin: "JUNO HAIR · MYEONGDONG",
      branch: "Myeongdong Theater Branch, Seoul",
      bookK: "NAVER BOOKING",
      bookT: "Book an appointment",
      bookS: "Live availability · instant confirmation",
      globalK: "GLOBAL BOOKING",
      globalT: "Global Booking",
      globalS: "English-friendly official salon booking",
      guideK: "GUIDE · EN / JA / 繁中",
      guideT: "Head Spa & Repair Guide",
      guideS: "Myeongdong head spa · hair repair · Korean perms",
      menuK: "SALON MENU",
      menuT: "Salon Menu & Prices",
      menuS: "Hair clinic · scalp care · head spa",
      instaT: "Instagram",
      tiktokT: "TikTok",
      youtubeT: "YouTube",
      wechatT: "WeChat",
      wechatS: "Add me with a QR code",
      whatsappT: "WhatsApp",
      kakaoT: "KakaoTalk",
      kakaoS: "KakaoTalk · Copy my ID to add me",
      copy: "Copy ID",
      copied: "Copied",
      kakaoModalT: "KakaoTalk ID",
      kakaoModalD: "Copy the ID below and add me on KakaoTalk.",
      kakaoHint: "In KakaoTalk, go to Friends → Add friend and search this ID.",
      lineT: "LINE",
      lineS: "LINE · Add me by QR or ID",
      lineModalT: "Add me on LINE",
      lineModalD: "Scan the QR code or copy the LINE ID to add Samuel Park as a friend.",
      lineAdd: "Open LINE to add friend",
      lineHint: "LINE opens on my profile — just tap Add friend.",
      lineQrAlt: "LINE QR code for Samuel Park",
      xhsT: "Xiaohongshu",
      xhsS: "RedNote · Copy my ID to find me",
      xhsModalT: "Xiaohongshu ID",
      xhsModalD: "Copy the ID below and search for me on Xiaohongshu (RedNote).",
      xhsHint: "Open Xiaohongshu → Search and paste this ID.",
      staffT: "Designer Portal",
      staffS: "STAFF ONLY",
      foot: "JUNO HAIR · SAMUEL PARK",
      modalT: "Add me on WeChat",
      modalD: "Scan the QR code to add Samuel Park as a friend on WeChat.",
      save: "Save QR image",
      hint: "On a phone, press and hold the image to save it.",
      close: "Close",
      portraitAlt: "Portrait of Samuel Park, hair designer",
      qrAlt: "WeChat QR code for Samuel Park",
      links: "Links"
    },
    zh: {
      htmlLang: "zh-Hans",
      title: "博萨缪尔 设计师 · JUNO HAIR 明洞艺术剧场店",
      name: "博萨缪尔",
      role: "发型设计师",
      latin: "JUNO HAIR · SAMUEL PARK",
      branch: "明洞艺术剧场店 · 首尔",
      bookK: "NAVER BOOKING",
      bookT: "Naver 预约",
      bookS: "实时档期 · 预约即刻确认",
      globalK: "GLOBAL BOOKING",
      globalT: "Global Booking",
      globalS: "国际预约（外宾专用）· 多语种官方预约",
      guideK: "GUIDE · EN / JA / 繁中",
      guideT: "头部水疗 · 修复护理指南",
      guideS: "明洞头皮护理 · 修复烫直 · 韩式烫发",
      menuK: "SALON MENU",
      menuT: "沙龙菜单 · 价格表",
      menuS: "头发护理 · 头皮护理 · 头部SPA",
      instaT: "Instagram",
      tiktokT: "TikTok",
      youtubeT: "YouTube",
      wechatT: "微信",
      wechatS: "扫码添加好友",
      whatsappT: "WhatsApp",
      kakaoT: "KakaoTalk",
      kakaoS: "KakaoTalk · 复制 ID 添加好友",
      copy: "复制 ID",
      copied: "已复制",
      kakaoModalT: "KakaoTalk ID",
      kakaoModalD: "复制下方 ID，在 KakaoTalk 中添加好友。",
      kakaoHint: "在 KakaoTalk 中依次进入「好友 → 添加好友」，搜索此 ID。",
      lineT: "LINE",
      lineS: "LINE · 扫码或复制 ID 添加好友",
      lineModalT: "添加 LINE 好友",
      lineModalD: "扫描二维码或复制 LINE ID，即可添加博萨缪尔设计师为好友。",
      lineAdd: "打开 LINE 添加好友",
      lineHint: "打开 LINE 后即可直接添加为好友。",
      lineQrAlt: "博萨缪尔设计师的 LINE 二维码",
      xhsT: "小红书",
      xhsS: "小红书 · 复制 ID 搜索",
      xhsModalT: "小红书号",
      xhsModalD: "复制下方 ID，在小红书中搜索即可找到我。",
      xhsHint: "打开小红书 → 搜索，粘贴此 ID。",
      staffT: "设计师专区",
      staffS: "STAFF ONLY",
      foot: "JUNO HAIR · 博萨缪尔",
      modalT: "添加微信好友",
      modalD: "扫描二维码，即可在微信中添加博萨缪尔设计师为好友。",
      save: "保存二维码",
      hint: "在手机上长按图片即可保存。",
      close: "关闭",
      portraitAlt: "博萨缪尔设计师的个人照片",
      qrAlt: "博萨缪尔设计师的微信二维码",
      links: "链接"
    },
    ja: {
      htmlLang: "ja",
      title: "サミュエル・パク デザイナー · JUNO HAIR 明洞芸術劇場店",
      name: "サミュエル・パク",
      role: "ヘアデザイナー",
      latin: "JUNO HAIR · SAMUEL PARK",
      branch: "明洞芸術劇場店 · ソウル",
      bookK: "NAVER BOOKING",
      bookT: "Naver 予約",
      bookS: "リアルタイム空席 · 予約確定",
      globalK: "GLOBAL BOOKING",
      globalT: "Global Booking",
      globalS: "海外ゲスト予約 · 多言語公式予約",
      guideK: "GUIDE · EN / JA / 繁中",
      guideT: "ヘッドスパ・リペアガイド",
      guideS: "明洞のヘッドスパ · 縮毛矯正 · 韓国式パーマ",
      menuK: "SALON MENU",
      menuT: "サロンメニュー・価格表",
      menuS: "ヘアケア・スカルプケア・ヘッドスパ",
      instaT: "Instagram",
      tiktokT: "TikTok",
      youtubeT: "YouTube",
      wechatT: "WeChat",
      wechatS: "QRコードで友だち追加",
      whatsappT: "WhatsApp",
      kakaoT: "KakaoTalk",
      kakaoS: "KakaoTalk · IDをコピーして追加",
      copy: "IDをコピー",
      copied: "コピーしました",
      kakaoModalT: "KakaoTalk ID",
      kakaoModalD: "下のIDをコピーして、KakaoTalkで友だち追加してください。",
      kakaoHint: "KakaoTalkアプリ → 友だち → 友だち追加 でこのIDを検索してください。",
      lineT: "LINE",
      lineS: "LINE · QRまたはIDで友だち追加",
      lineModalT: "LINEで友だち追加",
      lineModalD: "QRコードを読み取るか、LINE IDをコピーして友だち追加できます。",
      lineAdd: "LINEで友だち追加",
      lineHint: "LINEアプリが開いたら、そのまま友だち追加できます。",
      lineQrAlt: "サミュエル・パク デザイナーのLINE QRコード",
      xhsT: "小紅書",
      xhsS: "小紅書 · IDをコピーして検索",
      xhsModalT: "小紅書 ID",
      xhsModalD: "下のIDをコピーして、小紅書（RED）で検索してください。",
      xhsHint: "小紅書アプリ → 検索 でこのIDを入力してください。",
      staffT: "デザイナーポータル",
      staffS: "STAFF ONLY",
      foot: "JUNO HAIR · SAMUEL PARK",
      modalT: "WeChatで友だち追加",
      modalD: "QRコードを読み取ると、WeChatでデザイナーを友だち追加できます。",
      save: "QR画像を保存",
      hint: "スマートフォンでは画像を長押しして保存できます。",
      close: "閉じる",
      portraitAlt: "サミュエル・パク デザイナーの写真",
      qrAlt: "サミュエル・パク デザイナーのWeChat QRコード",
      links: "リンク"
    }
  };

  var LANGS = ["ko", "en", "zh", "ja"];
  var STORE_KEY = "juno-bio-lang";
  var current = "ko";

  var langButtons = Array.prototype.slice.call(document.querySelectorAll(".lang"));
  var html = document.documentElement;

  function pickInitial() {
    var saved = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
    if (saved && T[saved]) return saved;

    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "ko"];

    for (var i = 0; i < list.length; i++) {
      var l = String(list[i]).toLowerCase();
      if (l.indexOf("ko") === 0) return "ko";
      if (l.indexOf("zh") === 0) return "zh";
      if (l.indexOf("ja") === 0) return "ja";
      if (l.indexOf("en") === 0) return "en";
    }
    return "ko";
  }

  function apply(lang, remember) {
    var d = T[lang] || T.ko;
    current = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (d[key]) el.textContent = d[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (d[key]) el.setAttribute("aria-label", d[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (d[key]) el.setAttribute("alt", d[key]);
    });

    var nav = document.querySelector(".links");
    if (nav && d.links) nav.setAttribute("aria-label", d.links);

    html.lang = d.htmlLang;
    document.title = d.title;

    langButtons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    if (remember) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    }
  }

  langButtons.forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      if (LANGS.indexOf(lang) === -1) return;
      apply(lang, true);
    });
  });

  apply(pickInitial(), false);

  /* ---------------- WeChat / KakaoTalk dialogs ---------------- */

  var modals = Array.prototype.slice.call(document.querySelectorAll(".modal"));
  var opener = {};

  function openModal(id, trigger) {
    var m = document.getElementById(id);
    if (!m) return;
    opener[id] = trigger || document.activeElement;
    m.hidden = false;
    document.body.classList.add("is-locked");
    var first = m.querySelector(".modal__save, .modal__copy");
    if (first) first.focus({ preventScroll: true });
  }

  function closeModal(m) {
    if (!m || m.hidden) return;
    m.hidden = true;
    document.body.classList.remove("is-locked");
    var op = opener[m.id];
    if (op && typeof op.focus === "function") op.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-modal-open]").forEach(function (b) {
    b.addEventListener("click", function () {
      openModal(b.getAttribute("data-modal-open"), b);
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach(function (b) {
    b.addEventListener("click", function () { closeModal(b.closest(".modal")); });
  });

  document.addEventListener("keydown", function (e) {
    var m = modals.filter(function (x) { return !x.hidden; })[0];
    if (!m) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal(m);
      return;
    }
    if (e.key !== "Tab") return;

    var focusable = m.querySelectorAll("a[href], button:not([disabled])");
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (!m.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ---------------- one-tap copy (KakaoTalk ID) ---------------- */

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (b) {
    var label = b.querySelector("[data-copy-label]");
    var timer = null;
    b.addEventListener("click", function () {
      var value = b.getAttribute("data-copy");
      function done(ok) {
        if (!label) return;
        label.textContent = ok ? T[current].copied : value;
        b.classList.toggle("is-done", !!ok);
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          var d = T[current] || T.ko;
          label.textContent = d.copy || "";
          b.classList.remove("is-done");
        }, 1900);
      }
      copyText(value).then(function () { done(true); }, function () {
        /* fallback for older browsers: select the ID text */
        var id = document.getElementById("kakao-id");
        if (id) {
          var r = document.createRange();
          r.selectNodeContents(id);
          var s = window.getSelection();
          s.removeAllRanges();
          s.addRange(r);
        }
        done(false);
      });
    });
  });
})();
