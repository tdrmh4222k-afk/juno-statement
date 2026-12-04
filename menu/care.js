/* JUNO HAIR Myeongdong — consultation layer for the menu page.
   Four languages. Kept apart from ../data.js so the statement app (/)
   keeps its exact data contract; this file is read by menu.js only.
   Sources: the salon's own training pages the user sent (2026-12-04) —
   HAYASHI 4, SALON SOLUTIONS FOR HAIR (line-up + 9-step process),
   Re-Build ES/K/A/D/P, STEM CELL AROMA HEAD SPA 5.
   No package volumes (ml / g) anywhere, per the client's rule. */
window.JUNO_CARE = {
  "ko": {
    "ui": {
      "clinicLead": "세 가지 클리닉은 손상의 깊이와 목적이 다릅니다. 오늘 모발 상태를 함께 확인한 뒤, 가장 맞는 하나를 골라 안내합니다.",
      "recommend": "추천 대상",
      "mechanism": "시술 원리",
      "inSalon": "IN-SALON LINE",
      "signatureScalp": "SIGNATURE LINE · HAYASHI",
      "signatureSpa": "SIGNATURE LINE · STEM CELL AROMA",
      "diag": "01 · 고객 진단",
      "principleTag": "02 · 케어 원리",
      "typesTitle": "추천 두피 타입",
      "principleScalp": "왜 두피 케어인가",
      "principleSpa": "왜 헤드 스파인가",
      "ingredient": "주요 성분",
      "forLabel": "추천"
    },
    "clinic": [
      {
        "forWho": "클리닉이 처음인 분, 잦은 시술로 윤기와 부드러움이 떨어진 분, 큰 손상보다 매일의 결을 정돈하고 싶은 분.",
        "mechanism": "모발 표면의 결을 정돈하고 컨디셔닝 성분으로 큐티클 사이를 매끄럽게 메우는 기본 케어입니다. 빛이 고르게 반사되고 손에 닿는 감촉이 부드러워지며, 다음 시술을 받을 수 있는 건강한 바탕을 만듭니다.",
        "products": []
      },
      {
        "forWho": "펌·염색·탈색을 반복해 모발이 뻣뻣하고 거칠어진 분, 물에 닿으면 까칠해지거나 금속 성분이 쌓인 모발, 표면이 아니라 모발 안쪽까지 정돈하고 싶은 분.",
        "mechanism": "먼저 모발에 쌓인 불순물과 내부의 금속·칼슘 이온을 걷어내 비웁니다. 이어 손상된 단면을 메우고 질감을 균일하게 재배열한 뒤, 소수성 코팅으로 결과를 붙잡아 둡니다. 고민에 따라 디톡스·리페어·리포밍 세 프로그램을 조합해 진행합니다.",
        "products": [
          { "n": "Off-Clear", "s": "표면 필링", "role": "표면의 금속 성분과 과산화 지방질을 걷어내, 다음 성분이 스며들 바탕을 만듭니다." },
          { "n": "Up-Tex", "s": "질감 리포밍", "role": "활성 성분을 주입해 즉각적으로 부드러운 모발로 바꿉니다. 리포밍 코스에서는 Deep-Smooth와 1:1로 섞어 변형된 단면을 바로잡습니다." },
          { "n": "In-Fill", "s": "리페어 주입", "role": "모발 상태와 고민에 맞춰 손상 부위에 필요한 리페어 성분을 집중 주입합니다." }
        ]
      },
      {
        "forWho": "겉은 매끄러워 보이지만 모발이 가늘고 힘없이 축 처지는 분, 펌·염색 후 탄력이 사라진 분, 표면 코팅이 아니라 모발 안쪽부터 되살리고 싶은 분.",
        "mechanism": "모발은 케라틴 단백질과 수분, 지질막(CMC)으로 이루어집니다. 리빌드는 표면을 덮는 대신, 잔류 알칼리를 씻어내고(ES) → 케라틴으로 단백질을 채우고(K) → NMF·히알루론산으로 수분과 탄력을 되돌리고(A) → pH를 모발의 등전점에 맞추고(D) → CMC 지질막을 재생(P)하는 순서로, 모발이 스스로 건강을 유지하는 상태를 만듭니다.",
        "products": [
          { "n": "Re-Build ES", "s": "헤어 디톡신", "role": "잔류 알칼리와 실리콘, 단백질 응집물을 씻어내 다음 단계가 스며들 바탕을 만듭니다." },
          { "n": "Re-Build K", "s": "1단계 · 케라틴", "role": "고농축 케라틴 단백질로 모근부터 모발 끝까지 끊어진 결을 채웁니다." },
          { "n": "Re-Build A", "s": "2단계 · 수분", "role": "단백질과 NMF, 히알루론산으로 수분과 탄력을 함께 보충합니다." },
          { "n": "Re-Build D", "s": "2단계 · pH", "role": "pH를 모발의 등전점에 맞춰, 염색·펌 후에도 균일하고 차분한 모발로 정돈합니다." },
          { "n": "Re-Build P", "s": "3단계 · CMC", "role": "지질막(CMC)을 재생해 보호 피막을 형성하고, 컬과 윤기를 오래 붙잡아 둡니다." }
        ]
      }
    ],
    "scalp": {
      "principle": "두피는 머리카락이 자라는 토양입니다. 분석으로 현재 상태를 확인한 뒤, 쌓인 노폐물을 비우고 → 히노키티올 라인으로 세정·진정·영양을 채우고 → LED와 바이오웨이브로 흡수와 순환을 돕는 순서로 진행합니다. 모발만 다듬는 케어와 달리, 모근이 자라는 환경 자체를 정돈합니다.",
      "types": ["지성·비듬 두피", "각질·노폐물이 쌓인 두피", "민감·가려운 두피", "힘없이 가는 모발"],
      "products": [
        { "n": "히노키 샴푸", "ing": "히노키티올", "role": "피지와 노폐물을 씻어내고 비듬과 과다 유분을 관리합니다." },
        { "n": "히노키 컨디셔너", "ing": "히노키티올", "role": "두피에 수분을 공급하고 유수분 밸런스, 건조·가려움을 관리합니다." },
        { "n": "히노키 플러스", "ing": "편백나무 유래 성분 · 히노키티올", "role": "두피를 진정시키고 모공·모낭을 관리해 건강한 두피 환경을 만듭니다." },
        { "n": "HC+ 앰플", "ing": "알로에베라 · 은행나무 추출물", "role": "두피에 영양을 공급하고 모발이 자라는 환경을 관리합니다." }
      ],
      "steps": [
        "같은 두피도 유분·각질·홍조가 사람마다 다릅니다. 시작 전에 상태를 눈으로 확인해야 오늘의 세기와 제품을 정할 수 있습니다.",
        "굳은 각질과 피지는 마른 상태에서 억지로 벗기면 자극이 됩니다. 스팀으로 미리 풀어 두는 준비 단계입니다.",
        "묵은 피지와 스타일링 잔여물이 모공을 막으면 뒤에 바르는 영양이 흡수되지 않습니다. 먼저 비워야 채울 수 있습니다.",
        "피지와 비듬을 씻어내되 두피 자극은 최소로. 히노키티올이 세정 뒤에도 두피를 편안하게 잡아 줍니다.",
        "세정 직후가 두피가 가장 잘 흡수하는 순간입니다. 빛과 미세 진동으로 혈행을 올려 다음 단계의 흡수를 돕습니다.",
        "세정으로 비워진 두피에 수분과 유분의 균형을 되돌립니다. 케어 뒤에 당김이나 가려움이 생기지 않게 하는 단계입니다.",
        "두피 표면이 아니라 모근을 겨냥합니다. 미세한 자극으로 모발이 자라는 힘을 돕습니다.",
        "목과 어깨의 긴장은 두피로 가는 혈류를 줄입니다. 케어의 효과를 위해 먼저 풀어 주는 부분입니다.",
        "경혈을 눌러 순환을 높이고 두피의 긴장을 풉니다. 영양이 모근까지 닿도록 길을 여는 과정입니다.",
        "모공과 모낭을 정돈해 두피 환경을 건강하게 유지합니다. 자리에서 일어난 뒤에도 이어지는 마무리 영양입니다.",
        "두피에 열과 제품 부담을 적게 주는 가벼운 드라이로 마무리합니다. 케어의 결과를 유지하기 위한 최소한의 스타일링입니다.",
        "살롱 케어는 한 번으로 끝나지 않습니다. 오늘 확인한 두피 상태에 맞춰 집에서 쓸 제품과 주기를 안내합니다."
      ]
    },
    "headSpa": {
      "principle": "두피는 머리카락이 자라는 토양입니다. 아로마로 몸을 이완시키고, 세럼과 토닉으로 두피에 영양과 수분을 채운 뒤, 초음파와 마사지로 흡수와 순환을 돕습니다. 마지막에는 시작할 때와 같은 배율로 두피를 다시 확인해, 변화를 눈으로 보여 드립니다.",
      "types": ["건조·민감 두피", "열감·붉은 두피", "가늘고 힘없는 모발", "스트레스·긴장"],
      "products": [
        { "n": "샴푸", "ing": "약산성 세정 베이스", "role": "피지와 노폐물을 씻어내 두피 세정과 과다 유분을 관리합니다." },
        { "n": "두피 스크럽", "ing": "스피어민트 · 티트리", "role": "묵은 각질을 제거하고 노폐물을 딥클렌징해 두피를 가볍게 합니다." },
        { "n": "줄기세포 세럼", "ing": "식물 유래 줄기세포 성분", "role": "두피에 영양을 공급하고 모근 컨디션과 보습을 관리합니다." },
        { "n": "두피 토닉", "ing": "허브 추출물", "role": "두피를 진정시키고 쿨링과 유수분 밸런스를 관리합니다." },
        { "n": "아로마 오일", "ing": "에센셜 오일 블렌드", "role": "심신을 이완하고 긴장을 풀어 아로마 릴랙싱을 완성합니다." }
      ],
      "steps": [
        "17단계의 세기와 제품을 정하는 출발점입니다. 유분·각질·홍조를 확인해 오늘의 케어를 설계합니다.",
        "모공을 열어, 이어지는 오일과 세럼이 두피 안쪽으로 들어갈 통로를 만듭니다.",
        "두피를 들어 올려 탄력을 돕고, 각질과 노폐물을 1차로 풀어냅니다.",
        "향으로 호흡이 느려지면 긴장이 풀리고 두피로 가는 혈류도 안정됩니다. 케어 전체의 이완을 여는 단계입니다.",
        "식물 유래 줄기세포 성분으로 두피에 영양과 수분을 먼저 채워, 모근이 일할 수 있는 상태를 만듭니다.",
        "굳은 목·어깨를 풀어 두피로 가는 혈류를 원활하게 합니다.",
        "세럼 위로 쌓인 피지와 각질, 노폐물을 씻어내 두피를 다시 깨끗하게 만듭니다.",
        "초음파로 경혈을 자극해 순환을 높이고, 세정 후 굳은 두피를 부드럽게 풉니다.",
        "따뜻한 물과 아로마로 두피의 열감을 내리고 이완을 더 깊게 합니다.",
        "흐르는 물과 편안한 소리로 두피를 씻어내며, 세정과 이완을 동시에 마무리합니다.",
        "두피 케어를 받는 동안 전신의 긴장을 풀어 두어, 두피의 이완이 몸 전체로 이어지게 합니다.",
        "두피의 탄력을 끌어올려 모발이 서는 힘과 모근의 지지력을 돕습니다.",
        "식물 유래 성분으로 예민해진 두피를 진정시키고 모근을 강화합니다.",
        "토닉의 성분이 더 깊이 스며들도록, 초음파로 한 번 더 밀어 넣습니다.",
        "시작할 때와 같은 배율로 두피를 다시 봅니다. 고객님이 변화를 직접 확인하는 단계입니다.",
        "두피에 부담을 주지 않는 가벼운 드라이로 마무리합니다. 케어의 효과를 그대로 남깁니다.",
        "오늘의 상태에 맞춰 집에서 이어갈 제품과 주기를 안내해, 효과를 오래 유지하도록 돕습니다."
      ]
    }
  },

  "en": {
    "ui": {
      "clinicLead": "The three clinics differ in how deep they work and what they are for. We look at your hair together first, then recommend the one that fits.",
      "recommend": "RECOMMENDED FOR",
      "mechanism": "CLINICAL MECHANISM",
      "inSalon": "IN-SALON LINE",
      "signatureScalp": "SIGNATURE LINE · HAYASHI",
      "signatureSpa": "SIGNATURE LINE · STEM CELL AROMA",
      "diag": "01 · CONSULTATION",
      "principleTag": "02 · PRINCIPLE",
      "typesTitle": "Scalp types we recommend this for",
      "principleScalp": "Why scalp care",
      "principleSpa": "Why head spa",
      "ingredient": "KEY INGREDIENT",
      "forLabel": "For"
    },
    "clinic": [
      {
        "forWho": "A first clinic, or hair that has lost its shine and softness to repeated treatments — for refining everyday texture rather than repairing heavy damage.",
        "mechanism": "A foundational care that reorders the surface of the hair and fills the cuticle with conditioning agents. Light reflects evenly, the hair feels soft to the touch, and it leaves a healthy base for the next service.",
        "products": []
      },
      {
        "forWho": "Hair left stiff and rough by repeated perms, colour and bleach; hair that turns coarse when wet or carries built-up metallic and calcium ions; anyone who wants the inside of the hair addressed, not only the surface.",
        "mechanism": "We begin by emptying the hair — lifting surface impurities and the metallic and calcium ions bound inside. The damaged surface is then refilled and its texture realigned, and a hydrophobic coating holds the result in place. Depending on your hair, the Detox, Repair and Reforming programs are combined.",
        "products": [
          { "n": "Off-Clear", "s": "Surface peeling", "role": "Lifts metallic elements and oxidised lipids from the surface, so the next step can actually reach the hair." },
          { "n": "Up-Tex", "s": "Texture reforming", "role": "Injects active agents for an immediate softer feel; on the Reforming course it is mixed 1:1 with Deep-Smooth to correct a deformed cross-section." },
          { "n": "In-Fill", "s": "Repair injection", "role": "Concentrates the repair ingredients your hair needs into the damaged areas, matched to its condition and concern." }
        ]
      },
      {
        "forWho": "Hair that looks smooth but feels thin and limp; hair that lost its bounce after a perm or colour; anyone who wants restoration from within rather than a surface coating.",
        "mechanism": "Hair is keratin protein, water and the lipid layer we call the CMC. Instead of coating the surface, Re-build flushes residual alkali (ES), refills protein with keratin (K), restores moisture and elasticity with NMF and hyaluronic acid (A), returns pH to the hair's isoelectric point (D) and regenerates the CMC lipid membrane (P) — leaving hair able to hold its own health.",
        "products": [
          { "n": "Re-Build ES", "s": "Hair detox", "role": "Washes out residual alkali, silicone and protein clumps so the steps that follow can penetrate." },
          { "n": "Re-Build K", "s": "Step 1 · keratin", "role": "High-concentration keratin protein fills the broken bonds from root to tip." },
          { "n": "Re-Build A", "s": "Step 2 · moisture", "role": "Protein, NMF and hyaluronic acid replenish moisture and elasticity together." },
          { "n": "Re-Build D", "s": "Step 2 · pH", "role": "Brings pH to the hair's isoelectric point, so colour and perm leave it even and settled." },
          { "n": "Re-Build P", "s": "Step 3 · CMC", "role": "Regenerates the CMC lipid membrane and forms a protective film that holds curl and shine." }
        ]
      }
    ],
    "scalp": {
      "principle": "We treat the scalp as the soil hair grows from. After assessing it, we clear what has built up, cleanse, soothe and nourish with the Hinoki-thiol line, then use LED and Bio-Wave to support absorption and circulation. Where hair-only care refines the strand, this settles the environment the follicle grows in.",
      "types": ["Oily scalp with dandruff", "Built-up flakes and residue", "Sensitive, itchy scalp", "Fine hair with little strength"],
      "products": [
        { "n": "Hinoki Shampoo", "ing": "Hinokitiol", "role": "Cleanses sebum and residue, managing dandruff and excess oil." },
        { "n": "Hinoki Conditioner", "ing": "Hinokitiol", "role": "Restores moisture to the scalp and balances oil and water, easing dryness and itch." },
        { "n": "Hinoki Plus", "ing": "Hinoki-derived extract · Hinokitiol", "role": "Soothes the scalp and cares for pores and follicles, keeping the environment healthy." },
        { "n": "HC+ Ampoule", "ing": "Aloe vera · Ginkgo extract", "role": "Feeds the scalp and supports the environment hair grows in." }
      ],
      "steps": [
        "No two scalps are the same. We look at oil, flaking and redness first, because that is what sets the strength of today's care and the products we use.",
        "Softened, never scraped. Steam loosens hardened flakes and sebum so cleansing stays gentle.",
        "Sebum and styling residue block the follicle, and nothing applied afterwards can get in. Clearing comes before feeding.",
        "Cleansing that lifts sebum and dandruff without stripping; hinokitiol keeps the scalp comfortable afterwards.",
        "The scalp absorbs best straight after cleansing. Light and micro-vibration lift circulation so the next step goes deeper.",
        "What cleansing takes out, conditioning puts back — moisture and oil in balance, so the scalp does not tighten or itch afterwards.",
        "Aimed at the follicle, not the surface: micro-stimulation supports the strength hair needs to grow.",
        "Tension in the neck and shoulders narrows blood flow to the scalp. We release it before the care continues.",
        "Acupressure raises circulation and eases scalp tension, opening the way for nutrients to reach the root.",
        "Settles pores and follicles so the scalp stays healthy long after you leave the chair.",
        "A light blow-dry keeps heat and product off the scalp, so the result holds without undoing the care.",
        "Salon care is not a one-off. We match home products and a routine to the scalp we saw today."
      ]
    },
    "headSpa": {
      "principle": "The scalp is the soil hair grows from. Aroma slows the breath and releases tension, serum and tonic give the scalp nutrients and moisture, and ultrasound and massage carry them in and lift circulation. We finish by looking at the scalp again at the same magnification, so you can see the change for yourself.",
      "types": ["Dry or sensitive scalp", "Heat or redness in the scalp", "Fine, limp hair", "Stress and tension"],
      "products": [
        { "n": "Shampoo", "ing": "Mild acidic base", "role": "Cleanses sebum and residue, managing scalp cleansing and excess oil." },
        { "n": "Scalp Scrub", "ing": "Spearmint · Tea tree", "role": "Lifts dead flakes and deep-cleanses residue so the scalp feels light again." },
        { "n": "Stem Cell Serum", "ing": "Plant-derived stem cell extract", "role": "Feeds the scalp with nutrients and hydrates, supporting the condition of the root." },
        { "n": "Scalp Tonic", "ing": "Herbal extracts", "role": "Soothes the scalp with a cooling finish and balances oil and water." },
        { "n": "Aroma Oil", "ing": "Essential oil blend", "role": "Releases tension and completes the aroma relaxation." }
      ],
      "steps": [
        "The starting point for all seventeen steps: oil, flaking and redness decide today's strength and products.",
        "Warm steam opens the pores, so the oils and serum that follow can reach the scalp.",
        "The brush lifts the scalp to support elasticity and loosens flakes and residue before cleansing.",
        "Aroma slows the breath and settles the body; the whole ritual is calmer from here.",
        "Plant stem-cell serum feeds and hydrates first, so the follicle has something to work with.",
        "Releasing the neck and shoulders keeps blood moving freely to the scalp.",
        "Detox shampoo lifts the sebum, flakes and residue that collected over the serum, leaving the scalp clean again.",
        "Ultrasound stimulates the acupoints and softens what tightened after cleansing.",
        "Warm water with aroma lowers heat in the scalp and deepens the relaxation.",
        "Flowing water and sound cleanse as they soothe — cleansing and unwinding in one step.",
        "A full-body massage chair keeps the body from tensing up again, so the calm carries through.",
        "Elasticity in the scalp supports the hair's ability to stand and the root's support.",
        "A botanical tonic calms a scalp that has just been worked on and strengthens the root.",
        "A second pass of ultrasound presses the tonic deeper into the scalp.",
        "We look again at the same magnification we started with, so you can see the change for yourself.",
        "A light blow-dry with no heavy product — the scalp keeps the benefit of the care.",
        "We match home products and a routine to today's condition, so the result outlasts the appointment."
      ]
    }
  },

  "zh": {
    "ui": {
      "clinicLead": "三种护理针对的受损深度与目的各不相同。先一起确认今天的发质状态，再为您挑选最合适的一种。",
      "recommend": "推荐对象",
      "mechanism": "护理原理",
      "inSalon": "IN-SALON LINE",
      "signatureScalp": "SIGNATURE LINE · HAYASHI",
      "signatureSpa": "SIGNATURE LINE · STEM CELL AROMA",
      "diag": "01 · 头皮诊断",
      "principleTag": "02 · 护理原理",
      "typesTitle": "推荐的头皮类型",
      "principleScalp": "为什么选择头皮护理",
      "principleSpa": "为什么选择头部水疗",
      "ingredient": "主要成分",
      "forLabel": "适合"
    },
    "clinic": [
      {
        "forWho": "第一次做护理的客人；因频繁烫染而失去光泽与柔顺的头发；比起严重受损，更想整理日常发质的人。",
        "mechanism": "从整理发丝表面开始，用护发成分把毛鳞片之间的空隙填得平滑。光线反射更均匀，触感更柔软，也为下一次烫染打好健康的基础。",
        "products": []
      },
      {
        "forWho": "反复烫、染、漂后变得僵硬粗糙的头发；遇水就发涩、内部堆积金属成分的头发；想从发丝内部而不只是表面做整理的人。",
        "mechanism": "先清空——去除表面杂质与发丝内部的金属、钙离子；再填补受损断面、让发质结构重新排列均匀；最后以疏水涂层锁住效果。根据您的发质烦恼，组合排毒、修护、重整三种方案。",
        "products": [
          { "n": "Off-Clear", "s": "表面净化", "role": "带走表面的金属成分与过氧化脂质，为下一步成分的吸收打好基础。" },
          { "n": "Up-Tex", "s": "质感重整", "role": "注入活性成分，让头发立刻变得柔软；重整方案中与 Deep-Smooth 按 1:1 混合，修正变形的断面。" },
          { "n": "In-Fill", "s": "修护注入", "role": "根据发质与烦恼，把所需的修护成分集中注入受损部位。" }
        ]
      },
      {
        "forWho": "看起来顺滑，实际发丝细软无力的人；烫染后失去弹性的人；不想靠表面包覆，而是想从发丝内部恢复的人。",
        "mechanism": "头发由角蛋白、水分和被称为 CMC 的脂质膜组成。Re-build 不覆盖表面，而是先洗去残留碱（ES）→ 以角蛋白补充蛋白质（K）→ 以 NMF 与玻尿酸补回水分与弹性（A）→ 将 pH 调回头发的等电点（D）→ 再生 CMC 脂质膜（P），让头发自己维持健康。",
        "products": [
          { "n": "Re-Build ES", "s": "发丝排毒", "role": "洗去残留碱、硅油与蛋白质凝集物，为后续成分打开通道。" },
          { "n": "Re-Build K", "s": "第 1 步 · 角蛋白", "role": "以高浓度角蛋白，从发根到发尾填补断裂的结构。" },
          { "n": "Re-Build A", "s": "第 2 步 · 水分", "role": "以蛋白质、NMF 与玻尿酸同时补充水分与弹性。" },
          { "n": "Re-Build D", "s": "第 2 步 · pH", "role": "将 pH 调至头发的等电点，烫染后也能均匀、服帖。" },
          { "n": "Re-Build P", "s": "第 3 步 · CMC", "role": "再生脂质膜（CMC）并形成保护膜，让卷度与光泽更持久。" }
        ]
      }
    ],
    "scalp": {
      "principle": "头皮是头发生长的土壤。先诊断当前状态，再清除堆积物，以桧木硫醇（Hinoki-thiol）系列完成清洁、舒缓与滋养，最后用 LED 与 Bio-Wave 帮助吸收与循环。与只整理发丝的护理不同，这是整理毛囊生长环境的过程。",
      "types": ["油性、有头屑的头皮", "角质与残留堆积的头皮", "敏感、发痒的头皮", "细软无力的头发"],
      "products": [
        { "n": "桧木洗发水", "ing": "桧木硫醇 Hinokitiol", "role": "洗净皮脂与残留物，管理头屑与过多油脂。" },
        { "n": "桧木护发素", "ing": "桧木硫醇 Hinokitiol", "role": "为头皮补充水分，平衡水油，缓解干燥与瘙痒。" },
        { "n": "桧木 Plus", "ing": "桧木由来成分 · Hinokitiol", "role": "舒缓头皮，管理毛孔与毛囊，营造健康的头皮环境。" },
        { "n": "HC+ 安瓶", "ing": "芦荟 · 银杏提取物", "role": "为头皮补充营养，管理头发生长的环境。" }
      ],
      "steps": [
        "每个人的油脂、角质与泛红都不同。开始前先用显微镜确认，才能决定今天的力度与产品。",
        "硬化的角质与皮脂在干燥状态下硬剥会刺激头皮。先用蒸汽软化，是准备的一步。",
        "堆积的皮脂与造型残留会堵住毛孔，之后涂的营养就进不去。先清空，才能补进去。",
        "洗净皮脂与头屑，同时把刺激降到最低。桧木硫醇让清洁后的头皮依然舒适。",
        "清洁之后是头皮吸收最好的时刻。以光与微振动提升循环，帮助下一步渗透。",
        "把清洁带走的还给头皮——水分与油脂恢复平衡，护理后才不会紧绷发痒。",
        "这一阶段针对的不是表面，而是毛囊。细微刺激帮助头发生长的力量。",
        "颈肩的紧绷会减少流向头皮的血液。先松开它，护理的效果才到得了头皮。",
        "按压穴位提升循环、放松头皮，为营养到达发根打开通路。",
        "整理毛孔与毛囊，让头皮环境保持健康。离开座位后仍在起作用的收尾营养。",
        "以不增加头皮负担的轻吹整结束，让护理的效果留在头皮上。",
        "沙龙护理不是一次就结束。根据今天看到的头皮状态，为您安排家用的产品与周期。"
      ]
    },
    "headSpa": {
      "principle": "头皮是头发生长的土壤。先以香氛放慢呼吸、释放紧张，再用精华与调理液为头皮补充营养与水分，以超声波与按摩帮助吸收、促进循环。最后用与开始时相同的倍率再看一次头皮，让您亲眼看到变化。",
      "types": ["干性、敏感头皮", "头皮发热、泛红", "细软无力的头发", "压力与紧绷"],
      "products": [
        { "n": "洗发水", "ing": "弱酸性清洁基底", "role": "洗净皮脂与残留物，管理头皮清洁与过多油脂。" },
        { "n": "头皮磨砂", "ing": "绿薄荷 · 茶树", "role": "去除堆积角质，深层清洁残留，让头皮变轻盈。" },
        { "n": "干细胞精华", "ing": "植物来源干细胞成分", "role": "为头皮补充营养，管理发根状态与保湿。" },
        { "n": "头皮调理液", "ing": "草本提取物", "role": "舒缓头皮，带来清凉感并平衡水油。" },
        { "n": "芳香精油", "ing": "精油配方", "role": "放松身心、释放紧张，完成整体香氛疗愈。" }
      ],
      "steps": [
        "十七个步骤的力度与产品由此决定。先确认油脂、角质与泛红，设计今天的护理。",
        "打开毛孔，让之后的精油与精华有进入头皮的通路。",
        "以专用刷提起头皮、帮助弹性，并先松开角质与残留。",
        "香氛让呼吸变慢，身体随之安定，流向头皮的循环也平稳下来。整个护理从这里开始放松。",
        "以植物干细胞成分先为头皮补充营养与水分，让发根有可用的养分。",
        "松开僵硬的后颈与肩膀，让血液顺畅地流向头皮。",
        "洗净覆盖在精华之上的皮脂、角质与残留，让头皮回到干净状态。",
        "以超声波刺激穴位、提升循环，并软化清洁后紧绷的头皮。",
        "温水与香氛带走头皮的热感，让放松更深一层。",
        "以流动的水与声音清洁头皮，同时完成清洁与放松。",
        "全身按摩椅让身体不再紧绷，头皮的放松延伸到全身。",
        "提升头皮弹性，帮助头发立起的力量与发根的支撑。",
        "以植物成分舒缓刚被护理过的敏感头皮，并强化发根。",
        "再以超声波把调理液的成分推得更深。",
        "用与开始时相同的倍率再看一次头皮，让您亲自确认变化。",
        "以不给头皮负担的轻吹整收尾，让护理效果完整留下。",
        "根据今天的状态，安排家用的产品与周期，让效果维持更久。"
      ]
    }
  },

  "ja": {
    "ui": {
      "clinicLead": "3つのクリニックは、働きかける深さと目的が異なります。今日の髪の状態を一緒に確認してから、最適な一つをご提案します。",
      "recommend": "おすすめの方",
      "mechanism": "施術の原理",
      "inSalon": "IN-SALON LINE",
      "signatureScalp": "SIGNATURE LINE · HAYASHI",
      "signatureSpa": "SIGNATURE LINE · STEM CELL AROMA",
      "diag": "01 · カウンセリング",
      "principleTag": "02 · ケアの原理",
      "typesTitle": "おすすめの頭皮タイプ",
      "principleScalp": "頭皮ケアを選ぶ理由",
      "principleSpa": "ヘッドスパを選ぶ理由",
      "ingredient": "主な成分",
      "forLabel": "おすすめ"
    },
    "clinic": [
      {
        "forWho": "初めてクリニックを受ける方。繰り返しの施術でツヤと柔らかさが失われた髪。強いダメージよりも、毎日の髪の質感を整えたい方。",
        "mechanism": "髪の表面の流れを整え、コンディショニング成分でキューティクルの間をなめらかに埋める基本のケアです。光が均一に反射し、手触りが柔らかくなり、次の施術を受けられる健康な土台をつくります。",
        "products": []
      },
      {
        "forWho": "パーマ・カラー・ブリーチを繰り返し、髪が硬くごわついた方。水に濡れるとキシむ、金属成分が蓄積した髪。表面だけでなく髪の内側まで整えたい方。",
        "mechanism": "まず髪を空にします。表面の不純物と、内側に蓄積した金属・カルシウムイオンを取り除きます。次に損傷した断面を埋め、質感を均一に整え、疎水性コーティングで結果を留めます。お悩みに合わせて、デトックス・リペア・リフォーミングの3プログラムを組み合わせます。",
        "products": [
          { "n": "Off-Clear", "s": "表面ピーリング", "role": "表面の金属成分や過酸化脂質を取り除き、次の成分が入る土台をつくります。" },
          { "n": "Up-Tex", "s": "質感リフォーミング", "role": "有効成分を注入し、髪をすぐに柔らかな状態へ。リフォーミングでは Deep-Smooth と1:1で混ぜ、ゆがんだ断面を整えます。" },
          { "n": "In-Fill", "s": "リペア注入", "role": "髪の状態とお悩みに合わせ、損傷部分へ必要なリペア成分を集中的に注入します。" }
        ]
      },
      {
        "forWho": "見た目はなめらかでも、髪が細く力なく垂れている方。パーマ・カラー後に弾力が失われた方。表面のコーティングではなく、髪の内側から立て直したい方。",
        "mechanism": "髪はケラチンタンパク質、水分、そしてCMCと呼ばれる脂質膜でできています。Re-build は表面を覆うのではなく、残留アルカリを洗い流し（ES）→ ケラチンでタンパク質を満たし（K）→ NMFとヒアルロン酸で水分と弾力を戻し（A）→ pHを髪の等電点に合わせ（D）→ CMC脂質膜を再生（P）。髪が自ら健康を保てる状態をつくります。",
        "products": [
          { "n": "Re-Build ES", "s": "ヘアデトックス", "role": "残留アルカリやシリコン、タンパク質の凝集物を洗い流し、次が浸透する土台をつくります。" },
          { "n": "Re-Build K", "s": "ステップ1 · ケラチン", "role": "高濃度のケラチンで、根元から毛先まで切れた結合を満たします。" },
          { "n": "Re-Build A", "s": "ステップ2 · 水分", "role": "タンパク質・NMF・ヒアルロン酸で水分と弾力を補います。" },
          { "n": "Re-Build D", "s": "ステップ2 · pH", "role": "pHを髪の等電点に合わせ、カラーやパーマ後も均一で落ち着いた髪に整えます。" },
          { "n": "Re-Build P", "s": "ステップ3 · CMC", "role": "脂質膜（CMC）を再生し保護膜を形成して、カールとツヤを長く保ちます。" }
        ]
      }
    ],
    "scalp": {
      "principle": "頭皮は髪が育つ土壌と考えます。状態を診たうえで、たまった汚れを流し、ヒノキチオールのラインで洗浄・鎮静・栄養を届け、LEDとバイオウェーブで浸透と巡りを助けます。髪だけを整えるケアと違い、毛根が育つ環境そのものを整える施術です。",
      "types": ["脂性・フケのある頭皮", "角質や残留物がたまった頭皮", "敏感でかゆみのある頭皮", "細く力のない髪"],
      "products": [
        { "n": "ヒノキ シャンプー", "ing": "ヒノキチオール", "role": "皮脂と汚れを洗い流し、フケと過剰な皮脂を整えます。" },
        { "n": "ヒノキ コンディショナー", "ing": "ヒノキチオール", "role": "頭皮に水分を与え、油分とのバランス、乾燥とかゆみを整えます。" },
        { "n": "ヒノキ プラス", "ing": "檜由来成分 · ヒノキチオール", "role": "頭皮を鎮め、毛穴と毛包を整えて健やかな環境をつくります。" },
        { "n": "HC+ アンプル", "ing": "アロエベラ · イチョウ葉エキス", "role": "頭皮に栄養を届け、髪が育つ環境を整えます。" }
      ],
      "steps": [
        "同じ頭皮でも皮脂・角質・赤みは人それぞれ。始める前に状態を確認して、今日の強さと製品を決めます。",
        "固まった角質と皮脂は、乾いた状態で無理にはがすと刺激になります。スチームで先にほぐす準備の段階です。",
        "たまった皮脂やスタイリングの残りが毛穴をふさぐと、あとから塗る栄養は入りません。先に空にしてから満たします。",
        "皮脂とフケを洗い流しながら、刺激は最小限に。ヒノキチオールが洗浄後も頭皮を快適に保ちます。",
        "洗った直後は頭皮が最も吸収しやすい瞬間です。光と微細な振動で血行を高め、次の浸透を助けます。",
        "洗浄で失った分を戻します。水分と油分のバランスを整え、ケア後に突っ張りやかゆみが出ないようにします。",
        "表面ではなく毛根を狙う段階です。微細な刺激で、髪が育つ力を助けます。",
        "首と肩の緊張は頭皮へ向かう血流を減らします。ケアの効果を届けるために先にほぐします。",
        "経穴を押して巡りを高め、頭皮の緊張をゆるめます。栄養が毛根まで届く道を開きます。",
        "毛穴と毛包を整え、頭皮の環境を健やかに保ちます。お席を立ったあとも続く仕上げの栄養です。",
        "頭皮に熱と製品の負担をかけない軽いドライで仕上げます。ケアの結果を保つための最小限のスタイリングです。",
        "サロンのケアは一度では終わりません。今日見た頭皮の状態に合わせて、ご自宅の製品と周期をご案内します。"
      ]
    },
    "headSpa": {
      "principle": "頭皮は髪が育つ土壌です。アロマで呼吸をゆっくり整え緊張をほどき、セラムとトニックで頭皮に栄養と水分を届け、超音波とマッサージで浸透と巡りを助けます。最後に開始時と同じ倍率で頭皮を確認し、変化をご自身の目で見ていただきます。",
      "types": ["乾燥・敏感な頭皮", "熱感・赤みのある頭皮", "細く元気のない髪", "ストレス・緊張"],
      "products": [
        { "n": "シャンプー", "ing": "弱酸性の洗浄ベース", "role": "皮脂と汚れを洗い流し、頭皮の洗浄と過剰な皮脂を整えます。" },
        { "n": "スカルプスクラブ", "ing": "スペアミント · ティーツリー", "role": "たまった角質を落とし、汚れを深く洗って頭皮を軽やかにします。" },
        { "n": "幹細胞セラム", "ing": "植物由来幹細胞成分", "role": "頭皮に栄養を届け、毛根のコンディションと保湿を整えます。" },
        { "n": "スカルプトニック", "ing": "ハーブエキス", "role": "頭皮を鎮め、クール感と油分・水分のバランスを整えます。" },
        { "n": "アロマオイル", "ing": "エッセンシャルオイルブレンド", "role": "心身をゆるめ、緊張をほどいてアロマのリラックスを完成させます。" }
      ],
      "steps": [
        "17ステップの強さと製品を決める出発点です。皮脂・角質・赤みを確認し、今日のケアを設計します。",
        "毛穴を開き、続くオイルとセラムが頭皮の内側へ入る通り道をつくります。",
        "頭皮を持ち上げて弾力を助け、角質と汚れをまずほぐします。",
        "香りで呼吸がゆっくりになると緊張がほどけ、頭皮へ向かう血流も落ち着きます。ケア全体のくつろぎがここから始まります。",
        "植物由来の幹細胞成分で、頭皮に栄養と水分を先に満たします。毛根が働ける状態をつくります。",
        "固まった首と肩をほぐし、頭皮へ向かう血流をなめらかにします。",
        "セラムの上に重なった皮脂・角質・汚れを洗い流し、頭皮を再び清潔にします。",
        "超音波で経穴を刺激して巡りを高め、洗浄後に固まった頭皮をやわらかくほぐします。",
        "温かい水とアロマで頭皮の熱感を下げ、くつろぎを一段深くします。",
        "流れる水と心地よい音で頭皮を洗い、洗浄とリラックスを同時に仕上げます。",
        "全身マッサージチェアで身体の緊張をゆるめ、頭皮のくつろぎが全身へ続くようにします。",
        "頭皮の弾力を高め、髪が立つ力と毛根の支えを助けます。",
        "植物由来の成分で、ケアで敏感になった頭皮を鎮め、毛根を強くします。",
        "トニックの成分がより深く入るよう、超音波でもう一度押し込みます。",
        "始めたときと同じ倍率で頭皮を見ます。お客様ご自身に変化を確かめていただく段階です。",
        "頭皮に負担をかけない軽いドライで仕上げ、ケアの効果をそのまま残します。",
        "今日の状態に合わせて、ご自宅で続ける製品と周期をご案内し、効果を長く保ちます。"
      ]
    }
  }
};
