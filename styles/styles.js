(() => {
  const I18N = {
    ko: {
      title: "스타일 메뉴판",
      sub: "박사무엘 디자이너의 실제 시술 작업물 중 가장 반응이 좋았던 베스트 스타일만 엄선했습니다. 원하는 무드를 선택해 상담해 보세요.",
      statMen: "남성 베스트 스타일",
      statWomen: "여성 베스트 스타일",
      statCurated: "인스타 큐레이션",
      tabAll: "전체 (25)",
      tabMen: "남자 스타일 (11)",
      tabWomen: "여자 스타일 (14)",
      chipAll: "전체 시술",
      chipCut: "커트",
      chipPerm: "펌",
      chipColor: "염색",
      gKicker: "SIGNATURE COLLECTION",
      gTitleAll: "전체 스타일 룩북",
      gTitleMen: "남성 스타일 룩북",
      gTitleWomen: "여성 스타일 룩북",
      countUnit: "개의 스타일",
      pointLabel: "스타일링 & 추천 포인트",
      pickAdd: "상담 찜하기",
      pickAdded: "찜 완료 ✓",
      pickBar: (n) => `선택한 스타일 ${n}개`,
      pickClear: "비우기",
      pickCompare: "모아서 비교하기",
      cmpTitle: "내가 고른 스타일 비교",
      footSub: "서울 중구 명동7길 8, 3F · 준오헤어 명동예술극장점",
      footMenu: "시술 가격표 & 케어 메뉴",
      footBook: "예약하기 (Booking)",
      catMen: "MEN'S",
      catWomen: "WOMEN'S",
    },
    en: {
      title: "Style Lookbook",
      sub: "A curated portfolio of Designer Samuel Park’s signature men’s and women’s styles. Tap any look to explore details and pick favorites for your consultation.",
      statMen: "Men’s Best Looks",
      statWomen: "Women’s Best Looks",
      statCurated: "Real Salon Works",
      tabAll: "All (25)",
      tabMen: "Men’s (11)",
      tabWomen: "Women’s (14)",
      chipAll: "All",
      chipCut: "Cut",
      chipPerm: "Perm",
      chipColor: "Color",
      gKicker: "SIGNATURE COLLECTION",
      gTitleAll: "All Signature Styles",
      gTitleMen: "Men’s Style Collection",
      gTitleWomen: "Women’s Style Collection",
      countUnit: " styles",
      pointLabel: "Styling & Consultation Note",
      pickAdd: "Save for Consult",
      pickAdded: "Saved ✓",
      pickBar: (n) => `${n} style${n > 1 ? "s" : ""} selected`,
      pickClear: "Clear",
      pickCompare: "Compare Picks",
      cmpTitle: "Your Selected Styles",
      footSub: "3F, 8 Myeongdong 7-gil, Jung-gu, Seoul · JUNO HAIR",
      footMenu: "Price & Care Menu",
      footBook: "Book Appointment",
      catMen: "MEN'S",
      catWomen: "WOMEN'S",
    },
    zh: {
      title: "发型风格图鉴",
      sub: "精选朴撒母耳设计师真实沙龙作品中最受欢迎的男女代表发型。点击即可查看细节，挑选心仪风格进行一对一咨询。",
      statMen: "男士精选发型",
      statWomen: "女士精选发型",
      statCurated: "沙龙实拍作品",
      tabAll: "全部 (25)",
      tabMen: "男士发型 (11)",
      tabWomen: "女士发型 (14)",
      chipAll: "全部项目",
      chipCut: "剪发",
      chipPerm: "烫发",
      chipColor: "染发",
      gKicker: "SIGNATURE COLLECTION",
      gTitleAll: "全部精选发型",
      gTitleMen: "男士发型图鉴",
      gTitleWomen: "女士发型图鉴",
      countUnit: " 款发型",
      pointLabel: "造型与咨询要点",
      pickAdd: "加入咨询清单",
      pickAdded: "已收藏 ✓",
      pickBar: (n) => `已选 ${n} 款发型`,
      pickClear: "清空",
      pickCompare: "对比查看",
      cmpTitle: "已选风格对比",
      footSub: "首尔中区明洞7街8号 3F · JUNO HAIR 明洞艺术剧场店",
      footMenu: "价目表与护理菜单",
      footBook: "立即预约",
      catMen: "MEN'S",
      catWomen: "WOMEN'S",
    },
    ja: {
      title: "スタイルメニュー",
      sub: "デザイナー サムエル・パクのリアルサロンワークから厳選したベストスタイル集です。気になるスタイルを選んでカウンセリングにご活用ください。",
      statMen: "メンズベスト",
      statWomen: "レディースベスト",
      statCurated: "リアルサロンワーク",
      tabAll: "すべて (25)",
      tabMen: "メンズ (11)",
      tabWomen: "レディース (14)",
      chipAll: "すべて",
      chipCut: "カット",
      chipPerm: "パーマ",
      chipColor: "カラー",
      gKicker: "SIGNATURE COLLECTION",
      gTitleAll: "シグネチャー・スタイル",
      gTitleMen: "メンズ・スタイル",
      gTitleWomen: "レディース・スタイル",
      countUnit: " スタイル",
      pointLabel: "スタイリング＆提案ポイント",
      pickAdd: "候補に追加",
      pickAdded: "追加済み ✓",
      pickBar: (n) => `${n} スタイル選択中`,
      pickClear: "クリア",
      pickCompare: "並べて比較",
      cmpTitle: "お気に入りスタイル比較",
      footSub: "ソウル市中区明洞7キル8 3F · JUNO HAIR 明洞芸術劇場店",
      footMenu: "料金・ケアメニュー",
      footBook: "予約する",
      catMen: "MEN'S",
      catWomen: "WOMEN'S",
    }
  };

  const STYLES = [
    // MEN'S (11)
    {
      id: "m05", gender: "men", tags: ["cut"], badge: "CUT",
      img: "assets/m05_slick_cut.jpg",
      ig: "https://www.instagram.com/p/Dfe02cWhvaD/",
      en: "Slick Cut",
      name: { ko: "슬릭컷", en: "Slick Cut", zh: "利落顺滑短发", ja: "スリークカット" },
      desc: {
        ko: "과한 세팅 없이 말리기만 해도 잡히는 깔끔하고 정갈한 실루엣.",
        en: "Sharp, effortless silhouette that falls cleanly into place with simple blow-drying.",
        zh: "无需繁琐打理，吹干即可呈现干净利落的线条轮廓。",
        ja: "過度なセット不要、乾かすだけで決まる端正なシルエット。"
      },
      point: {
        ko: "직모·반곱슬 모두 추천 · 두상에 맞춘 다운펌 병행 시 손질 5분 컷",
        en: "Great for straight or slightly wavy hair · Pairs well with down perm for 5-min styling",
        zh: "适合直发与微卷发质 · 搭配服帖烫后日常打理仅需5分钟",
        ja: "直毛・クセ毛ともにおすすめ · ダウンパーマ併用で時短セット"
      }
    },
    {
      id: "m01", gender: "men", tags: ["cut"], badge: "CUT",
      img: "assets/m01_sleek_leaf_cut.jpg?v=20261205a",
      ig: "https://www.instagram.com/reel/Dge7akwBoIr/",
      en: "Sleek Leaf Cut",
      name: { ko: "슬릭 리프컷", en: "Sleek Leaf Cut", zh: "顺滑碎盖叶形剪", ja: "スリークリーフカット" },
      desc: {
        ko: "뒤로 부드럽게 흐르는 옆선과 날렵하게 떨어지는 목선 실루엣.",
        en: "Effortless backward flow on the sides with a sleek, clean nape contour.",
        zh: "侧边线条自然向后流动，后颈轮廓利落有型。",
        ja: "後ろへ流れるサイドの質感と、首元に沿うシャープな襟足。"
      },
      point: {
        ko: "옆머리가 뜨지 않고 부드럽게 넘어가 모던하고 세련된 인상 연출",
        en: "Tames bulky sides while creating a modern, refined profile",
        zh: "修饰两侧蓬松感，打造摩登精致的侧颜轮廓",
        ja: "横の膨らみを抑え、洗練された横顔を演出"
      }
    },
    {
      id: "m11", gender: "men", tags: ["cut"], badge: "CUT",
      img: "assets/m11_leaf_cut.jpg",
      ig: "https://www.instagram.com/reel/DYbjv2zSQgI/",
      en: "Leaf Cut",
      name: { ko: "리프컷", en: "Leaf Cut", zh: "韩式叶形剪", ja: "リーフカット" },
      desc: {
        ko: "디스커넥션과 라운드 레이어로 불필요한 볼륨을 덜어낸 흐름감.",
        en: "Disconnection and round square layers remove bulk for airy natural movement.",
        zh: "通过层次裁剪去除多余厚重感，轻松吹出空气感流向。",
        ja: "ディスコネクションとレイヤーで余分な重さを取り、自然な動きを強調。"
      },
      point: {
        ko: "가볍게 털어 말려도 결감이 살아나며, 손질이 어렵다면 리프펌 추천",
        en: "Airy flow with simple drying · Add a Leaf Perm for effortless hold",
        zh: "轻吹即可展现发丝纹理 · 若怕难打理可搭配叶形烫",
        ja: "軽く乾かすだけで流れが出る設計 · リフパーマ併用も人気"
      }
    },
    {
      id: "m06", gender: "men", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/m06_leaf_perm.jpg",
      ig: "https://www.instagram.com/reel/DfZymvcSF3c/",
      en: "Leaf Perm",
      name: { ko: "리프펌", en: "Leaf Perm", zh: "韩式叶形烫", ja: "リーフパーマ" },
      desc: {
        ko: "머리를 기르는 어중간한 과정까지 멋스럽게 만들어 주는 내추럴 웨이브.",
        en: "Soft, natural wave flow that keeps your hair stylish even while growing it out.",
        zh: "让留长发的过渡期也能保持优雅线条的自然卷度。",
        ja: "伸ばしかけの時期も綺麗におしゃれに決まるナチュラルウェーブ。"
      },
      point: {
        ko: "5:5 가르마와 부드러운 볼륨으로 얼굴선을 자연스럽게 커버",
        en: "5:5 parting with gentle volume that softly frames facial contours",
        zh: "中分微蓬松轮廓，自然修饰脸型线条",
        ja: "センターパートの柔らかなボリュームで輪郭を自然にカバー"
      }
    },
    {
      id: "m07", gender: "men", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/m07_semi_leaf_perm.jpg?v=20261205a",
      ig: "https://www.instagram.com/reel/DfUvGxeS4oD/",
      en: "Semi Leaf Perm",
      name: { ko: "세미 리프펌", en: "Semi Leaf Perm", zh: "半叶形自然烫", ja: "セミリーフパーマ" },
      desc: {
        ko: "롯드 두 개 포인트로 완성하는 가볍고 자연스러운 가르마 실루엣.",
        en: "Balanced parting silhouette crafted with targeted perm placement for easy styling.",
        zh: "仅用两组卷杠打造出恰到好处的蓬松分缝与流向。",
        ja: "ポイントパーマで仕上げる軽やかで扱いやすい毛流れスタイル。"
      },
      point: {
        ko: "기장이 너무 길지 않아도 가능 · 굵고 자연스러운 컬 선호 시 강추",
        en: "Works on medium-short lengths · Ideal if you prefer subtle, loose flow",
        zh: "中等长度即可操作 · 适合喜欢自然大弧度感的人群",
        ja: "長すぎないレングスでもOK · 自然な毛流れが好きな方におすすめ"
      }
    },
    {
      id: "m08", gender: "men", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/m08_sleek_as_perm.jpg",
      ig: "https://www.instagram.com/reel/DfR7qdlynrK/",
      en: "Sleek As Perm",
      name: { ko: "슬릭 애즈펌", en: "Sleek As Perm", zh: "顺滑爱豆微分烫", ja: "スリークアズパーマ" },
      desc: {
        ko: "털어 말리고 컬크림만 가볍게 톡톡, 깔끔하게 이마가 드러나는 핏.",
        en: "Clean forehead-framing As-perm finished with just a touch of curl cream.",
        zh: "吹干后轻抹弹力素即可定型，清爽露出额头线条。",
        ja: "乾かしてカールクリームを馴染ませるだけの清潔感あるアズパーマ。"
      },
      point: {
        ko: "곱슬기가 있다면 앞머리 매직을 함께 진행하면 훨씬 정돈된 느낌",
        en: "For frizzy hair, pairing with front straightening gives a cleaner finish",
        zh: "自然卷发质建议搭配刘海柔顺，整体更利落",
        ja: "クセがある方は前髪ストレート併用でより洗練された仕上がりに"
      }
    },
    {
      id: "m02", gender: "men", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/m02_texture_perm.jpg",
      ig: "https://www.instagram.com/reel/DgKUNV2SZqq/",
      en: "Texture Perm",
      name: { ko: "텍스쳐펌", en: "Texture Perm", zh: "韩式纹理烫", ja: "テクスチャパーマ" },
      desc: {
        ko: "불필요한 볼륨은 덜어내고, 가닥가닥 질감과 움직임을 살린 디자인.",
        en: "Removes excess bulk while bringing out light, natural texture and movement.",
        zh: "减去多余厚重体积，突出发丝本身的轻盈纹理与动感。",
        ja: "不要なボリュームを抑え、束感と軽やかな動きを引き出すパーマ。"
      },
      point: {
        ko: "앞머리를 내리는 내추럴 댄디 핏 · 일상 손질이 가장 편한 베스트셀러",
        en: "Natural dandy silhouette · Our easiest everyday styling bestseller",
        zh: "自然垂落感 · 日常最容易打理的人气款式",
        ja: "前髪を下ろしたナチュラル仕上げ · 毎日一番扱いやすい人気メニュー"
      }
    },
    {
      id: "m03", gender: "men", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/m03_pomade_perm.jpg",
      ig: "https://www.instagram.com/reel/DgFfz9xSY8C/",
      en: "Pomade Perm",
      name: { ko: "포마드펌", en: "Pomade Perm", zh: "韩式油头烫", ja: "ポマードパーマ" },
      desc: {
        ko: "정돈된 볼륨과 깔끔한 윤곽으로 완성되는 클래식하고 세련된 무드.",
        en: "Refined shape and defined volume for a polished, structured classic look.",
        zh: "立体饱满的轮廓与干净利落的线条，尽显成熟绅士气质。",
        ja: "整ったボリュームとクリーンな輪郭で仕上げる洗練されたポマードスタイル。"
      },
      point: {
        ko: "수트·비즈니스 캐주얼에 찰떡 · 왁스/포마드 소량만으로 1분 세팅",
        en: "Pairs effortlessly with suits & smart casual · 1-minute product styling",
        zh: "非常适合商务与正式穿搭 · 少量发油即可快速定型",
        ja: "スーツやきれいめカジュアルに最適 · 1分で決まる大人のスタイル"
      }
    },
    {
      id: "m09", gender: "men", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/m09_shadow_baby_perm.jpg",
      ig: "https://www.instagram.com/reel/DepCIQPyau9/",
      en: "Shadow · Baby Perm",
      name: { ko: "쉐도우 · 베이비펌", en: "Shadow · Baby Perm", zh: "泰迪纹理小卷烫", ja: "シャドウ・ベビーパーマ" },
      desc: {
        ko: "자연스러운 컬감과 풍성한 볼륨으로 트렌디하고 부드러운 이미지 연출.",
        en: "Playful, defined curls and airy volume for a trendy, youthful mood.",
        zh: "自然饱满的卷度与纹理感，营造减龄又时髦的氛围。",
        ja: "柔らかなカールと立体感で、トレンド感と優しい印象を演出。"
      },
      point: {
        ko: "모량이 적거나 정수리 볼륨이 처지는 분들에게 특히 만족도가 높은 펌",
        en: "Boosts crown volume · Especially flattering for fine or flat hair",
        zh: "头顶扁塌或发量偏少人群的救星款",
        ja: "トップのボリュームが出にくい方や軟毛の方に特におすすめ"
      }
    },
    {
      id: "m04", gender: "men", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/m04_vintage_perm.jpg",
      ig: "https://www.instagram.com/reel/Dflw7L9yWaa/",
      en: "Vintage Perm",
      name: { ko: "빈티지펌 (장발펌)", en: "Vintage Perm", zh: "复古微卷长发烫", ja: "ビンテージパーマ" },
      desc: {
        ko: "과하지 않은 텍스쳐와 자연스러운 컬로 길러가는 시간까지 스타일리시하게.",
        en: "Laid-back vintage texture designed for medium-long to long hair journeys.",
        zh: "不过分夸张的复古微卷质感，让中长发更具艺术氛围。",
        ja: "やりすぎないラフな質感で、ミディアム〜ロングを雰囲気たっぷりに。"
      },
      point: {
        ko: "털어 말린 뒤 컬크림이나 오일로 촉촉하게 마무리하면 분위기 극대화",
        en: "Finish with curl cream or light oil for a slightly wet, editorial mood",
        zh: "搭配护发油或保湿膏抓出微湿感，氛围感拉满",
        ja: "バームやオイルで少しウェットに仕上げると雰囲気抜群"
      }
    },
    {
      id: "m10", gender: "men", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/m10_short_denim_33.jpg",
      ig: "https://www.instagram.com/p/DapBrSASwRs/",
      en: "Texture Guile Cut",
      name: { ko: "텍스쳐 가일컷", en: "Texture Guile Cut", zh: "纹理盖尔短发", ja: "テクスチャガイルカット" },
      desc: {
        ko: "짧은 기장에서 가볍게 살아나는 텍스처와 시크한 가일 실루엣.",
        en: "Short, crisp silhouette balancing clean structure with light top texture.",
        zh: "短发剪裁结合轻盈纹理，打造清爽利落的韩式盖尔造型。",
        ja: "ショートレングスで軽やかな束感とシャープなシルエットを両立。"
      },
      point: {
        ko: "드라이 후 왁스를 가볍게 더해주면 완성 · 깔끔한 짧은 머리 추천",
        en: "Quick wax finish after drying · Top pick for a crisp short look",
        zh: "吹干后抓一点发蜡即可 · 夏季清爽短发首选",
        ja: "ドライ後にワックスを軽く馴染ませるだけ · 爽やかなショートに最適"
      }
    },

    // WOMEN'S (14)
    {
      id: "w01", gender: "women", tags: ["cut"], badge: "CUT",
      img: "assets/w01_layered_bob.jpg",
      ig: "https://www.instagram.com/p/DfddEtjS_n8/",
      en: "Layered Bob",
      name: { ko: "레이어드 보브", en: "Layered Bob", zh: "层次感波波头", ja: "レイヤードボブ" },
      desc: {
        ko: "가벼운 층감과 시스루 앞머리가 어우러져 시크하면서도 부드러운 단발.",
        en: "Chic chin-length bob softened with airy layers and wispy bangs.",
        zh: "轻盈的层次感搭配空气刘海，兼具酷感与温柔的短发。",
        ja: "軽やかなレイヤーとシースルーバングが調和する洗練ボブ。"
      },
      point: {
        ko: "턱선을 감싸는 가벼운 아웃라인으로 목선이 길고 슬림해 보이는 효과",
        en: "Softly hugs the jawline to elongate the neck and frame the face",
        zh: "贴合下颌线的柔和轮廓，视觉上显脸小且颈部更修长",
        ja: "顎ラインに沿うシルエットで小顔効果と首元のすっきり感を演出"
      }
    },
    {
      id: "w09", gender: "women", tags: ["cut", "color"], badge: "CUT & COLOR",
      img: "assets/w09_short_bob_30.jpg",
      ig: "https://www.instagram.com/p/DZzuo1kEl01/",
      en: "Tassel Cut · Beige Brown",
      name: { ko: "단발 태슬컷 · 베이지브라운", en: "Tassel Bob · Beige Brown", zh: "流苏短发 · 米棕色", ja: "タッセルボブ・ベージュブラウン" },
      desc: {
        ko: "차분한 베이지 브라운 컬러와 가벼운 단발 레이어드가 만난 세련된 무드.",
        en: "Sleek tassel-cut bob paired with a soft, calming beige brown tone.",
        zh: "温柔低调的米棕色染发与利落流苏短发剪裁的完美结合。",
        ja: "落ち着いたベージュブラウンと軽やかなタッセルカットの組み合わせ。"
      },
      point: {
        ko: "직선적인 끝선과 부드러운 컬러가 어우러져 도시적인 분위기 완성",
        en: "Clean straight ends balanced with warm-neutral beige tones",
        zh: "干练的发尾线条搭配柔美色调，尽显都市时髦感",
        ja: "ストレートな毛先ラインと柔らかい発色で都会的な印象に"
      }
    },
    {
      id: "w12", gender: "women", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/w12_short_ny_40.jpg",
      ig: "https://www.instagram.com/p/DajUj73y-9n/",
      en: "Layered Tassel Cut",
      name: { ko: "단발 레이어드 태슬컷", en: "Layered Tassel Cut", zh: "层次流苏短发", ja: "レイヤードタッセルカット" },
      desc: {
        ko: "텍스처는 살리고 볼륨은 자연스럽게 잡아 둥근 얼굴형을 슬림하게 보완.",
        en: "Textured short bob with natural volume designed to slim rounder face shapes.",
        zh: "保留发丝纹理与自然蓬松度，巧妙修饰圆润脸型。",
        ja: "自然なボリュームと質感で丸顔をすっきり見せる小顔ショートボブ。"
      },
      point: {
        ko: "귀 뒤로 꽂았을 때 떨어지는 애교머리 라인이 특히 매력적인 스타일",
        en: "Effortless side-swept strands look gorgeous tucked behind the ear",
        zh: "将头发挽至耳后时垂落的碎发线条尤为动人",
        ja: "耳にかけた時の顔まわりの後れ毛ラインが魅力的"
      }
    },
    {
      id: "w05", gender: "women", tags: ["cut", "color"], badge: "CUT & COLOR",
      img: "assets/w05_offshoulder_26.jpg",
      ig: "https://www.instagram.com/p/DUfzX27En3B/",
      en: "Medium Layered · Matte Brown",
      name: { ko: "중단발 레이어드컷 · 매트브라운", en: "Medium Layered · Matte Brown", zh: "锁骨层次剪 · 哑光棕", ja: "ミディアムレイヤー・マットブラウン" },
      desc: {
        ko: "레이어 선이 과하게 드러나지 않도록 차분한 매트 브라운으로 톤을 정리한 룩.",
        en: "Subtle collarbone-length layers toned down with a serene matte brown.",
        zh: "恰到好处的锁骨层次感，搭配哑光棕发色更显高级耐看。",
        ja: "レイヤーの線を主張しすぎず、マットブラウンで上品にまとめたスタイル。"
      },
      point: {
        ko: "보는 순간보다 시간이 지나면서 더 자연스럽게 예뻐지는 실루엣",
        en: "Grows out seamlessly, looking even more natural over time",
        zh: "越长越自然的剪裁设计，兼具耐看度与高级感",
        ja: "時間が経っても崩れにくく、伸びても綺麗に馴染むシルエット"
      }
    },
    {
      id: "w06", gender: "women", tags: ["cut"], badge: "CUT",
      img: "assets/w06_cardigan_27.jpg",
      ig: "https://www.instagram.com/p/Da37IQZTCaT/",
      en: "Hush Layered Cut",
      name: { ko: "허쉬 레이어드컷", en: "Hush Layered Cut", zh: "柔和羽毛层次剪", ja: "ハッシュレイヤーカット" },
      desc: {
        ko: "페이스라인은 부드럽게 연결하고, 끝선의 질감은 가볍게 정리한 중단발.",
        en: "Softly connected face-framing layers with feathery, weightless ends.",
        zh: "脸部边缘线条柔和衔接，发尾轻盈打薄的锁骨中长发。",
        ja: "顔まわりを柔らかく繋ぎ、毛先の質感を軽やかに整えたミディアム。"
      },
      point: {
        ko: "거지존(어깨 기장)을 가장 세련되게 넘길 수 있는 데일리 추천 스타일",
        en: "The chicest way to style shoulder-length hair without awkward flipping",
        zh: "最适合及肩尴尬期的时尚解决方案",
        ja: "肩にあたる伸ばしかけの時期を一番おしゃれに乗り切れるスタイル"
      }
    },
    {
      id: "w14", gender: "women", tags: ["cut", "color"], badge: "CUT & COLOR",
      img: "assets/w14_med_layered_44.jpg",
      ig: "https://www.instagram.com/reel/DZpPKNaSsg0/",
      en: "Ash Brown Medium Layered",
      name: { ko: "중단발 레이어드 · 애쉬브라운", en: "Ash Brown Medium Layered", zh: "亚麻棕锁骨层次剪", ja: "アッシュブラウン・ミディアムレイヤー" },
      desc: {
        ko: "무게감은 적당히 유지하면서도 답답함 없이 자연스럽게 흐르는 레이어.",
        en: "Balances healthy weight at the ends with airy, effortless upper layers.",
        zh: "保留发尾适度厚重感的同时，注入轻盈不沉闷的空气层次。",
        ja: "重さを適度に残しつつ、重たく見せない自然なレイヤーライン。"
      },
      point: {
        ko: "차분한 애쉬 브라운 컬러와 만나 피부가 맑아 보이는 효과",
        en: "Cool ash brown tone brightens the complexion cleanly",
        zh: "冷调亚麻棕衬托肤色更加清透白皙",
        ja: "透明感のあるアッシュブラウンが肌を明るく見せてくれます"
      }
    },
    {
      id: "w10", gender: "women", tags: ["cut", "color"], badge: "CUT & COLOR",
      img: "assets/w10_brown_mid_35.jpg",
      ig: "https://www.instagram.com/p/DZxQ2lcSrrI/",
      en: "Milk Brown Medium Layered",
      name: { ko: "중단발 레이어드 · 밀크브라운", en: "Milk Brown Medium Layered", zh: "奶茶棕锁骨层次剪", ja: "ミルクブラウン・ミディアムレイヤー" },
      desc: {
        ko: "붉은기는 눌러주고 결은 살린 매트·밀크 브라운과 부드러운 실루엣.",
        en: "Silky medium layers paired with a redness-free milk brown tint.",
        zh: "压住泛红底色的柔雾奶茶棕，结合流畅自然的锁骨层次。",
        ja: "赤みを抑えたミルクブラウンと滑らかに流れるミディアムレイヤー。"
      },
      point: {
        ko: "부드럽고 여성스러운 분위기 · 과한 층이 부담스러운 분께 딱 맞아요",
        en: "Gentle, feminine mood · Ideal if you want subtle rather than choppy layers",
        zh: "温柔知性氛围 · 适合不喜欢过多碎发的顾客",
        ja: "優しく女性らしい印象 · 切りすぎない自然なレイヤーが好きな方に"
      }
    },
    {
      id: "w02", gender: "women", tags: ["cut"], badge: "CUT",
      img: "assets/w02_semi_hush_layer.jpg",
      ig: "https://www.instagram.com/p/DYwxyMNvgB9/",
      en: "Semi Hush Layer Cut",
      name: { ko: "세미 허쉬 레이어드컷", en: "Semi Hush Layer Cut", zh: "轻盈羽毛层次剪", ja: "セミハッシュレイヤーカット" },
      desc: {
        ko: "시스루 풀뱅과 페이스라인 레이어가 이어져 입체감과 분위기를 살린 컷.",
        en: "Trendy semi-hush silhouette blending wispy bangs into sculpted face-framing layers.",
        zh: "空气齐刘海与修饰脸型的层次剪自然过渡，立体感十足。",
        ja: "シースルーバングから顔まわりへ繋がる立体的なセミハッシュカット。"
      },
      point: {
        ko: "광대와 턱선을 자연스럽게 감싸주어 풀었을 때도 묶었을 때도 예쁜 컷",
        en: "Flatters cheekbones and jawline whether worn down or tied up",
        zh: "无论披发还是扎发都能完美修饰颧骨与下颌",
        ja: "おろしても結んでも顔まわりが綺麗に決まるデザイン"
      }
    },
    {
      id: "w03", gender: "women", tags: ["cut", "color"], badge: "CUT & COLOR",
      img: "assets/w03_matte_brown_high_layered.jpg",
      ig: "https://www.instagram.com/p/DVVc4Gjkr7A/",
      en: "High Layered · Matte Brown",
      name: { ko: "하이 레이어드컷 · 매트브라운", en: "High Layered · Matte Brown", zh: "高层次剪 · 哑光棕", ja: "ハイレイヤー・マットブラウン" },
      desc: {
        ko: "선명한 하이 레이어드 형태에 붉은기 없는 매트 브라운으로 완성도를 높인 룩.",
        en: "High-layered silhouette sharpened with a crisp, redness-free matte brown.",
        zh: "高层次的轻盈轮廓结合无红调哑光棕，线条感更加清晰高级。",
        ja: "立体的なハイレイヤーに赤みのないマットブラウンで鮮明さをプラス。"
      },
      point: {
        ko: "긴 머리에서 무게감은 줄이고 풍성한 움직임을 원할 때 최고의 선택",
        en: "Best pick for long hair needing lightness and dynamic movement",
        zh: "长发想要减轻厚重感、增加灵动空气感的首选",
        ja: "ロングヘアの重さをなくし、軽やかな動きを出したい方に最適"
      }
    },
    {
      id: "w04", gender: "women", tags: ["cut", "color"], badge: "CUT & COLOR",
      img: "assets/w04_high_layered_red.jpg",
      ig: "https://www.instagram.com/p/DYmq4Orkued/",
      en: "High Layered Cut · Warm Brown",
      name: { ko: "하이 레이어드컷 · 웜브라운", en: "High Layered Cut · Warm Brown", zh: "高层次剪 · 暖棕色调", ja: "ハイレイヤーカット・ウォームブラウン" },
      desc: {
        ko: "가벼운 볼륨과 입체적인 층감이 얼굴선을 따라 흐르는 롱 하이 레이어드.",
        en: "Long high-layered cut with luminous warm brown tones and soft facial framing.",
        zh: "温润光泽的暖棕色搭配高层次剪裁，凸显柔美脸部线条。",
        ja: "顔まわりに沿って流れる立体的なレイヤーと暖かみのあるブラウン。"
      },
      point: {
        ko: "고데기나 C컬 드라이만 살짝 넣어도 볼륨이 살아나는 입체 커트",
        en: "Comes alive with a simple C-curl blow-dry or light iron styling",
        zh: "只需简单吹出C卷即可展现饱满层次感",
        ja: "簡単なワンカールだけで華やかなボリュームが出るデザイン"
      }
    },
    {
      id: "w07", gender: "women", tags: ["cut"], badge: "CUT",
      img: "assets/w07_high_layered_dark.jpg",
      ig: "https://www.instagram.com/p/DUGR4MaEkRP/",
      en: "High Layered Cut · Deep Ash",
      name: { ko: "하이 레이어드컷 · 딥애쉬", en: "High Layered Cut · Deep Ash", zh: "高层次剪 · 深灰棕", ja: "ハイレイヤーカット・ディープアッシュ" },
      desc: {
        ko: "어두운 모발에서도 답답함 없이 가닥가닥 층감이 또렷하게 살아나는 컷.",
        en: "Crisp high layers that keep dark hair airy, sculpted, and never heavy.",
        zh: "即使在深色发质下也能清晰展现发丝层次与轻盈感。",
        ja: "ダークトーンでも重たく見えず、繊細なレイヤーが際立つスタイル。"
      },
      point: {
        ko: "염색 없이 자연모·흑발 그대로 세련된 변화를 주고 싶을 때 추천",
        en: "Ideal for upgrading natural dark hair without needing bleach or dye",
        zh: "无需漂染即可在黑发上实现高级时髦的蜕变",
        ja: "カラーなしの地毛・暗髪のまま垢抜けたい方におすすめ"
      }
    },
    {
      id: "w08", gender: "women", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/w08_white_tee_29.jpg",
      ig: "https://www.instagram.com/p/DV8fT5jkoKa/",
      en: "Texture Layered Perm",
      name: { ko: "텍스쳐 레이어드 C컬펌", en: "Texture Layered C-Curl Perm", zh: "纹理高层次C卷烫", ja: "テクスチャレイヤーCカールパーマ" },
      desc: {
        ko: "텍스쳐 한 스푼을 더해 가닥가닥 살아있는 가벼운 움직임의 레이어드펌.",
        en: "Textured layered cut with soft C-curl perm for effortless strand separation.",
        zh: "在层次剪裁中加入一勺轻盈纹理，让发丝灵动分明。",
        ja: "程よい束感とCカールの組み合わせで、軽やかに動くレイヤーパーマ。"
      },
      point: {
        ko: "말리기만 해도 C컬과 결감이 잡혀 손질 편한 롱 레이어드",
        en: "Blow-dry only for natural C-curls and soft texture",
        zh: "日常吹干即可呈现自然C卷与空气质感",
        ja: "乾かすだけで自然なCカールと束感が再現可能"
      }
    },
    {
      id: "w11", gender: "women", tags: ["cut", "color"], badge: "CUT & COLOR",
      img: "assets/w11_stripe_wave_36.jpg",
      ig: "https://www.instagram.com/p/DZwfP34Sqjf/",
      en: "Beige Brown · High Layered",
      name: { ko: "베이지브라운 · 하이레이어드컷", en: "Beige Brown · High Layered", zh: "柔雾米棕 · 高层次剪", ja: "ベージュブラウン・ハイレイヤー" },
      desc: {
        ko: "부드러운 베이지 컬러로 힘은 빼고, 하이 레이어드로 분위기는 살린 룩.",
        en: "Soft milk-beige coloring paired with airy high layers for an effortless glow.",
        zh: "温柔的米棕色染发减淡锐利感，搭配高层次剪提升整体氛围。",
        ja: "柔らかなベージュカラーで抜け感を出し、ハイレイヤーで華やかに。"
      },
      point: {
        ko: "화사하고 부드러운 인상을 원할 때 · 밀크/베어 브라운 추천",
        en: "Brightens overall mood · Recommended for warm, soft beige tones",
        zh: "追求温柔明艳气质时的最佳色彩与剪裁搭配",
        ja: "明るく柔らかな印象にしたい方に人気のベージュ系カラー"
      }
    },
    {
      id: "w13", gender: "women", tags: ["cut", "perm"], badge: "CUT & PERM",
      img: "assets/w13_layered_perm_42.jpg",
      ig: "https://www.instagram.com/reel/DZ7L9FSSLml/",
      en: "Layered C-Curl Perm",
      name: { ko: "하이 레이어드 C컬펌", en: "High Layered C-Curl Perm", zh: "高层次柔美C卷烫", ja: "ハイレイヤーCカールパーマ" },
      desc: {
        ko: "무게는 덜어내고 결은 살려 시간이 지나도 예쁜 자연스러운 볼륨 펌.",
        en: "Lightened ends and natural C-curl volume that stays gorgeous week after week.",
        zh: "减轻发尾重量并突出光泽顺滑度，持久保持优雅蓬松感。",
        ja: "重さを取り除き、毛流れと自然なボリュームが長持ちするパーマ。"
      },
      point: {
        ko: "곱슬기가 있거나 부시시한 모발도 매끈하고 탄력 있는 C컬로 정돈",
        en: "Tames frizz into sleek, bouncy C-curls",
        zh: "自然卷或毛躁发质也能打理得顺滑有弹性",
        ja: "クセや広がりを抑え、艶やかで弾力のあるCカールに整えます"
      }
    }
  ];

  let lang = "ko";
  let genderFilter = "all";
  let tagFilter = "all";
  let picks = new Set();
  let modalIndex = 0;
  let currentList = STYLES;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    const t = I18N[l];
    $("#s-title").textContent = t.title;
    $("#s-sub").textContent = t.sub;
    $("#stat-men").textContent = t.statMen;
    $("#stat-women").textContent = t.statWomen;
    $("#stat-curated").textContent = t.statCurated;
    $("#tab-all").textContent = t.tabAll;
    $("#tab-men").textContent = t.tabMen;
    $("#tab-women").textContent = t.tabWomen;
    $("#chip-all").textContent = t.chipAll;
    $("#chip-cut").textContent = t.chipCut;
    $("#chip-perm").textContent = t.chipPerm;
    $("#chip-color").textContent = t.chipColor;
    $("#g-kicker").textContent = t.gKicker;
    $("#foot-sub").textContent = t.footSub;
    $("#foot-menu").textContent = t.footMenu;
    $("#foot-book").textContent = t.footBook;
    $("#pick-clear").textContent = t.pickClear;
    $("#pick-compare").textContent = t.pickCompare;
    $("#cmp-title").textContent = t.cmpTitle;
    $("#md-point-label").textContent = t.pointLabel;
    $$(".lang").forEach((b) => b.classList.toggle("is-on", b.dataset.lang === l));
    render();
    if (!$("#detail-modal").hidden) openModal(modalIndex);
    if (!$("#compare-modal").hidden) openCompare();
  }

  function filtered() {
    return STYLES.filter((s) => {
      if (genderFilter !== "all" && s.gender !== genderFilter) return false;
      if (tagFilter !== "all" && !s.tags.includes(tagFilter)) return false;
      return true;
    });
  }

  function render() {
    const t = I18N[lang];
    currentList = filtered();
    $("#g-title").textContent =
      genderFilter === "men" ? t.gTitleMen : genderFilter === "women" ? t.gTitleWomen : t.gTitleAll;
    $("#g-count").textContent = `${currentList.length}${t.countUnit}`;

    const grid = $("#style-grid");
    grid.innerHTML = currentList
      .map((s, idx) => {
        const picked = picks.has(s.id);
        const cat = s.gender === "men" ? t.catMen : t.catWomen;
        return `
          <article class="card ${picked ? "is-picked" : ""}" data-idx="${idx}">
            <div class="thumb-wrap" data-open="${idx}">
              <img src="${s.img}" alt="${s.name[lang]}" loading="lazy" decoding="async">
              <div class="badge-row"><span class="badge">${s.badge}</span></div>
              <button type="button" class="pick-btn ${picked ? "is-on" : ""}" data-pick="${s.id}" aria-label="Pick">
                ${picked ? "♥" : "♡"}
              </button>
            </div>
            <div class="card-body" data-open="${idx}">
              <p class="card-cat">${cat} · ${s.badge}</p>
              <h3 class="card-title">${s.name[lang]}</h3>
              ${lang !== "en" ? `<p class="card-sub">${s.en}</p>` : ""}
              <p class="card-desc">${s.desc[lang]}</p>
            </div>
          </article>
        `;
      })
      .join("");

    updatePickBar();
  }

  function updatePickBar() {
    const bar = $("#pick-bar");
    if (picks.size === 0) {
      bar.hidden = true;
    } else {
      bar.hidden = false;
      $("#pick-bar-text").textContent = I18N[lang].pickBar(picks.size);
    }
  }

  function togglePick(id) {
    if (picks.has(id)) picks.delete(id);
    else picks.add(id);
    render();
    if (!$("#detail-modal").hidden) {
      const cur = currentList[modalIndex];
      if (cur && cur.id === id) syncModalPick(cur.id);
    }
  }

  function syncModalPick(id) {
    const btn = $("#md-pick-btn");
    const on = picks.has(id);
    btn.classList.toggle("is-on", on);
    btn.textContent = on ? I18N[lang].pickAdded : I18N[lang].pickAdd;
  }

  function openModal(idx) {
    if (!currentList.length) return;
    modalIndex = (idx + currentList.length) % currentList.length;
    const s = currentList[modalIndex];
    const t = I18N[lang];
    $("#md-img").src = s.img;
    $("#md-img").alt = s.name[lang];
    $("#md-meta").textContent = `${s.gender === "men" ? t.catMen : t.catWomen} · ${s.badge}`;
    $("#md-title").textContent = s.name[lang];
    $("#md-en").textContent = lang !== "en" ? s.en : "";
    $("#md-desc").textContent = s.desc[lang];
    $("#md-point").textContent = s.point[lang];
    $("#md-ig").href = s.ig;
    $("#md-pick-btn").dataset.id = s.id;
    syncModalPick(s.id);
    $("#detail-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    $("#detail-modal").hidden = true;
    document.body.style.overflow = "";
  }

  function openCompare() {
    const pickedItems = STYLES.filter((s) => picks.has(s.id));
    $("#compare-grid").innerHTML = pickedItems
      .map(
        (s) => `
      <div class="cmp-item">
        <img src="${s.img}" alt="${s.name[lang]}">
        <div class="cmp-info">
          <p class="card-cat">${s.badge}</p>
          <p class="cmp-name">${s.name[lang]}</p>
          <p class="cmp-point">${s.point[lang]}</p>
        </div>
      </div>
    `
      )
      .join("");
    $("#compare-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCompare() {
    $("#compare-modal").hidden = true;
    document.body.style.overflow = "";
  }

  // Events
  $$(".lang").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  $$(".tab").forEach((b) =>
    b.addEventListener("click", () => {
      genderFilter = b.dataset.gender;
      $$(".tab").forEach((x) => x.classList.toggle("is-on", x === b));
      render();
    })
  );
  $$(".chip").forEach((b) =>
    b.addEventListener("click", () => {
      tagFilter = b.dataset.tag;
      $$(".chip").forEach((x) => x.classList.toggle("is-on", x === b));
      render();
    })
  );

  $("#style-grid").addEventListener("click", (e) => {
    const pickBtn = e.target.closest("[data-pick]");
    if (pickBtn) {
      e.stopPropagation();
      togglePick(pickBtn.dataset.pick);
      return;
    }
    const openEl = e.target.closest("[data-open]");
    if (openEl) openModal(Number(openEl.dataset.open));
  });

  $("#md-pick-btn").addEventListener("click", (e) => togglePick(e.currentTarget.dataset.id));
  $("#md-prev").addEventListener("click", () => openModal(modalIndex - 1));
  $("#md-next").addEventListener("click", () => openModal(modalIndex + 1));
  $$("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
  $$("[data-close-cmp]").forEach((el) => el.addEventListener("click", closeCompare));
  $("#pick-clear").addEventListener("click", () => {
    picks.clear();
    render();
  });
  $("#pick-compare").addEventListener("click", openCompare);

  document.addEventListener("keydown", (e) => {
    if (!$("#detail-modal").hidden) {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") openModal(modalIndex - 1);
      if (e.key === "ArrowRight") openModal(modalIndex + 1);
    } else if (!$("#compare-modal").hidden && e.key === "Escape") {
      closeCompare();
    }
  });

  applyLang("ko");
})();
