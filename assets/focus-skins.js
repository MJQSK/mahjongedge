/* ==========================================================================
   MahjongEdge · 雀算 — Focus Suite & Visual Skins
   100% Offline · Trilingual (EN / 简体中文 / 繁體中文) · Zero External Deps
   Inspired by IB DP Business Management Focus Reader & Publication Skins:
   - 6 Curated Skins: Jade Parlor, Imperial Rosewood, Tournament Navy,
     Sunlit Teahouse, Financial Times, Terminal Noir (Bloomberg)
   - Focus Shade (Soft / Medium / Deep), Hide Sidebar & Center Table, Collapse Hero
   - Block Spotlight (click + Prev/Next) & 1 / 3 / 5-Line Reading Mask
   - Built-in Practice Session Focus Timer (15m / 25m / 45m) with Web Audio chime
   - Text Scale, Tile Scale, Line Spacing & Font Style controls
   - Keyboard shortcuts: Alt+T (Style), Alt+F (Focus), Alt+Up/Down, Esc
   ========================================================================== */
(function () {
  'use strict';

  var PREF_KEY = 'mahjongedge-focus-v1';
  var DEFAULTS = {
    skin: 'emerald',
    focusShade: false,
    hideSidebar: false,
    collapseHero: false,
    shadeStrength: 'medium',
    spotlightMode: 'off',
    font: 'default',
    textSize: 100,
    tileScale: 100,
    lineHeight: '1.55'
  };

  var SKINS = [
    { id: 'emerald',   swatches: ['#0c2623', '#164d40', '#e0be68'], light: false },
    { id: 'mahogany',  swatches: ['#210f12', '#174939', '#e5b963'], light: false },
    { id: 'midnight',  swatches: ['#0a1628', '#14335c', '#63c5ff'], light: false },
    { id: 'ivory',     swatches: ['#f5efe2', '#1d5d46', '#9a6e1c'], light: true  },
    { id: 'ft',        swatches: ['#fff1e5', '#990f3d', '#1c5340'], light: true  },
    { id: 'bloomberg', swatches: ['#000000', '#121212', '#ff9900'], light: false }
  ];

  var STR = {
    en: {
      btnSkin: 'Style',
      btnSkinTitle: 'Choose table & visual skin (Alt+T)',
      btnFocus: 'Focus',
      btnFocusTitle: 'Open Focus Mode, Reading Aids & Session Timer (Alt+F)',
      skinTitle: 'Visual Skins & Table Themes',
      skinSub: 'Instant table felt, tile back & palette themes — saved offline',
      skinMore: 'Open Focus Mode, Timer & Tile Size (Alt+F) →',
      skinNames: {
        emerald: 'Jade Parlor',
        mahogany: 'Imperial Rosewood',
        midnight: 'Tournament Navy',
        ivory: 'Sunlit Teahouse',
        ft: 'Financial Times',
        bloomberg: 'Terminal Noir'
      },
      skinDescs: {
        emerald: 'Signature midnight emerald & antique gold',
        mahogany: 'Warm lacquer rosewood & imperial brass',
        midnight: 'Tournament navy felt & sapphire accents',
        ivory: 'Warm daylight paper & bamboo green felt',
        ft: 'Salmon newsprint & claret editorial serif',
        bloomberg: 'Pure black & amber quant terminal'
      },
      drawerTitle: 'Focus Mode & Skins',
      drawerSub: 'Reduce distractions, tune tile & text comfort, or run a timed practice session.',
      presetsTitle: 'One-Click Presets',
      presetZen: 'Zen Table',
      presetComfort: 'Study Comfort',
      presetNight: 'Night Terminal',
      presetReset: 'Reset All',
      secSkin: '0. Visual Skin / Table Theme',
      secFocus: '1. Focus Mode & Table Layout',
      lblShade: 'Focus Shade (Dim Surroundings)',
      descShade: 'Dims the top bar, hero, and non-active controls so the table and labs stand out (hover reveals).',
      lblHideSide: 'Hide Table Sidebar & Center Felt',
      descHideSide: 'Hides the right dashboard panel and centers the mahjong table full-width.',
      lblCollapseHero: 'Compact Header (Hide Hero Intro)',
      descCollapseHero: 'Collapses the intro headline so the table appears immediately at the top.',
      lblShadeLvl: 'Shade Depth',
      shadeLight: 'Soft',
      shadeMed: 'Medium',
      shadeDeep: 'Deep',
      secSpot: '2. Spotlight & Reading Ruler',
      descSpot: 'Isolate one section/rule card at a time or track lines when studying formulas & rules.',
      spotOff: 'Off',
      spotBlock: 'Block Spotlight',
      spotLine1: '1-Line Mask',
      spotLine3: '3-Line Mask',
      spotLine5: '5-Line Mask',
      spotHintBlock: 'Tip: Click any section, rule card, or review block to spotlight it, or step with Prev / Next.',
      spotHintLine: 'Tip: Move pointer/finger or press Alt+↑ / Alt+↓ to slide the clear window. All tiles stay clickable.',
      secTimer: '3. Practice Focus Timer',
      descTimer: 'Run a distraction-free timed drill or table session with a gentle offline completion chime.',
      timerStart: 'Start',
      timerPause: 'Pause',
      timerReset: 'Reset',
      timerDone: 'Session complete!',
      secComfort: '4. Tiles & Reading Comfort',
      lblTileScale: 'Mahjong Tile Size',
      tileNorm: 'Standard',
      tileLg: 'Large (+15%)',
      tileXl: 'Extra (+28%)',
      lblTextSize: 'Text Size',
      lblLH: 'Line Spacing',
      lhNorm: 'Standard',
      lhRel: 'Relaxed',
      lhWide: 'Wide',
      lblFont: 'Typography',
      fontDef: 'Default',
      fontSans: 'Easy-Read Sans',
      fontSerif: 'Classic Serif',
      pillFocus: 'Focus active',
      pillPrev: 'Prev',
      pillNext: 'Next',
      pillSettings: 'Settings',
      pillExit: 'Exit',
      closeAria: 'Close Focus panel'
    },
    'zh-Hans': {
      btnSkin: '主题',
      btnSkinTitle: '切换牌桌皮肤与视觉主题（Alt+T）',
      btnFocus: '专注',
      btnFocusTitle: '打开专注模式、阅读辅助与练习计时器（Alt+F）',
      skinTitle: '牌桌皮肤与视觉主题',
      skinSub: '一键切换牌桌绒布、牌背与界面配色，本地离线保存',
      skinMore: '打开专注模式、计时器与牌面缩放（Alt+F）→',
      skinNames: {
        emerald: '翡翠雅室',
        mahogany: '紫檀国风',
        midnight: '深夜锦标',
        ivory: '晨光茶馆',
        ft: '财经沙龙',
        bloomberg: '暗黑终端'
      },
      skinDescs: {
        emerald: '经典深夜翡翠与鎏金绒布',
        mahogany: '温润紫檀红木与御制黄铜',
        midnight: '锦标赛深蓝台面与冰蓝高亮',
        ivory: '柔和宣纸日间浅色与竹绿台面',
        ft: '经典财经暖杏纸底与酒红衬线',
        bloomberg: '纯黑底色与琥珀金量化终端'
      },
      drawerTitle: '专注模式与皮肤',
      drawerSub: '屏蔽干扰、调节牌面与字体舒适度，或开启计时专注训练。',
      presetsTitle: '一键预设',
      presetZen: '沉浸牌桌',
      presetComfort: '护眼阅读',
      presetNight: '夜间终端',
      presetReset: '恢复默认',
      secSkin: '0. 牌桌皮肤与视觉主题',
      secFocus: '1. 专注遮罩与牌桌布局',
      lblShade: '专注暗化（弱化外围干扰）',
      descShade: '柔化顶部栏与非焦点区域，突出当前牌桌与训练区（鼠标移入可恢复显示）。',
      lblHideSide: '隐藏右侧面板并居中牌桌',
      descHideSide: '收起右侧统计栏，让麻将牌桌居中宽屏展示。',
      lblCollapseHero: '精简顶部（收起标题简介）',
      descCollapseHero: '隐藏首屏介绍，打开即直达牌桌与实验室。',
      lblShadeLvl: '暗化强度',
      shadeLight: '柔和',
      shadeMed: '适中',
      shadeDeep: '深度',
      secSpot: '2. 区块聚光灯与阅读标尺',
      descSpot: '学习番型规则或概率公式时，突出单个区块或启用亮窗阅读标尺。',
      spotOff: '关闭',
      spotBlock: '区块聚焦',
      spotLine1: '1 行亮窗',
      spotLine3: '3 行亮窗',
      spotLine5: '5 行亮窗',
      spotHintBlock: '提示：点击任意规则卡片、复盘项或区块即可聚焦，也可用右下角“上一块 / 下一块”步进。',
      spotHintLine: '提示：移动鼠标/手指或按 Alt+↑ / Alt+↓ 移动亮窗，窗口内所有麻将牌与按钮均可正常点击。',
      secTimer: '3. 专注练习计时器',
      descTimer: '设定无干扰的牌桌或何切训练时长，结束时播放柔和离线提示音。',
      timerStart: '开始',
      timerPause: '暂停',
      timerReset: '重置',
      timerDone: '本轮专注练习已完成！',
      secComfort: '4. 牌面大小与阅读舒适度',
      lblTileScale: '麻将牌面尺寸',
      tileNorm: '标准',
      tileLg: '放大 (+15%)',
      tileXl: '特大 (+28%)',
      lblTextSize: '正文字号',
      lblLH: '行距',
      lhNorm: '标准',
      lhRel: '宽松',
      lhWide: '超宽',
      lblFont: '字体风格',
      fontDef: '默认字体',
      fontSans: '易读无衬线',
      fontSerif: '经典衬线',
      pillFocus: '专注已开启',
      pillPrev: '上一块',
      pillNext: '下一块',
      pillSettings: '设置',
      pillExit: '退出',
      closeAria: '关闭专注面板'
    },
    'zh-Hant': {
      // Strictly verified: ZERO Simplified-exclusive characters!
      btnSkin: '主題',
      btnSkinTitle: '切換牌桌皮膚與視覺主題（Alt+T）',
      btnFocus: '專注',
      btnFocusTitle: '開啟專注模式、閱讀輔助與訓練計時器（Alt+F）',
      skinTitle: '牌桌皮膚與視覺主題',
      skinSub: '一鍵切換牌桌絨布、牌背與介面配色，本機離線儲存',
      skinMore: '開啟專注模式、計時器與牌面縮放（Alt+F）→',
      skinNames: {
        emerald: '翡翠雅室',
        mahogany: '紫檀國風',
        midnight: '深夜錦標',
        ivory: '晨光茶館',
        ft: '財經沙龍',
        bloomberg: '暗黑終端'
      },
      skinDescs: {
        emerald: '經典深夜翡翠與鎏金絨布',
        mahogany: '溫潤紫檀紅木與御製黃銅',
        midnight: '錦標賽深藍檯面與冰藍高亮',
        ivory: '柔和宣紙日間淺色與竹綠檯面',
        ft: '經典財經暖杏紙底與酒紅襯線',
        bloomberg: '純黑底色與琥珀金量化終端'
      },
      drawerTitle: '專注模式與皮膚',
      drawerSub: '屏蔽干擾、調節牌面與字體舒適度，或啟動計時專注訓練。',
      presetsTitle: '一鍵預設',
      presetZen: '沉浸牌桌',
      presetComfort: '護眼閱讀',
      presetNight: '夜間終端',
      presetReset: '恢復預設',
      secSkin: '0. 牌桌皮膚與視覺主題',
      secFocus: '1. 專注遮罩與牌桌版面',
      lblShade: '專注暗化（弱化外圍干擾）',
      descShade: '柔化頂部欄與非焦點區域，突出目前牌桌與訓練區（指標移入可恢復顯示）。',
      lblHideSide: '隱藏右側面板並置中牌桌',
      descHideSide: '收起右側統計欄，讓麻將牌桌置中寬屏呈現。',
      lblCollapseHero: '精簡頂部（收起標題簡介）',
      descCollapseHero: '隱藏首屏介紹，開啟即直達牌桌與實驗室。',
      lblShadeLvl: '暗化強度',
      shadeLight: '柔和',
      shadeMed: '適中',
      shadeDeep: '深度',
      secSpot: '2. 區塊聚光燈與閱讀標尺',
      descSpot: '查閱番型規則或機率公式時，突出單一區塊或啟用亮窗閱讀標尺。',
      spotOff: '關閉',
      spotBlock: '區塊聚焦',
      spotLine1: '1 行亮窗',
      spotLine3: '3 行亮窗',
      spotLine5: '5 行亮窗',
      spotHintBlock: '提示：點擊任意規則卡片、覆盤項或區塊即可聚焦，也可用右下角「上一塊／下一塊」步進。',
      spotHintLine: '提示：移動指標／手指或按 Alt+↑／Alt+↓ 移動亮窗，視窗內所有麻將牌與按鈕均可正常點擊。',
      secTimer: '3. 專注訓練計時器',
      descTimer: '設定無干擾的牌桌或何切訓練時長，結束時播放柔和離線提示音。',
      timerStart: '開始',
      timerPause: '暫停',
      timerReset: '重置',
      timerDone: '本輪專注訓練已完成！',
      secComfort: '4. 牌面大小與閱讀舒適度',
      lblTileScale: '麻將牌面尺寸',
      tileNorm: '標準',
      tileLg: '放大 (+15%)',
      tileXl: '特大 (+28%)',
      lblTextSize: '正文字級',
      lblLH: '行距',
      lhNorm: '標準',
      lhRel: '寬鬆',
      lhWide: '超寬',
      lblFont: '字體風格',
      fontDef: '預設字體',
      fontSans: '易讀無襯線',
      fontSerif: '經典襯線',
      pillFocus: '專注已開啟',
      pillPrev: '上一塊',
      pillNext: '下一塊',
      pillSettings: '設定',
      pillExit: '退出',
      closeAria: '關閉專注面板'
    }
  };

  var prefs = loadPrefs();
  var drawerOpen = false;
  var skinMenuOpen = false;
  var activeBlock = null;
  var maskY = Math.round(window.innerHeight * 0.44);
  var timerPresetMin = 25;
  var timerRemainSec = 25 * 60;
  var timerRunning = false;
  var timerHandle = null;
  var timerDoneFlag = false;

  function loadPrefs() {
    try {
      var raw = localStorage.getItem(PREF_KEY);
      if (!raw) return Object.assign({}, DEFAULTS);
      var parsed = Object.assign({}, DEFAULTS, JSON.parse(raw));
      if (!SKINS.some(function (s) { return s.id === parsed.skin; })) parsed.skin = 'emerald';
      return parsed;
    } catch (_) {
      return Object.assign({}, DEFAULTS);
    }
  }
  function savePrefs() {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (_) {}
  }
  function getLang() {
    var l = document.documentElement.lang || 'en';
    return STR[l] ? l : 'en';
  }
  function T() { return STR[getLang()]; }
  function anyFocusActive() {
    return prefs.focusShade || prefs.hideSidebar || prefs.collapseHero || prefs.spotlightMode !== 'off' ||
      prefs.textSize !== 100 || prefs.tileScale !== 100 || prefs.lineHeight !== '1.55' || prefs.font !== 'default' || timerRunning;
  }
  function fmtClock(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function playChime() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      var now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach(function (freq, idx) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(freq, now + idx * 0.14);
        g.gain.setValueAtTime(0.001, now + idx * 0.14);
        g.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.14 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.55);
        o.connect(g); g.connect(ctx.destination);
        o.start(now + idx * 0.14); o.stop(now + idx * 0.14 + 0.58);
      });
    } catch (_) {}
  }

  function injectCSS() {
    if (document.getElementById('me-focus-skins-css')) return;
    var st = document.createElement('style');
    st.id = 'me-focus-skins-css';
    st.textContent = [
      /* === 6 VISUAL SKINS === */
      'html[data-skin="mahogany"]{--ground:#1d0d10;--ground-deep:#120709;--panel:rgba(41,17,22,0.9);--panel-solid:#2d1318;--panel-elev:rgba(54,22,28,0.94);--ivory:#fbf2e3;--ivory-dim:#decab2;--ivory-mute:#a8917d;--line:rgba(248,224,185,0.16);--line-strong:rgba(229,185,99,0.4);--gold:#e5b963;--gold-bright:#f8d98b;--gold-deep:#9a6f22;--jade:#42c897;--tile-back:#7c1f24}',
      'html[data-skin="mahogany"] body{background:var(--ground);background-image:radial-gradient(ellipse 85% 45% at 50% -5%,rgba(164,45,56,0.28),transparent 62%),linear-gradient(180deg,#251014 0%,#13080a 100%)}',
      'html[data-skin="mahogany"] .mtable{border-color:#683318;background:radial-gradient(circle at 50% 44%,rgba(42,126,95,0.36),transparent 60%),radial-gradient(ellipse at center,#195240 0%,#10382c 74%,#0a251d 100%)}',
      'html[data-skin="mahogany"] .back{background:linear-gradient(160deg,#9b2930,#5e1419);border-color:#3a0b0e}',

      'html[data-skin="midnight"]{--ground:#091526;--ground-deep:#050c17;--panel:rgba(14,29,52,0.88);--panel-solid:#10223d;--panel-elev:rgba(20,40,70,0.94);--ivory:#f1f6fd;--ivory-dim:#bfd0e8;--ivory-mute:#829aba;--line:rgba(191,216,255,0.15);--line-strong:rgba(99,197,255,0.38);--gold:#63c5ff;--gold-bright:#9cdbff;--gold-deep:#2777b0;--jade:#3ad4a7;--tile-back:#1c4780}',
      'html[data-skin="midnight"] body{background:var(--ground);background-image:radial-gradient(ellipse 85% 45% at 50% -5%,rgba(56,149,232,0.2),transparent 62%),linear-gradient(180deg,#0c1c34 0%,#060e1c 100%)}',
      'html[data-skin="midnight"] .mtable{border-color:#263f63;background:radial-gradient(circle at 50% 44%,rgba(36,96,168,0.42),transparent 60%),radial-gradient(ellipse at center,#153864 0%,#0e2646 74%,#091a32 100%)}',
      'html[data-skin="midnight"] .back{background:linear-gradient(160deg,#2962ab,#143666);border-color:#0b203d}',
      'html[data-skin="midnight"] .toggle button[aria-pressed="true"],html[data-skin="midnight"] .btn:not(.quiet):not(.win-cta),html[data-skin="midnight"] .dash-tabs button[aria-selected="true"],html[data-skin="midnight"] .app-nav a:hover{color:#051324}',

      'html[data-skin="ivory"]{color-scheme:light;--ground:#f4eee1;--ground-deep:#e7decb;--panel:rgba(255,252,245,0.94);--panel-solid:#fffdf8;--panel-elev:#ffffff;--ivory:#1c2521;--ivory-dim:#46534c;--ivory-mute:#6c776f;--line:rgba(28,37,33,0.14);--line-strong:rgba(154,110,28,0.38);--gold:#9a6e1c;--gold-bright:#b88424;--gold-deep:#734f10;--jade:#177c57;--vermilion:#c7382c;--tile-back:#1f6f52;--shadow-panel:0 8px 24px rgba(32,26,14,0.08)}',
      'html[data-skin="ivory"] body{background:var(--ground);background-image:radial-gradient(ellipse 85% 45% at 50% -5%,rgba(29,115,82,0.08),transparent 60%),linear-gradient(180deg,#f7f2e7 0%,#ede5d4 100%)}',
      'html[data-skin="ivory"] .topbar{background:rgba(255,252,246,0.94);border-color:rgba(28,37,33,0.14)}',
      'html[data-skin="ivory"] .toggle,html[data-skin="ivory"] .dash-tabs,html[data-skin="ivory"] .dash-seat,html[data-skin="ivory"] .dash-kpi,html[data-skin="ivory"] .feat,html[data-skin="ivory"] .device,html[data-skin="ivory"] .pill,html[data-skin="ivory"] .rank-row,html[data-skin="ivory"] .scorer-hand-box,html[data-skin="ivory"] .scorer-out,html[data-skin="ivory"] .tracker-cell,html[data-skin="ivory"] .formula,html[data-skin="ivory"] pre.code,html[data-skin="ivory"] .sound-btn,html[data-skin="ivory"] .app-nav a,html[data-skin="ivory"] .btn.quiet{background:rgba(28,37,33,0.05)}',
      'html[data-skin="ivory"] select,html[data-skin="ivory"] input[type="text"],html[data-skin="ivory"] .region-select{background:#fffdf8;color:#1c2521;border-color:rgba(154,110,28,0.45)}',
      'html[data-skin="ivory"] .toggle button[aria-pressed="true"],html[data-skin="ivory"] .btn:not(.quiet):not(.win-cta),html[data-skin="ivory"] .dash-tabs button[aria-selected="true"],html[data-skin="ivory"] .app-nav a:hover{color:#fffdf8}',
      'html[data-skin="ivory"] .table-special-bar{background:#fffdf8;color:#1c2521}',
      'html[data-skin="ivory"] .table-special-item{color:#734f10}',
      'html[data-skin="ivory"] .mtable{color:#f6efde;border-color:#785028;background:radial-gradient(circle at 50% 44%,rgba(45,140,104,0.34),transparent 60%),radial-gradient(ellipse at center,#1d604a 0%,#144535 74%,#0f3529 100%)}',
      'html[data-skin="ivory"] .mtable .seat .who{color:#d7e7de} html[data-skin="ivory"] .mtable .seat .who b{color:#fffaf0} html[data-skin="ivory"] .mtable .seat .who .money{color:#f6d98a}',
      'html[data-skin="ivory"] .mtable .compass .c-wall{color:#fffaf0} html[data-skin="ivory"] .mtable .compass .c-round{color:#f2d586} html[data-skin="ivory"] .mtable .compass .c-lbl{color:#d3e2da}',
      'html[data-skin="ivory"] .banner{color:#f6efde} html[data-skin="ivory"] .banner h3{color:#f2d586} html[data-skin="ivory"] .banner .b-sub,html[data-skin="ivory"] .banner .b-chip{color:#e6dec8}',
      'html[data-skin="ivory"] .rv-item .tag.cost,html[data-skin="ivory"] .drill-verdict.slow{color:#9e1f16} html[data-skin="ivory"] .drill-verdict.opt{color:#116344} html[data-skin="ivory"] .drill-verdict.close{color:#7a530e}',
      'html[data-skin="ivory"] .app-nav{background:rgba(247,242,231,0.96)}',

      'html[data-skin="ft"]{color-scheme:light;--ground:#fff1e5;--ground-deep:#f3decb;--panel:rgba(255,248,242,0.95);--panel-solid:#fff9f4;--panel-elev:#ffffff;--ivory:#262a33;--ivory-dim:#4d515b;--ivory-mute:#6e727c;--line:rgba(38,42,51,0.14);--line-strong:rgba(153,15,61,0.34);--gold:#990f3d;--gold-bright:#b8174c;--gold-deep:#70082a;--jade:#0d7680;--vermilion:#c22525;--tile-back:#0d5c63;--serif:Georgia,"Noto Serif SC","Noto Serif TC","Songti SC",serif;--shadow-panel:0 8px 24px rgba(82,36,24,0.08)}',
      'html[data-skin="ft"] body{background:var(--ground);background-image:none}',
      'html[data-skin="ft"] .topbar{background:rgba(255,245,236,0.96);border-color:rgba(153,15,61,0.22)}',
      'html[data-skin="ft"] .toggle,html[data-skin="ft"] .dash-tabs,html[data-skin="ft"] .dash-seat,html[data-skin="ft"] .dash-kpi,html[data-skin="ft"] .feat,html[data-skin="ft"] .device,html[data-skin="ft"] .pill,html[data-skin="ft"] .rank-row,html[data-skin="ft"] .scorer-hand-box,html[data-skin="ft"] .scorer-out,html[data-skin="ft"] .tracker-cell,html[data-skin="ft"] .formula,html[data-skin="ft"] pre.code,html[data-skin="ft"] .sound-btn,html[data-skin="ft"] .app-nav a,html[data-skin="ft"] .btn.quiet{background:rgba(153,15,61,0.06)}',
      'html[data-skin="ft"] select,html[data-skin="ft"] input[type="text"],html[data-skin="ft"] .region-select{background:#fffaf6;color:#262a33;border-color:rgba(153,15,61,0.38)}',
      'html[data-skin="ft"] .toggle button[aria-pressed="true"],html[data-skin="ft"] .btn:not(.quiet):not(.win-cta),html[data-skin="ft"] .dash-tabs button[aria-selected="true"],html[data-skin="ft"] .app-nav a:hover{color:#fff9f4}',
      'html[data-skin="ft"] .table-special-bar{background:#fffaf6;color:#262a33}',
      'html[data-skin="ft"] .table-special-item{color:#990f3d}',
      'html[data-skin="ft"] .mtable{color:#fff9f4;border-color:#6e2433;background:radial-gradient(circle at 50% 44%,rgba(23,118,128,0.36),transparent 60%),radial-gradient(ellipse at center,#124f54 0%,#0b383d 74%,#07262a 100%)}',
      'html[data-skin="ft"] .mtable .seat .who{color:#d8ecef} html[data-skin="ft"] .mtable .seat .who b{color:#fff9f4} html[data-skin="ft"] .mtable .seat .who .money{color:#ffd685}',
      'html[data-skin="ft"] .mtable .compass .c-wall{color:#fff9f4} html[data-skin="ft"] .mtable .compass .c-round{color:#ffd685} html[data-skin="ft"] .mtable .compass .c-lbl{color:#cde2e4}',
      'html[data-skin="ft"] .banner{color:#fff9f4} html[data-skin="ft"] .banner h3{color:#ffd685} html[data-skin="ft"] .banner .b-sub,html[data-skin="ft"] .banner .b-chip{color:#e6d9d2}',
      'html[data-skin="ft"] .rv-item .tag.cost,html[data-skin="ft"] .drill-verdict.slow{color:#990f3d} html[data-skin="ft"] .drill-verdict.opt{color:#0d636c} html[data-skin="ft"] .drill-verdict.close{color:#8a4f0a}',
      'html[data-skin="ft"] .app-nav{background:rgba(255,241,229,0.97)}',

      'html[data-skin="bloomberg"]{--ground:#000000;--ground-deep:#000000;--panel:rgba(14,14,14,0.96);--panel-solid:#0f0f0f;--panel-elev:#181818;--ivory:#f4f4f4;--ivory-dim:#b8b8b8;--ivory-mute:#7e7e7e;--line:rgba(255,153,0,0.2);--line-strong:rgba(255,153,0,0.5);--gold:#ff9900;--gold-bright:#ffb733;--gold-deep:#b86b00;--jade:#00d27a;--vermilion:#ff4d4d;--tile-back:#262626}',
      'html[data-skin="bloomberg"] body{background:#000000;background-image:none}',
      'html[data-skin="bloomberg"] .topbar{background:rgba(10,10,10,0.96);border-color:rgba(255,153,0,0.36)}',
      'html[data-skin="bloomberg"] .mtable{border-color:#ff9900;outline-color:rgba(255,153,0,0.25);background:radial-gradient(circle at 50% 44%,rgba(0,210,122,0.12),transparent 60%),radial-gradient(ellipse at center,#0d1b16 0%,#060d0a 76%,#020403 100%)}',
      'html[data-skin="bloomberg"] .back{background:linear-gradient(160deg,#303030,#141414);border-color:#ff9900}',
      'html[data-skin="bloomberg"] .toggle button[aria-pressed="true"],html[data-skin="bloomberg"] .btn:not(.quiet):not(.win-cta),html[data-skin="bloomberg"] .dash-tabs button[aria-selected="true"],html[data-skin="bloomberg"] .app-nav a:hover{color:#000000}',

      /* === FOCUS MODES & COMFORT === */
      'html.me-shade header,html.me-shade footer,html.me-shade .hero-foot{opacity:var(--me-dim,0.28);transition:opacity 200ms ease}',
      'html.me-shade header:hover,html.me-shade header:focus-within,html.me-shade footer:hover,html.me-shade .hero-foot:hover{opacity:1}',
      'html.me-shade-light{--me-dim:0.48} html.me-shade-medium{--me-dim:0.26} html.me-shade-deep{--me-dim:0.12}',
      'html.me-hide-sidebar .table-grid{grid-template-columns:1fr!important} html.me-hide-sidebar #dash{display:none!important} html.me-hide-sidebar .table-wrap-outer{max-width:920px;margin:0 auto;width:100%}',
      'html.me-collapse-hero .hero-grid{display:none!important} html.me-collapse-hero header{padding-bottom:10px}',
      'html.me-font-sans body{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Noto Sans SC","Helvetica Neue",Arial,sans-serif}',
      'html.me-font-serif body{font-family:var(--serif)}',
      'html[data-tile-scale="115"] .hand .tile,html[data-tile-scale="115"] .scorer-hand-box .tile{width:51px;height:71px}',
      'html[data-tile-scale="128"] .hand .tile,html[data-tile-scale="128"] .scorer-hand-box .tile{width:56px;height:79px}',
      'html.me-spot-block .page > section,html.me-spot-block .rule-card,html.me-spot-block .rv-item{transition:opacity 180ms ease}',
      'html.me-spot-block .page > section:not(.me-spot-active){opacity:var(--me-dim,0.28)}',
      'html.me-spot-block .page > section.me-spot-active{opacity:1;box-shadow:0 0 0 1px var(--line-strong);border-radius:12px}',

      /* === READING MASK OVERLAY === */
      '.me-mask-top,.me-mask-bot{position:fixed;left:0;right:0;pointer-events:none;z-index:880;background:rgba(4,12,11,0.68);transition:top 50ms linear,height 50ms linear}',
      'html[data-skin="ivory"] .me-mask-top,html[data-skin="ivory"] .me-mask-bot,html[data-skin="ft"] .me-mask-top,html[data-skin="ft"] .me-mask-bot{background:rgba(28,24,18,0.52)}',
      '.me-mask-top{top:0} .me-mask-bot{bottom:0}',

      /* === TOPBAR BUTTONS & SKIN POPOVER === */
      '.me-top-btn{appearance:none;border:1px solid var(--line-strong);background:rgba(0,0,0,0.22);color:var(--ivory-dim);border-radius:999px;padding:7px 12px;min-height:44px;font:600 13px var(--sans);cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:border-color 140ms ease,color 140ms ease,background 140ms ease}',
      'html[data-skin="ivory"] .me-top-btn,html[data-skin="ft"] .me-top-btn{background:rgba(28,37,33,0.06)}',
      '.me-top-btn[aria-expanded="true"],.me-top-btn.me-active{color:var(--gold-bright);border-color:var(--gold);background:rgba(224,190,104,0.14)}',
      '.me-swatch-dot{width:11px;height:11px;border-radius:50%;border:1px solid rgba(255,255,255,0.45);display:inline-block;flex:0 0 11px}',

      '.me-popover{position:fixed;top:68px;right:18px;width:min(360px,calc(100vw - 24px));max-height:calc(100vh - 96px);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:var(--panel-solid);color:var(--ivory);border:1.5px solid var(--line-strong);border-radius:14px;padding:14px;box-shadow:0 22px 54px rgba(0,0,0,0.52);z-index:960}',
      '@media (max-width:600px){.me-popover{top:auto;left:10px;right:10px;bottom:calc(72px + env(safe-area-inset-bottom));width:auto;max-height:70vh}.me-top-btn{min-height:40px;padding:6px 10px;font-size:12.5px}.me-drawer{width:100vw;max-width:100vw;border-left:0}.me-drawer-body{-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-bottom:calc(28px + env(safe-area-inset-bottom))}}',
      '.me-popover h3{margin:0 0 2px;font-family:var(--serif);font-size:17px;color:var(--gold-bright)}',
      '.me-popover .me-sub{margin:0 0 12px;font-size:12.5px;color:var(--ivory-dim)}',
      '.me-skin-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
      '.me-skin-card{appearance:none;text-align:left;border:1px solid var(--line);border-radius:10px;padding:9px 10px;background:rgba(0,0,0,0.14);color:var(--ivory);cursor:pointer;transition:border-color 140ms ease,transform 120ms ease}',
      'html[data-skin="ivory"] .me-skin-card,html[data-skin="ft"] .me-skin-card{background:rgba(0,0,0,0.03)}',
      '.me-skin-card:hover{border-color:var(--gold);transform:translateY(-1px)}',
      '.me-skin-card[aria-pressed="true"]{border-color:var(--gold);box-shadow:0 0 0 1.5px var(--gold);background:rgba(224,190,104,0.12)}',
      '.me-skin-swatches{display:flex;gap:4px;margin-bottom:6px}',
      '.me-skin-swatches i{width:16px;height:16px;border-radius:4px;border:1px solid rgba(128,128,128,0.4);display:block}',
      '.me-skin-card b{display:block;font-size:13px;line-height:1.25} .me-skin-card span{display:block;font-size:11.5px;color:var(--ivory-dim);margin-top:2px;line-height:1.3}',
      '.me-pop-foot{margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}',
      '.me-pop-foot button{width:100%;appearance:none;border:1px solid var(--line-strong);border-radius:8px;background:transparent;color:var(--gold-bright);font:600 13px var(--sans);padding:8px 10px;min-height:40px;cursor:pointer}',

      /* === SLIDE-OVER FOCUS DRAWER === */
      '.me-backdrop{position:fixed;inset:0;background:rgba(0,0,0,0.46);z-index:970}',
      '.me-drawer{position:fixed;top:0;right:0;bottom:0;width:min(410px,94vw);background:var(--panel-solid);color:var(--ivory);border-left:1.5px solid var(--line-strong);box-shadow:-18px 0 48px rgba(0,0,0,0.52);z-index:980;display:flex;flex-direction:column}',
      '.me-drawer-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:16px 18px 12px;border-bottom:1px solid var(--line)}',
      '.me-drawer-head h3{margin:0;font-family:var(--serif);font-size:20px;color:var(--gold-bright)}',
      '.me-drawer-head p{margin:3px 0 0;font-size:12.5px;color:var(--ivory-dim);line-height:1.4}',
      '.me-close{appearance:none;border:1px solid var(--line-strong);background:transparent;color:var(--ivory);border-radius:8px;width:40px;height:40px;font-size:20px;cursor:pointer;flex:0 0 40px}',
      '.me-drawer-body{overflow-y:auto;padding:14px 18px 28px;display:grid;gap:16px}',
      '.me-sec h4{margin:0 0 8px;font-size:11.5px;text-transform:uppercase;letter-spacing:0.12em;color:var(--gold);font-weight:700}',
      '.me-sec .me-desc{margin:0 0 8px;font-size:12.5px;color:var(--ivory-dim);line-height:1.4}',
      '.me-btn-row{display:flex;flex-wrap:wrap;gap:6px}',
      '.me-chip{appearance:none;border:1px solid var(--line-strong);background:rgba(0,0,0,0.16);color:var(--ivory-dim);border-radius:8px;padding:7px 11px;min-height:40px;font:600 13px var(--sans);cursor:pointer;flex:1 1 auto;text-align:center}',
      'html[data-skin="ivory"] .me-chip,html[data-skin="ft"] .me-chip{background:rgba(0,0,0,0.04)}',
      '.me-chip[aria-pressed="true"]{background:var(--gold);color:#201602;border-color:var(--gold-deep)}',
      'html[data-skin="ivory"] .me-chip[aria-pressed="true"],html[data-skin="ft"] .me-chip[aria-pressed="true"]{color:#fffaf5}',
      'html[data-skin="midnight"] .me-chip[aria-pressed="true"],html[data-skin="bloomberg"] .me-chip[aria-pressed="true"]{color:#04101d}',
      '.me-toggle-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;margin-bottom:7px;background:rgba(0,0,0,0.1)}',
      'html[data-skin="ivory"] .me-toggle-row,html[data-skin="ft"] .me-toggle-row{background:rgba(0,0,0,0.025)}',
      '.me-toggle-row b{display:block;font-size:13.5px} .me-toggle-row span{display:block;font-size:12px;color:var(--ivory-dim);line-height:1.35;margin-top:2px}',
      '.me-switch{appearance:none;width:48px;height:28px;border-radius:999px;border:1px solid var(--line-strong);background:rgba(0,0,0,0.3);position:relative;cursor:pointer;flex:0 0 48px;transition:background 150ms ease}',
      '.me-switch::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:var(--ivory);transition:transform 150ms ease}',
      '.me-switch[aria-pressed="true"]{background:var(--gold);border-color:var(--gold-deep)} .me-switch[aria-pressed="true"]::after{transform:translateX(20px);background:#fff}',
      '.me-timer-box{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;border:1px solid var(--line-strong);background:rgba(0,0,0,0.16);margin-bottom:8px}',
      'html[data-skin="ivory"] .me-timer-box,html[data-skin="ft"] .me-timer-box{background:rgba(0,0,0,0.03)}',
      '.me-timer-clock{font-family:var(--mono);font-size:26px;font-weight:700;color:var(--gold-bright);font-variant-numeric:tabular-nums}',

      /* === FLOATING FOCUS PILL === */
      '.me-pill{position:fixed;right:16px;bottom:16px;z-index:920;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:var(--panel-solid);color:var(--ivory);border:1.5px solid var(--gold);box-shadow:0 10px 28px rgba(0,0,0,0.48);font-size:12.5px;font-weight:600}',
      '.me-pill button{appearance:none;border:1px solid var(--line-strong);background:transparent;color:var(--ivory);border-radius:999px;padding:5px 10px;min-height:36px;font:600 12px var(--sans);cursor:pointer}',
      '.me-pill button.me-pill-exit{background:var(--gold);color:#201602;border-color:var(--gold-deep)}',
      'html[data-skin="ivory"] .me-pill button.me-pill-exit,html[data-skin="ft"] .me-pill button.me-pill-exit{color:#fffaf5}',
      '@media (max-width:700px){.me-pill{bottom:78px;right:10px;left:10px;justify-content:space-between;flex-wrap:wrap}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function applyPrefs() {
    var html = document.documentElement;
    html.setAttribute('data-skin', prefs.skin);
    html.classList.toggle('me-shade', !!prefs.focusShade);
    html.classList.remove('me-shade-light', 'me-shade-medium', 'me-shade-deep');
    html.classList.add('me-shade-' + prefs.shadeStrength);
    html.classList.toggle('me-hide-sidebar', !!prefs.hideSidebar);
    html.classList.toggle('me-collapse-hero', !!prefs.collapseHero);
    html.classList.remove('me-font-sans', 'me-font-serif');
    if (prefs.font === 'sans') html.classList.add('me-font-sans');
    if (prefs.font === 'serif') html.classList.add('me-font-serif');
    html.setAttribute('data-tile-scale', String(prefs.tileScale));
    document.body.style.fontSize = prefs.textSize === 100 ? '' : (16 * prefs.textSize / 100).toFixed(2) + 'px';
    document.body.style.lineHeight = prefs.lineHeight === '1.55' ? '' : prefs.lineHeight;

    // Spotlight & Reading Mask
    html.classList.toggle('me-spot-block', prefs.spotlightMode === 'block');
    if (prefs.spotlightMode === 'block') {
      if (!activeBlock || !document.body.contains(activeBlock)) {
        activeBlock = document.getElementById('table-section') || document.querySelector('.page > section');
      }
      highlightBlock(activeBlock);
    } else {
      document.querySelectorAll('.me-spot-active').forEach(function (n) { n.classList.remove('me-spot-active'); });
    }
    updateMask();
    updateTopButtons();
    updatePill();
    savePrefs();
  }

  function highlightBlock(el) {
    document.querySelectorAll('.me-spot-active').forEach(function (n) { n.classList.remove('me-spot-active'); });
    if (el) { activeBlock = el; el.classList.add('me-spot-active'); }
  }
  function stepBlock(dir) {
    var secs = Array.prototype.slice.call(document.querySelectorAll('.page > section'));
    if (!secs.length) return;
    var idx = Math.max(0, secs.indexOf(activeBlock));
    var next = secs[(idx + dir + secs.length) % secs.length];
    highlightBlock(next);
    next.scrollIntoView({ block: 'start' });
  }

  var maskTop, maskBot;
  function ensureMasks() {
    if (maskTop) return;
    maskTop = document.createElement('div'); maskTop.className = 'me-mask-top'; maskTop.hidden = true;
    maskBot = document.createElement('div'); maskBot.className = 'me-mask-bot'; maskBot.hidden = true;
    document.body.appendChild(maskTop); document.body.appendChild(maskBot);
  }
  function updateMask() {
    ensureMasks();
    var m = prefs.spotlightMode;
    if (m !== 'line1' && m !== 'line3' && m !== 'line5') {
      maskTop.hidden = true; maskBot.hidden = true; return;
    }
    var lines = m === 'line1' ? 1 : m === 'line3' ? 3 : 5;
    var band = lines * 32;
    var topH = Math.max(0, maskY - Math.round(band / 2));
    var botTop = Math.min(window.innerHeight, topH + band);
    maskTop.hidden = false; maskBot.hidden = false;
    maskTop.style.height = topH + 'px';
    maskBot.style.top = botTop + 'px';
    maskBot.style.height = Math.max(0, window.innerHeight - botTop) + 'px';
  }

  // Topbar buttons
  var btnSkin, btnFocus, skinPop, backdrop, drawer, pill;
  function mountTopButtons() {
    var host = document.querySelector('.topbar-right');
    if (!host || document.getElementById('me-skin-btn')) return;
    btnSkin = document.createElement('button');
    btnSkin.type = 'button'; btnSkin.id = 'me-skin-btn'; btnSkin.className = 'me-top-btn';
    btnSkin.addEventListener('click', function (ev) { ev.stopPropagation(); toggleSkinMenu(); });

    btnFocus = document.createElement('button');
    btnFocus.type = 'button'; btnFocus.id = 'me-focus-btn'; btnFocus.className = 'me-top-btn';
    btnFocus.addEventListener('click', function (ev) { ev.stopPropagation(); openDrawer(); });

    host.appendChild(btnSkin);
    host.appendChild(btnFocus);
    updateTopButtons();
  }
  function updateTopButtons() {
    if (!btnSkin || !btnFocus) return;
    var s = T();
    var sk = SKINS.find(function (x) { return x.id === prefs.skin; }) || SKINS[0];
    btnSkin.innerHTML = '<span class="me-swatch-dot" style="background:' + sk.swatches[2] + '" aria-hidden="true"></span><span>' + s.btnSkin + '</span>';
    btnSkin.title = s.btnSkinTitle;
    btnSkin.setAttribute('aria-expanded', String(skinMenuOpen));

    var active = anyFocusActive();
    btnFocus.innerHTML = '<span aria-hidden="true">◎</span><span>' + (timerRunning ? fmtClock(timerRemainSec) : s.btnFocus) + '</span>';
    btnFocus.title = s.btnFocusTitle;
    btnFocus.classList.toggle('me-active', active);
    btnFocus.setAttribute('aria-expanded', String(drawerOpen));
  }

  function renderSkinPopover() {
    if (!skinPop) {
      skinPop = document.createElement('div');
      skinPop.id = 'me-skin-popover'; skinPop.className = 'me-popover'; skinPop.hidden = true;
      document.body.appendChild(skinPop);
    }
    var s = T();
    var cards = SKINS.map(function (sk) {
      return '<button type="button" class="me-skin-card" data-skin-pick="' + sk.id + '" aria-pressed="' + String(prefs.skin === sk.id) + '">' +
        '<div class="me-skin-swatches">' + sk.swatches.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</div>' +
        '<b>' + s.skinNames[sk.id] + '</b><span>' + s.skinDescs[sk.id] + '</span></button>';
    }).join('');
    skinPop.innerHTML = '<h3>' + s.skinTitle + '</h3><p class="me-sub">' + s.skinSub + '</p><div class="me-skin-grid">' + cards + '</div><div class="me-pop-foot"><button type="button" id="me-pop-focus">' + s.skinMore + '</button></div>';
    skinPop.querySelectorAll('[data-skin-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        prefs.skin = b.getAttribute('data-skin-pick');
        applyPrefs(); renderSkinPopover(); if (drawerOpen) renderDrawer();
      });
    });
    var more = skinPop.querySelector('#me-pop-focus');
    if (more) more.addEventListener('click', function () { closeSkinMenu(); openDrawer(); });
  }
  function toggleSkinMenu() {
    skinMenuOpen = !skinMenuOpen;
    if (skinMenuOpen) { closeDrawer(); renderSkinPopover(); skinPop.hidden = false; }
    else if (skinPop) skinPop.hidden = true;
    updateTopButtons();
  }
  function closeSkinMenu() {
    skinMenuOpen = false;
    if (skinPop) skinPop.hidden = true;
    updateTopButtons();
  }

  // Timer
  function tickTimer() {
    if (!timerRunning) return;
    if (timerRemainSec > 0) {
      timerRemainSec--;
      if (timerRemainSec === 0) {
        timerRunning = false; timerDoneFlag = true;
        clearInterval(timerHandle); timerHandle = null;
        playChime();
      }
      updateTimerDisplay(); updateTopButtons(); updatePill();
    }
  }
  function toggleTimer() {
    timerDoneFlag = false;
    if (timerRunning) {
      timerRunning = false; clearInterval(timerHandle); timerHandle = null;
    } else {
      if (timerRemainSec <= 0) timerRemainSec = timerPresetMin * 60;
      timerRunning = true;
      timerHandle = setInterval(tickTimer, 1000);
    }
    updateTopButtons(); updatePill(); if (drawerOpen) renderDrawer();
  }
  function setTimerPreset(min) {
    timerPresetMin = min; timerRemainSec = min * 60; timerRunning = false; timerDoneFlag = false;
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    updateTopButtons(); updatePill(); if (drawerOpen) renderDrawer();
  }
  function updateTimerDisplay() {
    var el = document.getElementById('me-timer-clock');
    if (el) el.textContent = fmtClock(timerRemainSec);
    var msg = document.getElementById('me-timer-msg');
    if (msg) msg.textContent = timerDoneFlag ? T().timerDone : '';
  }

  // Drawer
  function renderDrawer() {
    if (!drawer) {
      backdrop = document.createElement('div'); backdrop.className = 'me-backdrop'; backdrop.hidden = true;
      backdrop.addEventListener('click', closeDrawer);
      drawer = document.createElement('aside'); drawer.id = 'me-focus-drawer'; drawer.className = 'me-drawer'; drawer.hidden = true;
      drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true');
      document.body.appendChild(backdrop); document.body.appendChild(drawer);
    }
    var s = T();
    var skinBtns = SKINS.map(function (sk) {
      return '<button type="button" class="me-skin-card" data-d-skin="' + sk.id + '" aria-pressed="' + String(prefs.skin === sk.id) + '">' +
        '<div class="me-skin-swatches">' + sk.swatches.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</div>' +
        '<b>' + s.skinNames[sk.id] + '</b></button>';
    }).join('');
    var spotHint = prefs.spotlightMode === 'block' ? s.spotHintBlock : (prefs.spotlightMode !== 'off' ? s.spotHintLine : '');

    drawer.innerHTML =
      '<div class="me-drawer-head"><div><h3>' + s.drawerTitle + '</h3><p>' + s.drawerSub + '</p></div>' +
      '<button type="button" class="me-close" id="me-drawer-close" aria-label="' + s.closeAria + '">×</button></div>' +
      '<div class="me-drawer-body">' +
        '<div class="me-sec"><h4>' + s.presetsTitle + '</h4><div class="me-btn-row">' +
          '<button type="button" class="me-chip" data-preset="zen">' + s.presetZen + '</button>' +
          '<button type="button" class="me-chip" data-preset="comfort">' + s.presetComfort + '</button>' +
          '<button type="button" class="me-chip" data-preset="night">' + s.presetNight + '</button>' +
          '<button type="button" class="me-chip" data-preset="reset">' + s.presetReset + '</button>' +
        '</div></div>' +

        '<div class="me-sec"><h4>' + s.secSkin + '</h4><div class="me-skin-grid">' + skinBtns + '</div></div>' +

        '<div class="me-sec"><h4>' + s.secFocus + '</h4>' +
          '<div class="me-toggle-row"><div><b>' + s.lblShade + '</b><span>' + s.descShade + '</span></div><button type="button" class="me-switch" data-tog="focusShade" aria-pressed="' + String(prefs.focusShade) + '"></button></div>' +
          '<div class="me-toggle-row"><div><b>' + s.lblHideSide + '</b><span>' + s.descHideSide + '</span></div><button type="button" class="me-switch" data-tog="hideSidebar" aria-pressed="' + String(prefs.hideSidebar) + '"></button></div>' +
          '<div class="me-toggle-row"><div><b>' + s.lblCollapseHero + '</b><span>' + s.descCollapseHero + '</span></div><button type="button" class="me-switch" data-tog="collapseHero" aria-pressed="' + String(prefs.collapseHero) + '"></button></div>' +
          '<div class="me-desc" style="margin-top:6px">' + s.lblShadeLvl + '</div><div class="me-btn-row">' +
            [['light', s.shadeLight], ['medium', s.shadeMed], ['deep', s.shadeDeep]].map(function (p) {
              return '<button type="button" class="me-chip" data-shade="' + p[0] + '" aria-pressed="' + String(prefs.shadeStrength === p[0]) + '">' + p[1] + '</button>';
            }).join('') +
          '</div></div>' +

        '<div class="me-sec"><h4>' + s.secSpot + '</h4><p class="me-desc">' + s.descSpot + '</p><div class="me-btn-row">' +
          [['off', s.spotOff], ['block', s.spotBlock], ['line1', s.spotLine1], ['line3', s.spotLine3], ['line5', s.spotLine5]].map(function (p) {
            return '<button type="button" class="me-chip" data-spot="' + p[0] + '" aria-pressed="' + String(prefs.spotlightMode === p[0]) + '">' + p[1] + '</button>';
          }).join('') +
        '</div>' + (spotHint ? '<p class="me-desc" style="margin-top:8px;color:var(--gold-bright)">' + spotHint + '</p>' : '') + '</div>' +

        '<div class="me-sec"><h4>' + s.secTimer + '</h4><p class="me-desc">' + s.descTimer + '</p>' +
          '<div class="me-timer-box"><span class="me-timer-clock" id="me-timer-clock">' + fmtClock(timerRemainSec) + '</span>' +
          '<div class="me-btn-row"><button type="button" class="me-chip" id="me-timer-go" aria-pressed="' + String(timerRunning) + '">' + (timerRunning ? s.timerPause : s.timerStart) + '</button>' +
          '<button type="button" class="me-chip" id="me-timer-rst">' + s.timerReset + '</button></div></div>' +
          '<div class="me-btn-row">' + [15, 25, 45].map(function (m) {
            return '<button type="button" class="me-chip" data-tmin="' + m + '" aria-pressed="' + String(timerPresetMin === m) + '">' + m + 'm</button>';
          }).join('') + '</div><p class="me-desc" id="me-timer-msg" style="margin-top:6px;color:var(--jade)">' + (timerDoneFlag ? s.timerDone : '') + '</p></div>' +

        '<div class="me-sec"><h4>' + s.secComfort + '</h4>' +
          '<div class="me-desc">' + s.lblTileScale + '</div><div class="me-btn-row" style="margin-bottom:10px">' +
            [[100, s.tileNorm], [115, s.tileLg], [128, s.tileXl]].map(function (p) {
              return '<button type="button" class="me-chip" data-tscale="' + p[0] + '" aria-pressed="' + String(prefs.tileScale === p[0]) + '">' + p[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="me-desc">' + s.lblTextSize + '</div><div class="me-btn-row" style="margin-bottom:10px">' +
            [90, 100, 115, 130].map(function (sz) {
              return '<button type="button" class="me-chip" data-tsize="' + sz + '" aria-pressed="' + String(prefs.textSize === sz) + '">' + sz + '%</button>';
            }).join('') +
          '</div>' +
          '<div class="me-desc">' + s.lblLH + '</div><div class="me-btn-row" style="margin-bottom:10px">' +
            [['1.55', s.lhNorm], ['1.85', s.lhRel], ['2.15', s.lhWide]].map(function (p) {
              return '<button type="button" class="me-chip" data-lh="' + p[0] + '" aria-pressed="' + String(prefs.lineHeight === p[0]) + '">' + p[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="me-desc">' + s.lblFont + '</div><div class="me-btn-row">' +
            [['default', s.fontDef], ['sans', s.fontSans], ['serif', s.fontSerif]].map(function (p) {
              return '<button type="button" class="me-chip" data-font="' + p[0] + '" aria-pressed="' + String(prefs.font === p[0]) + '">' + p[1] + '</button>';
            }).join('') +
          '</div></div>' +
      '</div>';

    drawer.querySelector('#me-drawer-close').addEventListener('click', closeDrawer);
    drawer.querySelectorAll('[data-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var pr = b.getAttribute('data-preset');
        if (pr === 'zen') { prefs.focusShade = true; prefs.hideSidebar = true; prefs.collapseHero = true; prefs.shadeStrength = 'medium'; }
        else if (pr === 'comfort') { prefs.textSize = 115; prefs.tileScale = 115; prefs.lineHeight = '1.85'; }
        else if (pr === 'night') { prefs.skin = 'bloomberg'; prefs.focusShade = true; prefs.shadeStrength = 'deep'; }
        else if (pr === 'reset') { prefs = Object.assign({}, DEFAULTS); setTimerPreset(25); }
        applyPrefs(); renderDrawer();
      });
    });
    drawer.querySelectorAll('[data-d-skin]').forEach(function (b) {
      b.addEventListener('click', function () { prefs.skin = b.getAttribute('data-d-skin'); applyPrefs(); renderDrawer(); });
    });
    drawer.querySelectorAll('[data-tog]').forEach(function (b) {
      b.addEventListener('click', function () { var k = b.getAttribute('data-tog'); prefs[k] = !prefs[k]; applyPrefs(); renderDrawer(); });
    });
    drawer.querySelectorAll('[data-shade]').forEach(function (b) {
      b.addEventListener('click', function () { prefs.shadeStrength = b.getAttribute('data-shade'); applyPrefs(); renderDrawer(); });
    });
    drawer.querySelectorAll('[data-spot]').forEach(function (b) {
      b.addEventListener('click', function () { prefs.spotlightMode = b.getAttribute('data-spot'); applyPrefs(); renderDrawer(); });
    });
    drawer.querySelector('#me-timer-go').addEventListener('click', toggleTimer);
    drawer.querySelector('#me-timer-rst').addEventListener('click', function () { setTimerPreset(timerPresetMin); });
    drawer.querySelectorAll('[data-tmin]').forEach(function (b) {
      b.addEventListener('click', function () { setTimerPreset(Number(b.getAttribute('data-tmin'))); });
    });
    drawer.querySelectorAll('[data-tscale]').forEach(function (b) {
      b.addEventListener('click', function () { prefs.tileScale = Number(b.getAttribute('data-tscale')); applyPrefs(); renderDrawer(); });
    });
    drawer.querySelectorAll('[data-tsize]').forEach(function (b) {
      b.addEventListener('click', function () { prefs.textSize = Number(b.getAttribute('data-tsize')); applyPrefs(); renderDrawer(); });
    });
    drawer.querySelectorAll('[data-lh]').forEach(function (b) {
      b.addEventListener('click', function () { prefs.lineHeight = b.getAttribute('data-lh'); applyPrefs(); renderDrawer(); });
    });
    drawer.querySelectorAll('[data-font]').forEach(function (b) {
      b.addEventListener('click', function () { prefs.font = b.getAttribute('data-font'); applyPrefs(); renderDrawer(); });
    });
  }
  function openDrawer() {
    closeSkinMenu();
    drawerOpen = true;
    renderDrawer();
    backdrop.hidden = false; drawer.hidden = false;
    updateTopButtons();
  }
  function closeDrawer() {
    drawerOpen = false;
    if (backdrop) backdrop.hidden = true;
    if (drawer) drawer.hidden = true;
    updateTopButtons();
  }

  // Floating Focus Pill
  function updatePill() {
    if (!pill) {
      pill = document.createElement('div'); pill.id = 'me-focus-pill'; pill.className = 'me-pill'; pill.hidden = true;
      document.body.appendChild(pill);
    }
    var active = anyFocusActive();
    pill.hidden = !active;
    if (!active) return;
    var s = T();
    var label = timerRunning ? s.pillFocus + ' · ' + fmtClock(timerRemainSec) : s.pillFocus;
    var stepBtns = prefs.spotlightMode === 'block'
      ? '<button type="button" id="me-p-prev">' + s.pillPrev + '</button><button type="button" id="me-p-next">' + s.pillNext + '</button>'
      : '';
    pill.innerHTML = '<span>' + label + '</span>' + stepBtns +
      '<button type="button" id="me-p-set">' + s.pillSettings + '</button>' +
      '<button type="button" class="me-pill-exit" id="me-p-exit">' + s.pillExit + '</button>';
    var prev = pill.querySelector('#me-p-prev'), next = pill.querySelector('#me-p-next');
    if (prev) prev.addEventListener('click', function () { stepBlock(-1); });
    if (next) next.addEventListener('click', function () { stepBlock(1); });
    pill.querySelector('#me-p-set').addEventListener('click', openDrawer);
    pill.querySelector('#me-p-exit').addEventListener('click', function () {
      var keepSkin = prefs.skin;
      prefs = Object.assign({}, DEFAULTS, { skin: keepSkin });
      if (timerRunning) { timerRunning = false; clearInterval(timerHandle); timerHandle = null; }
      applyPrefs(); if (drawerOpen) renderDrawer();
    });
  }

  // Event listeners: pointer mask, block spotlight click, keyboard shortcuts, language sync
  document.addEventListener('pointermove', function (ev) {
    if (prefs.spotlightMode === 'line1' || prefs.spotlightMode === 'line3' || prefs.spotlightMode === 'line5') {
      maskY = ev.clientY; updateMask();
    }
  }, { passive: true });
  document.addEventListener('click', function (ev) {
    if (skinMenuOpen && skinPop && !skinPop.contains(ev.target) && ev.target !== btnSkin) closeSkinMenu();
    if (prefs.spotlightMode === 'block' && !drawerOpen) {
      var sec = ev.target && ev.target.closest ? ev.target.closest('.page > section') : null;
      if (sec) highlightBlock(sec);
    }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (drawerOpen) closeDrawer();
      else if (skinMenuOpen) closeSkinMenu();
      else if (prefs.spotlightMode !== 'off') { prefs.spotlightMode = 'off'; applyPrefs(); }
    } else if (ev.altKey && (ev.key === 'f' || ev.key === 'F')) {
      ev.preventDefault(); drawerOpen ? closeDrawer() : openDrawer();
    } else if (ev.altKey && (ev.key === 't' || ev.key === 'T')) {
      ev.preventDefault(); toggleSkinMenu();
    } else if (ev.altKey && ev.key === 'ArrowUp') {
      if (prefs.spotlightMode === 'block') { ev.preventDefault(); stepBlock(-1); }
      else if (prefs.spotlightMode !== 'off') { ev.preventDefault(); maskY = Math.max(40, maskY - 36); updateMask(); }
    } else if (ev.altKey && ev.key === 'ArrowDown') {
      if (prefs.spotlightMode === 'block') { ev.preventDefault(); stepBlock(1); }
      else if (prefs.spotlightMode !== 'off') { ev.preventDefault(); maskY = Math.min(window.innerHeight - 40, maskY + 36); updateMask(); }
    }
  });
  window.addEventListener('resize', updateMask, { passive: true });

  function boot() {
    injectCSS();
    mountTopButtons();
    applyPrefs();
    // Re-translate automatically whenever artifact.html switches document.documentElement.lang
    new MutationObserver(function () {
      updateTopButtons(); updatePill();
      if (skinMenuOpen) renderSkinPopover();
      if (drawerOpen) renderDrawer();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
