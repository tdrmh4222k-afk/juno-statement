(function () {
  const D = window.TRIAMILIA_DATA;
  const state = {
    lang: "ko",
    length: "medium", // short | medium | long
    cat: "all",       // all | shampoo | scalp | treatment | styling | kit
    variantIdx: {},   // product.id -> selected variant index
    modalPid: null    // currently open product id in modal
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bi(objOrKo, maybeKo) {
    let main = objOrKo;
    let ko = maybeKo;
    if (objOrKo && typeof objOrKo === "object" && !Array.isArray(objOrKo)) {
      main = objOrKo[state.lang] || objOrKo.ko || "";
      ko = objOrKo.ko || "";
    }
    if (state.lang === "ko" || !ko || ko === main) {
      return esc(main);
    }
    return `${esc(main)}<span class="ko-sub">${esc(ko)}</span>`;
  }

  function fmtWon(n) {
    return Number(n).toLocaleString("ko-KR");
  }

  function calcDuration(variant, lenKey) {
    const u = D.ui[state.lang];
    const koU = D.ui.ko;
    if (variant.mode === "semi") {
      return {
        mainHtml: bi(u.lbl_semi, koU.lbl_semi),
        subHtml: ""
      };
    }
    if (variant.mode === "travel") {
      return {
        mainHtml: bi(u.lbl_travel, koU.lbl_travel),
        subHtml: ""
      };
    }
    const perDay = variant.daily[lenKey];
    const days = Math.round(variant.cap / perDay);
    const months = Math.max(0.5, Math.round((days / 30) * 10) / 10);
    const dayCost = Math.round(variant.price / days / 10) * 10;
    const monthCost = Math.round(variant.price / months / 100) * 100;

    const mainText = `${u.lbl_dur_prefix} ${months}${u.lbl_months}`;
    const mainKo = `${koU.lbl_dur_prefix} ${months}${koU.lbl_months}`;
    const subText = `${u.lbl_day_cost} ${fmtWon(dayCost)}${u.lbl_won} · ${u.lbl_month_cost} ${fmtWon(monthCost)}${u.lbl_won}`;
    const subKo = `${koU.lbl_day_cost} ${fmtWon(dayCost)}${koU.lbl_won} · ${koU.lbl_month_cost} ${fmtWon(monthCost)}${koU.lbl_won}`;

    return {
      months,
      days,
      dayCost,
      monthCost,
      mainHtml: bi(mainText, mainKo),
      subHtml: bi(subText, subKo)
    };
  }

  function renderHeaderAndCover() {
    const u = D.ui[state.lang];
    const koU = D.ui.ko;

    document.documentElement.lang = state.lang;
    document.querySelectorAll(".lang").forEach((b) => {
      b.classList.toggle("is-on", b.dataset.lang === state.lang);
    });

    document.getElementById("brand-designer").innerHTML = bi(u.brand_designer, koU.brand_designer);
    document.getElementById("cover-eyebrow").textContent = u.cover_eyebrow;
    document.getElementById("cover-title").innerHTML = bi(u.cover_title, koU.cover_title);
    document.getElementById("cover-sub").innerHTML = bi(u.cover_sub, koU.cover_sub);
    document.getElementById("cover-foot").textContent = u.cover_foot;

    // Tabs
    const tabLinks = document.querySelectorAll("#nav-tabs .tab");
    tabLinks.forEach((a, i) => {
      const t = u.tabs[i];
      const kt = koU.tabs[i];
      if (t) a.innerHTML = state.lang === "ko" ? esc(t.label) : `${esc(t.label)} <span style="opacity:.65;font-size:.85em">(${esc(kt.label)})</span>`;
    });

    // Cover TOC
    document.getElementById("cover-toc").innerHTML = u.tabs
      .map((t, i) => {
        const kt = koU.tabs[i];
        const num = String(i + 1).padStart(2, "0");
        return `<a class="toc-item" href="#${t.id}">
          <span class="toc-num">${num}</span>
          <span class="toc-name">${bi(t.label, kt.label)}</span>
        </a>`;
      })
      .join("");

    // Cover full-lineup color showcase (22 products arranged by lineup & color harmony)
    const toneMap = {
      post_pluvia: "tone-taupe",
      vere_pluvia: "tone-sage",
      anchorm: "tone-amber",
      nubes_alba: "tone-bronze",
      rosea_habitu: "tone-sand",
      campus_pack: "tone-cream",
      purus_terra: "tone-sand",
      caligo_1: "tone-cream",
      caligo_2: "tone-bronze",
      mollis_mare: "tone-cream",
      mollis_mare_2: "tone-taupe",
      crinis: "tone-sand",
      mitis_1: "tone-cream",
      mitis_2: "tone-taupe",
      resonare: "tone-cream",
      nebula: "tone-sand",
      ritus: "tone-amber",
      tenere_tempus: "tone-cream",
      aura_fixer: "tone-taupe",
      tenua_mascara: "tone-bronze",
      shampoo_brush: "tone-cream",
      travel_kit: "tone-taupe"
    };
    const showcaseEl = document.getElementById("cover-showcase");
    if (showcaseEl) {
      showcaseEl.innerHTML = D.products
        .map((p) => {
          const nm = p.name[state.lang] || p.name.ko;
          const tone = toneMap[p.id] || "tone-sand";
          return `<button type="button" class="sc-tile ${tone}" data-pid="${esc(p.id)}" title="${esc(nm)}">
            <img src="${esc(p.img)}" alt="${esc(nm)}" loading="eager">
            <span class="sc-label">${esc(p.latin || nm)}</span>
          </button>`;
        })
        .join("");
      showcaseEl.querySelectorAll(".sc-tile").forEach((btn) => {
        btn.addEventListener("click", () => openModal(btn.dataset.pid));
      });
    }
  }

  function renderWhy() {
    const u = D.ui[state.lang];
    const koU = D.ui.ko;
    document.getElementById("why-head").innerHTML = `
      <div class="sec-kicker">${esc(u.why_kicker)}</div>
      <h2 class="sec-title">${bi(u.why_title, koU.why_title)}</h2>
      <p class="sec-desc">${bi(u.why_desc, koU.why_desc)}</p>
    `;
    document.getElementById("why-grid").innerHTML = D.whyReasons
      .map((r) => `
        <article class="why-card">
          <div class="why-num">${esc(r.num)}</div>
          <h3 class="why-title">${bi(r.title)}</h3>
          <p class="why-body">${bi(r.body)}</p>
          <div class="why-point">${bi(r.point)}</div>
        </article>
      `)
      .join("");
  }

  function renderSimulatorAndValueTable() {
    const u = D.ui[state.lang];
    const koU = D.ui.ko;

    document.getElementById("value-head").innerHTML = `
      <div class="sec-kicker">${esc(u.value_kicker)}</div>
      <h2 class="sec-title">${bi(u.value_title, koU.value_title)}</h2>
      <p class="sec-desc">${bi(u.value_desc, koU.value_desc)}</p>
    `;

    const lenKeys = ["short", "medium", "long"];
    document.getElementById("sim-bar").innerHTML = `
      <div class="sim-label">${bi(u.sim_label, koU.sim_label)}</div>
      <div class="sim-btns">
        ${lenKeys
          .map((k) => {
            const active = state.length === k ? "is-on" : "";
            return `<button type="button" class="sim-btn ${active}" data-len="${k}">${bi(u.lengths[k], koU.lengths[k])}</button>`;
          })
          .join("")}
      </div>
    `;

    // Representative summary rows for value table
    const summaryRows = [
      {
        name: { ko: "샴푸 5종 (기본 250ml)", en: "Shampoo 5 Types (250ml)", zh: "洗发水 5款 (250ml)", ja: "シャンプー5種 (250ml)" },
        variant: { price: 32000, cap: 250, daily: { short: 4, medium: 5.5, long: 7.5 } },
        sizeTxt: "250ml · 32,000₩",
        tip: { ko: "입문·선물용 추천", en: "Great starter / gift size", zh: "入门试用·送礼推荐", ja: "お試し・ギフトに最適" }
      },
      {
        name: { ko: "샴푸 5종 (대용량 600g)", en: "Shampoo 5 Types (600g Salon)", zh: "洗发水 5款 (600g 大容量)", ja: "シャンプー5種 (600g 大容量)" },
        variant: { price: 65000, cap: 600, daily: { short: 4, medium: 5.5, long: 7.5 } },
        sizeTxt: "600g · 65,000₩",
        tip: { ko: "250ml 대비 g당 15% 절약 · 가장 추천", en: "15% cheaper per g · Best value", zh: "比250ml省15% · 最推荐", ja: "250ml比15%お得・一番人気" }
      },
      {
        name: { ko: "몰리스 마레 트리트먼트 (500ml)", en: "Mollis Mare Treatment (500ml)", zh: "Mollis Mare 发膜 (500ml)", ja: "モリスマーレ (500ml)" },
        variant: { price: 110000, cap: 500, daily: { short: 2.0, medium: 3.5, long: 5.5 } },
        sizeTxt: "500ml · 110,000₩",
        tip: { ko: "살롱 클리닉 1회 가격으로 수개월 케어", en: "Months of care for 1 salon clinic price", zh: "一次沙龙护理价享数月修护", ja: "サロン1回分の価格で数ヶ月ケア" }
      },
      {
        name: { ko: "미티스 헤어 오일 (100ml)", en: "Mitis Hair Oil (100ml)", zh: "Mitis 护发精油 (100ml)", ja: "ミティス ヘアオイル (100ml)" },
        variant: { price: 59000, cap: 100, daily: { short: 0.5, medium: 0.8, long: 1.1 } },
        sizeTxt: "100ml · 59,000₩",
        tip: { ko: "1~2방울 고농축 · 드라이 열 손상 차단", en: "1–2 drops/use · Heat shield", zh: "每次1~2滴 · 隔热防毛躁", ja: "1〜2滴でOK・熱ダメージ保護" }
      },
      {
        name: { ko: "칼리고 두피 에센스 (95ml)", en: "Caligo Scalp Essence (95ml)", zh: "Caligo 头皮精华 (95ml)", ja: "カリゴ 頭皮エッセンス (95ml)" },
        variant: { price: 40000, cap: 95, daily: { short: 1.3, medium: 1.4, long: 1.5 } },
        sizeTxt: "95ml · 40,000₩",
        tip: { ko: "하루 500원대 두피 노화·열감 예방", en: "~500 KRW/day scalp care", zh: "每天约500韩元预防头皮老化", ja: "1日約500ウォンで頭皮ケア" }
      },
      {
        name: { ko: "레조나레 컬 크림 (200ml)", en: "Resonare Curl Cream (200ml)", zh: "Resonare 护卷乳 (200ml)", ja: "レゾナーレ (200ml)" },
        variant: { price: 41000, cap: 200, daily: { short: 0.8, medium: 1.2, long: 1.6 } },
        sizeTxt: "200ml · 41,000₩",
        tip: { ko: "100ml 대비 34% 절약 · 압도적 가성비", en: "34% better value vs 100ml", zh: "比100ml单价省34% · 超划算", ja: "100ml比34%お得・高コスパ" }
      }
    ];

    const headersHtml = u.table_headers
      .map((h, i) => `<th>${bi(h, koU.table_headers[i])}</th>`)
      .join("");

    const rowsHtml = summaryRows
      .map((r) => {
        const d = calcDuration(r.variant, state.length);
        return `<tr>
          <td><strong>${bi(r.name)}</strong></td>
          <td>${esc(r.sizeTxt)}</td>
          <td><span class="val-badge">${d.months}${esc(u.lbl_months)}</span></td>
          <td>${esc(u.lbl_month_cost)} ${fmtWon(d.monthCost)}${esc(u.lbl_won)}</td>
          <td>${esc(u.lbl_day_cost)} ${fmtWon(d.dayCost)}${esc(u.lbl_won)} · ${bi(r.tip)}</td>
        </tr>`;
      })
      .join("");

    document.getElementById("value-summary").innerHTML = `
      <table class="val-table">
        <thead><tr>${headersHtml}</tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="val-note">${bi(u.table_note, koU.table_note)}</div>
    `;
  }

  function renderProducts() {
    const u = D.ui[state.lang];
    const koU = D.ui.ko;

    document.getElementById("products-head").innerHTML = `
      <div class="sec-kicker">${esc(u.products_kicker)}</div>
      <h2 class="sec-title">${bi(u.products_title, koU.products_title)}</h2>
      <p class="sec-desc">${bi(u.products_desc, koU.products_desc)}</p>
    `;

    const catKeys = ["all", "shampoo", "scalp", "treatment", "styling", "kit"];
    document.getElementById("cat-filter").innerHTML = catKeys
      .map((c) => {
        const on = state.cat === c ? "is-on" : "";
        return `<button type="button" class="cat-btn ${on}" data-cat="${c}">${bi(u.cats[c], koU.cats[c])}</button>`;
      })
      .join("");

    document.getElementById("length-hint").innerHTML = `
      <span><strong>${bi(u.length_hint, koU.length_hint)}</strong> ${bi(u.lengths[state.length], koU.lengths[state.length])}</span>
      <div class="sim-btns">
        ${["short", "medium", "long"]
          .map((k) => `<button type="button" class="size-btn ${state.length === k ? "is-on" : ""}" data-len="${k}">${esc(u.lengths[k])}</button>`)
          .join("")}
      </div>
    `;

    const list = D.products.filter((p) => state.cat === "all" || p.cat === state.cat);

    document.getElementById("prod-list").innerHTML = list
      .map((p) => {
        const vIdx = state.variantIdx[p.id] != null ? state.variantIdx[p.id] : (p.variants.length > 1 ? 1 : 0);
        const v = p.variants[vIdx] || p.variants[0];
        const imgSrc = v.img || p.img;
        const priceRange = p.variants.length > 1
          ? `${fmtWon(p.variants[0].price)} ~ ${fmtWon(p.variants[p.variants.length - 1].price)}원`
          : `${fmtWon(v.price)}원`;

        return `
          <article class="prod-card" data-open-pid="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name.ko)}">
            <div class="prod-media">
              <img src="${esc(imgSrc)}" alt="${esc(p.name.ko)}" loading="lazy">
              <span class="prod-eyebrow">${esc(p.latin)}</span>
            </div>
            <div class="prod-body">
              <h3 class="prod-name">${bi(p.name)}</h3>
              <div class="prod-price">${esc(priceRange)}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderModal() {
    const modal = document.getElementById("prod-modal");
    const dialog = document.getElementById("modal-dialog");
    if (!state.modalPid) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      return;
    }
    const p = D.products.find((x) => x.id === state.modalPid);
    if (!p) return;

    const u = D.ui[state.lang];
    const koU = D.ui.ko;
    const vIdx = state.variantIdx[p.id] != null ? state.variantIdx[p.id] : (p.variants.length > 1 ? 1 : 0);
    const v = p.variants[vIdx] || p.variants[0];
    const dur = calcDuration(v, state.length);
    const imgSrc = v.img || p.img;

    const sizeBtns =
      p.variants.length > 1
        ? `<div class="size-switch">
            ${p.variants
              .map((vr, idx) => `<button type="button" class="size-btn ${idx === vIdx ? "is-on" : ""}" data-pid="${p.id}" data-vidx="${idx}">${esc(vr.label)}</button>`)
              .join("")}
          </div>
          ${v.savePct ? `<div class="size-save">${bi(u.lbl_large_save.replace("{pct}", v.savePct), koU.lbl_large_save.replace("{pct}", v.savePct))}</div>` : ""}`
        : `<div class="size-switch"><span class="size-btn is-on" style="cursor:default">${esc(v.label)}</span></div>`;

    const kwList = (p.efficacy[state.lang] || p.efficacy.ko).split("·").map((s) => s.trim()).filter(Boolean);

    dialog.innerHTML = `
      <button type="button" class="modal-close" data-close="1" aria-label="Close">✕</button>
      <div class="modal-grid">
        <div>
          <div class="modal-img-wrap">
            <img src="${esc(imgSrc)}" alt="${esc(p.name.ko)}">
            ${p.badge ? `<span class="prod-badge">${esc(p.badge)}</span>` : ""}
          </div>
        </div>
        <div class="modal-info">
          <div class="prod-head">
            <div>
              <h3 class="prod-name" style="font-size:21px">${bi(p.name)}</h3>
              <div class="prod-latin">${esc(p.latin)}</div>
            </div>
            <div class="prod-price-box">
              <div class="prod-price" style="font-size:19px">${fmtWon(v.price)}원</div>
            </div>
          </div>

          <div class="sim-btns" style="gap:6px">
            ${["short", "medium", "long"]
              .map((k) => `<button type="button" class="size-btn ${state.length === k ? "is-on" : ""}" data-len="${k}">${esc(u.lengths[k])}</button>`)
              .join("")}
          </div>

          ${sizeBtns}

          <div class="duration-box">
            <div class="dur-main">${dur.mainHtml}</div>
            ${dur.subHtml ? `<div class="dur-sub">${dur.subHtml}</div>` : ""}
          </div>

          <p class="prod-tagline">${bi(p.tagline)}</p>

          <div class="kw-row">
            ${kwList.map((k) => `<span class="kw-chip">${esc(k)}</span>`).join("")}
          </div>

          <div class="prod-detail">
            <div class="detail-row">
              <strong>${bi(u.lbl_eff, koU.lbl_eff)}</strong>
              <p>${bi(p.efficacy)}</p>
            </div>
            <div class="detail-row">
              <strong>${bi(u.lbl_rec, koU.lbl_rec)}</strong>
              <p>${bi(p.recommended)}</p>
            </div>
            <div class="detail-row why-buy-box">
              <strong>${bi(u.lbl_why, koU.lbl_why)}</strong>
              <p>${bi(p.whyBuy)}</p>
            </div>
            <div class="detail-row">
              <strong>${bi(u.lbl_scent, koU.lbl_scent)}</strong>
              <p>${bi(p.scent)}</p>
            </div>
            <div class="detail-row">
              <strong>${bi(u.lbl_ing, koU.lbl_ing)}</strong>
              <p>${bi(p.ingredients)}</p>
            </div>
          </div>
        </div>
      </div>
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function renderRoutines() {
    const u = D.ui[state.lang];
    const koU = D.ui.ko;
    document.getElementById("routines-head").innerHTML = `
      <div class="sec-kicker">${esc(u.routines_kicker)}</div>
      <h2 class="sec-title">${bi(u.routines_title, koU.routines_title)}</h2>
      <p class="sec-desc">${bi(u.routines_desc, koU.routines_desc)}</p>
    `;

    document.getElementById("routine-grid").innerHTML = D.routines
      .map((rt) => {
        const items = rt.items[state.lang] || rt.items.ko;
        const koItems = rt.items.ko;
        return `
          <article class="routine-card">
            <div class="routine-tag">${esc(rt.tag)}</div>
            <h3 class="routine-title">${bi(rt.title)}</h3>
            <ul class="routine-items">
              ${items.map((it, idx) => `<li>${bi(it, koItems[idx])}</li>`).join("")}
            </ul>
            <div class="routine-reason">${bi(rt.reason)}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderFooter() {
    const u = D.ui[state.lang];
    const koU = D.ui.ko;
    document.getElementById("link-bio").innerHTML = bi(u.link_bio, koU.link_bio);
    document.getElementById("link-menu").innerHTML = bi(u.link_menu, koU.link_menu);
    document.getElementById("link-styles").innerHTML = bi(u.link_styles, koU.link_styles);
    document.getElementById("foot-note").innerHTML = bi(u.foot_note, koU.foot_note);
  }

  function renderAll() {
    renderHeaderAndCover();
    renderWhy();
    renderSimulatorAndValueTable();
    renderProducts();
    renderRoutines();
    renderFooter();
    renderModal();
  }

  // Event delegation
  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close]");
    if (closeBtn) {
      state.modalPid = null;
      renderModal();
      return;
    }
    const langBtn = e.target.closest(".lang");
    if (langBtn) {
      state.lang = langBtn.dataset.lang;
      renderAll();
      return;
    }
    const lenBtn = e.target.closest("[data-len]");
    if (lenBtn) {
      state.length = lenBtn.dataset.len;
      renderSimulatorAndValueTable();
      renderProducts();
      renderModal();
      return;
    }
    const catBtn = e.target.closest(".cat-btn");
    if (catBtn) {
      state.cat = catBtn.dataset.cat;
      renderProducts();
      return;
    }
    const vBtn = e.target.closest("[data-pid][data-vidx]");
    if (vBtn) {
      state.variantIdx[vBtn.dataset.pid] = Number(vBtn.dataset.vidx);
      renderProducts();
      renderModal();
      return;
    }
    const openCard = e.target.closest("[data-open-pid]");
    if (openCard) {
      state.modalPid = openCard.dataset.openPid;
      renderModal();
      return;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modalPid) {
      state.modalPid = null;
      renderModal();
    }
  });

  // Init from query ?lang=
  const params = new URLSearchParams(window.location.search);
  const qLang = params.get("lang");
  if (qLang && D.ui[qLang]) state.lang = qLang;

  renderAll();
})();
