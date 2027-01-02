/* JUNO HAIR Myeongdong — customer-facing menu page.
   Read-only: price list, hair clinic, scalp care and head spa.
   Copy comes from ../data.js (window.JUNO_I18N, four languages) for names,
   steps and prices, and from care.js (window.JUNO_CARE) for the consultation
   layer: who each care is for, how it works, the products used and why each
   step is there. data.js is never written here, so the statement app is safe.

   Layout: each care is a photo card (image, name, price). Tapping a card opens
   a full-screen detail sheet with the consultation copy, the in-salon line,
   the steps, and the TRIA MILIA home-care products that keep the result at
   home (../triamilia/). Foreign languages keep the Korean line underneath. */
(function (global) {
  'use strict';

  var D = global.JUNO_I18N || {};
  var C = global.JUNO_CARE || {};
  var ASSET_V = '?v=20261204i';
  var TM_HREF = '../triamilia/#products';

  /* Section tabs + hero index, per language (short navigational labels). */
  var NAV = {
    ko: ['가격', '헤어 클리닉', '두피 케어', '헤드 스파'],
    en: ['Price', 'Hair Clinic', 'Scalp Care', 'Head Spa'],
    zh: ['价格', '头发护理', '头皮护理', '头部水疗'],
    ja: ['料金', 'ヘアクリニック', '頭皮ケア', 'ヘッドスパ']
  };

  /* Hair clinic visuals, in the order of the clinic entries in data.js.
     products: in-salon product cuts, same order as the care.js product lists. */
  var CLINIC_META = [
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

  /* The three clinic names as the menu presents them (data.js keeps its own). */
  var CLINIC_NAMES = ['BUNYADI', 'Shiseido', 'RE-BUILD'];

  /* Signature lines, in the order of the care.js product lists. */
  var SCALP_IMGS = ['hayashi-shampoo', 'hayashi-conditioner', 'hayashi-plus', 'hayashi-ample'];
  var SPA_IMGS = ['spa-shampoo', 'spa-scrub', 'spa-serum', 'spa-tonic', 'spa-oil'];

  /* Prices that the price list states for the two rituals (2026-12-08). */
  var SCALP_PRICE = 150000;
  var SPA_PRICE = 200000;

  /* Treatment tiers, in the order the plate runs them. The plate lists the four
     tiers under 트리트먼트, and the three clinic cards keep the tier price that
     belongs to each of them (BUNYADI · Shiseido · RE-BUILD). */
  var CLINIC_PRICES = [150000, 200000, 300000];
  var TREATMENT_TIERS = [
    { p: 150000, n: { ko: '베이직', en: 'Basic', zh: '基础', ja: 'ベーシック' } },
    { p: 200000, n: { ko: '시세이도', en: 'Shiseido', zh: '资生堂', ja: '資生堂' } },
    { p: 300000, n: { ko: '복구케어', en: 'Repair Care', zh: '修复护理', ja: 'リペアケア' } },
    { p: 300000, n: { ko: '리빌드', en: 'Re-build', zh: 'Re-build', ja: 'リビルド' } }
  ];

  /* 복구매직 appears in data.js's price list; the menu board also says, under the
     row, what the treatment does for the hair. The full consultation — how the
     keratin bonds, who it is for, the four steps, and how long the result lasts —
     opens from that row as its own sheet, built from data.js menu.magic.

     The clinic section also carries it as its third card (복구케어, between
     Shiseido and RE-BUILD), so a client reading the clinic menu meets it there
     too. The card says the same thing in one line; the sheet behind it is the
     one built above. */
  var MAGIC_CARD = {
    ko: {
      name: '복구케어', sub: '저분자 케라틴 열접합 · 무연화제 복구매직', badge: '최대 3개월 유지'
    },
    en: {
      name: 'Repair Care', sub: 'Low-molecular keratin heat-bond · no relaxer',
      badge: 'Lasts up to 3 months',
      ko: { name: '복구케어', sub: '저분자 케라틴 열접합 · 무연화제 복구매직', badge: '최대 3개월 유지' }
    },
    zh: {
      name: '修复护理', sub: '低分子角蛋白热键合 · 无软化剂修复拉直',
      badge: '最长维持3个月',
      ko: { name: '복구케어', sub: '저분자 케라틴 열접합 · 무연화제 복구매직', badge: '최대 3개월 유지' }
    },
    ja: {
      name: 'リペアケア', sub: '低分子ケラチン熱結合 · 軟化剤なしのリペア縮毛矯正',
      badge: '最長3か月間持続',
      ko: { name: '복구케어', sub: '저분자 케라틴 열접합 · 무연화제 복구매직', badge: '최대 3개월 유지' }
    }
  };

  /* The type plate on the 복구케어 card — Latin, decorative, the same in every
     language; the translated copy sits under it in the card body. */
  var MP = {
    k: 'REPAIR MAGIC',
    a: 'Repair',
    b: 'MAGIC',
    f: 'NO RELAXER · HEAT SEALED',
    kicker: 'REPAIR CARE'
  };

  /* Care names, taglines and one-line "who it is for" for the two rituals.
     The clinic side takes its copy from data.js / care.js. */
  var SCALP_META = {
    name: { ko: '하야시 두피케어', en: 'Hayashi Scalp Care', zh: 'Hayashi 头皮护理', ja: 'ハヤシ スカルプケア' },
    sub: {
      ko: '히노키티올 12단계 두피 리추얼', en: 'Hinokithiol 12-step scalp ritual',
      zh: '桧木醇 12 步骤头皮护理', ja: 'ヒノキチオール 12ステップ スカルプケア'
    },
    forWho: {
      ko: '두피가 기름지거나 각질·가려움이 잦은 분, 모발이 가늘어 뿌리 볼륨이 없다고 느끼는 분.',
      en: 'Oily, flaky or itchy scalp, or thinner hair that feels flat at the roots.',
      zh: '头皮易出油、角质与瘙痒频繁，或因发丝变细而感觉发根扁塌的人群。',
      ja: '頭皮のベタつき・フケ・かゆみが気になる方、細毛で根元のボリュームが足りない方。'
    }
  };

  var SPA_META = {
    name: { ko: '줄기세포 아로마 헤드스파', en: 'Stem Cell Aroma Head Spa', zh: '干细胞香氛头部水疗', ja: 'ステムセル アロマ ヘッドスパ' },
    sub: {
      ko: '17단계 두피 디톡스 & 릴랙제이션', en: '17-step scalp detox & relaxation',
      zh: '17 步骤头皮排毒与放松', ja: '17ステップ 頭皮デトックス＆リラクゼーション'
    },
    forWho: {
      ko: '스트레스와 긴장이 많고 두피 열감·건조가 함께 있는 분, 샴푸만으로는 두피 컨디션이 회복되지 않는 분.',
      en: 'Stress and tension with scalp heat or dryness; scalp that no longer settles with shampoo alone.',
      zh: '压力大、易紧张，同时头皮燥热或干燥，仅靠洗发水难以恢复状态的人群。',
      ja: 'ストレスや緊張が多く、頭皮のほてり・乾燥を感じる方。シャンプーだけでは頭皮の調子が戻らない方。'
    }
  };

  /* Page + sheet labels (the consultation labels themselves live in care.js). */
  var UI = {
    ko: {
      tap: '사진이나 카드를 누르면 시술 원리와 단계별 안내를 확인할 수 있습니다.',
      detail: '상세 보기',
      priceLabel: 'PRICE',
      durLabel: '소요 시간',
      priceNote: '모발 길이 · 상태에 따라 달라질 수 있으며, 시술 전 상담에서 정확한 최종 금액을 안내해 드립니다.',
      priceFrom: '모발 길이 · 상태에 따라 상이',
      careFor: '추천 대상',
      principle: '시술 원리',
      stepsLabel: '단계별 안내',
      typesLabel: '추천 두피 타입',
      inSalon: 'IN-SALON LINE',
      homeKicker: '선택 사항 · TRIA MILIA HOME CARE',
      homeTitle: '유지력을 높이고 싶을 때 참고하는 홈케어',
      homeLead: '시술 효과를 집에서도 이어 가고 싶은 분께 참고용으로 안내해 드리는 트리아밀리아 홈케어입니다. 구매는 필수가 아닌 선택 사항이며, 제품을 누르면 전체 가이드로 이동합니다.',
      homeLink: '트리아밀리아 홈케어 가이드 보기',
      close: '닫기',
      guide: '가이드 보기',
      sheetLink: '시술내역서'
    },
    en: {
      tap: 'Tap a photo or card to see how the treatment works and what each step does.',
      detail: 'View details',
      priceLabel: 'PRICE',
      durLabel: 'Duration',
      priceNote: 'May vary with hair length and condition. We confirm your exact total before the service begins.',
      priceFrom: 'Varies with length and condition',
      careFor: 'Recommended for',
      principle: 'How it works',
      stepsLabel: 'Step by step',
      typesLabel: 'Recommended scalp types',
      inSalon: 'IN-SALON LINE',
      homeKicker: 'OPTIONAL · TRIA MILIA HOME CARE',
      homeTitle: 'Home care to keep the result longer — your choice',
      homeLead: 'TRIA MILIA home care is shared for reference only, for anyone who wants to keep the salon result going at home. Purchase is entirely optional — tap a product to open the full guide.',
      homeLink: 'Open the TRIA MILIA home-care guide',
      close: 'Close',
      guide: 'View guide',
      sheetLink: 'Statement'
    },
    zh: {
      tap: '点击照片或卡片，即可查看护理原理与各步骤说明。',
      detail: '查看详情',
      priceLabel: 'PRICE',
      durLabel: '所需时间',
      priceNote: '可能因发长与发质而异。施术前会为您确认准确总价。',
      priceFrom: '因发长与发质而异',
      careFor: '适用人群',
      principle: '护理原理',
      stepsLabel: '步骤说明',
      typesLabel: '推荐头皮类型',
      inSalon: 'IN-SALON LINE',
      homeKicker: '可选 · TRIA MILIA 居家护理',
      homeTitle: '想延长效果时参考的居家护理',
      homeLead: '这里提供的 TRIA MILIA 居家护理仅供参考，适合希望在家延续护理效果的客人。购买完全出于自愿，点击产品即可查看完整指南。',
      homeLink: '查看 TRIA MILIA 居家护理指南',
      close: '关闭',
      guide: '查看指南',
      sheetLink: '服务明细单'
    },
    ja: {
      tap: '写真やカードをタップすると、施術の原理とステップのご案内が開きます。',
      detail: '詳細を見る',
      priceLabel: 'PRICE',
      durLabel: '所要時間',
      priceNote: '髪の長さ・状態により異なる場合があります。施術前に正確な合計金額をご案内いたします。',
      priceFrom: '髪の長さ・状態により異なります',
      careFor: 'おすすめの方',
      principle: '施術の原理',
      stepsLabel: 'ステップのご案内',
      typesLabel: 'おすすめの頭皮タイプ',
      inSalon: 'IN-SALON LINE',
      homeKicker: '任意 · TRIA MILIA ホームケア',
      homeTitle: '持ちを長くしたいときの参考ホームケア',
      homeLead: 'サロンの効果をご自宅でも続けたい方向けの参考情報として、TRIA MILIA のホームケアをご案内しています。ご購入は任意です。製品をタップするとガイドが開きます。',
      homeLink: 'TRIA MILIA ホームケアガイドを見る',
      close: '閉じる',
      guide: 'ガイドを見る',
      sheetLink: '施術明細書'
    }
  };

  /* Official pricing assurance — a plaque right above the price plate, four
     languages. Every non-Korean mode keeps the Korean sentence underneath, as
     on the rest of the page. */
  var TRUST = {
    ko: {
      kicker: 'JUNO HAIR · OFFICIAL PRICE',
      title: '준오헤어는 전 지점 공식 정가(오피셜 가격)로 운영됩니다.',
      lead: '불필요한 추가 시술 권유 없이, 상담 시 정확한 최종 금액을 먼저 안내해 드립니다.',
      points: ['전 지점 동일 공식 정가', '시술 전 최종 금액 확인', '불필요한 추가 권유 없음']
    },
    en: {
      kicker: 'JUNO HAIR · OFFICIAL PRICE',
      title: 'All JUNO HAIR branches operate with official standardized pricing.',
      lead: 'No unnecessary upselling. We always confirm your exact total before the service begins.',
      koTitle: '준오헤어는 전 지점 공식 정가(오피셜 가격)로 운영됩니다.',
      koLead: '불필요한 추가 시술 권유 없이, 상담 시 정확한 최종 금액을 먼저 안내해 드립니다.',
      points: [
        ['Official prices at every branch', '전 지점 동일 공식 정가'],
        ['Exact total confirmed before the service', '시술 전 최종 금액 확인'],
        ['No unnecessary upselling', '불필요한 추가 권유 없음']
      ]
    },
    zh: {
      kicker: 'JUNO HAIR · OFFICIAL PRICE',
      title: 'JUNO HAIR 所有门店均实行官方统一明码标价。',
      lead: '绝无多余推销，所有费用均在施术前为您确认准确总价。',
      koTitle: '준오헤어는 전 지점 공식 정가(오피셜 가격)로 운영됩니다.',
      koLead: '불필요한 추가 시술 권유 없이, 상담 시 정확한 최종 금액을 먼저 안내해 드립니다.',
      points: [
        ['全门店统一官方标价', '전 지점 동일 공식 정가'],
        ['施术前确认准确总价', '시술 전 최종 금액 확인'],
        ['绝无多余推销', '불필요한 추가 권유 없음']
      ]
    },
    ja: {
      kicker: 'JUNO HAIR · OFFICIAL PRICE',
      title: 'JUNO HAIRは全店舗、公式の統一料金で運営しております。',
      lead: '不要な追加提案はいたしません。施術前に正確な合計金額をご案内いたします。',
      koTitle: '준오헤어는 전 지점 공식 정가(오피셜 가격)로 운영됩니다.',
      koLead: '불필요한 추가 시술 권유 없이, 상담 시 정확한 최종 금액을 먼저 안내해 드립니다.',
      points: [
        ['全店舗共通の公式料金', '전 지점 동일 공식 정가'],
        ['施術前に合計金額を確認', '시술 전 최종 금액 확인'],
        ['不要な追加提案なし', '불필요한 추가 권유 없음']
      ]
    }
  };

  /* The line under the price table. It restates the official-price principle
     in the menu's own words; data.js keeps its original for the statement app. */
  var PRICE_NOTE = {
    ko: '표기된 금액은 준오헤어 공식 정가입니다. 모발 길이·상태에 따라 달라지는 경우에도 시술 전 상담에서 정확한 최종 금액을 먼저 안내해 드립니다.',
    en: 'All prices shown are official JUNO HAIR standardized prices. Where hair length or condition affects the price, we confirm your exact total before the service begins.',
    zh: '以上均为 JUNO HAIR 官方统一标价。如因发长、发质有所不同，也会在施术前先行确认准确总价。',
    ja: '表示の料金は JUNO HAIR 公式の統一料金です。髪の長さ・状態により異なる場合も、施術前に正確な合計金額を先にご案内いたします。'
  };

  /* TRIA MILIA cuts, prices and names — matched to triamilia/triamilia-data.js. */
  var TM = {
    rosea_habitu: { img: 'idx_8.jpg', price: 32000, from: true, n: { ko: '로제아 하비투 샴푸', en: 'Rosea Habitu Shampoo', zh: 'Rosea Habitu 染后固色洗发水', ja: 'ロゼアハビトゥ シャンプー' } },
    mollis_mare_2: { img: 'idx_38.png', price: 40000, from: true, n: { ko: '몰리스 마레 Ⅱ 딥 트리트먼트', en: 'Mollis Mare II Deep Treatment', zh: 'Mollis Mare II 深层受损发膜', ja: 'モリスマーレ II ディープトリートメント' } },
    mitis_2: { img: 'idx_50.png', price: 69000, n: { ko: '미티스 Ⅱ 딥 헤어 오일', en: 'Mitis II Deep Hair Oil', zh: 'Mitis II 深层修护精油', ja: 'ミティス II ディープヘアオイル' } },
    nubes_alba: { img: 'idx_18.jpg', price: 32000, from: true, n: { ko: '누베스 알바 샴푸', en: 'Nubes Alba Perm Care Shampoo', zh: 'Nubes Alba 烫后修护洗发水', ja: 'ヌベスアルバ シャンプー' } },
    mollis_mare: { img: 'idx_20.png', price: 35000, from: true, n: { ko: '몰리스 마레 트리트먼트', en: 'Mollis Mare Treatment', zh: 'Mollis Mare 高保湿发膜', ja: 'モリスマーレ トリートメント' } },
    crinis: { img: 'idx_37.jpg', price: 41000, n: { ko: '크리니스 리브온 트리트먼트', en: 'Crinis Leave-on Treatment', zh: 'Crinis 免洗润发乳', ja: 'クリニス リーブオントリートメント' } },
    anchorm: { img: 'idx_6.jpg', price: 32000, from: true, n: { ko: '앙코름 샴푸', en: 'Anchorm Root-Strengthening Shampoo', zh: 'Anchorm 强韧发根洗发水', ja: 'アンコルム シャンプー' } },
    mitis_1: { img: 'idx_11.jpg', price: 59000, n: { ko: '미티스 헤어 오일', en: 'Mitis Hair Oil', zh: 'Mitis 丝滑护发精油', ja: 'ミティス ヘアオイル' } },
    post_pluvia: { img: 'idx_15.jpg', price: 32000, from: true, n: { ko: '포스트 플루비아 샴푸', en: 'Post Pluvia Scalp Shampoo', zh: 'Post Pluvia 控油净爽洗发水', ja: 'ポストプルビア シャンプー' } },
    purus_terra: { img: 'idx_44.png', price: 45000, n: { ko: '푸루스 테라 쿨링 스캘프 팩', en: 'Purus Terra Cooling Scalp Pack', zh: 'Purus Terra 冰爽头皮护理膜', ja: 'プルステラ クーリングスカルプパック' } },
    caligo_2: { img: 'idx_32.png', price: 40000, n: { ko: '칼리고 Ⅱ 두피 에센스', en: 'Caligo II Cooling Scalp Essence', zh: 'Caligo II 冰感头皮精华', ja: 'カリゴ II クーリングエッセンス' } },
    vere_pluvia: { img: 'idx_16.jpg', price: 32000, from: true, n: { ko: '베레 플루비아 샴푸', en: 'Vere Pluvia Sensitive Shampoo', zh: 'Vere Pluvia 舒缓洗发水', ja: 'ベレプルビア シャンプー' } },
    campus_pack: { img: 'idx_39.png', price: 45000, n: { ko: '캄푸스 스캘프 팩', en: 'Campus Scalp Pack', zh: 'Campus 舒缓头皮护理膜', ja: 'カンプス スカルプパック' } },
    caligo_1: { img: 'idx_23.png', price: 40000, n: { ko: '칼리고 두피 에센스', en: 'Caligo Scalp Essence', zh: 'Caligo 头皮精华', ja: 'カリゴ スカルプエッセンス' } },
    shampoo_brush: { img: 'idx_36.jpg', price: 25000, n: { ko: '트리아밀리아 샴푸 브러쉬', en: 'TRIA MILIA Shampoo Brush', zh: 'TRIA MILIA 按摩洗发刷', ja: 'TRIA MILIA シャンプーブラシ' } }
  };

  /* Why each home-care product belongs with that care, in four languages. */
  var TM_PLAN = [
    [
      ['rosea_habitu', {
        ko: '베이직 케어로 정돈한 윤기와 색을 집에서 지켜주는 약산성 세정. 염색 모발의 퇴색을 늦춥니다.',
        en: 'A pH-balanced wash that keeps the shine and tone the basic care just set, and slows colour fade.',
        zh: '以弱酸性配方守住基础护理后的光泽与发色，延缓染后褪色。',
        ja: 'ベーシックケアで整えたツヤと色を、弱酸性の洗い上がりでご自宅でもキープします。'
      }],
      ['mollis_mare_2', {
        ko: '표면을 덮지 않고 모발 안쪽을 채워, 케어 후의 부드러운 결을 오래 유지합니다.',
        en: 'Refills the inside of the hair instead of coating it, so the soft finish lasts between visits.',
        zh: '不靠表面包覆，而是填补发丝内部，让护理后的柔顺质感更持久。',
        ja: '表面を覆わず内側から補修し、ケア後の柔らかな質感を長持ちさせます。'
      }],
      ['mitis_2', {
        ko: '드라이 전 한두 방울로 케어 직후의 엔젤링 광택을 매일 재현합니다.',
        en: 'A drop or two before drying brings back the salon angel-ring gloss every day.',
        zh: '吹风前一两滴，即可每天重现护理后的天使光环光泽。',
        ja: 'ドライ前に1〜2滴で、施術直後の天使の輪ツヤを毎日再現します。'
      }]
    ],
    [
      ['nubes_alba', {
        ko: '디톡스·리페어로 되살린 탄력을 일반 샴푸가 다시 빼앗지 않도록, 단백질 유출을 막는 펌·손상모 샴푸입니다.',
        en: 'Keeps the bounce that detox and repair restored; a protein-protecting wash that ordinary shampoo would strip away.',
        zh: '防止普通洗发水带走护理后的弹性，以蛋白修护配方守住烫染发质。',
        ja: 'デトックスとリペアで戻した弾力を、タンパク質流出を防ぐ洗い上がりで守ります。'
      }],
      ['mollis_mare', {
        ko: '미네랄과 수분을 채워, 무거워지지 않으면서 매끄러운 결을 이어 줍니다.',
        en: 'Mineral-rich moisture that keeps the smooth finish going without weighing hair down.',
        zh: '补充矿物质与水分，轻盈不扁塌地延续顺滑发质。',
        ja: 'ミネラルと潤いを補い、重くならずになめらかな質感を続けます。'
      }],
      ['crinis', {
        ko: '아침에 헹굴 시간이 없어도 젖은 머리에 바르고 말리면, 케어받은 듯한 결이 하루 종일 유지됩니다.',
        en: 'On rushed mornings, apply to damp hair and dry — a cared-for finish without rinsing.',
        zh: '忙碌早晨无需冲洗，湿发一抹吹干，即可维持护理般的顺滑。',
        ja: '忙しい朝も、濡れ髪に塗って乾かすだけでケア後の質感が続きます。'
      }]
    ],
    [
      ['anchorm', {
        ko: '리빌드가 채운 단백질을 지키도록, 모공을 막지 않는 무실리콘 세정으로 모근을 가볍게 합니다.',
        en: 'A silicone-free wash that keeps follicles clear, so the protein Re-build added can hold.',
        zh: '无硅油清洁不堵塞毛囊，守住 Re-build 补充的蛋白。',
        ja: '毛穴を塞がないノンシリコン洗浄で、リビルドが補ったタンパク質を守ります。'
      }],
      ['mollis_mare_2', {
        ko: '세라마이드·콜라겐·히알루론산으로 끊어진 결을 이어, 리빌드의 복원력을 집에서 이어 갑니다.',
        en: 'Ceramide, collagen and hyaluronic acid re-link broken bonds between salon visits.',
        zh: '以神经酰胺、胶原蛋白与玻尿酸接续断发结构，延续复原因子。',
        ja: 'セラミド・コラーゲン・ヒアルロン酸で切れた結合をつなぎ、復元力を継続します。'
      }],
      ['mitis_1', {
        ko: '가볍게 스며들어 모발을 실크처럼 정돈하고, 드라이 열로 단백질이 다시 손상되는 것을 막습니다.',
        en: 'Absorbs lightly to finish like silk and shields the new protein from blow-dry heat.',
        zh: '轻盈渗透使发丝如丝顺滑，并阻挡吹风热损伤。',
        ja: '軽やかに馴染んでシルクのような質感に整え、ドライヤーの熱からも守ります。'
      }]
    ],
    [
      ['post_pluvia', {
        ko: '히노키티올 케어로 비운 두피에 다시 피지가 차지 않도록, 과잉 유분만 씻어내는 딥 클렌징 샴푸입니다.',
        en: 'Deep-cleans only the excess oil, so the scalp Hayashi cleared does not clog again.',
        zh: '只洗去多余油脂，避免刚清理过的头皮再次堆积油垢。',
        ja: '余分な皮脂だけを落とし、ケアで空にした頭皮を清潔に保ちます。'
      }],
      ['purus_terra', {
        ko: '주 2회 화산암 팩으로 두피 열감과 피지를 흡착해, 12단계 케어의 상쾌함을 이어 갑니다.',
        en: 'Twice a week, volcanic clay draws out heat and sebum to keep the fresh feeling going.',
        zh: '每周两次以火山岩泥膜吸附燥热与油脂，延续护理的清爽感。',
        ja: '週2回の火山岩パックが熱感と皮脂を吸着し、ケアの爽快感を保ちます。'
      }],
      ['caligo_2', {
        ko: '샴푸 후 즉각 쿨링으로 두피 온도를 낮춰, 두피 트러블과 냄새를 예방합니다.',
        en: 'Instant post-wash cooling lowers scalp temperature to head off odor and breakouts.',
        zh: '洗后瞬时降温，预防头皮异味与痘痘。',
        ja: '洗髪後の即効クーリングで頭皮温度を下げ、ニオイやトラブルを防ぎます。'
      }]
    ],
    [
      ['vere_pluvia', {
        ko: '아로마 스파로 진정된 두피가 다시 건조해지지 않도록, 저자극 수분 장벽 샴푸로 매일을 지킵니다.',
        en: 'A low-irritation barrier wash keeps the scalp the aroma spa soothed from drying out again.',
        zh: '低刺激补水屏障洗发水，守护香氛水疗后的舒缓状态。',
        ja: '低刺激の水分バリアシャンプーで、スパ後の鎮静状態を毎日守ります。'
      }],
      ['campus_pack', {
        ko: '주 2~3회 순한 각질 정돈으로, 스파에서 정리한 두피 각질이 다시 쌓이지 않게 합니다.',
        en: 'A gentle two to three times a week flake care keeps the scalp clear between spa visits.',
        zh: '每周2~3次温和去角质，避免头皮角质再次堆积。',
        ja: '週2〜3回のやさしい角質ケアで、スパ後の清潔な頭皮を保ちます。'
      }],
      ['caligo_1', {
        ko: '세럼과 토닉으로 채운 수분과 탄력을, 매일 두피 에센스로 이어 갑니다.',
        en: 'A daily essence carries on the moisture and elasticity the serum and tonic delivered.',
        zh: '每天用头皮精华延续水疗补充的水分与弹力。',
        ja: 'セラムとトニックで満たした潤いと弾力を、毎日のエッセンスで継続します。'
      }],
      ['shampoo_brush', {
        ko: '두피를 손톱 대신 부드러운 돌기로 씻어, 17단계 스파의 세정감을 집에서 재현합니다.',
        en: 'Soft bristles wash the scalp the way the spa did, without nails, and with richer lather.',
        zh: '以柔软刷齿代替指甲清洗头皮，在家重现水疗级清洁。',
        ja: '爪の代わりに柔らかな突起で洗い、スパの洗浄感を自宅で再現します。'
      }]
    ],
    /* 복구매직: the keratin bond wants a mild, low-irritation wash, and something
       that fills the inside of the hair rather than coating it. */
    [
      ['vere_pluvia', {
        ko: '시술 직후 예민해진 두피와 모발을 저자극·약산성으로 씻어, 열로 접합한 결이 일찍 풀리지 않게 지킵니다.',
        en: 'A mildly acidic, low-irritation wash for the scalp and hair right after the service, so the heat-bonded finish does not loosen early.',
        zh: '施术后以弱酸性低刺激配方清洁敏感的头皮与发丝，避免热键合的质感过早松散。',
        ja: '施術直後の敏感な頭皮と髪を弱酸性・低刺激で洗い、熱結合した質感が早く緩まないように守ります。'
      }],
      ['mollis_mare_2', {
        ko: '표면을 덮는 대신 모발 안쪽을 채워, 케라틴이 채운 결을 홈케어에서도 이어 줍니다.',
        en: 'Refills the inside of the hair instead of coating it, so the keratin-filled finish carries on at home.',
        zh: '不靠表面包覆而是填补发丝内部，让居家护理延续角蛋白填满的质感。',
        ja: '表面を覆わず内側を満たし、ケラチンで満たした質感をホームケアでも継続します。'
      }],
      ['mitis_1', {
        ko: '매일 드라이 열로부터 접합된 결을 보호하고, 시술 직후의 엔젤링 윤기를 가볍게 재현합니다.',
        en: 'Shields the bonded finish from daily blow-dry heat and brings back the angel-ring gloss, lightly.',
        zh: '抵御每日吹风热度，轻盈重现施术后的天使光环光泽。',
        ja: '毎日のドライヤー熱から結合した質感を守り、施術直後の天使の輪ツヤを軽やかに再現します。'
      }]
    ]
  ];

  var lang = 'ko';
  try {
    var saved = global.localStorage && global.localStorage.getItem('juno.lang');
    if (saved && D[saved]) lang = saved;
  } catch (e) {}

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, className, textContent) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (textContent != null) node.textContent = textContent;
    return node;
  }

  function pad(n) { return ('0' + n).slice(-2); }

  /* A translated line, with the Korean line underneath for every other language. */
  function pairText(tag, cls, v, ko, inline) {
    var node = el(tag, cls, v || '');
    if (lang !== 'ko' && ko && ko !== v) node.appendChild(el('span', inline ? 'ko-in' : 'ko-sub', ko));
    return node;
  }

  function text(sel, value, koValue, cls) {
    var node = $(sel);
    if (!node || value == null) return;
    node.textContent = '';
    node.appendChild(document.createTextNode(value));
    if (lang !== 'ko' && koValue && koValue !== value) node.appendChild(el('span', cls || 'ko-blk', koValue));
  }

  function splitStep(step) {
    var s = String(step == null ? '' : step);
    var m = /\s+[–—-]\s+/.exec(s);
    if (!m) return { name: s, desc: '' };
    return { name: s.slice(0, m.index), desc: s.slice(m.index + m[0].length) };
  }

  function money(n, from) {
    var s = n.toLocaleString('en-US');
    if (lang === 'en') return (from ? 'from ' : '') + 'KRW ' + s;
    if (lang === 'zh') return s + '韩元' + (from ? '起' : '');
    if (lang === 'ja') return s + 'ウォン' + (from ? '〜' : '');
    return s + '원' + (from ? '부터' : '');
  }

  function langText(o) { return (o && (o[lang] || o.ko)) || ''; }

  /* The plate is data.js's price list, with two changes the salon made for the
     menu board: the single treatment row opens into its four tiers, and the
     head-spa row carries the ritual price. The rows are built here so the
     shared statement app keeps reading data.js as it is. */
  function priceRows(items, koItems, M) {
    var rows = [];
    var koMagic = ((D.ko || {}).menu || {}).magic || {};
    var tierAt = -1;
    (koItems || []).forEach(function (it, idx) {
      if (it && it.n === '트리트먼트') tierAt = idx;
    });
    (items || []).forEach(function (it, idx) {
      var koIt = (koItems || [])[idx] || {};
      var isTreatment = idx === (tierAt < 0 ? 6 : tierAt);

      if (isTreatment) {
        rows.push({ name: it.n, ko: koIt.n, head: true });
        TREATMENT_TIERS.forEach(function (t) {
          rows.push({ name: t.n[lang] || t.n.ko, ko: t.n.ko, amount: money(t.p, false), tier: true });
        });
        return;
      }

      var row = {
        name: it.n,
        ko: koIt.n,
        amount: koIt.n === '헤드 스파' ? money(SPA_PRICE, false) : it.p
      };
      if (koIt.n === '복구매직' && M && M.magic) {
        row.magic = true;
        row.desc = { v: M.magic.summary || '', ko: koMagic.summary || '' };
      }
      rows.push(row);
    });
    return rows;
  }

  /* "남성 펌 (커트·다운펌 포함)" — the parenthetical says what the price already
     includes. Pull it out as its own chip under the name so the included scope
     reads at a glance (and does not break mid-parenthesis on a phone). */
  function splitIncluded(name) {
    var s = String(name == null ? '' : name);
    var m = /^(.*?)\s*[(\uFF08]([^()\uFF08\uFF09]+)[)\uFF09]\s*$/.exec(s);
    if (!m || !m[1].trim()) return { main: s, incl: '' };
    return { main: m[1].trim(), incl: m[2].trim() };
  }

  function renderTrust() {
    var t = TRUST[lang] || TRUST.ko;
    var ko = TRUST.ko;
    var kicker = $('#m-trust-kicker');
    if (kicker) kicker.textContent = t.kicker;
    text('#m-trust-title', t.title, t.koTitle || ko.title, 'ko-blk');
    text('#m-trust-lead', t.lead, t.koLead || ko.lead, 'ko-blk');
    var ul = $('#m-trust-points');
    if (!ul) return;
    ul.textContent = '';
    (t.points || []).forEach(function (p) {
      var v = Array.isArray(p) ? p[0] : p;
      var k = Array.isArray(p) ? p[1] : '';
      var li = el('li');
      li.appendChild(document.createTextNode(v));
      if (lang !== 'ko' && k && k !== v) li.appendChild(el('span', 'ko-in', k));
      ul.appendChild(li);
    });
  }

  function renderPrices(M, Mko) {
    var ul = $('#m-prices');
    if (!ul) return;
    ul.textContent = '';
    priceRows((M || {}).items, (Mko || {}).items, M).forEach(function (row) {
      var li = el('li', 'price-row' + (row.head ? ' price-row--head' : '') + (row.tier ? ' price-row--tier' : ''));
      var parts = splitIncluded(row.name);
      var line = el('div', 'price-line');
      line.appendChild(el('span', 'price-name', parts.main));
      if (!row.head) {
        var dots = el('span', 'dotline');
        dots.setAttribute('aria-hidden', 'true');
        line.appendChild(dots);
        line.appendChild(el('span', 'price-amount', row.amount));
      }
      li.appendChild(line);
      /* The included scope is its own chip under the line, so it gets the full
         row width on a phone instead of being squeezed beside the price. */
      if (parts.incl) li.appendChild(el('span', 'price-incl', parts.incl));
      if (lang !== 'ko' && row.ko && row.ko !== row.name) li.appendChild(el('span', 'ko-sub', row.ko));
      if (row.desc) li.appendChild(pairText('span', 'price-desc', row.desc.v, row.desc.ko, false));
      if (row.magic) {
        var mg = (M || {}).magic || {};
        var mgKo = ((D.ko || {}).menu || {}).magic || {};
        var open = el('button', 'magic-open');
        open.type = 'button';
        open.setAttribute('aria-haspopup', 'dialog');
        open.appendChild(el('span', 'magic-open__ico', 'ⓘ'));
        open.appendChild(pairText('span', 'magic-open__t', mg.link || '', mgKo.link || '', true));
        if (mg.cta) open.appendChild(el('span', 'magic-open__go', mg.cta));
        open.addEventListener('click', openMagicSheet);
        li.appendChild(open);
      }
      ul.appendChild(li);
    });
  }

  /* ---------------- care model ---------------- */

  /* The one-line copy the 복구케어 card carries, in the current language, with
     the Korean line kept underneath for the foreign modes (as everywhere else). */
  function magicCardCopy() {
    var t = MAGIC_CARD[lang] || MAGIC_CARD.ko;
    var ko = t.ko || MAGIC_CARD.ko;
    return {
      name: { v: t.name, ko: ko.name },
      sub: { v: t.sub, ko: ko.sub },
      badge: { v: t.badge, ko: ko.badge }
    };
  }

  function buildCares(bag, bagKo, care, careKo) {
    var list = [];
    var M = bag.menu || {};
    var Mko = bagKo.menu || {};

    (M.clinic || []).forEach(function (item, i) {
      var meta = CLINIC_META[i] || {};
      var extra = (care.clinic || [])[i] || {};
      var extraKo = (careKo.clinic || [])[i] || {};
      var itemKo = (Mko.clinic || [])[i] || {};
      var products = (extra.products || []).map(function (p, k) {
        var pk = (extraKo.products || [])[k] || {};
        var cut = (meta.products || [])[k];
        return {
          img: cut ? 'assets/products/' + cut + '.png' + ASSET_V : '',
          name: { v: p.n || '', ko: pk.n || '' },
          step: p.s || '',
          role: { v: p.role || '', ko: pk.role || '' }
        };
      });

      list.push({
        id: 'clinic-' + i,
        kicker: meta.kicker || '',
        img: meta.src || '', w: meta.w, h: meta.h,
        name: { v: CLINIC_NAMES[i] || item.n || '', ko: lang === 'ko' ? '' : (CLINIC_NAMES[i] || item.n || '') },
        sub: { v: item.t || '', ko: itemKo.t || '' },
        price: money(CLINIC_PRICES[i] != null ? CLINIC_PRICES[i] : 150000, false),
        priceNote: '',
        dur: '',
        desc: { v: item.d || '', ko: itemKo.d || '' },
        forWho: { v: extra.forWho || '', ko: extraKo.forWho || '' },
        principle: { v: extra.mechanism || '', ko: extraKo.mechanism || '' },
        types: [],
        products: products,
        steps: [],
        tm: TM_PLAN[i] || []
      });
    });

    [['scalp', SCALP_META, SCALP_IMGS, SCALP_PRICE, M.scalp, Mko.scalp],
     ['headSpa', SPA_META, SPA_IMGS, SPA_PRICE, M.headSpa, Mko.headSpa]].forEach(function (spec) {
      var key = spec[0], meta = spec[1], imgs = spec[2], price = spec[3];
      var steps = spec[4] || [], stepsKo = spec[5] || [];
      var data = care[key] || {};
      var dataKo = careKo[key] || {};
      var products = (data.products || []).map(function (p, k) {
        var pk = (dataKo.products || [])[k] || {};
        return {
          img: imgs[k] ? 'assets/products/' + imgs[k] + '.png' + ASSET_V : '',
          name: { v: p.n || '', ko: pk.n || '' },
          step: p.ing || '',
          role: { v: p.role || '', ko: pk.role || '' }
        };
      });
      var stepList = steps.map(function (s, k) {
        var parts = splitStep(s);
        var partsKo = splitStep(stepsKo[k] || '');
        return {
          n: pad(k + 1),
          name: { v: parts.name, ko: partsKo.name },
          desc: { v: parts.desc, ko: partsKo.desc },
          why: { v: (data.steps || [])[k] || '', ko: (dataKo.steps || [])[k] || '' }
        };
      });

      list.push({
        id: key === 'headSpa' ? 'headspa' : key,
        kicker: key === 'scalp' ? 'SCALP CARE' : 'HEAD SPA',
        img: key === 'scalp' ? 'assets/scalp.jpg' : 'assets/headspa.jpg',
        w: 1000, h: 1200,
        name: { v: langText(meta.name), ko: meta.name.ko },
        sub: { v: langText(meta.sub), ko: meta.sub.ko },
        price: money(price, false),
        priceNote: '',
        dur: '',
        desc: { v: data.principle || '', ko: dataKo.principle || '' },
        forWho: { v: langText(meta.forWho), ko: meta.forWho.ko },
        principle: { v: '', ko: '' },
        types: (data.types || []).map(function (t, k) { return { v: t, ko: (dataKo.types || [])[k] || '' }; }),
        products: products,
        steps: stepList,
        tm: key === 'scalp' ? TM_PLAN[3] : TM_PLAN[4]
      });    });

    /* 복구매직 has no photo card of its own — it opens from its price row — but it
       shares the same sheet: principle, who it is for, the four steps, how long it
       lasts, and the home care that keeps the bond. */
    var MG = M.magic;
    if (MG) {
      var MGko = Mko.magic || {};
      var magicPrice = '';
      (M.items || []).forEach(function (it, i) {
        if (((Mko.items || [])[i] || {}).n === '복구매직') magicPrice = it.p;
      });
      var cardCopy = magicCardCopy();
      list.push({
        id: 'magic',
        media: 'type',
        kicker: MG.kicker || 'REPAIR MAGIC',
        img: '', w: 0, h: 0,
        card: cardCopy,
        name: { v: MG.name || '', ko: lang === 'ko' ? '' : (MGko.name || '') },
        sub: { v: MG.sub || '', ko: MGko.sub || '' },
        price: magicPrice,
        priceNote: MG.note || '',
        priceNoteKo: MGko.note || '',
        dur: MG.dur || '',
        durKo: MGko.dur || '',
        desc: { v: MG.lead || '', ko: MGko.lead || '' },
        forWho: { v: '', ko: '' },
        forList: (MG.forWho || []).map(function (t, k) { return { v: t, ko: (MGko.forWho || [])[k] || '' }; }),
        forLabel: MG.forLabel || '',
        principle: { v: '', ko: '' },
        principleList: (MG.principle || []).map(function (t, k) { return { v: t, ko: (MGko.principle || [])[k] || '' }; }),
        principleLabel: MG.principleLabel || '',
        free: { v: MG.free || '', ko: MGko.free || '' },
        steps: (MG.steps || []).map(function (st, k) {
          var stKo = (MGko.steps || [])[k] || {};
          return { n: pad(k + 1), name: { v: st.t || '', ko: stKo.t || '' }, desc: { v: st.d || '', ko: stKo.d || '' }, why: { v: '', ko: '' } };
        }),
        stepsLabel: MG.stepsLabel || '',
        keep: {
          label: MG.keepLabel || '', koLabel: MGko.keepLabel || '',
          badge: MG.keepBadge || '', koBadge: MGko.keepBadge || '',
          list: (MG.keep || []).map(function (t, k) { return { v: t, ko: (MGko.keep || [])[k] || '' }; })
        },
        types: [],
        products: [],
        tm: TM_PLAN[5] || []
      });
    }

    return list;
  }

  /* ---------------- gallery ---------------- */

  function drawCard(c, index, num) {
    var isType = c.media === 'type';
    var wide = !!(c.steps.length && !isType);
    var card = el('button', 'care-card' + (wide ? ' care-card--wide' : '') + (isType ? ' care-card--type' : ''));
    card.type = 'button';
    card.setAttribute('data-care', c.id);
    card.setAttribute('aria-haspopup', 'dialog');

    var fig = el('figure', 'care-media' + (isType ? ' care-media--type' : ''));
    if (isType) {
      /* No salon photograph for this one: an espresso-and-champagne plate set in
         Cormorant, so it reads as a card, not as a missing image. */
      var plate = el('span', 'mp');
      plate.appendChild(el('span', 'mp-k', MP.k));
      plate.appendChild(el('span', 'mp-rule'));
      var mark = el('span', 'mp-mark');
      mark.appendChild(el('span', 'mp-1', MP.a));
      mark.appendChild(el('span', 'mp-2', MP.b));
      plate.appendChild(mark);
      plate.appendChild(el('span', 'mp-rule mp-rule--low'));
      plate.appendChild(el('span', 'mp-f', MP.f));
      fig.appendChild(plate);
    } else {
      var img = document.createElement('img');
      img.src = c.img + ASSET_V;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      if (c.w) { img.width = c.w; img.height = c.h; }
      fig.appendChild(img);
    }
    fig.appendChild(el('span', 'care-num', pad(num)));

    var body = el('div', 'care-body');
    body.appendChild(el('span', 'care-kicker', isType ? MP.kicker : (c.kicker || '')));

    var copy = c.card || c;
    body.appendChild(pairText('span', 'care-name', copy.name.v, copy.name.ko, false));
    body.appendChild(pairText('span', 'care-sub', copy.sub.v, copy.sub.ko, false));
    if (c.card && c.card.badge && c.card.badge.v) {
      body.appendChild(pairText('span', 'care-badge', c.card.badge.v, c.card.badge.ko, true));
    }

    var ui = UI[lang] || UI.ko;
    var priceRow = el('div', 'care-price-row');
    priceRow.appendChild(el('span', 'care-price', c.price));
    /* The card states the from-price only; lengths and durations are in the sheet. */
    if (c.priceNote && !isType) priceRow.appendChild(el('span', 'care-price-note', c.priceNote));
    body.appendChild(priceRow);

    body.appendChild(el('span', 'care-hint', ui.detail));

    card.appendChild(fig);
    card.appendChild(body);
    card.addEventListener('click', function () { openSheet(index); });
    return card;
  }

  function renderGallery(hostSel, cares, indices, start) {
    var host = $(hostSel);
    if (!host) return;
    host.textContent = '';
    var num = (start || 1) - 1;
    indices.forEach(function (i) {
      var c = cares[i];
      if (!c) return;
      num += 1;
      host.appendChild(drawCard(c, i, num));
    });
  }

  /* ---------------- detail sheet ---------------- */

  var cares = [];
  var openIndex = -1;
  var modal = null;
  var lastFocus = null;

  function buildModal() {
    modal = el('div', 'care-modal');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.hidden = true;

    var back = el('div', 'care-modal__back');
    back.addEventListener('click', closeSheet);
    modal.appendChild(back);

    var card = el('div', 'care-modal__card');
    card.id = 'care-modal-card';
    modal.appendChild(card);

    document.body.appendChild(modal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeSheet();
    });
  }

  function blockLabel(textValue) {
    return el('span', 'cm-label', textValue);
  }

  function textBlock(label, data) {
    var wrap = el('section', 'cm-block');
    if (label) wrap.appendChild(blockLabel(label));
    if (data && data.v) wrap.appendChild(pairText('p', 'cm-text', data.v, data.ko, false));
    return wrap;
  }

  /* A label with one bulleted line each — who the service is for. */
  function listBlock(label, items) {
    var wrap = el('section', 'cm-block');
    if (label) wrap.appendChild(blockLabel(label));
    var ul = el('ul', 'cm-list');
    (items || []).forEach(function (t) {
      ul.appendChild(pairText('li', '', t.v, t.ko, false));
    });
    wrap.appendChild(ul);
    return wrap;
  }

  /* A label with a paragraph per point, and an optional note chip under them. */
  function paragraphsBlock(label, paras, chip) {
    var wrap = el('section', 'cm-block');
    if (label) wrap.appendChild(blockLabel(label));
    (paras || []).forEach(function (t) {
      wrap.appendChild(pairText('p', 'cm-text', t.v, t.ko, false));
    });
    if (chip && chip.v) {
      var node = el('span', 'cm-free');
      node.appendChild(el('span', 'cm-free__dot'));
      node.appendChild(pairText('span', 'cm-free__t', chip.v, chip.ko, true));
      wrap.appendChild(node);
    }
    return wrap;
  }

  /* How long the result lasts, and how to keep it at home — set on the gold wash. */
  function keepBlock(keep) {
    var wrap = el('section', 'cm-keep');
    var head = el('div', 'cm-keep-head');
    if (keep.label) head.appendChild(blockLabel(keep.label));
    if (keep.badge) {
      var badge = el('span', 'cm-keep-badge', keep.badge);
      if (lang !== 'ko' && keep.koBadge && keep.koBadge !== keep.badge) badge.appendChild(el('span', 'ko-in', keep.koBadge));
      head.appendChild(badge);
    }
    wrap.appendChild(head);
    var ul = el('ul', 'cm-keep-list');
    (keep.list || []).forEach(function (t) { ul.appendChild(pairText('li', '', t.v, t.ko, false)); });
    wrap.appendChild(ul);
    return wrap;
  }

  function productsBlock(label, products) {
    var wrap = el('section', 'cm-block');
    wrap.appendChild(blockLabel(label));
    var ul = el('ul', 'clinic-lineup');
    products.forEach(function (p) {
      var li = el('li');
      var tile = el('span', 'tile');
      if (p.img) {
        var pImg = document.createElement('img');
        pImg.src = p.img;
        pImg.alt = '';
        pImg.loading = 'lazy';
        pImg.decoding = 'async';
        tile.appendChild(pImg);
      }
      tile.setAttribute('aria-hidden', 'true');
      var txt = el('span', 'tile-txt');
      var head = pairText('span', 'prod-name', p.name.v, p.name.ko, true);
      if (p.step) head.appendChild(el('span', 'prod-step', p.step));
      txt.appendChild(head);
      if (p.role && p.role.v) txt.appendChild(pairText('span', 'prod-role', p.role.v, p.role.ko, false));
      li.appendChild(tile);
      li.appendChild(txt);
      ul.appendChild(li);
    });
    wrap.appendChild(ul);
    return wrap;
  }

  function stepsBlock(label, steps) {
    var wrap = el('section', 'cm-block');
    wrap.appendChild(blockLabel(label));
    var ol = el('ol', 'steps cm-steps');
    steps.forEach(function (s) {
      var li = el('li', s.desc.v ? '' : 'solo');
      li.appendChild(el('span', 'n', s.n));
      var body = el('span');
      body.appendChild(pairText('span', 's-name', s.name.v, s.name.ko, true));
      if (s.desc.v) body.appendChild(pairText('span', 's-desc', s.desc.v, s.desc.ko, false));
      if (s.why.v) body.appendChild(pairText('span', 's-why', s.why.v, s.why.ko, false));
      li.appendChild(body);
      ol.appendChild(li);
    });
    wrap.appendChild(ol);
    return wrap;
  }

  function typesBlock(label, types) {
    var wrap = el('section', 'cm-block');
    wrap.appendChild(blockLabel(label));
    var ul = el('ul', 'tags');
    types.forEach(function (t) {
      ul.appendChild(pairText('li', '', t.v, t.ko, true));
    });
    wrap.appendChild(ul);
    return wrap;
  }

  function homeBlock(c) {
    var ui = UI[lang] || UI.ko;
    var wrap = el('section', 'cm-home');
    wrap.appendChild(el('span', 'cm-home-kicker', ui.homeKicker));
    wrap.appendChild(el('h3', 'cm-home-title', ui.homeTitle));
    wrap.appendChild(el('p', 'cm-home-lead', ui.homeLead));

    var grid = el('div', 'tm-grid');
    (c.tm || []).forEach(function (entry) {
      var p = TM[entry[0]];
      var why = entry[1];
      if (!p) return;
      var a = document.createElement('a');
      a.className = 'tm-card';
      a.href = TM_HREF;

      var fig = el('figure', 'tm-media');
      var img = document.createElement('img');
      img.src = '../triamilia/assets/' + p.img;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);

      var body = el('div', 'tm-body');
      var nm = el('span', 'tm-name', p.n[lang] || p.n.ko);
      if (lang !== 'ko') nm.appendChild(el('span', 'ko-sub', p.n.ko));
      body.appendChild(nm);
      body.appendChild(el('span', 'tm-price', money(p.price, p.from)));
      body.appendChild(pairText('p', 'tm-why', why[lang] || why.ko, why.ko, false));
      body.appendChild(el('span', 'tm-more', ui.guide));

      a.appendChild(fig);
      a.appendChild(body);
      grid.appendChild(a);
    });
    wrap.appendChild(grid);

    var link = el('a', 'cm-home-link', ui.homeLink);
    link.href = '../triamilia/';
    wrap.appendChild(link);
    return wrap;
  }

  function fillModal(c) {
    var ui = UI[lang] || UI.ko;
    var card = $('#care-modal-card', modal);
    card.textContent = '';

    var top = el('div', 'cm-top');
    top.appendChild(el('span', 'cm-brand', 'JUNO HAIR × ' + (lang === 'ko' ? '박사무엘' : 'Samuel Park')));
    var close = el('button', 'cm-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', ui.close);
    close.addEventListener('click', closeSheet);
    top.appendChild(close);
    card.appendChild(top);

    var hero = el('div', 'cm-hero' + (c.img ? '' : ' cm-hero--text'));
    if (c.img) {
      var himg = document.createElement('img');
      himg.src = c.img + ASSET_V;
      himg.alt = '';
      himg.decoding = 'async';
      hero.appendChild(himg);
    }
    var htxt = el('div', 'cm-hero-txt');
    htxt.appendChild(el('span', 'cm-kicker', c.kicker || ''));
    htxt.appendChild(pairText('h2', 'cm-title', c.name.v, c.name.ko, false));
    htxt.appendChild(pairText('p', 'cm-sub', c.sub.v, c.sub.ko, false));
    hero.appendChild(htxt);
    card.appendChild(hero);

    var meta = el('div', 'cm-meta');
    var pw = el('div', 'cm-meta-item');
    pw.appendChild(el('span', 'cm-price-lbl', ui.priceLabel));
    pw.appendChild(el('span', 'cm-price', c.price));
    meta.appendChild(pw);
    if (c.dur) {
      var dw = el('div', 'cm-meta-item');
      dw.appendChild(el('span', 'cm-price-lbl', ui.durLabel));
      var durEl = el('span', 'cm-dur', c.dur);
      if (lang !== 'ko' && c.durKo && c.durKo !== c.dur) durEl.appendChild(el('span', 'ko-in', c.durKo));
      dw.appendChild(durEl);
      meta.appendChild(dw);
    }
    var noteEl = el('p', 'cm-note');
    if (c.priceNote) {
      noteEl.textContent = c.priceNote;
      if (lang !== 'ko' && c.priceNoteKo && c.priceNoteKo !== c.priceNote) {
        noteEl.appendChild(el('span', 'ko-blk', c.priceNoteKo));
      }
    } else {
      noteEl.textContent = ui.priceNote;
      if (lang !== 'ko' && UI.ko && UI.ko.priceNote && UI.ko.priceNote !== ui.priceNote) {
        noteEl.appendChild(el('span', 'ko-blk', UI.ko.priceNote));
      }
    }
    meta.appendChild(noteEl);
    card.appendChild(meta);

    var body = el('div', 'cm-body');
    if (c.desc.v) body.appendChild(pairText('p', 'cm-lead', c.desc.v, c.desc.ko, false));

    var cols = el('div', 'cm-cols');
    if (c.forList && c.forList.length) cols.appendChild(listBlock(c.forLabel || ui.careFor, c.forList));
    else if (c.forWho.v) cols.appendChild(textBlock(ui.careFor, c.forWho));
    if (c.principleList && c.principleList.length) {
      cols.appendChild(paragraphsBlock(c.principleLabel || ui.principle, c.principleList, c.free));
    } else if (c.principle.v) {
      cols.appendChild(textBlock(ui.principle, c.principle));
    }
    if (cols.childNodes.length) body.appendChild(cols);

    if (c.types.length) body.appendChild(typesBlock(ui.typesLabel, c.types));
    if (c.products.length) body.appendChild(productsBlock(ui.inSalon, c.products));
    if (c.steps.length) body.appendChild(stepsBlock(c.stepsLabel || ui.stepsLabel, c.steps));
    if (c.keep && c.keep.list && c.keep.list.length) body.appendChild(keepBlock(c.keep));
    if (c.tm && c.tm.length) body.appendChild(homeBlock(c));

    card.appendChild(body);
  }

  function openMagicSheet() {
    var index = -1;
    cares.forEach(function (c, i) { if (c.id === 'magic') index = i; });
    if (index > -1) openSheet(index);
  }

  function openSheet(index) {
    var c = cares[index];
    if (!c) return;
    if (!modal) buildModal();
    openIndex = index;
    fillModal(c);
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    var card = $('#care-modal-card', modal);
    card.scrollTop = 0;
    var close = $('.cm-close', modal);
    if (close) close.focus();
  }

  function closeSheet() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    lastFocus = null;
    openIndex = -1;
  }

  /* ---------------- page chrome ---------------- */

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
    text('#m-note', PRICE_NOTE[lang] || PRICE_NOTE.ko, PRICE_NOTE.ko, 'ko-blk');
    renderTrust();
    text('#m-member', M.memberLine || '', Mko.memberLine, 'ko-blk');
    text('#m-clinic-kicker', M.clinicKicker || 'HAIR CLINIC');
    text('#m-clinic-title', M.clinicTitle || '', Mko.clinicTitle, 'ko-in');
    text('#m-clinic-lead', ui.clinicLead || '', careKo.ui && careKo.ui.clinicLead, 'ko-blk');
    text('#m-scalp-title', M.scalpTitle || '', Mko.scalpTitle, 'ko-in');
    text('#m-headspa-title', M.headSpaTitle || '', Mko.headSpaTitle, 'ko-in');

    var pageUi = UI[lang] || UI.ko;
    ['#m-clinic-hint', '#m-scalp-hint', '#m-headspa-hint'].forEach(function (sel) {
      var node = $(sel);
      if (node) node.textContent = pageUi.tap;
    });

    /* the quiet switch back to the detailed statement (../) */
    var sheetLabel = $('#m-to-sheet-label');
    if (sheetLabel) sheetLabel.textContent = pageUi.sheetLink || '시술내역서';

    /* The stylist's name reads in the client's script: 한글 for Korean,
       the roman form already used in the footer for everyone else. */
    var displayName = lang === 'ko' ? '박사무엘' : 'Samuel Park (박사무엘)';
    $$('.lockup .name, .foot-brand .name, .cover-sign .name').forEach(function (node) {
      node.textContent = displayName;
    });

    renderNav();
    renderContents();
    renderPrices(M, Mko);

    cares = buildCares(bag, bagKo, care, careKo);
    /* Hair clinic runs in treatment-tier order — 베이직 · 시세이도 · 복구케어 · 리빌드 —
       so the 복구케어 card (the magic sheet) sits third, before RE-BUILD. */
    renderGallery('#m-clinic', cares, [0, 1, 5, 2], 1);
    renderGallery('#m-scalp', cares, [3], 5);
    renderGallery('#m-headspa', cares, [4], 6);

    if (modal && !modal.hidden && openIndex > -1) {
      if (cares[openIndex]) fillModal(cares[openIndex]);
      else closeSheet();
    }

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
