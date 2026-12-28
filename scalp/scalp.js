/* JUNO HAIR Myeongdong — Scalp Analysis & Solution.
   Four languages (ko · en · zh · ja). Foreign modes keep the Korean original
   beside procedure and product names so the stylist and client read together.
   Pixel analysis runs fully in the browser (Canvas 2D), no external API keys. */
(function () {
  'use strict';

  /* =====================================================================
     1. LANGUAGE STRINGS
     ===================================================================== */

  var STR = {
    ko: {
      docTitle: 'JUNO HAIR · 두피 진단 & 솔루션',
      desc: 'JUNO HAIR 명동예술극장점 · 박사무엘 스타일리스트 — 실시간 두피 진단 & 1:1 맞춤 케어 추천',
      heroSub: '실시간 두피 진단 · 1:1 맞춤 케어 처방',
      menuLink: '메뉴판',
      footMenu: '메뉴판',
      footTria: '트리아밀리아',
      tabCamera: '실시간 카메라',
      tabUpload: '사진 업로드',
      tabSample: '샘플 체험',
      camIdle: '카메라를 켜면 이곳에 실시간 두피 영상이 나타납니다',
      liveLabel: '실시간 분석 · 0.5초',
      mSebumShort: '유분', mFlakesShort: '각질', mRedShort: '홍조', mDensityShort: '밀도',
      camSelect: '두피카메라 선택',
      camStart: '카메라 시작',
      camStop: '카메라 끄기',
      camFlip: '전면/후면 전환',
      camCapture: '📸 현재 화면 정밀 진단',
      camHint: 'USB-C 유선 두피카메라나 아이패드 카메라를 선택하세요. 처음 한 번만 브라우저 권한에서 ‘허용’을 눌러 주세요.',
      camNone: '연결된 카메라 없음',
      camDefault: '카메라',
      goUpload: '사진 업로드로 이동',
      goSample: '샘플로 체험',
      noticeDenied: '카메라 권한이 거부되었어요. 사파리 주소창의 ‘AA’ → 웹사이트 설정에서 카메라를 허용한 뒤 다시 시도하거나, 아래 사진 업로드·샘플로 이어서 진단해 보세요.',
      noticeNotFound: '연결된 카메라를 찾지 못했어요. USB-C 두피카메라를 아이패드에 꽂은 뒤 새로고침(↻)하고 다시 시도하거나, 사진 업로드로 진단해 주세요.',
      noticeBusy: '카메라가 다른 앱에서 사용 중이에요. 두피카메라 앱이나 카메라 앱을 닫고 다시 시도해 주세요.',
      noticeInsecure: '카메라는 HTTPS 보안 페이지에서만 열려요. 대신 사진 업로드나 샘플로 바로 진단해 보세요.',
      noticeUnsupported: '이 브라우저에서는 카메라 연결을 지원하지 않아요. 사진 업로드나 샘플로 바로 진단해 보세요.',
      noticeFail: '카메라를 여는 중 문제가 생겼어요. 잠시 후 다시 시도하거나, 사진 업로드·샘플로 이어서 진단해 보세요.',
      upTitle: '두피 현미경 사진을 선택하세요',
      upSub: '정수리 · 측두부 · 후두부 순서로 최대 3장까지 올리면 바로 분석합니다.',
      upBtn: '사진 선택',
      upHint: '무선 Wi-Fi 두피카메라 앱에서 찍어 사진첩에 저장한 사진을 불러오면 됩니다.',
      upMax: '사진은 최대 3장까지 분석할 수 있어요.',
      upReadFail: '사진을 불러오지 못했어요. 다른 사진으로 다시 시도해 주세요.',
      upAnalyzing: '분석 중…',
      zoneCrown: '정수리', zoneTemple: '측두부', zoneOcciput: '후두부',
      removeLabel: '삭제',
      sampleLead: '카메라 없이도 합성 두피 이미지로 진단 흐름을 바로 체험해 볼 수 있어요. 카드를 누르면 즉시 분석합니다.',
      smpOily: '지성 · 피지형', smpOilyD: '번들거리는 반사광과 모공 주변 피지가 보이는 타입',
      smpDry: '건성 · 각질형', smpDryD: '당김과 미세 각질 입자가 보이는 건조 타입',
      smpSens: '민감 · 홍조형', smpSensD: '붉은기와 열감 반응이 올라온 예민한 타입',
      smpHealthy: '건강 두피', smpHealthyD: '유수분 밸런스와 모발 밀도가 좋은 컨디션',
      sampleCta: '즉시 체험하기 →',
      reportTitle: '두피 진단 리포트',
      newDiag: '새로 진단',
      srcCamera: '실시간 카메라 캡처', srcUpload: '업로드 사진', srcSample: '샘플 이미지 · 시연용',
      vOriginal: '원본', vHeat: '문제 영역', vSplit: '비교',
      overallLabel: '종합 두피 점수',
      typeHealthy: '건강 두피', typeOily: '지성 피지형', typeDry: '건성 각질형', typeSensitive: '민감 홍조형', typeComplex: '복합 케어 필요형',
      typeHealthyLine: '유수분 밸런스와 모발 밀도가 모두 안정적인 건강한 두피입니다.',
      typeOilyLine: '피지 반사광이 많고 모공 주변에 유분이 몰려 있는 지성 두피입니다.',
      typeDryLine: '각질과 건조 신호가 높아 두피 장벽 보습이 필요한 상태입니다.',
      typeSensitiveLine: '붉은기와 열감 반응이 높아 진정·장벽 케어가 필요한 민감 두피입니다.',
      typeComplexLine: '두 가지 이상의 고민이 함께 보여 균형 잡힌 복합 케어가 필요한 상태입니다.',
      mSebum: '유분 · 피지', mFlakes: '각질 · 건조', mRedness: '홍조 · 민감', mDensity: '모공 · 모발 밀도',
      lvGood: '양호', lvMid: '주의', lvHigh: '높음',
      densHigh: '촘촘', densMid: '보통', densLow: '얇음',
      findSebumLow: '피지 반사광이 적어 유분 밸런스가 양호합니다.',
      findSebumMid: '약간의 유분 광택이 보여 주간 세정 관리가 도움이 됩니다.',
      findSebumHigh: '피지 반사광과 유분이 넓게 분포해 모공 막힘을 관리해야 합니다.',
      findFlakesLow: '각질·건조 입자가 거의 보이지 않습니다.',
      findFlakesMid: '미세 각질이 일부 보여 보습 케어를 더하면 좋습니다.',
      findFlakesHigh: '밝은 각질 입자가 많이 보여 건조한 두피 장벽 회복이 필요합니다.',
      findRedLow: '붉은기와 열감 반응이 낮아 안정적인 상태입니다.',
      findRedMid: '약간의 붉은기가 보여 자극 없는 진정 케어가 좋습니다.',
      findRedHigh: '붉은 혈관성 픽셀과 열감이 높아 즉각적인 진정이 필요합니다.',
      findDensHigh: '어두운 모발 스트랜드와 모공 대비가 촘촘해 밀도가 풍부합니다.',
      findDensMid: '모발 밀도는 보통 수준으로, 모근 볼륨 관리를 더하면 좋습니다.',
      findDensLow: '모발 스트랜드가 드물어 모근 강화와 두피 영양 케어가 필요합니다.',
      solTitle: '오늘의 두피를 위한 맞춤 처방',
      solLeadTpl: '‘{type}’ 진단 결과에 맞춰 매장 케어와 홈케어를 1:1로 매칭했습니다.',
      salonTitle: '매장 살롱 케어 추천',
      menuBtn: '메뉴판에서 전체 보기 →',
      careBtn: '메뉴판에서 보기',
      rank1: '1순위', rank2: '2순위',
      officialPrice: '공식 정가 기준',
      homeTitle: '트리아밀리아 홈케어 루틴',
      triaBtn: '트리아밀리아 전체 제품 보기 →',
      homeLead: '매장 케어의 효과를 집에서 매일 이어 가는 홈케어 제품입니다.',
      stepShampoo: 'STEP 1 · 데일리 세정',
      stepPack: 'STEP 2 · 주 1~2회 팩',
      stepEssence: 'STEP 3 · 세정 후 데일리',
      stepBrush: 'TOOL · 샴푸와 함께',
      saveTitle: '진단 리포트 이미지 저장',
      saveDesc: '고객 이름과 두피 사진, 진단 점수, 추천 케어를 한 장의 이미지로 만들어 사진첩이나 공유 시트로 보낼 수 있어요.',
      nameLabel: '고객 이름 (선택)',
      namePh: '고객 이름을 입력하세요',
      saveBtn: '📸 진단 리포트 이미지 저장',
      saveMaking: '리포트 만드는 중…',
      saveFail: '리포트 이미지를 만들지 못했어요. 다시 시도해 주세요.',
      disclaimer: '이 진단은 상담을 돕기 위한 참고용 스크리닝이며 의학적 진단이 아닙니다.',
      guestName: '고객',
      modalTitle: '진단 리포트',
      modalHint: '이미지를 길게 눌러 ‘사진에 추가’를 선택해도 바로 저장할 수 있어요.',
      shareBtn: '공유 · 사진에 저장',
      downloadBtn: '이미지 다운로드',
      shareTitle: '두피 진단 리포트',
      shareFallbackToast: '이미지를 길게 눌러 ‘사진에 추가’로 저장할 수 있어요.',
      downloadToast: '이미지 저장을 시작했어요. 안 되면 이미지를 길게 눌러 저장하세요.',
      filePrefix: '두피진단',
      pngClient: 'CLIENT', pngScore: 'OVERALL SCALP SCORE', pngInd: 'SCALP INDICATORS', pngCare: 'RECOMMENDED IN-SALON CARE', pngHome: 'TRIA MILIA HOME CARE'
    },
    en: {
      docTitle: 'JUNO HAIR · Scalp Analysis & Solution',
      desc: 'JUNO HAIR Myeongdong Theater · Stylist Samuel Park — real-time scalp analysis & 1:1 care prescription',
      heroSub: 'Real-Time Scalp Diagnosis · Tailored 1:1 Care',
      menuLink: 'Menu',
      footMenu: 'Menu',
      footTria: 'TRIA MILIA',
      tabCamera: 'Live Camera',
      tabUpload: 'Photo Upload',
      tabSample: 'Sample Demo',
      camIdle: 'Turn on the camera to see the live scalp view here',
      liveLabel: 'Live scan · 0.5s',
      mSebumShort: 'Oil', mFlakesShort: 'Flakes', mRedShort: 'Redness', mDensityShort: 'Density',
      camSelect: 'Select scalp camera',
      camStart: 'Start Camera',
      camStop: 'Stop Camera',
      camFlip: 'Flip Camera',
      camCapture: '📸 Capture & Analyze Frame',
      camHint: 'Choose a USB-C wired scalp camera or your device camera. Allow camera access once when the browser asks.',
      camNone: 'No camera found',
      camDefault: 'Camera',
      goUpload: 'Go to Photo Upload',
      goSample: 'Try a Sample',
      noticeDenied: 'Camera permission was denied. Allow camera access in Safari (AA menu → Website Settings) or Settings → Safari, then try again — or continue with Photo Upload or a Sample below.',
      noticeNotFound: 'No camera found. Plug the USB-C scalp camera into the iPad, tap refresh (↻) and try again — or use Photo Upload.',
      noticeBusy: 'The camera is being used by another app. Close the scalp camera or camera app and try again.',
      noticeInsecure: 'The camera only opens on a secure HTTPS page. Use Photo Upload or a Sample instead.',
      noticeUnsupported: 'This browser does not support live camera access. Use Photo Upload or a Sample instead.',
      noticeFail: 'Something went wrong while opening the camera. Try again in a moment, or continue with Photo Upload or a Sample.',
      upTitle: 'Choose scalp microscope photos',
      upSub: 'Up to 3 photos (crown, temple, occiput) are analyzed instantly.',
      upBtn: 'Select Photos',
      upHint: 'Use photos taken in your wireless Wi-Fi scalp camera app and saved to Photos.',
      upMax: 'Up to 3 photos can be analyzed.',
      upReadFail: 'Could not read the photo. Please try another image.',
      upAnalyzing: 'Analyzing…',
      zoneCrown: 'Crown', zoneTemple: 'Temple', zoneOcciput: 'Occiput',
      removeLabel: 'Remove',
      sampleLead: 'Try the full diagnosis flow without a camera using synthetic scalp images. Tap a card to analyze instantly.',
      smpOily: 'Oily · Sebum', smpOilyD: 'Shiny reflection with sebum gathered around the pores',
      smpDry: 'Dry · Flakes', smpDryD: 'Tightness with fine white flakes on a dry scalp',
      smpSens: 'Sensitive · Redness', smpSensD: 'Redness and heat signals on a sensitized scalp',
      smpHealthy: 'Healthy Scalp', smpHealthyD: 'Balanced oil–moisture with strong hair density',
      sampleCta: 'Try now →',
      reportTitle: 'Scalp Diagnosis Report',
      newDiag: 'New scan',
      srcCamera: 'Live camera capture', srcUpload: 'Uploaded photo', srcSample: 'Sample image · demo',
      vOriginal: 'Original', vHeat: 'Problem Areas', vSplit: 'Compare',
      overallLabel: 'Overall Scalp Score',
      typeHealthy: 'Healthy Scalp', typeOily: 'Oily · Sebum Type', typeDry: 'Dry · Flake Type', typeSensitive: 'Sensitive · Redness Type', typeComplex: 'Combination Care Needed',
      typeHealthyLine: 'A healthy scalp with balanced oil–moisture and strong hair density.',
      typeOilyLine: 'Excess sebum reflects light and gathers around the pores — an oily scalp.',
      typeDryLine: 'Flakes and dryness signals are high — the scalp barrier needs hydration.',
      typeSensitiveLine: 'Redness and heat signals are elevated — a sensitive scalp needing calming care.',
      typeComplexLine: 'Two or more concerns appear together — balanced combination care is needed.',
      mSebum: 'Sebum · Oil', mFlakes: 'Flakes · Dryness', mRedness: 'Redness · Sensitivity', mDensity: 'Pore · Hair Density',
      lvGood: 'Good', lvMid: 'Caution', lvHigh: 'High',
      densHigh: 'Dense', densMid: 'Normal', densLow: 'Thin',
      findSebumLow: 'Little specular reflection — oil balance looks good.',
      findSebumMid: 'Some oily sheen shows — a daytime cleansing routine helps.',
      findSebumHigh: 'Sebum shine is widely spread — clogged pores need attention.',
      findFlakesLow: 'Almost no flake or dryness particles detected.',
      findFlakesMid: 'Some fine flakes appear — extra hydration will help.',
      findFlakesHigh: 'Many bright flake particles — the dry scalp barrier needs restoring.',
      findRedLow: 'Low redness and heat response — calm and stable.',
      findRedMid: 'Mild redness appears — gentle calming care is recommended.',
      findRedHigh: 'High red vascular pixels and heat — immediate soothing is needed.',
      findDensHigh: 'Dense dark strands and pore contrast — strong hair density.',
      findDensMid: 'Hair density is moderate — root volume care can help.',
      findDensLow: 'Sparse strands detected — root strengthening and scalp nutrition are needed.',
      solTitle: 'Your Tailored Prescription',
      solLeadTpl: 'Matched 1:1 in-salon care and home care for the “{type}” diagnosis.',
      salonTitle: 'Recommended In-Salon Care',
      menuBtn: 'View Full Menu →',
      careBtn: 'View on Menu',
      rank1: '1ST CHOICE', rank2: '2ND CHOICE',
      officialPrice: 'Official price',
      homeTitle: 'TRIA MILIA Home Care Routine',
      triaBtn: 'View All TRIA MILIA Products →',
      homeLead: 'Home-care products that keep the salon results going every day.',
      stepShampoo: 'STEP 1 · Daily cleanse',
      stepPack: 'STEP 2 · 1–2× weekly pack',
      stepEssence: 'STEP 3 · Daily after wash',
      stepBrush: 'TOOL · Use with shampoo',
      saveTitle: 'Save Diagnosis Report',
      saveDesc: 'Creates a single image with the client name, scalp photo, scores and recommended care — save to Photos or share.',
      nameLabel: 'Client name (optional)',
      namePh: 'Enter client name',
      saveBtn: '📸 Save Report Image',
      saveMaking: 'Building report…',
      saveFail: 'Could not create the report image. Please try again.',
      disclaimer: 'This screening is for consultation reference only and is not a medical diagnosis.',
      guestName: 'Guest',
      modalTitle: 'Diagnosis Report',
      modalHint: 'You can also long-press the image and choose “Save to Photos”.',
      shareBtn: 'Share · Save to Photos',
      downloadBtn: 'Download Image',
      shareTitle: 'Scalp Diagnosis Report',
      shareFallbackToast: 'Long-press the image and choose “Save to Photos”.',
      downloadToast: 'Image download started. If not, long-press the image to save.',
      filePrefix: 'ScalpReport',
      pngClient: 'CLIENT', pngScore: 'OVERALL SCALP SCORE', pngInd: 'SCALP INDICATORS', pngCare: 'RECOMMENDED IN-SALON CARE', pngHome: 'TRIA MILIA HOME CARE'
    },
    zh: {
      docTitle: 'JUNO HAIR · 头皮检测与护理方案',
      desc: 'JUNO HAIR 明洞艺术剧场店 · 造型师 Samuel Park — 实时头皮检测与一对一专属护理方案',
      heroSub: '实时头皮检测 · 一对一专属护理方案',
      menuLink: '菜单',
      footMenu: '菜单',
      footTria: 'TRIA MILIA',
      tabCamera: '实时镜头',
      tabUpload: '上传照片',
      tabSample: '示例体验',
      camIdle: '开启摄像头后，实时头皮画面会显示在这里',
      liveLabel: '实时分析 · 0.5秒',
      mSebumShort: '油脂', mFlakesShort: '角质', mRedShort: '泛红', mDensityShort: '密度',
      camSelect: '选择头皮摄像头',
      camStart: '开启摄像头',
      camStop: '关闭摄像头',
      camFlip: '切换前后镜头',
      camCapture: '📸 精测当前画面',
      camHint: '请选择 USB-C 有线头皮摄像头或设备摄像头。浏览器询问时点击一次“允许”即可。',
      camNone: '未发现摄像头',
      camDefault: '摄像头',
      goUpload: '前往上传照片',
      goSample: '体验示例',
      noticeDenied: '摄像头权限被拒绝。请在 Safari 地址栏的“AA”→ 网站设置中允许摄像头，或直接用下方的上传照片／示例继续检测。',
      noticeNotFound: '未找到摄像头。请将 USB-C 头皮摄像头插入 iPad，点击刷新(↻)后重试，或使用上传照片。',
      noticeBusy: '摄像头正被其他应用占用。请关闭头皮摄像头 App 或相机 App 后重试。',
      noticeInsecure: '摄像头仅能在 HTTPS 安全页面中开启。请改用上传照片或示例体验。',
      noticeUnsupported: '此浏览器不支持摄像头实时连接。请改用上传照片或示例体验。',
      noticeFail: '开启摄像头时出现问题。请稍后重试，或使用上传照片／示例继续。',
      upTitle: '请选择头皮显微照片',
      upSub: '按头顶、颞部、后枕部顺序最多上传3张，立即分析。',
      upBtn: '选择照片',
      upHint: '选择在无线 Wi-Fi 头皮摄像头 App 中拍摄并保存到相册的照片即可。',
      upMax: '最多可分析3张照片。',
      upReadFail: '无法读取照片，请换一张重试。',
      upAnalyzing: '分析中…',
      zoneCrown: '头顶', zoneTemple: '颞部', zoneOcciput: '后枕部',
      removeLabel: '删除',
      sampleLead: '无需摄像头，也可用合成头皮图像立即体验完整检测流程。点击卡片即可分析。',
      smpOily: '油性 · 皮脂型', smpOilyD: '反光油腻、毛孔周围可见皮脂堆积',
      smpDry: '干性 · 角质型', smpDryD: '紧绷感与细碎角质颗粒明显的干燥类型',
      smpSens: '敏感 · 泛红型', smpSensD: '泛红与燥热反应明显的敏感类型',
      smpHealthy: '健康头皮', smpHealthyD: '水油平衡与毛发密度俱佳的状态',
      sampleCta: '立即体验 →',
      reportTitle: '头皮检测报告',
      newDiag: '重新检测',
      srcCamera: '实时摄像头截取', srcUpload: '上传照片', srcSample: '示例图片 · 演示用',
      vOriginal: '原图', vHeat: '问题区域', vSplit: '对比',
      overallLabel: '综合头皮评分',
      typeHealthy: '健康头皮', typeOily: '油性皮脂型', typeDry: '干性角质型', typeSensitive: '敏感泛红型', typeComplex: '复合护理需求型',
      typeHealthyLine: '水油平衡与毛发密度都处于稳定状态，是健康的头皮。',
      typeOilyLine: '皮脂反光明显、毛孔周围油脂堆积的油性头皮。',
      typeDryLine: '角质与干燥信号偏高，头皮屏障需要补水保湿。',
      typeSensitiveLine: '泛红与燥热反应偏高，是需要舒缓与屏障护理的敏感头皮。',
      typeComplexLine: '同时出现两种以上困扰，需要均衡的复合护理。',
      mSebum: '油脂 · 皮脂', mFlakes: '角质 · 干燥', mRedness: '泛红 · 敏感', mDensity: '毛孔 · 毛发密度',
      lvGood: '良好', lvMid: '注意', lvHigh: '偏高',
      densHigh: '浓密', densMid: '普通', densLow: '稀疏',
      findSebumLow: '皮脂反光少，油脂平衡良好。',
      findSebumMid: '有轻微油光，日常清洁护理会有帮助。',
      findSebumHigh: '皮脂反光与油脂分布较广，需要管理毛孔堵塞。',
      findFlakesLow: '几乎看不到角质与干燥颗粒。',
      findFlakesMid: '可见少量细碎角质，建议加强保湿护理。',
      findFlakesHigh: '可见大量亮白角质颗粒，干燥的头皮屏障需要修复。',
      findRedLow: '泛红与燥热反应低，状态稳定。',
      findRedMid: '有轻微泛红，适合温和舒缓护理。',
      findRedHigh: '红色血管性像素与燥热偏高，需要及时舒缓。',
      findDensHigh: '深色发丝与毛孔对比密集，毛发密度丰富。',
      findDensMid: '毛发密度中等，可加强发根蓬松护理。',
      findDensLow: '发丝较稀疏，需要强韧发根与头皮营养护理。',
      solTitle: '专属头皮护理方案',
      solLeadTpl: '根据“{type}”检测结果，一对一匹配沙龙护理与家居护理。',
      salonTitle: '推荐沙龙护理',
      menuBtn: '查看完整菜单 →',
      careBtn: '查看菜单详情',
      rank1: '首选', rank2: '次选',
      officialPrice: '官方定价',
      homeTitle: 'TRIA MILIA 家居护理流程',
      triaBtn: '查看 TRIA MILIA 全部产品 →',
      homeLead: '在家每日延续沙龙护理效果的家居护理产品。',
      stepShampoo: 'STEP 1 · 每日清洁',
      stepPack: 'STEP 2 · 每周1~2次护理膜',
      stepEssence: 'STEP 3 · 洗后日常',
      stepBrush: 'TOOL · 配合洗发',
      saveTitle: '保存检测报告图片',
      saveDesc: '将顾客姓名、头皮照片、检测分数与推荐护理制作成一张图片，可保存到相册或分享。',
      nameLabel: '顾客姓名（可选）',
      namePh: '请输入顾客姓名',
      saveBtn: '📸 保存报告图片',
      saveMaking: '正在生成报告…',
      saveFail: '无法生成报告图片，请重试。',
      disclaimer: '本检测仅供咨询参考，不构成医学诊断。',
      guestName: '顾客',
      modalTitle: '检测报告',
      modalHint: '也可长按图片选择“存储到照片”。',
      shareBtn: '分享 · 保存到相册',
      downloadBtn: '下载图片',
      shareTitle: '头皮检测报告',
      shareFallbackToast: '可长按图片选择“存储到照片”。',
      downloadToast: '已开始下载图片。如未保存，请长按图片保存。',
      filePrefix: '头皮检测',
      pngClient: 'CLIENT', pngScore: 'OVERALL SCALP SCORE', pngInd: 'SCALP INDICATORS', pngCare: 'RECOMMENDED IN-SALON CARE', pngHome: 'TRIA MILIA HOME CARE'
    },
    ja: {
      docTitle: 'JUNO HAIR・頭皮診断＆ソリューション',
      desc: 'JUNO HAIR 明洞芸術劇場店・スタイリスト Samuel Park — リアルタイム頭皮診断＆1:1オーダーケア',
      heroSub: 'リアルタイム頭皮診断・1:1オーダーケア',
      menuLink: 'メニュー',
      footMenu: 'メニュー',
      footTria: 'TRIA MILIA',
      tabCamera: 'ライブカメラ',
      tabUpload: '写真アップロード',
      tabSample: 'サンプル体験',
      camIdle: 'カメラを開始すると、ここにリアルタイムの頭皮映像が表示されます',
      liveLabel: 'リアルタイム分析・0.5秒',
      mSebumShort: '皮脂', mFlakesShort: 'フケ', mRedShort: '赤み', mDensityShort: '密度',
      camSelect: '頭皮カメラを選択',
      camStart: 'カメラを開始',
      camStop: 'カメラを停止',
      camFlip: '前後カメラ切替',
      camCapture: '📸 現在の画面を精密診断',
      camHint: 'USB-C 有線頭皮カメラまたは端末のカメラを選択してください。初回のみブラウザの許可で「許可」を押してください。',
      camNone: 'カメラが見つかりません',
      camDefault: 'カメラ',
      goUpload: '写真アップロードへ',
      goSample: 'サンプルで体験',
      noticeDenied: 'カメラの権限が拒否されました。Safariのアドレスバーの「AA」→サイト設定、または設定アプリ→Safariでカメラを許可して再試行するか、下の写真アップロード・サンプルで続けてください。',
      noticeNotFound: 'カメラが見つかりません。USB-C頭皮カメラをiPadに接続し、更新（↻）して再試行するか、写真アップロードをご利用ください。',
      noticeBusy: 'カメラが他のアプリで使用中です。頭皮カメラアプリやカメラアプリを閉じて再試行してください。',
      noticeInsecure: 'カメラはHTTPSの安全なページでのみ開けます。写真アップロードまたはサンプルをご利用ください。',
      noticeUnsupported: 'このブラウザはカメラ接続に対応していません。写真アップロードまたはサンプルをご利用ください。',
      noticeFail: 'カメラを開く際に問題が発生しました。しばらくして再試行するか、写真アップロード・サンプルで続けてください。',
      upTitle: '頭皮マイクロスコープの写真を選択',
      upSub: '頭頂・側頭部・後頭部の順に最大3枚までアップロードすると、すぐに分析します。',
      upBtn: '写真を選択',
      upHint: 'ワイヤレスWi-Fi頭皮カメラアプリで撮影し、写真に保存した画像を選んでください。',
      upMax: '分析できる写真は最大3枚です。',
      upReadFail: '写真を読み込めませんでした。別の画像でお試しください。',
      upAnalyzing: '分析中…',
      zoneCrown: '頭頂', zoneTemple: '側頭部', zoneOcciput: '後頭部',
      removeLabel: '削除',
      sampleLead: 'カメラなしでも合成頭皮画像で診断の流れをすぐ体験できます。カードを押すと即分析します。',
      smpOily: '脂性・皮脂タイプ', smpOilyD: 'テカリと毛穴まわりの皮脂が目立つタイプ',
      smpDry: '乾性・フケタイプ', smpDryD: 'つっぱりと細かなフケが見られる乾燥タイプ',
      smpSens: '敏感・赤みタイプ', smpSensD: '赤みとほてりの反応が高い敏感タイプ',
      smpHealthy: '健康な頭皮', smpHealthyD: '水分・油分のバランスと毛髪密度が良好な状態',
      sampleCta: '今すぐ体験 →',
      reportTitle: '頭皮診断レポート',
      newDiag: '新しく診断',
      srcCamera: 'ライブカメラ撮影', srcUpload: 'アップロード写真', srcSample: 'サンプル画像・デモ用',
      vOriginal: '原本', vHeat: '問題エリア', vSplit: '比較',
      overallLabel: '総合頭皮スコア',
      typeHealthy: '健康な頭皮', typeOily: '脂性・皮脂タイプ', typeDry: '乾性・フケタイプ', typeSensitive: '敏感・赤みタイプ', typeComplex: '複合ケア必要タイプ',
      typeHealthyLine: '水分・油分のバランスと毛髪密度がともに安定した健康な頭皮です。',
      typeOilyLine: '皮脂のテカリが多く、毛穴まわりに油分がたまっている脂性頭皮です。',
      typeDryLine: 'フケと乾燥のサインが高く、頭皮バリアの保湿が必要な状態です。',
      typeSensitiveLine: '赤みとほてりの反応が高く、鎮静とバリアケアが必要な敏感頭皮です。',
      typeComplexLine: '2つ以上の悩みが同時に見られ、バランスの取れた複合ケアが必要な状態です。',
      mSebum: '皮脂・油分', mFlakes: 'フケ・乾燥', mRedness: '赤み・敏感', mDensity: '毛穴・毛髪密度',
      lvGood: '良好', lvMid: '注意', lvHigh: '高め',
      densHigh: '密', densMid: '普通', densLow: '薄め',
      findSebumLow: '皮脂のテカリが少なく、油分バランスは良好です。',
      findSebumMid: 'やや油分のテカリがあり、日中の洗浄ケアが効果的です。',
      findSebumHigh: '皮脂のテカリと油分が広く分布し、毛穴詰まりのケアが必要です。',
      findFlakesLow: 'フケや乾燥の粒子はほとんど見られません。',
      findFlakesMid: '細かなフケが少し見られ、保湿ケアを足すと良いでしょう。',
      findFlakesHigh: '明るいフケ粒子が多く、乾燥した頭皮バリアの回復が必要です。',
      findRedLow: '赤みやほてりの反応が低く、安定した状態です。',
      findRedMid: '軽い赤みが見られ、低刺激の鎮静ケアがおすすめです。',
      findRedHigh: '赤い血管性ピクセルとほてりが高く、早めの鎮静が必要です。',
      findDensHigh: '濃い毛髪ストランドと毛穴のコントラストが密で、密度は良好です。',
      findDensMid: '毛髪密度は普通レベルで、根元のボリュームケアがおすすめです。',
      findDensLow: '毛髪ストランドがまばらで、毛根強化と頭皮栄養ケアが必要です。',
      solTitle: '今日の頭皮に合わせたオーダー処方',
      solLeadTpl: '「{type}」の診断結果に合わせて、サロンケアとホームケアを1:1でマッチングしました。',
      salonTitle: 'サロンケアのおすすめ',
      menuBtn: 'メニューをすべて見る →',
      careBtn: 'メニューで見る',
      rank1: '第1位', rank2: '第2位',
      officialPrice: '公式価格',
      homeTitle: 'TRIA MILIA ホームケアルーティン',
      triaBtn: 'TRIA MILIA 全製品を見る →',
      homeLead: 'サロンケアの効果をご家庭で毎日続けるホームケア製品です。',
      stepShampoo: 'STEP 1・毎日の洗浄',
      stepPack: 'STEP 2・週1〜2回パック',
      stepEssence: 'STEP 3・洗髪後のデイリー',
      stepBrush: 'TOOL・シャンプーと一緒に',
      saveTitle: '診断レポートを画像で保存',
      saveDesc: 'お客様名・頭皮写真・診断スコア・おすすめケアを1枚の画像にして、写真に保存や共有ができます。',
      nameLabel: 'お客様名（任意）',
      namePh: 'お客様名を入力',
      saveBtn: '📸 レポート画像を保存',
      saveMaking: 'レポートを作成中…',
      saveFail: 'レポート画像を作成できませんでした。再試行してください。',
      disclaimer: 'この診断はカウンセリングのための参考スクリーニングであり、医学的診断ではありません。',
      guestName: 'お客様',
      modalTitle: '診断レポート',
      modalHint: '画像を長押しして「写真に追加」でも保存できます。',
      shareBtn: '共有・写真に保存',
      downloadBtn: '画像をダウンロード',
      shareTitle: '頭皮診断レポート',
      shareFallbackToast: '画像を長押しして「写真に追加」で保存できます。',
      downloadToast: '画像の保存を開始しました。保存されない場合は画像を長押ししてください。',
      filePrefix: '頭皮診断',
      pngClient: 'CLIENT', pngScore: 'OVERALL SCALP SCORE', pngInd: 'SCALP INDICATORS', pngCare: 'RECOMMENDED IN-SALON CARE', pngHome: 'TRIA MILIA HOME CARE'
    }
  };

  /* =====================================================================
     2. CATALOGS — salon care, matching reasons, home care, samples
     ===================================================================== */

  var CARE = {
    hayashi: {
      anchor: '#scalp', price: 150000,
      name: { ko: '하야시 두피케어', en: 'Hayashi Scalp Care', zh: 'Hayashi 头皮护理', ja: 'ハヤシ スカルプケア' },
      sub: {
        ko: '히노키티올 12단계 두피 리추얼', en: 'Hinokithiol 12-step scalp ritual',
        zh: '桧木醇 12 步头皮护理', ja: 'ヒノキチオール 12ステップ スカルプケア'
      },
      steps: {
        ko: ['히노키 샴푸 — 두피 세정', '히노키 컨디셔너 — 두피 밸런스', '히노키 플러스 — 두피 진정', 'HC+ 앰플 — 두피 영양'],
        en: ['Hinoki Shampoo — cleanse', 'Hinoki Conditioner — balance', 'Hinoki Plus — soothe', 'HC+ Ampoule — nourish'],
        zh: ['桧木洗发水 — 清洁', '桧木护发素 — 平衡', '桧木 Plus — 舒缓', 'HC+ 安瓶 — 滋养'],
        ja: ['ヒノキシャンプー — 洗浄', 'ヒノキコンディショナー — バランス', 'ヒノキプラス — 鎮静', 'HC+ アンプル — 栄養']
      }
    },
    headspa: {
      anchor: '#headspa', price: 200000,
      name: { ko: '줄기세포 아로마 헤드스파', en: 'Stem Cell Aroma Head Spa', zh: '干细胞香氛头部水疗', ja: 'ステムセル アロマ ヘッドスパ' },
      sub: {
        ko: '17단계 두피 디톡스 & 릴랙제이션', en: '17-step scalp detox & relaxation',
        zh: '17 步头皮排毒与放松', ja: '17ステップ 頭皮デトックス＆リラクゼーション'
      },
      steps: {
        ko: ['샴푸 — 첫 세정', '티트리 스크럽 — 각질·피지 정돈', '줄기세포 세럼 — 두피 활력', '두피 토닉 — 진정·밸런스', '아로마 오일 — 릴랙제이션'],
        en: ['Shampoo — first cleanse', 'Tea Tree Scrub — flakes & sebum', 'Stem Cell Serum — scalp vitality', 'Scalp Tonic — calm & balance', 'Aroma Oil — relaxation'],
        zh: ['洗发 — 初次清洁', '茶树磨砂 — 角质与皮脂调理', '干细胞精华 — 头皮活力', '头皮爽肤水 — 舒缓平衡', '香氛精油 — 放松'],
        ja: ['シャンプー — ファーストクレンジング', 'ティーツリースクラブ — フケ・皮脂ケア', 'ステムセルセラム — 頭皮活力', 'スカルプトニック — 鎮静バランス', 'アロマオイル — リラクゼーション']
      }
    },
    solution: {
      anchor: '#clinic', price: 200000,
      name: { ko: '살롱 솔루션 헤어 클리닉', en: 'Salon Solutions Hair Clinic', zh: '沙龙解决方案护发护理', ja: 'サロンソリューション ヘアクリニック' },
      sub: {
        ko: '시세이도 서브리믹 · 디톡스 / 리페어 / 리포밍', en: 'Shiseido Sublimic · Detox / Repair / Reforming',
        zh: '资生堂 Sublimic · 排毒 / 修护 / 重塑', ja: '資生堂サブリミック・デトックス／リペア／リフォーミング'
      },
      steps: {
        ko: ['Off-Clear — 표면 필링', 'Out-C.A — 칼슘 디톡스', 'Up-Texture · Deep Smooth — 질감 리포밍', 'In-Fill — 맞춤 단백질', 'Wonder Shield · Mask — 보호 코팅'],
        en: ['Off-Clear — surface peeling', 'Out-C.A — calcium detox', 'Up-Texture · Deep Smooth — texture reforming', 'In-Fill — custom protein', 'Wonder Shield · Mask — protective coating'],
        zh: ['Off-Clear — 表面去角质', 'Out-C.A — 钙质排毒', 'Up-Texture · Deep Smooth — 质感重塑', 'In-Fill — 定制蛋白补充', 'Wonder Shield · Mask — 保护涂层'],
        ja: ['オフクリア — 表面ピーリング', 'アウトC.A — カルシウムデトックス', 'アップテクスチャー・ディープスムース — 質感リフォーミング', 'インフィル — オーダーメイドタンパク質', 'ワンダーシールド・マスク — 保護コーティング']
      }
    },
    rebuild: {
      anchor: '#clinic', price: 300000,
      name: { ko: '리빌드 코어', en: 'Re-Build Core Protein Clinic', zh: 'Re-Build 核心蛋白护理', ja: 'リビルド コア プロテインクリニック' },
      sub: {
        ko: 'ES → K → A → D → P 단백질 재건', en: 'ES → K → A → D → P protein rebuild',
        zh: 'ES → K → A → D → P 蛋白重建', ja: 'ES → K → A → D → P タンパク質再建'
      },
      steps: {
        ko: ['ES — 잔류 알칼리 배출', 'K — 케라틴 단백질 충전', 'A — NMF·히알루론산 수분', 'D — pH 등전점 회복', 'P — CMC 지질막 재생'],
        en: ['ES — residual alkali out', 'K — keratin protein refill', 'A — NMF & hyaluronic moisture', 'D — pH isoelectric recovery', 'P — CMC lipid barrier renewal'],
        zh: ['ES — 排出残留碱', 'K — 角蛋白补充', 'A — NMF·透明质酸补水', 'D — pH等电点恢复', 'P — CMC脂质膜再生'],
        ja: ['ES — 残留アルカリ排出', 'K — ケラチンタンパク質補給', 'A — NMF・ヒアルロン酸の水分', 'D — pH等電点回復', 'P — CMC脂質膜再生']
      }
    }
  };

  var REASONS = {
    'oily:hayashi': {
      ko: '피지와 각질이 많은 두피에 히노키티올 성분이 모공 막힘을 정리하고 두피 밸런스를 되찾아 줍니다.',
      en: 'For oily, flaky scalp — hinokithiol clears clogged pores and restores the scalp’s oil–water balance.',
      zh: '针对油脂与角质堆积的头皮，桧木醇成分清理堵塞毛孔，恢复头皮水油平衡。',
      ja: '皮脂とフケの多い頭皮に。ヒノキチオールが毛穴詰まりをすっきり整え、頭皮のバランスを戻します。'
    },
    'oily:headspa': {
      ko: '티트리 스크럽과 두피 토닉으로 피지·각질을 한 번 더 정돈하고 두피 열감을 가라앉혀 오후까지 산뜻하게 유지합니다.',
      en: 'Tea tree scrub and scalp tonic finish the sebum & flake cleanse and cool scalp heat for a fresh scalp until evening.',
      zh: '茶树磨砂与头皮爽肤水进一步清理皮脂角质，并镇静头皮燥热，让清爽持续到傍晚。',
      ja: 'ティーツリースクラブとスカルプトニックで皮脂・フケを仕上げ、頭皮のほてりを鎮めて夕方までさっぱり保ちます。'
    },
    'dry:headspa': {
      ko: '건조한 각질을 스팀과 아로마 오일로 부드럽게 적시고, 5단계 진정 케어로 두피에 수분과 유분 균형을 채워 줍니다.',
      en: 'Steam and aroma oil soften dry flakes, and the 5-step calming ritual replenishes the scalp’s moisture balance.',
      zh: '以蒸汽与香氛精油软化干燥角质，5步舒缓护理为头皮补足水分与油分平衡。',
      ja: '乾いたフケをスチームとアロマオイルで柔らかくほぐし、5ステップの鎮静ケアで頭皮の水分バランスを整えます。'
    },
    'dry:hayashi': {
      ko: '히노키 샴푸·컨디셔너·플러스가 세정 뒤에도 당기지 않도록 두피 보습과 밸런스를 지켜 줍니다.',
      en: 'Hinoki Shampoo, Conditioner and Plus cleanse without tightness and keep the scalp hydrated and balanced.',
      zh: '桧木洗发水、护发素与 Plus 温和洁净不紧绷，守护头皮水分与平衡。',
      ja: 'ヒノキシャンプー・コンディショナー・プラスが、洗い上がりのつっぱりを防ぎながら頭皮の潤いとバランスを守ります。'
    },
    'sensitive:headspa': {
      ko: '5단계 진정 케어와 아로마 오일이 올라온 열감과 붉은기를 가라앉혀 예민해진 두피를 편안하게 진정시킵니다.',
      en: 'The 5-step calming ritual and aroma oil lower heat and redness, soothing a sensitized scalp.',
      zh: '5步舒缓护理与香氛精油降低燥热与泛红，让敏感头皮恢复舒适。',
      ja: '5ステップの鎮静ケアとアロマオイルがほてりと赤みを下げ、敏感になった頭皮を心地よく落ち着かせます。'
    },
    'sensitive:hayashi': {
      ko: '히노키 플러스와 HC+ 앰플의 진정·영양 케어로 약해진 두피 장벽을 천천히 회복해 줍니다.',
      en: 'Hinoki Plus and HC+ Ampoule soothe and nourish, helping rebuild a weakened scalp barrier.',
      zh: '桧木 Plus 与 HC+ 安瓶的舒缓滋养护理，帮助恢复脆弱的头皮屏障。',
      ja: 'ヒノキプラスとHC+アンプルの鎮静・栄養ケアで、弱った頭皮バリアをゆっくり整えます。'
    },
    'healthy:hayashi': {
      ko: '지금의 좋은 두피 상태를 오래 유지하도록 히노키티올 성분으로 매일의 밸런스를 다져 줍니다.',
      en: 'Maintains your healthy scalp with hinokithiol — a regular 12-step reset that keeps the balance steady.',
      zh: '为维持当下健康的头皮状态，以桧木醇成分巩固每日的头皮平衡。',
      ja: '今の良好な頭皮状態を長く保つために。ヒノキチオールで日々のバランスを整えます。'
    },
    'healthy:headspa': {
      ko: '주기적인 두피 디톡스와 릴랙제이션으로 두피 순환을 돕고 컨디션을 최상으로 유지해 줍니다.',
      en: 'Periodic scalp detox and relaxation support circulation and keep your scalp in top condition.',
      zh: '定期进行头皮排毒与放松，促进头皮循环，保持最佳状态。',
      ja: '定期的な頭皮デトックスとリラクゼーションで血行を促し、ベストな状態を保ちます。'
    },
    'complex:hayashi': {
      ko: '여러 고민이 겹친 두피의 기초를 정리해 주는 첫 단계입니다. 피지·각질·열감을 12단계로 균형 있게 다집니다.',
      en: 'The first step to reset a scalp with several concerns at once — balances sebum, flakes and heat in 12 steps.',
      zh: '针对多重困扰叠加的头皮打好基础的第一步，以12步护理均衡调理油脂、角质与燥热。',
      ja: '複数の悩みが重なった頭皮の土台を整える第一歩。皮脂・フケ・ほてりを12ステップでバランスよくケアします。'
    },
    'complex:headspa': {
      ko: '스트레스성 열감과 예민함까지 함께 진정시켜, 두피가 스스로 회복할 수 있는 상태로 만들어 줍니다.',
      en: 'Calms stress-related heat and sensitivity together, bringing the scalp back to a state where it recovers on its own.',
      zh: '同时舒缓压力型燥热与敏感，让头皮恢复到能够自我修复的状态。',
      ja: 'ストレスによるほてりや敏感さも一緒に鎮め、頭皮が自ら回復できる状態へ整えます。'
    },
    'complex:solution': {
      ko: '모발이 얇아지고 손상이 동반될 때, 쌓인 칼슘·불순물을 걷어내고 단백질을 채워 모발과 두피 환경을 함께 개선합니다.',
      en: 'When thinning and damage appear together, removes calcium build-up and refills protein to improve both hair and scalp condition.',
      zh: '当发丝变细并伴随损伤时，清除堆积的钙质与杂质，补充蛋白，同时改善发质与头皮环境。',
      ja: '髪が細くなりダメージも重なるとき、蓄積したカルシウムや不純物を取り除きタンパク質を補って、髪と頭皮環境を一緒に整えます。'
    },
    'complex:rebuild': {
      ko: '심한 손상과 모발 약화가 동반된 경우, 잔류 알칼리 배출부터 지질막 재생까지 모발 단백질을 근본부터 재건합니다.',
      en: 'For severe damage with weakened hair, rebuilds protein from residual-alkali removal through to lipid barrier renewal.',
      zh: '当严重损伤与发丝脆弱同时出现时，从排出残留碱到脂质膜再生，从根本重建发丝蛋白。',
      ja: '深刻なダメージと髪の弱りが重なる場合、残留アルカリ排出から脂質膜再生までタンパク質を根本から再建します。'
    }
  };

  var PRODUCTS = {
    post_pluvia: {
      img: 'assets/idx_15.jpg', kind: 'shampoo',
      name: { ko: '포스트 플루비아 샴푸', en: 'Post Pluvia Scalp Shampoo', zh: 'Post Pluvia 控油净爽洗发水', ja: 'ポストプルビア スカルプシャンプー' },
      tag: { ko: '지성 두피를 위한 딥 클렌징 · 쿨링 스케일링 샴푸', en: 'Deep-cleansing & cooling scaling shampoo for oily scalp', zh: '专为油性头皮打造的深层洁净·清凉去角质洗发水', ja: '脂性頭皮のためのディープクレンジング＆クーリングシャンプー' },
      sizes: [['250ml', 32000], ['600g', 65000]]
    },
    vere_pluvia: {
      img: 'assets/idx_16.jpg', kind: 'shampoo',
      name: { ko: '베레 플루비아 샴푸', en: 'Vere Pluvia Sensitive Shampoo', zh: 'Vere Pluvia 敏感头皮舒缓洗发水', ja: 'ベレプルビア センシティブシャンプー' },
      tag: { ko: '민감·건조·붉은 두피를 진정시키는 수분 장벽 샴푸', en: 'Soothing & hydrating barrier shampoo for sensitive, dry scalp', zh: '舒缓敏感泛红干燥头皮的补水屏障洗发水', ja: '敏感・乾燥・赤みのある頭皮を鎮める水分バリアシャンプー' },
      sizes: [['250ml', 32000], ['600g', 65000]]
    },
    anchorm: {
      img: 'assets/idx_6.jpg', kind: 'shampoo',
      name: { ko: '앙코름 샴푸', en: 'Anchorm Root-Strengthening Shampoo', zh: 'Anchorm 强韧发根防脱洗发水', ja: 'アンコルム スカルプ＆ボリュームシャンプー' },
      tag: { ko: '힘없고 빠지는 모발을 위한 모근 강화 · 볼륨 샴푸', en: 'Root-energizing & anti-hair-loss volume shampoo', zh: '专为细软脱发打造的强韧发根·丰盈蓬松洗发水', ja: 'ハリ・コシ不足や抜け毛が気になる方のための育毛ケアシャンプー' },
      sizes: [['250ml', 32000], ['600g', 65000]]
    },
    campus_pack: {
      img: 'assets/idx_39.png', kind: 'pack',
      name: { ko: '캄푸스 스캘프 팩', en: 'Campus Scalp Pack', zh: 'Campus 温和舒缓头皮护理膜', ja: 'カンプス スカルプパック' },
      tag: { ko: '민감·건조 두피의 각질을 순하게 정돈하는 촉촉한 두피 팩', en: 'Gentle moisturizing scalp pack for sensitive & dry scalp', zh: '温和软化角质、深层保湿的敏感干燥头皮专用护理膜', ja: '敏感・乾燥頭皮の角質を優しく整える高保湿スカルプパック' },
      sizes: [['140g', 45000]]
    },
    purus_terra: {
      img: 'assets/idx_44.png', kind: 'pack',
      name: { ko: '푸루스 테라 쿨링 스캘프 팩', en: 'Purus Terra Cooling Scalp Pack', zh: 'Purus Terra 冰爽控油头皮护理膜', ja: 'プルステラ クーリングスカルプパック' },
      tag: { ko: '두피 열감 완화부터 피지 흡착·보습·탄력까지 올인원 쿨링 팩', en: 'All-in-one cooling scalp pack for heat relief, sebum control & elasticity', zh: '集降温、吸油、保湿、弹力于一体的全效清凉头皮护理膜', ja: '頭皮の熱感緩和・皮脂吸着・保湿・弾力まで叶えるオールインワンパック' },
      sizes: [['140g', 45000]]
    },
    caligo_1: {
      img: 'assets/idx_23.png', kind: 'essence',
      name: { ko: '칼리고 두피 에센스', en: 'Caligo Scalp Essence', zh: 'Caligo 舒缓强韧头皮精华', ja: 'カリゴ スカルプエッセンス' },
      tag: { ko: '건조하고 예민한 두피를 진정시키고 모발 탄력을 돕는 데일리 에센스', en: 'Daily soothing & root-elasticity scalp essence', zh: '舒缓干燥敏感头皮、增强发丝弹力的每日头皮精华', ja: '乾燥・敏感な頭皮を鎮め、髪にハリを与えるデイリーエッセンス' },
      sizes: [['95ml', 40000]]
    },
    caligo_2: {
      img: 'assets/idx_32.png', kind: 'essence',
      name: { ko: '칼리고 Ⅱ 두피 에센스', en: 'Caligo II Cooling Scalp Essence', zh: 'Caligo II 瞬时冰感舒缓头皮精华', ja: 'カリゴ II クーリングスカルプエッセンス' },
      tag: { ko: '두피 열감을 즉각적으로 내려주는 고쿨링 리프레시 에센스', en: 'Instant cooling & refreshing scalp essence for heat relief', zh: '快速降低头皮燥热感、瞬间焕活清爽的冰感头皮精华', ja: '頭皮の熱感を瞬時にクールダウンするリフレッシュエッセンス' },
      sizes: [['95ml', 40000]]
    },
    shampoo_brush: {
      img: 'assets/idx_36.jpg', kind: 'brush',
      name: { ko: '트리아밀리아 샴푸 브러쉬', en: 'TRIA MILIA Shampoo Brush', zh: 'TRIA MILIA 柔软TPU按摩洗发刷', ja: 'TRIA MILIA シャンプーブラシ' },
      tag: { ko: '손톱 자극 없이 두피 각질과 모공 노폐물을 씻어내는 TPU 안심 브러쉬', en: 'Soft medical-grade TPU brush for gentle deep scalp cleansing', zh: '不伤头皮、深层清洁毛孔污垢与角质的安心TPU材质洗发刷', ja: '爪の刺激なく毛穴の汚れと角質を落とす安心TPU素材のシャンプーブラシ' },
      sizes: [['1EA', 25000]]
    }
  };

  var SAMPLE_DEFS = [
    { id: 'oily', nameKey: 'smpOily', descKey: 'smpOilyD' },
    { id: 'dry', nameKey: 'smpDry', descKey: 'smpDryD' },
    { id: 'sensitive', nameKey: 'smpSens', descKey: 'smpSensD' },
    { id: 'healthy', nameKey: 'smpHealthy', descKey: 'smpHealthyD' }
  ];

  var ZONES = ['crown', 'temple', 'occiput'];

  /* =====================================================================
     3. STATE + HELPERS
     ===================================================================== */

  var lang = 'ko';
  var state = {
    mode: 'camera',
    photos: [],
    active: 0,
    view: 'original',
    agg: null,
    type: 'healthy',
    source: 'sample',
    uploads: [],
    reportImg: null,
    busy: false
  };
  var cam = { stream: null, running: false, timer: null, smooth: null, facing: 'environment', liveCanvas: null, liveCtx: null };
  var sampleCache = {};
  var imgCache = {};
  var toastTimer = null;

  function $(id) { return document.getElementById(id); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function S(k) { return (STR[lang] && STR[lang][k] != null) ? STR[lang][k] : (STR.ko[k] || ''); }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function todayStr(d) { d = d || new Date(); return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()); }
  function fmtPrice(n) {
    if (lang === 'ko') return n.toLocaleString('ko-KR') + '원';
    return '₩' + n.toLocaleString('en-US');
  }
  function koOriginal(o) {
    if (lang === 'ko' || !o || !o.ko) return '';
    return '<span class="ko-orig">' + escapeHtml(o.ko) + '</span>';
  }
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3600);
  }

  /* =====================================================================
     4. PIXEL ANALYSIS ENGINE
     ===================================================================== */

  function analyzePixels(imgData, wantOverlay) {
    var W = imgData.width, H = imgData.height, data = imgData.data, N = W * H;
    var lum = new Float32Array(N), sat = new Float32Array(N), rg = new Float32Array(N), redEx = new Float32Array(N);
    for (var i = 0, p = 0; i < N; i++, p += 4) {
      var r = data[p], g = data[p + 1], b = data[p + 2];
      var mx = r > g ? (r > b ? r : b) : (g > b ? g : b);
      var mn = r < g ? (r < b ? r : b) : (g < b ? g : b);
      lum[i] = 0.299 * r + 0.587 * g + 0.114 * b;
      sat[i] = mx > 8 ? (mx - mn) / mx : 0;
      rg[i] = r - g;
      redEx[i] = r - (g + b) * 0.5;
    }

    var grad = new Float32Array(N);
    for (var y = 1; y < H - 1; y++) {
      var row = y * W;
      for (var x = 1; x < W - 1; x++) {
        var k = row + x;
        var gx = Math.abs(lum[k + 1] - lum[k - 1]);
        var gy = Math.abs(lum[k + W] - lum[k - W]);
        grad[k] = (gx + gy) * 0.5;
      }
    }

    var specMask = new Uint8Array(N);
    var spec = 0, yellow = 0, dark = 0, darkEdge = 0, skin = 0, skinRG = 0, skinRedEx = 0;
    for (var j = 0; j < N; j++) {
      var l = lum[j], s = sat[j], gr = grad[j];
      if (l < 105 && rg[j] < 60) { dark++; if (gr > 18) darkEdge++; }
      else if (l >= 95) { skin++; skinRG += rg[j]; skinRedEx += redEx[j]; }
      if (l >= 241 && s <= 0.34) { spec++; specMask[j] = 1; }
      if (l >= 186) {
        var off = j * 4;
        var rr = data[off], gg = data[off + 1], bb = data[off + 2];
        if (rr >= 200 && gg >= 176 && (gg - bb) >= 32) yellow++;
      }
    }
    var meanRG = skin ? skinRG / skin : 0;
    var meanRedEx = skin ? skinRedEx / skin : 0;
    var redThresh = meanRedEx + 20;

    // dilate the specular mask (separable box) so the soft halo around a shine
    // is not mistaken for matte flake particles
    var D = Math.max(5, Math.round(W * 0.022));
    var dilH = new Uint8Array(N), dil = new Uint8Array(N);
    for (var yh = 0; yh < H; yh++) {
      var rh = yh * W;
      for (var xh = 0; xh < W; xh++) {
        if (!specMask[rh + xh]) continue;
        var xa = Math.max(0, xh - D), xb = Math.min(W - 1, xh + D);
        for (var th = xa; th <= xb; th++) dilH[rh + th] = 1;
      }
    }
    for (var xv = 0; xv < W; xv++) {
      for (var yv = 0; yv < H; yv++) {
        if (!dilH[yv * W + xv]) continue;
        var ya = Math.max(0, yv - D), yb = Math.min(H - 1, yv + D);
        for (var tv = ya; tv <= yb; tv++) dil[tv * W + xv] = 1;
      }
    }

    // pass 3: red vascular pixels + flakes (bright matte particles away from specular shine)
    var red = 0, flake = 0;
    var flakeMask = new Uint8Array(N), redMask = new Uint8Array(N), yelMask = new Uint8Array(N);
    for (var y2 = 1; y2 < H - 1; y2++) {
      var row2 = y2 * W;
      for (var x2 = 1; x2 < W - 1; x2++) {
        var j2 = row2 + x2;
        var l2 = lum[j2];
        if (l2 >= 95 && redEx[j2] >= redThresh) { red++; redMask[j2] = 1; continue; }
        var s2 = sat[j2], gr2 = grad[j2];
        if (l2 >= 205 && l2 < 241 && s2 <= 0.27 && gr2 >= 15 && !dil[j2]) {
          flake++; flakeMask[j2] = 1;
        }
      }
    }
    // yellow sebum mask (bright yellow-white only — for the heat overlay)
    for (var y3 = 0; y3 < H; y3++) {
      var row3 = y3 * W;
      for (var x3 = 0; x3 < W; x3++) {
        var j3 = row3 + x3;
        if (lum[j3] < 195) continue;
        var o3 = j3 * 4;
        if (data[o3] >= 230 && data[o3 + 1] >= 202 && (data[o3 + 1] - data[o3 + 2]) >= 42) yelMask[j3] = 1;
      }
    }

    var specR = spec / N, yelR = yellow / N, flakeR = flake / N, redR = red / N;
    var darkR = dark / N, darkEdgeR = darkEdge / N;

    var sebum = clamp(Math.round(8 + specR * 100 * 14 + Math.min(1, yelR * 2.5) * 18), 0, 100);
    var flakes = clamp(Math.round(2 + flakeR * 100 * 55), 0, 100);
    var redness = clamp(Math.round((meanRG - 36) * 1.3 + redR * 100 * 3), 0, 100);
    var density = clamp(Math.round(146 + 20.35 * Math.log(Math.max(0.0005, darkR))), 10, 96);

    var res = {
      sebum: sebum, flakes: flakes, redness: redness, density: density,
      w: W, h: H,
      raw: { specR: specR, yelR: yelR, flakeR: flakeR, redR: redR, darkR: darkR, darkEdgeR: darkEdgeR, meanRG: meanRG, meanRedEx: meanRedEx }
    };

    if (wantOverlay) {
      var ov = document.createElement('canvas'); ov.width = W; ov.height = H;
      var octx = ov.getContext('2d');
      var ovImg = octx.createImageData(W, H);
      var od = ovImg.data;
      for (var q = 0, op = 0; q < N; q++, op += 4) {
        var rC = 0, gC = 0, bC = 0, aC = 0;
        if (redMask[q]) { rC = 255; gC = 84; bC = 70; aC = 225; }
        else if (specMask[q]) { rC = 255; gC = 208; bC = 112; aC = 235; }
        else if (yelMask[q]) { rC = 255; gC = 196; bC = 92; aC = 150; }
        else if (flakeMask[q]) { rC = 150; gC = 228; bC = 242; aC = 235; }
        od[op] = rC; od[op + 1] = gC; od[op + 2] = bC; od[op + 3] = aC;
      }
      octx.putImageData(ovImg, 0, 0);
      res.overlay = ov;
    }
    return res;
  }

  function computeScore(m) {
    var sev = 0.78 * Math.max(0, m.sebum - 22) + 0.75 * Math.max(0, m.flakes - 22) +
      0.85 * Math.max(0, m.redness - 20) + 0.6 * Math.max(0, 58 - m.density);
    return clamp(Math.round(100 - sev * 0.95), 12, 96);
  }

  function detectType(m) {
    var fS = m.sebum >= 55, fF = m.flakes >= 48, fR = m.redness >= 46;
    var cnt = (fS ? 1 : 0) + (fF ? 1 : 0) + (fR ? 1 : 0);
    var lowD = m.density < 48;
    if (cnt >= 2) return 'complex';
    if (cnt === 1 && lowD) return 'complex';
    if (cnt === 0) return lowD ? 'complex' : 'healthy';
    if (fS) return 'oily';
    if (fF) return 'dry';
    return 'sensitive';
  }

  function analyzeCanvas(canvas) {
    var w = canvas.width, h = canvas.height;
    var maxSide = 480;
    var sc = Math.min(1, maxSide / Math.max(w, h));
    var aw = Math.max(16, Math.round(w * sc)), ah = Math.max(16, Math.round(h * sc));
    var ac = document.createElement('canvas'); ac.width = aw; ac.height = ah;
    var actx = ac.getContext('2d', { willReadFrequently: true });
    actx.imageSmoothingEnabled = true;
    try { actx.imageSmoothingQuality = 'high'; } catch (e) {}
    actx.drawImage(canvas, 0, 0, aw, ah);
    var img = actx.getImageData(0, 0, aw, ah);
    var res = analyzePixels(img, true);
    return res;
  }

  function aggregate(photos) {
    var keys = ['sebum', 'flakes', 'redness', 'density'];
    var out = { sebum: 0, flakes: 0, redness: 0, density: 0 };
    var n = photos.length || 1;
    photos.forEach(function (p) {
      keys.forEach(function (k) { out[k] += p.analysis[k] / n; });
    });
    keys.forEach(function (k) { out[k] = Math.round(out[k]); });
    out.score = computeScore(out);
    out.type = detectType(out);
    return out;
  }

  /* =====================================================================
     5. SYNTHETIC SAMPLE SCALP IMAGES (canvas)
     ===================================================================== */

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function rgba(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + a + ')'; }
  function qpt(a, c, b, t) {
    var u = 1 - t;
    return { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y };
  }
  function drawStrand(g, x, y, len, width, ang, rnd) {
    var ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
    var nx = -Math.sin(ang), ny = Math.cos(ang);
    var bend = (rnd() - 0.5) * len * 0.72;
    var a = { x: x, y: y }, c = { x: (x + ex) / 2 + nx * bend, y: (y + ey) / 2 + ny * bend }, b = { x: ex, y: ey };
    g.lineCap = 'round';
    var steps = 12;
    for (var s = 0; s < steps; s++) {
      var t0 = s / steps, t1 = (s + 1) / steps;
      var p0 = qpt(a, c, b, t0), p1 = qpt(a, c, b, t1);
      g.strokeStyle = 'rgba(24,17,15,0.96)';
      g.lineWidth = Math.max(1.1, width * (1 - 0.58 * t0));
      g.beginPath(); g.moveTo(p0.x, p0.y); g.lineTo(p1.x, p1.y); g.stroke();
    }
    g.strokeStyle = 'rgba(150,124,104,0.20)';
    g.lineWidth = Math.max(0.7, width * 0.16);
    g.beginPath();
    var q0 = qpt(a, c, b, 0.05); g.moveTo(q0.x - 1, q0.y - 1);
    for (var k = 1; k <= 8; k++) { var q = qpt(a, c, b, k / 8 * 0.6); g.lineTo(q.x - 1.2, q.y - 1.2); }
    g.stroke();
  }
  function drawFollicle(g, x, y, P, kind, rnd) {
    g.fillStyle = 'rgba(72,38,34,0.42)';
    g.beginPath(); g.ellipse(x, y, 6.4, 4.8, 0, 0, 6.283); g.fill();
    g.fillStyle = 'rgba(255,235,220,0.15)';
    g.beginPath(); g.ellipse(x - 1.2, y - 1.4, 2.3, 1.4, 0, 0, 6.283); g.fill();
    var n = 1, r = rnd();
    if (kind === 'healthy') n = r < 0.68 ? 2 : (r < 0.86 ? 3 : 1);
    else if (kind === 'oily') n = r < 0.42 ? 2 : 1;
    else if (kind === 'dry') n = r < 0.24 ? 2 : 1;
    else n = r < 0.35 ? 2 : 1;
    var baseAng = rnd() * Math.PI * 2;
    for (var i = 0; i < n; i++) {
      var ang = baseAng + (i - (n - 1) / 2) * 0.35 + (rnd() - 0.5) * 0.3;
      var len = (kind === 'dry' ? 78 : 96) + rnd() * 92;
      var w = P.strandW * (0.8 + rnd() * 0.42);
      drawStrand(g, x, y, len, w, ang, rnd);
    }
  }
  function drawSpecular(g, rnd, Sz, count, rMin, rMax) {
    for (var i = 0; i < count; i++) {
      var x = rnd() * Sz, y = rnd() * Sz;
      var rx = rMin + rnd() * (rMax - rMin), ry = rx * (0.5 + rnd() * 0.4), rot = rnd() * Math.PI;
      g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, ry / rx);
      var gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
      gr.addColorStop(0, 'rgba(255,254,248,0.98)');
      gr.addColorStop(0.42, 'rgba(255,250,232,0.9)');
      gr.addColorStop(0.72, 'rgba(255,244,214,0.4)');
      gr.addColorStop(1, 'rgba(255,240,205,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 6.283); g.fill();
      g.restore();
    }
  }
  function drawSebumPlugs(g, rnd, follicles, count) {
    for (var i = 0; i < count; i++) {
      var f = follicles[Math.floor(rnd() * follicles.length)];
      var x = f.x + (rnd() - 0.5) * 26, y = f.y + (rnd() - 0.5) * 26;
      var r = 3.5 + rnd() * 6;
      var gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(252,226,150,0.92)');
      gr.addColorStop(0.6, 'rgba(247,214,132,0.7)');
      gr.addColorStop(1, 'rgba(240,200,110,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
    }
  }
  function drawFlakes(g, rnd, Sz, count) {
    for (var i = 0; i < count; i++) {
      var cx = rnd() * Sz, cy = rnd() * Sz;
      var parts = 2 + Math.floor(rnd() * 5);
      var baseR = 1.3 + rnd() * 2.5;
      for (var j = 0; j < parts; j++) {
        var ang = rnd() * 6.283, d = rnd() * baseR * 2.2;
        var x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d;
        var r = baseR * (0.5 + rnd() * 0.8);
        var v = 218 + Math.floor(rnd() * 22);
        g.fillStyle = 'rgba(' + v + ',' + (v - 1) + ',' + (v - 4) + ',' + (0.72 + rnd() * 0.24) + ')';
        var sn = 5 + Math.floor(rnd() * 3), pts = [];
        for (var k = 0; k < sn; k++) { var a2 = k / sn * 6.283; var rr = r * (0.65 + rnd() * 0.6); pts.push([x + Math.cos(a2) * rr, y + Math.sin(a2) * rr]); }
        g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
        for (k = 1; k < sn; k++) g.lineTo(pts[k][0], pts[k][1]);
        g.closePath(); g.fill();
      }
    }
  }
  function drawVessels(g, rnd, Sz, count) {
    for (var i = 0; i < count; i++) {
      var x = rnd() * Sz, y = rnd() * Sz, ang = rnd() * 6.283;
      var pts = [[x, y]];
      var len = 6 + Math.floor(rnd() * 8);
      for (var k = 0; k < len; k++) {
        ang += (rnd() - 0.5) * 1.1;
        x += Math.cos(ang) * (10 + rnd() * 18); y += Math.sin(ang) * (10 + rnd() * 18);
        pts.push([x, y]);
      }
      g.strokeStyle = 'rgba(160,24,36,' + (0.45 + rnd() * 0.35) + ')';
      g.lineWidth = 1.1 + rnd() * 1.6; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
      for (k = 1; k < pts.length; k++) g.lineTo(pts[k][0], pts[k][1]);
      g.stroke();
      if (pts.length > 5 && rnd() < 0.7) {
        var bi = 2 + Math.floor(rnd() * (pts.length - 3));
        var bx = pts[bi][0], by = pts[bi][1], ba = ang + (rnd() < 0.5 ? 1 : -1) * (0.6 + rnd() * 0.6);
        g.beginPath(); g.moveTo(bx, by);
        for (var b = 0; b < 4; b++) { ba += (rnd() - 0.5) * 0.7; bx += Math.cos(ba) * (8 + rnd() * 10); by += Math.sin(ba) * (8 + rnd() * 10); g.lineTo(bx, by); }
        g.lineWidth = 0.9 + rnd() * 0.9; g.stroke();
      }
    }
  }

  function makeSample(kind, Sz) {
    Sz = Sz || 640;
    var c = document.createElement('canvas'); c.width = Sz; c.height = Sz;
    var g = c.getContext('2d');
    var seed = kind === 'oily' ? 1101 : kind === 'dry' ? 2202 : kind === 'sensitive' ? 3303 : 4404;
    var rnd = mulberry32(seed);
    var P = {
      healthy: { base: [204, 157, 141], light: [224, 181, 164], dark: [174, 125, 112], hair: 100, sw: 8.0 },
      oily: { base: [212, 168, 128], light: [240, 208, 168], dark: [184, 136, 98], hair: 60, sw: 6.8 },
      dry: { base: [203, 174, 164], light: [226, 202, 192], dark: [176, 143, 133], hair: 50, sw: 6.2 },
      sensitive: { base: [205, 116, 106], light: [229, 137, 123], dark: [170, 80, 74], hair: 48, sw: 6.4 }
    }[kind];

    var grd = g.createRadialGradient(Sz * 0.45, Sz * 0.42, Sz * 0.05, Sz * 0.5, Sz * 0.5, Sz * 0.78);
    grd.addColorStop(0, rgba(P.light, 1)); grd.addColorStop(0.55, rgba(P.base, 1)); grd.addColorStop(1, rgba(P.dark, 1));
    g.fillStyle = grd; g.fillRect(0, 0, Sz, Sz);

    // mottled skin tone
    for (var i = 0; i < 1500; i++) {
      var x = rnd() * Sz, y = rnd() * Sz, rad = 3 + rnd() * 16;
      var tone = rnd() < 0.5 ? P.light : P.dark;
      g.fillStyle = rgba(tone, 0.03 + rnd() * 0.05);
      g.beginPath(); g.arc(x, y, rad, 0, 6.283); g.fill();
    }
    // pores
    for (i = 0; i < 800; i++) {
      g.fillStyle = rgba(P.dark, 0.08 + rnd() * 0.16);
      g.beginPath(); g.arc(rnd() * Sz, rnd() * Sz, 0.8 + rnd() * 1.7, 0, 6.283); g.fill();
    }

    // kind-specific base layers
    if (kind === 'oily') {
      var wg = g.createRadialGradient(Sz * 0.5, Sz * 0.45, Sz * 0.05, Sz * 0.5, Sz * 0.5, Sz * 0.7);
      wg.addColorStop(0, 'rgba(255,236,196,0.2)'); wg.addColorStop(1, 'rgba(255,236,196,0)');
      g.fillStyle = wg; g.fillRect(0, 0, Sz, Sz);
    } else if (kind === 'sensitive') {
      for (i = 0; i < 14; i++) {
        var bx = rnd() * Sz, by = rnd() * Sz, br = 46 + rnd() * 70;
        var bg = g.createRadialGradient(bx, by, 0, bx, by, br);
        bg.addColorStop(0, 'rgba(192,40,44,0.3)'); bg.addColorStop(1, 'rgba(192,40,44,0)');
        g.fillStyle = bg; g.beginPath(); g.arc(bx, by, br, 0, 6.283); g.fill();
      }
    } else if (kind === 'dry') {
      g.strokeStyle = 'rgba(140,105,98,0.16)'; g.lineWidth = 1;
      for (i = 0; i < 26; i++) {
        var sx = rnd() * Sz, sy = rnd() * Sz, sa = rnd() * 6.283;
        g.beginPath(); g.moveTo(sx, sy);
        for (var s2 = 0; s2 < 4; s2++) { sa += (rnd() - 0.5) * 0.9; sx += Math.cos(sa) * (10 + rnd() * 14); sy += Math.sin(sa) * (10 + rnd() * 14); g.lineTo(sx, sy); }
        g.stroke();
      }
    }

    // follicles + strands
    var follicles = [];
    for (i = 0; i < P.hair; i++) {
      follicles.push({ x: 24 + rnd() * (Sz - 48), y: 24 + rnd() * (Sz - 48) });
    }
    follicles.sort(function (a, b) { return a.y - b.y; });
    for (i = 0; i < follicles.length; i++) drawFollicle(g, follicles[i].x, follicles[i].y, P, kind, rnd);

    // front layers
    if (kind === 'oily') {
      drawSpecular(g, rnd, Sz, 40, 14, 44);
      drawSebumPlugs(g, rnd, follicles, 46);
      drawSpecular(g, rnd, Sz, 6, 10, 22);
    } else if (kind === 'dry') {
      drawFlakes(g, rnd, Sz, 250);
    } else if (kind === 'sensitive') {
      drawVessels(g, rnd, Sz, 17);
      drawSpecular(g, rnd, Sz, 4, 10, 18);
    } else {
      // healthy: a faint natural sheen only
      var sg = g.createRadialGradient(Sz * 0.36, Sz * 0.3, 0, Sz * 0.36, Sz * 0.3, Sz * 0.32);
      sg.addColorStop(0, 'rgba(255,246,232,0.2)'); sg.addColorStop(1, 'rgba(255,246,232,0)');
      g.fillStyle = sg; g.fillRect(0, 0, Sz, Sz);
    }
    return c;
  }

  function getSampleCanvas(id) {
    if (!sampleCache[id]) sampleCache[id] = makeSample(id, 640);
    return sampleCache[id];
  }

  /* =====================================================================
     6. LANGUAGE APPLY
     ===================================================================== */

  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = S('docTitle');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', S('desc'));
    var bn = $('brand-name'), fn = $('foot-name');
    var displayName = lang === 'ko' ? '박사무엘' : 'Samuel Park (박사무엘)';
    if (bn) bn.textContent = displayName;
    if (fn) fn.textContent = displayName;
    $$('[data-i18n]').forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      if (STR[lang][k] != null) n.textContent = STR[lang][k];
    });
    $$('[data-i18n-ph]').forEach(function (n) {
      var k = n.getAttribute('data-i18n-ph');
      if (STR[lang][k] != null) n.setAttribute('placeholder', STR[lang][k]);
    });
    $$('.lang').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var startBtn = $('camStartBtn');
    if (startBtn) startBtn.textContent = cam.running ? S('camStop') : S('camStart');
    updateCamNotice();
  }

  function setLang(l) {
    if (!STR[l] || l === lang) { if (STR[l]) lang = l; }
    lang = l;
    try { localStorage.setItem('juno_scalp_lang', lang); } catch (e) {}
    applyStatic();
    renderSampleCards();
    renderThumbs();
    if (!cam.running) renderCamSelectLabels();
    if (!cam.running && cam.lastNoticeKey) showCamNotice(cam.lastNoticeKey);
    if (!$('report').hidden && state.agg) renderReport();
  }

  /* =====================================================================
     7. CAMERA (getUserMedia)
     ===================================================================== */

  function noticeText(key) {
    var map = {
      denied: 'noticeDenied', notfound: 'noticeNotFound', busy: 'noticeBusy',
      insecure: 'noticeInsecure', unsupported: 'noticeUnsupported', fail: 'noticeFail'
    };
    return S(map[key] || 'noticeFail');
  }
  function showCamNotice(key) {
    cam.lastNoticeKey = key;
    var n = $('camNotice');
    if (!n) return;
    n.textContent = noticeText(key);
    n.hidden = false;
  }
  function updateCamNotice() {
    if (cam.lastNoticeKey && !$('camNotice').hidden) $('camNotice').textContent = noticeText(cam.lastNoticeKey);
  }
  function clearCamNotice() {
    cam.lastNoticeKey = null;
    var n = $('camNotice');
    if (n) { n.hidden = true; n.textContent = ''; }
  }

  function renderCamSelectLabels() {
    var sel = $('camSelect');
    if (!sel) return;
    var opts = sel.options;
    if (!opts || !opts.length) {
      sel.innerHTML = '';
      var o = document.createElement('option');
      o.value = ''; o.textContent = S('camDefault'); sel.appendChild(o);
      return;
    }
    for (var i = 0; i < opts.length; i++) {
      var op = opts[i];
      if (op.dataset.label) op.textContent = op.dataset.label;
      else if (op.dataset.idx) op.textContent = S('camDefault') + ' ' + op.dataset.idx;
    }
  }

  function refreshCameras() {
    var sel = $('camSelect');
    if (!sel) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
      sel.innerHTML = '';
      var o0 = document.createElement('option');
      o0.value = ''; o0.textContent = S('camNone'); sel.appendChild(o0);
      return;
    }
    navigator.mediaDevices.enumerateDevices().then(function (list) {
      var cams = list.filter(function (d) { return d.kind === 'videoinput'; });
      var cur = sel.value || cam.deviceId || '';
      sel.innerHTML = '';
      if (!cams.length) {
        var o = document.createElement('option');
        o.value = ''; o.textContent = S('camNone'); sel.appendChild(o);
        return;
      }
      cams.forEach(function (c, i) {
        var op = document.createElement('option');
        op.value = c.deviceId || '';
        if (c.label) { op.dataset.label = c.label; op.textContent = c.label; }
        else { op.dataset.idx = String(i + 1); op.textContent = S('camDefault') + ' ' + (i + 1); }
        sel.appendChild(op);
      });
      var hasCur = false;
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === cur) hasCur = true;
      if (hasCur) sel.value = cur;
    }).catch(function () {});
  }

  function stopCamera(silent) {
    if (cam.timer) { clearInterval(cam.timer); cam.timer = null; }
    if (cam.stream) {
      try { cam.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      cam.stream = null;
    }
    cam.running = false;
    cam.smooth = null;
    var v = $('camVideo');
    if (v) { try { v.pause(); } catch (e) {} v.srcObject = null; }
    var stage = $('camStage');
    if (stage) stage.classList.remove('live');
    var hud = $('camHud');
    if (hud) { hud.hidden = true; }
    var cap = $('camCaptureBtn');
    if (cap) cap.disabled = true;
    var sb = $('camStartBtn');
    if (sb) sb.textContent = S('camStart');
    if (!silent) resetHud();
  }

  function resetHud() {
    $$('#hudMetrics .hud-m').forEach(function (m) {
      var val = m.querySelector('.hm-v'); if (val) val.textContent = '—';
      var bar = m.querySelector('b'); if (bar) bar.style.width = '0%';
    });
  }

  function handleCamError(err) {
    var name = (err && err.name) || '';
    var key = 'fail';
    if (name === 'NotAllowedError' || name === 'SecurityError' || name === 'PermissionDeniedError') key = 'denied';
    else if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') key = 'notfound';
    else if (name === 'NotReadableError' || name === 'TrackStartError' || name === 'AbortError') key = 'busy';
    stopCamera(true);
    showCamNotice(key);
  }

  function startCamera() {
    clearCamNotice();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { showCamNotice('unsupported'); return; }
    if (window.isSecureContext === false) { showCamNotice('insecure'); return; }
    var btn = $('camStartBtn');
    if (btn) btn.disabled = true;
    stopCamera(true);
    var sel = $('camSelect');
    var devId = sel && sel.options.length ? sel.value : '';
    var tries = [];
    if (devId) tries.push({ video: { deviceId: { exact: devId } }, audio: false });
    tries.push({ video: { facingMode: { ideal: cam.facing } }, audio: false });
    tries.push({ video: true, audio: false });

    function attempt(i) {
      if (i >= tries.length) { showCamNotice('fail'); if (btn) btn.disabled = false; return; }
      navigator.mediaDevices.getUserMedia(tries[i]).then(onStream).catch(function (err) {
        var nm = (err && err.name) || '';
        if (i + 1 < tries.length && (nm === 'OverconstrainedError' || nm === 'NotFoundError' || nm === 'ConstraintNotSatisfiedError')) { attempt(i + 1); return; }
        if (btn) btn.disabled = false;
        handleCamError(err);
      });
    }
    function onStream(stream) {
      cam.stream = stream;
      cam.running = true;
      var v = $('camVideo');
      v.srcObject = stream;
      $('camStage').classList.add('live');
      $('camHud').hidden = false;
      $('camCaptureBtn').disabled = false;
      if (btn) { btn.disabled = false; btn.textContent = S('camStop'); }
      cam.smooth = null;
      try { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
      var track = null;
      try { track = stream.getVideoTracks()[0]; } catch (e) {}
      if (track) {
        track.addEventListener('ended', function () { stopCamera(); });
        try {
          var st = track.getSettings ? track.getSettings() : {};
          if (st.deviceId) cam.deviceId = st.deviceId;
          if (st.facingMode) cam.facing = st.facingMode;
        } catch (e) {}
      }
      refreshCameras();
      if (cam.timer) clearInterval(cam.timer);
      cam.timer = setInterval(liveTick, 500);
      setTimeout(liveTick, 250);
    }
    attempt(0);
  }

  function toggleCamera() {
    if (cam.running) stopCamera(); else startCamera();
  }

  function flipCamera() {
    cam.facing = cam.facing === 'environment' ? 'user' : 'environment';
    if (cam.running) { cam.deviceId = ''; startCamera(); }
  }

  function liveTick() {
    if (!cam.running) return;
    var v = $('camVideo');
    if (!v || v.readyState < 2 || !v.videoWidth) return;
    if (!cam.liveCanvas) {
      cam.liveCanvas = document.createElement('canvas');
      cam.liveCanvas.width = 200; cam.liveCanvas.height = 150;
      cam.liveCtx = cam.liveCanvas.getContext('2d', { willReadFrequently: true });
    }
    try {
      cam.liveCtx.drawImage(v, 0, 0, 200, 150);
      var img = cam.liveCtx.getImageData(0, 0, 200, 150);
      var r = analyzePixels(img, false);
      if (!cam.smooth) cam.smooth = { sebum: r.sebum, flakes: r.flakes, redness: r.redness, density: r.density };
      var keys = ['sebum', 'flakes', 'redness', 'density'];
      keys.forEach(function (k) { cam.smooth[k] = cam.smooth[k] * 0.62 + r[k] * 0.38; });
      $$('#hudMetrics .hud-m').forEach(function (m) {
        var k2 = m.getAttribute('data-k');
        var val = Math.round(cam.smooth[k2]);
        var vv = m.querySelector('.hm-v'); if (vv) vv.textContent = val;
        var bar = m.querySelector('b'); if (bar) bar.style.width = val + '%';
      });
    } catch (e) {}
  }

  function captureFrame() {
    if (!cam.running) return;
    var v = $('camVideo');
    if (!v.videoWidth) return;
    var vw = v.videoWidth, vh = v.videoHeight;
    var sc = Math.min(1, 1024 / Math.max(vw, vh));
    var c = document.createElement('canvas');
    c.width = Math.round(vw * sc); c.height = Math.round(vh * sc);
    c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
    stopCamera();
    runPhotos([{ canvas: c, zone: 'crown', single: true }], 'camera');
  }

  /* =====================================================================
     8. MODES / UPLOAD / SAMPLES
     ===================================================================== */

  function setMode(mode) {
    state.mode = mode;
    $$('.mode-tab').forEach(function (t) {
      var on = t.getAttribute('data-mode') === mode;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    ['camera', 'upload', 'sample'].forEach(function (m) {
      var p = $('panel-' + m);
      if (p) p.hidden = m !== mode;
    });
    if (mode !== 'camera' && cam.running) stopCamera();
  }

  function loadImageFile(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type || '')) { reject(new Error('not image')); return; }
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var maxSide = 1024;
          var sc = Math.min(1, maxSide / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
          var c = document.createElement('canvas');
          c.width = Math.max(1, Math.round((img.naturalWidth || img.width) * sc));
          c.height = Math.max(1, Math.round((img.naturalHeight || img.height) * sc));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c);
        };
        img.onerror = function () { reject(new Error('decode')); };
        img.src = fr.result;
      };
      fr.onerror = function () { reject(new Error('read')); };
      fr.readAsDataURL(file);
    });
  }

  function addFiles(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;
    var room = 3 - state.uploads.length;
    if (room <= 0) { toast(S('upMax')); return; }
    if (files.length > room) { files = files.slice(0, room); toast(S('upMax')); }
    var jobs = files.map(loadImageFile);
    Promise.all(jobs.map(function (p) { return p.catch(function () { return null; }); })).then(function (cans) {
      var added = 0, failed = false;
      cans.forEach(function (c) {
        if (!c) { failed = true; return; }
        var idx = state.uploads.length;
        var zone = ZONES[Math.min(idx, 2)];
        state.uploads.push({ canvas: c, zone: zone, moment: Date.now() });
        added++;
      });
      if (failed) toast(S('upReadFail'));
      renderThumbs();
      if (added) analyzeUploads();
    });
  }

  function analyzeUploads() {
    if (!state.uploads.length) return;
    runPhotos(state.uploads.map(function (u) { return { canvas: u.canvas, zone: u.zone, ref: u }; }), 'upload');
  }

  function renderThumbs() {
    var wrap = $('uploadThumbs');
    if (!wrap) return;
    wrap.innerHTML = '';
    state.uploads.forEach(function (u, i) {
      var thumb = document.createElement('div');
      thumb.className = 'thumb';
      var img = document.createElement('img');
      img.alt = '';
      if (u.thumbUrl) img.src = u.thumbUrl;
      else {
        try { u.thumbUrl = u.canvas.toDataURL('image/jpeg', 0.72); img.src = u.thumbUrl; } catch (e) {}
      }
      thumb.appendChild(img);
      var bar = document.createElement('div');
      bar.className = 'thumb-bar';
      var sel = document.createElement('select');
      sel.className = 'select thumb-zone';
      sel.setAttribute('aria-label', 'zone');
      ZONES.forEach(function (z) {
        var op = document.createElement('option');
        op.value = z;
        op.textContent = S('zone' + z.charAt(0).toUpperCase() + z.slice(1));
        sel.appendChild(op);
      });
      sel.value = u.zone;
      sel.addEventListener('change', function () {
        u.zone = sel.value;
        state.photos.forEach(function (p) { if (p.ref === u) p.zone = u.zone; });
        if (state.source === 'upload') { renderPhotoTabs(); renderReportHeader(); }
      });
      var x = document.createElement('button');
      x.type = 'button'; x.className = 'thumb-x'; x.textContent = '✕';
      x.setAttribute('aria-label', S('removeLabel'));
      x.addEventListener('click', function () {
        state.uploads.splice(i, 1);
        renderThumbs();
        if (state.uploads.length) analyzeUploads();
        else if (state.source === 'upload') { $('report').hidden = true; state.agg = null; state.photos = []; }
      });
      bar.appendChild(sel); bar.appendChild(x);
      thumb.appendChild(bar);
      wrap.appendChild(thumb);
    });
  }

  function renderSampleCards() {
    var grid = $('sampleGrid');
    if (!grid) return;
    grid.innerHTML = '';
    SAMPLE_DEFS.forEach(function (def) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sample-card';
      btn.setAttribute('data-sample', def.id);
      var cv = document.createElement('canvas');
      cv.className = 'sample-shot';
      cv.width = 240; cv.height = 240;
      var ctx = cv.getContext('2d');
      try { ctx.drawImage(getSampleCanvas(def.id), 0, 0, 240, 240); } catch (e) {}
      var body = document.createElement('span');
      body.className = 'sample-body';
      body.innerHTML = '<span class="sample-name">' + escapeHtml(S(def.nameKey)) + '</span>' +
        '<span class="sample-desc">' + escapeHtml(S(def.descKey)) + '</span>' +
        '<span class="sample-cta">' + escapeHtml(S('sampleCta')) + '</span>';
      btn.appendChild(cv); btn.appendChild(body);
      btn.addEventListener('click', function () { runSample(def.id); });
      grid.appendChild(btn);
    });
  }

  function runSample(id) {
    var src = getSampleCanvas(id);
    var c = document.createElement('canvas');
    c.width = src.width; c.height = src.height;
    c.getContext('2d').drawImage(src, 0, 0);
    runPhotos([{ canvas: c, zone: 'crown', sampleId: id, single: true }], 'sample');
  }

  /* =====================================================================
     9. RUN + REPORT
     ===================================================================== */

  function runPhotos(photos, source) {
    state.photos = photos;
    state.source = source;
    state.active = 0;
    state.view = 'original';
    state.photos.forEach(function (p) {
      if (!p.analysis) p.analysis = analyzeCanvas(p.canvas);
    });
    state.agg = aggregate(photos);
    state.type = state.agg.type;
    state.reportImg = null;
    $('report').hidden = false;
    $$('#viewSeg button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-view') === 'original'); });
    renderReport();
    setTimeout(function () {
      try { $('report').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { $('report').scrollIntoView(); }
    }, 80);
  }

  function levelFor(key, val) {
    if (key === 'density') return val >= 66 ? 'high' : val >= 48 ? 'mid' : 'low';
    if (key === 'sebum') return val >= 55 ? 'high' : val >= 30 ? 'mid' : 'low';
    if (key === 'flakes') return val >= 48 ? 'high' : val >= 26 ? 'mid' : 'low';
    return val >= 46 ? 'high' : val >= 26 ? 'mid' : 'low';
  }
  function chipLabel(key, lv) {
    if (key === 'density') return lv === 'high' ? S('densHigh') : lv === 'mid' ? S('densMid') : S('densLow');
    return lv === 'low' ? S('lvGood') : lv === 'mid' ? S('lvMid') : S('lvHigh');
  }
  function chipClass(key, lv) {
    if (key === 'density') return lv === 'high' ? 'lv-good' : lv === 'mid' ? 'lv-mid' : 'lv-bad';
    return lv === 'low' ? 'lv-good' : lv === 'mid' ? 'lv-mid' : 'lv-bad';
  }
  function findingFor(key, lv) {
    var map = {
      sebum: { low: 'findSebumLow', mid: 'findSebumMid', high: 'findSebumHigh' },
      flakes: { low: 'findFlakesLow', mid: 'findFlakesMid', high: 'findFlakesHigh' },
      redness: { low: 'findRedLow', mid: 'findRedMid', high: 'findRedHigh' },
      density: { low: 'findDensLow', mid: 'findDensMid', high: 'findDensHigh' }
    };
    return S(map[key][lv]);
  }

  function renderReportHeader() {
    var src = state.source === 'camera' ? 'srcCamera' : state.source === 'upload' ? 'srcUpload' : 'srcSample';
    $('reportSource').textContent = S(src);
    $('reportDate').textContent = todayStr();
    renderPhotoTabs();
  }

  function renderPhotoTabs() {
    var wrap = $('photoTabs');
    if (!wrap) return;
    wrap.innerHTML = '';
    if (!state.photos || state.photos.length < 2) return;
    state.photos.forEach(function (p, i) {
      if (p.analysis.total == null) p.analysis.total = computeScore(p.analysis);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'photo-tab' + (i === state.active ? ' active' : '');
      var zk = 'zone' + p.zone.charAt(0).toUpperCase() + p.zone.slice(1);
      b.innerHTML = '<span>' + escapeHtml(S(zk)) + '</span><b>' + p.analysis.total + '</b>';
      b.addEventListener('click', function () {
        state.active = i;
        renderPhotoTabs();
        renderViewer();
      });
      wrap.appendChild(b);
    });
  }

  function renderViewer() {
    var cv = $('resultCanvas');
    var p = state.photos[state.active];
    if (!cv || !p) return;
    var photo = p.canvas;
    var cw = Math.min(900, photo.width), ch = Math.round(photo.height * (cw / photo.width));
    cv.width = cw; cv.height = ch;
    var ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cw, ch);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(photo, 0, 0, cw, ch);
    var mode = state.view;
    if (mode === 'heat' || mode === 'split') {
      var ov = p.analysis.overlay;
      if (mode === 'split') {
        ctx.save();
        ctx.beginPath();
        ctx.rect(cw / 2, 0, cw / 2, ch);
        ctx.clip();
        ctx.drawImage(photo, 0, 0, cw, ch);
        ctx.globalAlpha = 0.86;
        ctx.drawImage(ov, 0, 0, cw, ch);
        ctx.globalAlpha = 1;
        ctx.restore();
        // divider
        ctx.strokeStyle = 'rgba(243,233,210,0.9)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cw / 2, 0); ctx.lineTo(cw / 2, ch); ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(cw / 2, 0); ctx.lineTo(cw / 2, ch); ctx.stroke();
        ctx.strokeStyle = 'rgba(243,233,210,0.9)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cw / 2, 0); ctx.lineTo(cw / 2, ch); ctx.stroke();
      } else {
        ctx.globalAlpha = 0.88;
        ctx.drawImage(ov, 0, 0, cw, ch);
        ctx.globalAlpha = 1;
      }
    }
  }

  function radarSVG(m) {
    var cx = 210, cy = 150, R = 88;
    var keys = ['sebum', 'flakes', 'redness', 'density'];
    var angs = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
    var shortKeys = ['mSebumShort', 'mFlakesShort', 'mRedShort', 'mDensityShort'];
    var s = '';
    // rings
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var pts = angs.map(function (a) { return (cx + Math.cos(a) * R * f).toFixed(1) + ',' + (cy + Math.sin(a) * R * f).toFixed(1); }).join(' ');
      s += '<polygon class="radar-ring" points="' + pts + '"></polygon>';
    });
    // axes
    angs.forEach(function (a) {
      s += '<line class="radar-axis" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(a) * R).toFixed(1) + '" y2="' + (cy + Math.sin(a) * R).toFixed(1) + '"></line>';
    });
    // shape
    var poly = keys.map(function (k, i) {
      var v = clamp(m[k], 0, 100) / 100;
      return (cx + Math.cos(angs[i]) * R * v).toFixed(1) + ',' + (cy + Math.sin(angs[i]) * R * v).toFixed(1);
    }).join(' ');
    s += '<polygon class="radar-shape" points="' + poly + '"></polygon>';
    keys.forEach(function (k, i) {
      var v = clamp(m[k], 0, 100) / 100;
      var x = cx + Math.cos(angs[i]) * R * v, y = cy + Math.sin(angs[i]) * R * v;
      s += '<circle class="radar-dot" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4"></circle>';
    });
    // labels + values
    keys.forEach(function (k, i) {
      var lx = cx + Math.cos(angs[i]) * (R + 16), ly = cy + Math.sin(angs[i]) * (R + 16);
      var anchor = i === 0 || i === 2 ? 'middle' : (i === 1 ? 'start' : 'end');
      var dyL = i === 0 ? -8 : (i === 2 ? 12 : 2);
      var dyV = i === 0 ? -24 : (i === 2 ? 30 : 20);
      if (i === 1) { lx += 4; ly -= 2; }
      if (i === 3) { lx -= 4; ly -= 2; }
      s += '<text class="radar-label" x="' + lx.toFixed(1) + '" y="' + (ly + dyL).toFixed(1) + '" text-anchor="' + anchor + '">' + escapeHtml(S(shortKeys[i])) + '</text>';
      s += '<text class="radar-val" x="' + lx.toFixed(1) + '" y="' + (ly + dyV).toFixed(1) + '" text-anchor="' + anchor + '">' + Math.round(m[k]) + '</text>';
    });
    return s;
  }

  function renderReport() {
    if (!state.agg) return;
    var m = state.agg;
    renderReportHeader();
    renderViewer();

    // score
    $('scoreNum').textContent = m.score;
    var C = 2 * Math.PI * 52;
    var ring = $('ringFg');
    ring.style.strokeDasharray = C.toFixed(2);
    ring.style.strokeDashoffset = C.toFixed(2);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        ring.style.strokeDashoffset = (C * (1 - clamp(m.score, 0, 100) / 100)).toFixed(2);
      });
    });

    // type
    var typeKey = { healthy: 'Healthy', oily: 'Oily', dry: 'Dry', sensitive: 'Sensitive', complex: 'Complex' }[state.type];
    $('typeName').textContent = S('type' + typeKey);
    $('typeLine').textContent = S('type' + typeKey + 'Line');

    // radar
    $('radar').innerHTML = radarSVG(m);

    // metrics
    var list = $('metricsList');
    list.innerHTML = '';
    var defs = [
      { k: 'sebum', name: 'mSebum' },
      { k: 'flakes', name: 'mFlakes' },
      { k: 'redness', name: 'mRedness' },
      { k: 'density', name: 'mDensity' }
    ];
    defs.forEach(function (d) {
      var v = m[d.k];
      var lv = levelFor(d.k, v);
      var li = document.createElement('li');
      li.className = 'metric';
      li.setAttribute('data-k', d.k);
      li.innerHTML = '<div class="metric-top"><span class="metric-name">' + escapeHtml(S(d.name)) + '</span>' +
        '<span class="metric-chip ' + chipClass(d.k, lv) + '">' + escapeHtml(chipLabel(d.k, lv)) + '</span>' +
        '<span class="metric-val">' + v + '</span></div>' +
        '<div class="metric-bar"><b style="width:0%"></b></div>' +
        '<p class="metric-find">' + escapeHtml(findingFor(d.k, lv)) + '</p>';
      list.appendChild(li);
      requestAnimationFrame(function () {
        var bar = li.querySelector('.metric-bar b');
        if (bar) bar.style.width = clamp(v, 0, 100) + '%';
      });
    });

    renderSolution();
  }

  /* =====================================================================
     10. SOLUTION MATCHING
     ===================================================================== */

  function caresFor(type, m) {
    if (type === 'oily' || type === 'healthy') return ['hayashi', 'headspa'];
    if (type === 'dry' || type === 'sensitive') return ['headspa', 'hayashi'];
    if (m.density < 48) return ['hayashi', m.density < 40 ? 'rebuild' : 'solution'];
    return ['hayashi', 'headspa'];
  }

  function recipeFor(type, m) {
    if (type === 'oily') return ['post_pluvia', 'purus_terra', 'caligo_2', 'shampoo_brush'];
    if (type === 'dry') return ['vere_pluvia', 'campus_pack', 'caligo_1'];
    if (type === 'sensitive') return ['vere_pluvia', 'caligo_1', 'campus_pack'];
    if (type === 'healthy') return ['vere_pluvia', 'caligo_1', 'shampoo_brush'];
    // complex
    var ids = [];
    if (m.density < 48) ids.push('anchorm');
    else if (m.sebum >= m.redness + 12) ids.push('post_pluvia');
    else ids.push('vere_pluvia');
    ids.push(m.sebum >= m.flakes ? 'purus_terra' : 'campus_pack');
    ids.push(m.redness >= 42 ? 'caligo_2' : 'caligo_1');
    ids.push('shampoo_brush');
    return ids;
  }

  function stepKeyFor(kind) {
    return kind === 'shampoo' ? 'stepShampoo' : kind === 'pack' ? 'stepPack' : kind === 'essence' ? 'stepEssence' : 'stepBrush';
  }

  function renderSolution() {
    var m = state.agg;
    if (!m) return;
    var type = state.type;
    var typeKey = { healthy: 'Healthy', oily: 'Oily', dry: 'Dry', sensitive: 'Sensitive', complex: 'Complex' }[type];
    $('solLead').textContent = S('solLeadTpl').replace('{type}', S('type' + typeKey));

    // ---- in-salon care
    var grid = $('careGrid');
    grid.innerHTML = '';
    caresFor(type, m).forEach(function (cid, i) {
      var care = CARE[cid];
      var card = document.createElement('article');
      card.className = 'care-card';
      card.setAttribute('data-care', cid);
      var steps = (care.steps[lang] || care.steps.ko).map(function (st) { return '<li>' + escapeHtml(st) + '</li>'; }).join('');
      var reason = (REASONS[type + ':' + cid] && (REASONS[type + ':' + cid][lang] || REASONS[type + ':' + cid].ko)) || '';
      card.innerHTML =
        '<div class="care-top"><span class="rank-chip">' + escapeHtml(S(i === 0 ? 'rank1' : 'rank2')) + '</span>' +
        '<span class="care-price">' + escapeHtml(fmtPrice(care.price)) + '</span></div>' +
        '<h4 class="care-name"><span class="tr">' + escapeHtml(care.name[lang] || care.name.ko) + '</span>' + koOriginal(care.name) + '</h4>' +
        '<p class="care-sub">' + escapeHtml(care.sub[lang] || care.sub.ko) + '</p>' +
        '<p class="care-reason">' + escapeHtml(reason) + '</p>' +
        '<ul class="care-steps">' + steps + '</ul>' +
        '<div class="care-foot"><span class="care-note">' + escapeHtml(S('officialPrice')) + '</span>' +
        '<a class="btn btn-ghost" href="../menu/' + care.anchor + '">' + escapeHtml(S('careBtn')) + '</a></div>';
      grid.appendChild(card);
    });

    // ---- home care
    var hc = $('hcGrid');
    hc.innerHTML = '';
    recipeFor(type, m).forEach(function (pid) {
      var p = PRODUCTS[pid];
      if (!p) return;
      var card = document.createElement('article');
      card.className = 'hc-card';
      card.setAttribute('data-product', pid);
      // always show the largest (bulk) size as a single fixed price
      var maxSize = p.sizes[p.sizes.length - 1];
      var price = maxSize[1];
      var sizeLabel = maxSize[0];
      var suffix = '';
      card.innerHTML =
        '<div class="hc-img-wrap"><img loading="lazy" src="../triamilia/' + p.img + '" alt="' + escapeHtml(p.name[lang] || p.name.ko) + '" onerror="this.style.opacity=0"></div>' +
        '<div class="hc-body">' +
        '<span class="hc-step">' + escapeHtml(S(stepKeyFor(p.kind))) + '</span>' +
        '<h4 class="hc-name">' + escapeHtml(p.name[lang] || p.name.ko) + koOriginal(p.name) + '</h4>' +
        '<p class="hc-tag">' + escapeHtml(p.tag[lang] || p.tag.ko) + '</p>' +
        '<div class="hc-price-row"><span class="hc-price">' + escapeHtml(fmtPrice(price) + suffix) + '</span><span class="hc-size">' + escapeHtml(sizeLabel) + '</span></div>' +
        '</div>';
      hc.appendChild(card);
    });
  }

  /* =====================================================================
     11. REPORT IMAGE (1080 × 1350 PNG)
     ===================================================================== */

  function loadImg(src) {
    if (imgCache[src]) return imgCache[src];
    imgCache[src] = new Promise(function (resolve) {
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = function () { resolve(null); };
      im.src = src;
    });
    return imgCache[src];
  }

  function trackedText(ctx, text, x, y, tracking, align) {
    // manual letter spacing for wide support
    var chars = String(text).split('');
    var widths = chars.map(function (ch) { return ctx.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + tracking * (chars.length - 1);
    var startX = x;
    if (align === 'center') startX = x - total / 2;
    else if (align === 'right') startX = x - total;
    var cx = startX;
    for (var i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], cx, y);
      cx += widths[i] + tracking;
    }
    return total;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    // word-aware for latin, char-aware for CJK
    var out = [];
    var units = String(text).match(/[\u1100-\u11FF\u2E80-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]|[^\s\u1100-\u11FF\u2E80-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]+|\s+/g) || [];
    var line = '';
    for (var i = 0; i < units.length; i++) {
      var u = units[i];
      var test = line + u;
      if (ctx.measureText(test).width > maxWidth && line.trim()) {
        out.push(line.trim());
        line = /^\s+$/.test(u) ? '' : u;
      } else {
        line = test;
      }
    }
    if (line.trim()) out.push(line.trim());
    return out;
  }

  function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    var lines = wrapLines(ctx, text, maxWidth);
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].replace(/.$/, '…');
    }
    for (var i = 0; i < lines.length; i++) ctx.fillText(lines[i], x, y + i * lineHeight);
    return y + lines.length * lineHeight;
  }

  function coverDraw(ctx, img, x, y, w, h) {
    var iw = img.width, ih = img.height;
    var sc = Math.max(w / iw, h / ih);
    var sw = w / sc, sh = h / sc;
    var sx = (iw - sw) / 2, sy = (ih - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  async function buildReportCanvas() {
    if (document.fonts) {
      try {
        await Promise.all([
          document.fonts.load('500 150px "Cormorant Garamond"'),
          document.fonts.load('500 30px "Cormorant Garamond"'),
          document.fonts.load('400 40px "Noto Serif KR"'),
          document.fonts.load('400 24px "Noto Serif KR"'),
          document.fonts.load('600 20px Pretendard'),
          document.fonts.load('500 20px Pretendard')
        ]);
      } catch (e) {}
      try { await document.fonts.ready; } catch (e) {}
    }

    var m = state.agg;
    var type = state.type;
    var typeKey = { healthy: 'Healthy', oily: 'Oily', dry: 'Dry', sensitive: 'Sensitive', complex: 'Complex' }[type];
    var W = 1080, H = 1350;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d');
    var serif = '"Cormorant Garamond", "Noto Serif KR", "Noto Serif JP", "Noto Serif SC", Georgia, serif';
    var serifKR = '"Noto Serif KR", "Noto Serif JP", "Noto Serif SC", "Cormorant Garamond", Georgia, serif';
    var sans = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans JP", "Noto Sans SC", sans-serif';

    // background
    ctx.fillStyle = '#0e0f12'; ctx.fillRect(0, 0, W, H);
    var g1 = ctx.createRadialGradient(940, 60, 0, 940, 60, 640);
    g1.addColorStop(0, 'rgba(201,169,110,0.2)'); g1.addColorStop(0.6, 'rgba(201,169,110,0.05)'); g1.addColorStop(1, 'rgba(201,169,110,0)');
    ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);
    var g2 = ctx.createRadialGradient(80, 1320, 0, 80, 1320, 560);
    g2.addColorStop(0, 'rgba(70,82,94,0.22)'); g2.addColorStop(1, 'rgba(70,82,94,0)');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);

    // double frame
    ctx.strokeStyle = 'rgba(226,210,181,0.28)'; ctx.lineWidth = 1.5; ctx.strokeRect(34, 34, W - 68, H - 68);
    ctx.strokeStyle = 'rgba(226,210,181,0.09)'; ctx.lineWidth = 1; ctx.strokeRect(44, 44, W - 88, H - 88);

    var ink = '#f3efe5', ink2 = '#d8d2c5', ink3 = '#a7a298', gold = '#e3ca95', gold2 = '#c9a96e';

    // header
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = gold; ctx.font = '500 25px ' + serif;
    trackedText(ctx, 'JUNO HAIR × SAMUEL PARK', 76, 102, 4);
    ctx.fillStyle = ink2; ctx.font = '500 23px ' + serif;
    trackedText(ctx, todayStr(), 1004, 102, 3, 'right');
    ctx.strokeStyle = 'rgba(226,210,181,0.28)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(76, 128); ctx.lineTo(1004, 128); ctx.stroke();
    ctx.save(); ctx.translate(540, 128); ctx.rotate(Math.PI / 4); ctx.strokeStyle = gold; ctx.strokeRect(-5, -5, 10, 10); ctx.restore();
    ctx.fillStyle = '#0e0f12'; ctx.fillRect(530, 122, 20, 12);
    // redraw diamond outline
    ctx.save(); ctx.translate(540, 128); ctx.rotate(Math.PI / 4); ctx.strokeStyle = gold; ctx.lineWidth = 1.5; ctx.strokeRect(-5, -5, 10, 10); ctx.restore();

    // ---- photo
    var px = 76, py = 156, ps = 426;
    var photo = state.photos[state.active];
    ctx.save();
    roundRect(ctx, px, py, ps, ps, 18); ctx.clip();
    ctx.fillStyle = '#050607'; ctx.fillRect(px, py, ps, ps);
    if (photo && photo.canvas) {
      try { coverDraw(ctx, photo.canvas, px, py, ps, ps); } catch (e) {}
    }
    ctx.restore();
    roundRect(ctx, px, py, ps, ps, 18);
    ctx.strokeStyle = 'rgba(227,202,149,0.55)'; ctx.lineWidth = 2; ctx.stroke();
    // source + zone under photo
    ctx.fillStyle = ink3; ctx.font = '500 15px ' + sans;
    var srcKey = state.source === 'camera' ? 'srcCamera' : state.source === 'upload' ? 'srcUpload' : 'srcSample';
    var zoneTxt = '';
    if (photo && photo.zone) {
      var zk = 'zone' + photo.zone.charAt(0).toUpperCase() + photo.zone.slice(1);
      zoneTxt = S(zk) + ' · ';
    }
    trackedText(ctx, (zoneTxt + S(srcKey)).toUpperCase(), px + 4, py + ps + 30, 1.2);

    // ---- score block (right column)
    var rx = 546, rw = 458;
    ctx.fillStyle = gold; ctx.font = '600 14px ' + sans;
    trackedText(ctx, S('pngScore'), rx, 176, 2.4);
    // big number
    var scoreStr = String(m.score);
    ctx.fillStyle = gold; ctx.font = '500 158px ' + serif;
    ctx.fillText(scoreStr, rx - 4, 322);
    var numW = ctx.measureText(scoreStr).width;
    ctx.fillStyle = ink3; ctx.font = '500 28px ' + serif;
    ctx.fillText('/ 100', rx + numW + 6, 318);
    // type name
    ctx.fillStyle = ink;
    var typeFont = lang === 'ko' || lang === 'zh' || lang === 'ja' ? '400 40px ' + serifKR : '400 36px ' + serifKR;
    ctx.font = typeFont;
    var typeName = S('type' + typeKey);
    var ty = 388;
    var tnLines = wrapLines(ctx, typeName, rw);
    if (tnLines.length > 1) {
      for (var ti = 0; ti < Math.min(2, tnLines.length); ti++) ctx.fillText(tnLines[ti], rx, ty + ti * 46);
      ty = ty + 46 * (Math.min(2, tnLines.length) - 1);
    } else {
      ctx.fillText(typeName, rx, ty);
    }
    // type line
    ctx.fillStyle = ink2; ctx.font = '400 21px ' + sans;
    drawWrapped(ctx, S('type' + typeKey + 'Line'), rx, ty + 40, rw, 31, 4);

    // divider
    ctx.strokeStyle = 'rgba(226,210,181,0.18)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(76, 640); ctx.lineTo(1004, 640); ctx.stroke();

    // ---- indicators 2×2
    ctx.fillStyle = gold; ctx.font = '600 14px ' + sans;
    trackedText(ctx, S('pngInd'), 76, 674, 2.4);
    var metDefs = [
      { k: 'sebum', name: 'mSebum', c1: '#b9965b', c2: '#f0d99f' },
      { k: 'flakes', name: 'mFlakes', c1: '#7fb2bf', c2: '#c7ecf3' },
      { k: 'redness', name: 'mRedness', c1: '#c25c50', c2: '#f0a397' },
      { k: 'density', name: 'mDensity', c1: '#9aa98f', c2: '#d7e4c8' }
    ];
    metDefs.forEach(function (d, i) {
      var col = i % 2, row = Math.floor(i / 2);
      var x = 76 + col * 474, y = 706 + row * 78, bw = 454;
      var v = m[d.k], lv = levelFor(d.k, v);
      ctx.fillStyle = ink; ctx.font = '600 19px ' + sans;
      ctx.fillText(S(d.name), x, y);
      ctx.fillStyle = gold; ctx.font = '500 28px ' + serif;
      ctx.textAlign = 'right';
      ctx.fillText(String(v), x + bw, y + 2);
      ctx.textAlign = 'left';
      // chip
      var chip = chipLabel(d.k, lv);
      ctx.font = '600 13px ' + sans;
      var cw2 = ctx.measureText(chip).width;
      var nameW = ctx.measureText(S(d.name)).width;
      ctx.fillStyle = 'rgba(227,202,149,0.1)';
      roundRect(ctx, x + (i % 2 === 0 ? 0 : 0) + 0, y - 18, 0, 0, 0);
      // bar bg
      ctx.fillStyle = 'rgba(255,255,255,0.09)';
      roundRect(ctx, x, y + 14, bw, 7, 3.5); ctx.fill();
      var gr = ctx.createLinearGradient(x, 0, x + bw, 0);
      gr.addColorStop(0, d.c1); gr.addColorStop(1, d.c2);
      ctx.fillStyle = gr;
      roundRect(ctx, x, y + 14, Math.max(6, bw * clamp(v, 0, 100) / 100), 7, 3.5); ctx.fill();
    });

    // divider
    ctx.strokeStyle = 'rgba(226,210,181,0.18)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(76, 860); ctx.lineTo(1004, 860); ctx.stroke();

    // ---- in-salon care
    ctx.fillStyle = gold; ctx.font = '600 14px ' + sans;
    trackedText(ctx, S('pngCare'), 76, 894, 2.4);
    var cares = caresFor(type, m);
    cares.forEach(function (cid, i) {
      var care = CARE[cid];
      var x = 76 + i * 474, y = 920, cw3 = 454;
      ctx.fillStyle = '#14161a';
      roundRect(ctx, x, y, cw3, 104, 14); ctx.fill();
      ctx.strokeStyle = 'rgba(226,210,181,0.2)'; ctx.lineWidth = 1;
      roundRect(ctx, x, y, cw3, 104, 14); ctx.stroke();
      // rank
      ctx.fillStyle = gold2; ctx.font = 'italic 500 15px ' + serif;
      ctx.fillText(S(i === 0 ? 'rank1' : 'rank2'), x + 16, y + 26);
      // price
      ctx.fillStyle = gold; ctx.font = '500 24px ' + serif;
      ctx.textAlign = 'right';
      ctx.fillText(fmtPrice(care.price), x + cw3 - 16, y + 28);
      ctx.textAlign = 'left';
      // name
      ctx.fillStyle = ink; ctx.font = '400 24px ' + serifKR;
      ctx.fillText(care.name[lang] || care.name.ko, x + 16, y + 58, cw3 - 32);
      // sub
      ctx.fillStyle = gold; ctx.font = '500 15px ' + sans;
      ctx.fillText((care.sub[lang] || care.sub.ko).slice(0, 46), x + 16, y + 84, cw3 - 32);
    });

    // ---- home care
    ctx.fillStyle = gold; ctx.font = '600 14px ' + sans;
    trackedText(ctx, S('pngHome'), 76, 1058, 2.4);
    var ids = recipeFor(type, m);
    var imgs = await Promise.all(ids.map(function (id) { return loadImg('../triamilia/' + PRODUCTS[id].img); }));
    var cols = ids.length;
    var cellW = 928 / cols;
    ids.forEach(function (pid, i) {
      var p = PRODUCTS[pid];
      var x = 76 + i * cellW, y = 1078;
      var tile = 64;
      ctx.save();
      roundRect(ctx, x, y, tile, tile, 10); ctx.clip();
      ctx.fillStyle = '#f5f1e8'; ctx.fillRect(x, y, tile, tile);
      if (imgs[i]) {
        try { ctx.drawImage(imgs[i], x + 3, y + 3, tile - 6, tile - 6); } catch (e) {}
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(226,210,181,0.25)'; ctx.lineWidth = 1;
      roundRect(ctx, x, y, tile, tile, 10); ctx.stroke();
      // name (wrap 2 lines)
      ctx.fillStyle = ink; ctx.font = '600 15px ' + sans;
      var nm = p.name[lang] || p.name.ko;
      var lines = wrapLines(ctx, nm, cellW - tile - 16).slice(0, 2);
      for (var l = 0; l < lines.length; l++) ctx.fillText(lines[l], x + tile + 10, y + 18 + l * 19);
      // price + largest (bulk) size
      var maxSize = p.sizes[p.sizes.length - 1];
      ctx.fillStyle = gold; ctx.font = '600 15px ' + sans;
      ctx.fillText(fmtPrice(maxSize[1]) + ' · ' + maxSize[0], x + tile + 10, y + 18 + lines.length * 19 + 6, cellW - tile - 16);
    });

    // ---- footer
    ctx.strokeStyle = 'rgba(226,210,181,0.18)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(76, 1196); ctx.lineTo(1004, 1196); ctx.stroke();
    ctx.fillStyle = gold; ctx.font = '500 18px ' + serif;
    trackedText(ctx, 'JUNO HAIR · MYEONGDONG THEATER · SEOUL', 76, 1236, 2.2);
    ctx.fillStyle = ink3; ctx.font = '400 13.5px ' + sans;
    ctx.textAlign = 'right';
    ctx.fillText('STYLIST SAMUEL PARK', 1004, 1236);
    ctx.textAlign = 'left';
    ctx.fillStyle = ink3; ctx.font = '400 13.5px ' + sans;
    drawWrapped(ctx, S('disclaimer'), 76, 1272, 928, 21, 2);

    return cv;
  }

  function isTouchOrIOS() {
    return /iP(hone|ad|od)|Macintosh/.test(navigator.userAgent || '') && ('ontouchstart' in window || navigator.maxTouchPoints > 0) ||
      /Android/i.test(navigator.userAgent || '');
  }

  function canShareReportFile() {
    var f = state.reportImg && state.reportImg.file;
    if (!navigator.share || !navigator.canShare || !f) return false;
    try { return !!navigator.canShare({ files: [f] }); } catch (e) { return false; }
  }

  function openModal() {
    var modal = $('reportModal');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    var modal = $('reportModal');
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  async function openReportImage() {
    if (state.busy || !state.agg) return;
    state.busy = true;
    var btn = $('reportImgBtn');
    var orig = btn.textContent;
    btn.disabled = true; btn.textContent = S('saveMaking');
    try {
      var canvas = await buildReportCanvas();
      var dataUrl = canvas.toDataURL('image/png');
      var blob = await new Promise(function (resolve) { canvas.toBlob(function (b) { resolve(b); }, 'image/png'); });
      var cust = ($('custName').value || '').trim() || S('guestName');
      var fname = S('filePrefix') + '_' + cust.replace(/[\\/:*?"<>|\s]+/g, '_') + '_' + todayStr().replace(/\./g, '') + '.png';
      var file = null;
      try { if (blob) file = new File([blob], fname, { type: 'image/png' }); } catch (e) { file = null; }
      state.reportImg = { dataUrl: dataUrl, blob: blob, file: file, url: blob ? URL.createObjectURL(blob) : dataUrl, fname: fname };
      $('reportPreview').src = dataUrl;
      var shareBtn = $('reportShareBtn');
      var canShare = canShareReportFile();
      shareBtn.style.display = canShare ? '' : 'none';
      $('reportDownloadBtn').className = canShare ? 'btn btn-ghost' : 'btn btn-gold';
      openModal();
    } catch (err) {
      toast(S('saveFail'));
    } finally {
      btn.disabled = false; btn.textContent = orig;
      state.busy = false;
    }
  }

  async function shareReportImage() {
    if (!state.reportImg) return;
    var file = state.reportImg.file;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: S('shareTitle') }); return; }
      catch (err) { if (err && err.name === 'AbortError') return; }
    }
    toast(S('shareFallbackToast'));
  }

  function downloadReportImage() {
    if (!state.reportImg) return;
    var a = document.createElement('a');
    a.href = state.reportImg.url || state.reportImg.dataUrl;
    a.download = state.reportImg.fname || 'scalp-report.png';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { a.remove(); }, 0);
    toast(S('downloadToast'));
  }

  /* =====================================================================
     12. EVENTS + INIT
     ===================================================================== */

  function bind() {
    // language
    $$('.lang').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    // mode tabs
    $$('.mode-tab').forEach(function (t) {
      t.addEventListener('click', function () { setMode(t.getAttribute('data-mode')); });
    });
    $$('[data-goto]').forEach(function (b) {
      b.addEventListener('click', function () { setMode(b.getAttribute('data-goto')); });
    });

    // camera
    $('camStartBtn').addEventListener('click', toggleCamera);
    $('camFlipBtn').addEventListener('click', flipCamera);
    $('camCaptureBtn').addEventListener('click', captureFrame);
    $('camRefreshBtn').addEventListener('click', function () { refreshCameras(); });
    $('camSelect').addEventListener('change', function () {
      cam.deviceId = $('camSelect').value;
      if (cam.running) startCamera();
    });
    if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
      try { navigator.mediaDevices.addEventListener('devicechange', refreshCameras); } catch (e) {}
    }

    // upload
    $('uploadBtn').addEventListener('click', function (e) { e.stopPropagation(); $('fileInput').click(); });
    $('uploadZone').addEventListener('click', function () { $('fileInput').click(); });
    $('fileInput').addEventListener('change', function () {
      addFiles($('fileInput').files);
      $('fileInput').value = '';
    });
    ['dragenter', 'dragover'].forEach(function (ev) {
      $('uploadZone').addEventListener(ev, function (e) { e.preventDefault(); $('uploadZone').classList.add('drag'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      $('uploadZone').addEventListener(ev, function (e) { e.preventDefault(); $('uploadZone').classList.remove('drag'); });
    });
    $('uploadZone').addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
    });

    // viewer view toggle
    $$('#viewSeg button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.view = b.getAttribute('data-view');
        $$('#viewSeg button').forEach(function (x) { x.classList.toggle('active', x === b); });
        renderViewer();
      });
    });

    // new diagnosis
    $('newDiagBtn').addEventListener('click', function () {
      $('report').hidden = true;
      state.agg = null; state.photos = [];
      if (state.source === 'upload') { state.uploads = []; renderThumbs(); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // report image
    $('reportImgBtn').addEventListener('click', openReportImage);
    $('reportShareBtn').addEventListener('click', shareReportImage);
    $('reportDownloadBtn').addEventListener('click', downloadReportImage);
    $('modalClose').addEventListener('click', closeModal);
    $('reportModal').addEventListener('click', function (e) {
      if (e.target && e.target.getAttribute('data-close')) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('reportModal').hidden) closeModal();
    });
  }

  function init() {
    var saved = null;
    try { saved = localStorage.getItem('juno_scalp_lang'); } catch (e) {}
    if (saved && STR[saved]) lang = saved;
    bind();
    applyStatic();
    renderSampleCards();
    refreshCameras();
    // if the device has no camera API, show the friendly notice only after user tries.
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showCamNotice('unsupported');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (read-only helpers for automated verification) */
  window.JunoScalp = {
    STR: STR, CARE: CARE, PRODUCTS: PRODUCTS, state: state, cam: cam,
    analyzeCanvas: analyzeCanvas, analyzePixels: analyzePixels, makeSample: makeSample,
    getSampleCanvas: getSampleCanvas, runSample: runSample, runPhotos: runPhotos,
    computeScore: computeScore, detectType: detectType, buildReportCanvas: buildReportCanvas,
    openReportImage: openReportImage, setLang: setLang, setMode: setMode,
    raw: function (customCanvas) { return analyzeCanvas(customCanvas); }
  };
})();
