/* MahjongEdge Academy & Quantitative Strategy Lab
 * Verified Mahjong history, tile efficiency & exact hypergeometric math, Push-Fold EV calculator,
 * Bayesian defense danger table, live personal vs. Suphx/Tenhou AI benchmarks, and regional master playbooks.
 * 100% offline, zero external requests, zero API/token usage, ES2019-compatible, trilingual (en / zh-Hans / zh-Hant). */
(function(root) {
  'use strict';

  const I18N = {
    en: {
      'tab.starter': 'First Win Tutorial',
      'tab.history': 'History & Lineage',
      'tab.math': 'Tile Math & Efficiency',
      'tab.ev': 'Push-Fold EV & Defense',
      'tab.ai': 'AI Benchmarks',
      'tab.playbooks': 'Regional Playbooks',
      'st.lead': 'Brand new to Mahjong? Complete 5 quick hands-on steps with real tiles to build your first legal winning hand (4 sets + 1 pair).',
      'st.step': 'Step {i} of 5',
      'st.restart': 'Restart Tutorial',
      'st.play': 'Play Your First Full Hand →',
      'st.try': 'Not that tile — look at the hint above and tap the highlighted target!',
      'st.ok': 'Spot on! ',
      'st.next': 'Next Step →',
      'st.winbtn': 'Claim First Win (Hu!)',
      'st.done.h': 'Congratulations — You Just Won Your First Mahjong Hand!',
      'st.done.p': 'Your winning hand has 4 sets (1-2-3 Wan, 7-8-9 Dot, Red Dragon triplet, 4-5-6 Bamboo) + 1 pair (5-5 Dot). You are ready for the live table!',
      'st.s1.h': '1. Complete a Chow (3 consecutive tiles in one suit)',
      'st.s1.p': 'You hold 1-Wan and 2-Wan. Tap the tile below that completes the 1-2-3 Wan sequence:',
      'st.s1.ok': '1-2-3 Wan is a Chow (顺子) — 1 of your 4 required sets is done!',
      'st.s2.h': '2. Complete a Pung (3 identical tiles)',
      'st.s2.p': 'You hold two Red Dragons (中). Tap the matching tile to form a Dragon Pung:',
      'st.s2.ok': 'Three Red Dragons (中中中) is a Pung (刻子) — and earns bonus fan in almost every rule set!',
      'st.s3.h': '3. Cut the lone tile to reach Tenpai (1 tile away from winning)',
      'st.s3.p': 'You now have 3 sets, a 5-5 Dot pair (eyes), a 4-5 Bamboo wait, and 1 useless lone East Wind. Tap the tile to discard:',
      'st.s3.ok': 'Discarding East Wind puts you in Tenpai! Only 1 more tile completes your winning hand.',
      'st.s4.h': '4. Spot why Two-Sided Waits (两面听) win twice as often',
      'st.s4.p': 'You hold 4-5 Bamboo plus an extra 1-Bamboo. Which tile gives you an 8-out two-sided wait (3 or 6 Bamboo) if you discard it?',
      'st.s4.ok': 'Cutting the lone 1-Bamboo keeps 4-5 Bamboo — both 3-Bamboo and 6-Bamboo win (8 unseen copies)!',
      'st.s5.h': '5. You just drew 6-Bamboo — claim your first Win!',
      'st.s5.p': '6-Bamboo completes your 4th set (4-5-6 Bamboo) alongside your 5-5 Dot pair. Tap the glowing Win button below:',
      'radar.save': 'Save Rank Card (PNG)',

      'hist.lead': 'Modern scholarship traces mahjong not to ancient antiquity, but to a 19th-century synthesis along China’s lower Yangtze and Zhejiang coast—evolving from Ming–Qing leaf-card games into carved bone-and-bamboo tiles, global 1920s clubs, 23+ living regional ecosystems, and modern reinforcement-learning AI.',
      'hist.myth.h': 'Scholarship vs. Popular Myth',
      'hist.myth.1': 'Not Confucius (500 BCE): No surviving text links mahjong to ancient antiquity. Earliest verified records appear in the 1850s–1890s around Ningbo, Jiangsu, and Shanghai.',
      'hist.myth.2': 'Card-game DNA: Suits (Myriads / Coins / Strings of Cash) and “peng” melding descended directly from Ming–Qing money-suited paper cards (Madiao, Mohe, Penghe).',
      'hist.myth.3': 'Why “Sparrow” (麻雀 / 麻将): In Wu dialects (Ningbo/Shanghai), shuffling bone-and-bamboo tiles sounded like clattering sparrows—still preserved in Cantonese “Ma Jeuk” and Japanese “Mahjong”.',

      'math.lead': 'Winning consistently starts with microscopic tile efficiency: reaching ready (Tenpai) in the fewest turns while keeping flexible, multi-sided shapes.',
      'math.five.h': 'Five-Block Theory (五搭子)',
      'math.five.p': 'A winning standard hand has exactly 5 blocks: 4 sets + 1 pair. Holding 6 or 7 competing proto-melds clogs your hand and bleeds turns. Count your blocks early and cut the weakest excess block first.',
      'math.rank.h': 'Block & Wait Power Hierarchy (Unseen Outs)',
      'math.calc.h': 'Exact Hypergeometric Draw & Wildcard Calculator',
      'math.calc.sub': 'Zero approximation — exact draw-without-replacement combinatorics from the live wall.',
      'math.calc.unseen': 'Unseen wall tiles (N)',
      'math.calc.outs': 'Effective outs (k)',
      'math.calc.draws': 'Draws remaining (d)',
      'math.calc.wild': 'Unseen wildcards (Laizi/Fei)',
      'math.kpi.next': 'Next draw hit',
      'math.kpi.within': 'Hit within {d} draws',
      'math.kpi.exp': 'Expected draws',
      'math.kpi.wild': 'With {w} wildcards',
      'math.kpi.wild.sub': 'Effective outs: {k} (+{w})',
      'math.formula': 'P(hit in d draws) = 1 − ∏(i=0..d−1) [(N − k − i) / (N − i)]   |   E[draws] = (N + 1) / (k + 1)',

      'ev.lead': 'Intermediate players ask “Can I win this hand?” Grandmasters and superhuman AIs ask “Does pushing this discard have higher Expected Value (EV) than folding?”',
      'ev.calc.h': 'Interactive Push-Fold (Oshihiki) EV Calculator',
      'ev.calc.sub': 'Compare the mathematical EV of pushing a risky tile versus folding safely (Betaori).',
      'ev.val': 'Your hand value',
      'ev.state': 'Your hand state',
      'ev.threat': 'Opponent threat',
      'ev.tile': 'Candidate tile danger',
      'ev.stage': 'Round stage',
      'ev.state.good_tenpai': 'Good Tenpai (8+ outs, two-sided)',
      'ev.state.bad_tenpai': 'Bad Tenpai (≤4 outs, edge/closed/pair)',
      'ev.state.good_1s': 'Good 1-Shanten (16+ outs)',
      'ev.state.slow_2s': 'Slow 2-Shanten (needs 2+ tiles)',
      'ev.threat.small': 'Small threat (150 pts)',
      'ev.threat.med': 'Medium threat (400 pts)',
      'ev.threat.big': 'Big / Mangan threat (800 pts)',
      'ev.threat.shooter': 'Shooter-Pays / Pao 4× (1,200 pts)',
      'ev.stage.early': 'Early (Turns 1–6)',
      'ev.stage.mid': 'Mid (Turns 7–12)',
      'ev.stage.late': 'Late (Turns 13–18)',
      'ev.verdict.push': 'PUSH (Positive EV)',
      'ev.verdict.pivot': 'PIVOT / MAWASHI (Borderline)',
      'ev.verdict.fold': 'FOLD / BETAORI (Protect Bankroll)',
      'ev.res.push': 'Push EV',
      'ev.res.fold': 'Fold EV',
      'ev.res.edge': 'Net Push Edge',
      'ev.res.be': 'Break-even deal-in',
      'ev.res.risk': 'Estimated tile risk: {r}% vs. break-even {be}%.',
      'ev.table.h': 'Empirical Bayesian Tile Danger Tiers (Mid-Game vs. Ready Opponent)',
      'ev.table.th1': 'Category',
      'ev.table.th2': 'Tile Type',
      'ev.table.th3': 'Deal-In %',
      'ev.table.th4': 'Mathematical Reason',

      'ai.lead': 'Deep reinforcement-learning AIs (Microsoft Suphx, NAGA, Mortal) analyzed millions of elite games and overturned decades of folklore. Compare your live MahjongEdge session metrics directly against pro and AI benchmarks.',
      'ai.live.h': 'Your Live Session vs. Elite Human & Suphx AI',
      'ai.live.empty': 'Play at least 1 hand at the table above to populate your live diagnostic profile against Tenhou Phoenix elite & Suphx AI benchmarks.',
      'ai.live.hands': 'Your sample: {n} hand(s) played at the table.',
      'ai.m.win': 'Win Rate',
      'ai.m.dealin': 'Deal-In Rate',
      'ai.m.gap': 'Win − Deal-In Gap',
      'ai.m.eff': 'Discard Efficiency',
      'ai.who.you': 'You (Live)',
      'ai.who.human': 'Elite Human (Houou)',
      'ai.who.suphx': 'Suphx AI (10-Dan)',
      'ai.coach.h': 'Data-Driven Coaching Prescription',
      'ai.coach.lowsample': 'Play 10+ hands at the table (or run the Daily 5 & Defense Labs) so your win-rate and deal-in gap stabilize statistically.',
      'ai.coach.dealin': 'Priority #1 — Cut Deal-Ins ({d}%): Your deal-in rate is above the elite ≤12% ceiling. Practice early dangerous-tile shedding (Sakigiri) and fold cheap 1-shanten hands against threats.',
      'ai.coach.eff': 'Priority #1 — Sharpen Tile Efficiency ({e}%): Tightening Five-Block cuts and middle-tile retention will lift your win rate fastest. Run 5 minutes in the Discard EV & Flush Waits labs.',
      'ai.coach.gap': 'Strong Fundamentals! Your Win − Deal-In gap ({g}%) is healthy. Focus next on regional EV optimization: shooter liability, wildcard multipliers, and endgame placement.',
      'ai.btn.defense': 'Open Defense Lab',
      'ai.btn.daily': 'Open Daily 5 Lab',
      'ai.btn.pushfold': 'Open Push-Fold Drill',
      'ai.btn.blocks': 'Open Five-Block Drill',
      'ai.findings.h': 'Five Proven AI Discoveries That Separate Top 1% Players',
      'radar.h': '5-Axis Skill Radar & Mastery Rank',
      'radar.sub': 'Live composite across your Table hands and all 7 Pro Training Labs. Dashed green line = Phoenix Elite target.',
      'radar.score': 'Mastery Score',
      'radar.axis.eff': 'Efficiency',
      'radar.axis.def': 'Defense',
      'radar.axis.pf': 'Push-Fold EV',
      'radar.axis.wait': 'Wait & Blocks',
      'radar.axis.reg': 'Regional',
      'radar.rank.1': 'Apprentice',
      'radar.rank.2': 'Parlor Regular',
      'radar.rank.3': 'Club Shark',
      'radar.rank.4': 'Phoenix Elite',
      'radar.rank.5': 'Suphx Tier',
      'radar.weak': 'Fastest rank-up target: {axis} ({score}/100).',

      'pb.lead': 'Universal math wins fundamentals, but elite players adapt their strategy to each regional payout engine. Your active rule set is highlighted first.',
      'pb.active': 'ACTIVE RULE SET',
      'pb.play': 'Load at Table',
      'pb.drill': 'Train Discard EV'
    },
    'zh-Hans': {
      'tab.starter': '零基础首胡',
      'tab.history': '历史渊源',
      'tab.math': '牌理与数学',
      'tab.ev': '攻防期望(EV)',
      'tab.ai': 'AI数据基准',
      'tab.playbooks': '地区制胜策',
      'st.lead': '第一次接触麻将？用真实牌面完成 5 步互动引导，亲手凑出人生第一副标准胡牌（四组面子 + 一对将牌）。',
      'st.step': '第 {i} / 5 步',
      'st.restart': '重新体验教学',
      'st.play': '去牌桌打第一局实战 →',
      'st.try': '不是这张哦——看看上方提示，点选能凑成牌型的目标牌！',
      'st.ok': '太棒了！',
      'st.next': '下一步 →',
      'st.winbtn': '自摸胡牌！',
      'st.done.h': '恭喜——你刚刚胡出了第一副麻将！',
      'st.done.p': '你的胡牌结构完整包含 4 组面子（一二三万、七八九筒、三张红中、四五六条）+ 1 对将牌（五筒对）。现在可以去牌桌实战啦！',
      'st.s1.h': '1. 凑成第一组“顺子”（同花色三张连续数字）',
      'st.s1.p': '你手里已有「一万」和「二万」。请点选下方能凑成「一二三万」顺子的牌：',
      'st.s1.ok': '一二三万就是一组顺子（吃）——4 组面子已完成第 1 组！',
      'st.s2.h': '2. 凑成一组“刻子”（三张完全相同的牌）',
      'st.s2.p': '你手里有一对「红中」。请点选相同的一张，凑成三张红中刻子：',
      'st.s2.ok': '三张红中是刻子（碰）——在绝大多数地区规则里都能额外加番！',
      'st.s3.h': '3. 打出无用孤张，进入“听牌”（只差最后 1 张即胡）',
      'st.s3.p': '你已有 3 组面子、一对五筒（将牌）、四五条两面搭，外加 1 张孤立的「东风」。请点选要打出的牌：',
      'st.s3.ok': '切掉东风后正式听牌！现在只需再摸 1 张牌即可胡牌。',
      'st.s4.h': '4. 理解“两面听”为何比单钓快一倍',
      'st.s4.p': '保留四五条可以同时听三、六条（共 8 张活牌）。面对多余的「一条」，应该切掉哪一张？',
      'st.s4.ok': '果断切掉孤立一条，留住四五条两面听口——摸到三条或六条都能胡！',
      'st.s5.h': '5. 你刚刚摸到「六条」——立即自摸胡牌！',
      'st.s5.p': '六条与四五条完美凑成第 4 组顺子，加上五筒一对将牌。点击下方高亮按钮完成首胡：',
      'radar.save': '保存五维段位卡 (PNG)',

      'hist.lead': '现代史学考证表明，麻将并非诞生于远古，而是19世纪中叶成型于中国江南与宁波一带：从明清纸牌“马吊”“默和”“碰和”演化为骨竹麻雀牌，经20世纪20年代上海走向世界，并分化出今日23种以上活态地方体系与深度强化学习AI时代。',
      'hist.myth.h': '史实考证 vs 常见误传',
      'hist.myth.1': '并非孔子所创：现存史料中并无先秦麻将记载，最早可靠文献与实物集中在1850–1890年代的宁波、江苏与上海。',
      'hist.myth.2': '明清纸牌基因：万、筒、条三门花色对应古代钱币体系（万贯、铜钱、索串），抓牌、舍牌与“碰”的机制直接继承自马吊与碰和。',
      'hist.myth.3': '为何叫“麻雀/麻将”：吴语中洗牌碰撞声宛若麻雀争鸣，粤语“麻雀”与日语读音均保留了这一声韵源头。',

      'math.lead': '稳定提高胜率的第一步是微观牌理：以最少巡目听牌，同时保留高有效张、多面听的弹性牌型。',
      'math.five.h': '五搭子理论（手牌结构核心）',
      'math.five.p': '标准胡牌结构恒为“四面子+一雀头”共5个搭子。起手若强留6或7个搭子会互相挤压进张并拖慢速度。尽早清点搭子数，果断切掉最弱的多余边张或孤张。',
      'math.rank.h': '搭子与听口效率阶梯（剩余有效张）',
      'math.calc.h': '精确超几何摸牌与癞子概率计算器',
      'math.calc.sub': '无近似估算——基于牌墙不放回抽样的精确组合概率。',
      'math.calc.unseen': '未见牌墙总数 (N)',
      'math.calc.outs': '有效进张数 (k)',
      'math.calc.draws': '剩余摸牌巡数 (d)',
      'math.calc.wild': '牌墙未见癞子/飞数',
      'math.kpi.next': '下一手摸到概率',
      'math.kpi.within': '{d} 巡内摸到概率',
      'math.kpi.exp': '期望摸牌巡数',
      'math.kpi.wild': '含 {w} 张癞子/飞',
      'math.kpi.wild.sub': '实际有效张：{k} (+{w})',
      'math.formula': 'P(d巡内命中) = 1 − ∏(i=0..d−1) [(N − k − i) / (N − i)]   |   期望巡数 = (N + 1) / (k + 1)',

      'ev.lead': '中级玩家问“这把能不能胡？”，职业高手与顶级AI问“打出这张生张的期望收益(EV)是否高于稳妥弃胡？”',
      'ev.calc.h': '攻防期望值(Push-Fold EV)交互计算器',
      'ev.calc.sub': '量化比较硬顶生张(攻)与全面防守(守)的长期得分期望。',
      'ev.val': '己方手牌预期番值',
      'ev.state': '己方手牌进度',
      'ev.threat': '对手威胁大小',
      'ev.tile': '准备打出的危险牌级',
      'ev.stage': '当前牌局阶段',
      'ev.state.good_tenpai': '好形听牌（8张+两面/多面）',
      'ev.state.bad_tenpai': '愚形听牌（≤4张边/嵌/单钓）',
      'ev.state.good_1s': '好形一向听（16张+有效进张）',
      'ev.state.slow_2s': '慢速两向听（仍缺两步以上）',
      'ev.threat.small': '小牌威胁（150分）',
      'ev.threat.med': '中等威胁（400分）',
      'ev.threat.big': '大牌/满贯威胁（800分）',
      'ev.threat.shooter': '包赔/全铳4倍风险（1200分）',
      'ev.stage.early': '早巡（1–6巡）',
      'ev.stage.mid': '中巡（7–12巡）',
      'ev.stage.late': '尾巡（13–18巡）',
      'ev.verdict.push': '果断进攻 (正期望 +EV)',
      'ev.verdict.pivot': '兜牌迂回 (临界均衡)',
      'ev.verdict.fold': '坚决弃胡防守 (保护筹码)',
      'ev.res.push': '强攻期望 EV',
      'ev.res.fold': '弃胡期望 EV',
      'ev.res.edge': '进攻净优势',
      'ev.res.be': '点炮盈亏平衡点',
      'ev.res.risk': '估算点炮率：{r}%，盈亏临界点：{be}%。',
      'ev.table.h': '贝叶斯防守危险度阶梯（中巡面对听牌对手统计均值）',
      'ev.table.th1': '安全等级',
      'ev.table.th2': '牌张类型',
      'ev.table.th3': '平均放铳率',
      'ev.table.th4': '概率学原理',

      'ai.lead': '微软 Suphx、NAGA、Mortal 等深度强化学习 AI 分析数百万高段对局，颠覆了许多传统经验。下方自动将你在本站牌桌的实时数据与顶尖人类及 Suphx AI 直接对比。',
      'ai.live.h': '你的实时牌桌数据 vs 凤凰桌高手 & Suphx AI',
      'ai.live.empty': '在上方牌桌打完至少 1 局，系统将自动生成你与顶尖人类及 Suphx AI 的实时量化诊断报告。',
      'ai.live.hands': '当前统计样本：已完成 {n} 局牌桌实战。',
      'ai.m.win': '胡牌率',
      'ai.m.dealin': '点炮率',
      'ai.m.gap': '胡铳差 (胡−铳)',
      'ai.m.eff': '舍牌效率',
      'ai.who.you': '你（实时）',
      'ai.who.human': '顶尖人类均值',
      'ai.who.suphx': 'Suphx AI (十段)',
      'ai.coach.h': '基于你的数据的定制训练处方',
      'ai.coach.lowsample': '建议在牌桌再实战 10 局以上（或配合每日五题与防守训练），使胡牌率与点炮率趋于统计稳定。',
      'ai.coach.dealin': '头号提升项——压低点炮率（当前 {d}%）：高于顶尖≤12%红线。练习早巡先切孤立中张（先切理论），遇大牌威胁果断弃掉廉价一向听。',
      'ai.coach.eff': '头号提升项——提高舍牌效率（当前 {e}%）：强化五搭子拆解与中张留存能最快拉高胡牌率。推荐进入“每日五题”与“清一色速算”训练5分钟。',
      'ai.coach.gap': '基本功扎实！你的胡铳差（{g}%）处于健康区间。下一步重点打磨地方规则特有EV：包赔风险、癞子倍增与赛制终局排位策略。',
      'ai.btn.defense': '进入防守避炮训练',
      'ai.btn.daily': '进入每日五题',
      'ai.btn.pushfold': '进入攻守抉择训练',
      'ai.btn.blocks': '进入五搭子先切训练',
      'ai.findings.h': '顶级麻将 AI 证实的五大制胜铁律',
      'radar.h': '五维实战能力雷达与雀算段位',
      'radar.sub': '实时汇总你的牌桌实战与全部 7 项高阶训练数据。绿色虚线为凤凰桌精英参考基准。',
      'radar.score': '综合段位分',
      'radar.axis.eff': '牌理效率',
      'radar.axis.def': '防守纪律',
      'radar.axis.pf': '攻防期望',
      'radar.axis.wait': '听口搭子',
      'radar.axis.reg': '多规则实战',
      'radar.rank.1': '初阶学徒',
      'radar.rank.2': '牌馆常客',
      'radar.rank.3': '俱乐部高手',
      'radar.rank.4': '凤凰桌精英',
      'radar.rank.5': '十段大师',
      'radar.weak': '最快升段突破口：{axis}（当前 {score}/100）。',

      'pb.lead': '通用概率决定下限，因地制宜决定上限。下方按六大地方打法体系提炼高阶数学策略，并自动高亮你当前选中的规则。',
      'pb.active': '当前规则',
      'pb.play': '去牌桌实战',
      'pb.drill': '专项效率训练'
    },
    'zh-Hant': {
      'tab.starter': '零基礎首胡',
      'tab.history': '歷史淵源',
      'tab.math': '牌理與數學',
      'tab.ev': '攻防期望(EV)',
      'tab.ai': 'AI數據基準',
      'tab.playbooks': '地區制勝策',
      'st.lead': '第一次接觸麻將？用真實牌面完成 5 步互動引導，親手湊出人生第一副標準胡牌（四組面子 + 一對將牌）。',
      'st.step': '第 {i} / 5 步',
      'st.restart': '重新體驗教學',
      'st.play': '去牌桌打第一局實戰 →',
      'st.try': '不是這張哦——看看上方提示，點選能湊成牌型的目標牌！',
      'st.ok': '太棒了！',
      'st.next': '下一步 →',
      'st.winbtn': '自摸胡牌！',
      'st.done.h': '恭喜——你剛剛胡出了第一副麻將！',
      'st.done.p': '你的胡牌結構完整包含 4 組面子（一二三萬、七八九筒、三張紅中、四五六條）+ 1 對將牌（五筒對）。現在可以去牌桌實戰啦！',
      'st.s1.h': '1. 湊成第一組「順子」（同花色三張連續數字）',
      'st.s1.p': '你手裡已有「一萬」和「二萬」。請點選下方能湊成「一二三萬」順子的牌：',
      'st.s1.ok': '一二三萬就是一組順子（吃）——4 組面子已完成第 1 組！',
      'st.s2.h': '2. 湊成一組「刻子」（三張完全相同的牌）',
      'st.s2.p': '你手裡有一對「紅中」。請點選相同的一張，湊成三張紅中刻子：',
      'st.s2.ok': '三張紅中是刻子（碰）——在絕大多數地區規則裡都能額外加番！',
      'st.s3.h': '3. 打出無用孤張，進入「聽牌」（只差最後 1 張即胡）',
      'st.s3.p': '你已有 3 組面子、一對五筒（將牌）、四五條兩面搭，外加 1 張孤立的「東風」。請點選要打出的牌：',
      'st.s3.ok': '切掉東風後正式聽牌！現在只需再摸 1 張牌即可胡牌。',
      'st.s4.h': '4. 理解「兩面聽」為何比單釣快一倍',
      'st.s4.p': '保留四五條可以同時聽三、六條（共 8 張活牌）。面對多餘的「一條」，應該切掉哪一張？',
      'st.s4.ok': '果斷切掉孤立一條，留住四五條兩面聽口——摸到三條或六條都能胡！',
      'st.s5.h': '5. 你剛剛摸到「六條」——立即自摸胡牌！',
      'st.s5.p': '六條與四五條完美湊成第 4 組順子，加上五筒一對將牌。點擊下方高亮按鈕完成首胡：',
      'radar.save': '儲存五維段位卡 (PNG)',

      'hist.lead': '現代史學考證表明，麻將並非誕生於遠古，而是19世紀中葉成型於中國江南與寧波一帶：從明清紙牌「馬吊」「默和」「碰和」演化為骨竹麻雀牌，經20世紀20年代上海走向世界，並分化出今日23種以上活態地方體系與深度強化學習AI時代。',
      'hist.myth.h': '史實考證 vs 常見誤傳',
      'hist.myth.1': '並非孔子所創：現存史料中並無先秦麻將記載，最早可靠文獻與實物集中在1850–1890年代的寧波、江蘇與上海。',
      'hist.myth.2': '明清紙牌基因：萬、筒、條三門花色對應古代錢幣體系（萬貫、銅錢、索串），抓牌、捨牌與「碰」的機制直接繼承自馬吊與碰和。',
      'hist.myth.3': '為何叫「麻雀/麻將」：吳語中洗牌碰撞聲宛若麻雀爭鳴，粵語「麻雀」與日語讀音均保留了這一聲韻源頭。',

      'math.lead': '穩定提高勝率的第一步是微觀牌理：以最少巡目聽牌，同時保留高有效張、多面聽的彈性牌型。',
      'math.five.h': '五搭子理論（手牌結構核心）',
      'math.five.p': '標準胡牌結構恆為「四面子+一雀頭」共5個搭子。起手若強留6或7個搭子會互相擠壓進張並拖慢速度。盡早清點搭子數，果斷切掉最弱的多餘邊張或孤張。',
      'math.rank.h': '搭子與聽口效率階梯（剩餘有效張）',
      'math.calc.h': '精確超幾何摸牌與癩子概率計算器',
      'math.calc.sub': '無近似估算——基於牌牆不放回抽樣的精確組合概率。',
      'math.calc.unseen': '未見牌牆總數 (N)',
      'math.calc.outs': '有效進張數 (k)',
      'math.calc.draws': '剩餘摸牌巡數 (d)',
      'math.calc.wild': '牌牆未見癩子/飛數',
      'math.kpi.next': '下一手摸到概率',
      'math.kpi.within': '{d} 巡內摸到概率',
      'math.kpi.exp': '期望摸牌巡數',
      'math.kpi.wild': '含 {w} 張癩子/飛',
      'math.kpi.wild.sub': '實際有效張：{k} (+{w})',
      'math.formula': 'P(d巡內命中) = 1 − ∏(i=0..d−1) [(N − k − i) / (N − i)]   |   期望巡數 = (N + 1) / (k + 1)',

      'ev.lead': '中級玩家問「這把能不能胡？」，職業高手與頂級AI問「打出這張生張的期望收益(EV)是否高於穩妥棄胡？」',
      'ev.calc.h': '攻防期望值(Push-Fold EV)交互計算器',
      'ev.calc.sub': '量化比較硬頂生張(攻)與全面防守(守)的長期得分期望。',
      'ev.val': '己方手牌預期番值',
      'ev.state': '己方手牌進度',
      'ev.threat': '對手威脅大小',
      'ev.tile': '準備打出的危險牌級',
      'ev.stage': '當前牌局階段',
      'ev.state.good_tenpai': '好形聽牌（8張+兩面/多面）',
      'ev.state.bad_tenpai': '愚形聽牌（≤4張邊/嵌/單釣）',
      'ev.state.good_1s': '好形一向聽（16張+有效進張）',
      'ev.state.slow_2s': '慢速兩向聽（仍缺兩步以上）',
      'ev.threat.small': '小牌威脅（150分）',
      'ev.threat.med': '中等威脅（400分）',
      'ev.threat.big': '大牌/滿貫威脅（800分）',
      'ev.threat.shooter': '包賠/全銃4倍風險（1200分）',
      'ev.stage.early': '早巡（1–6巡）',
      'ev.stage.mid': '中巡（7–12巡）',
      'ev.stage.late': '尾巡（13–18巡）',
      'ev.verdict.push': '果斷進攻 (正期望 +EV)',
      'ev.verdict.pivot': '兜牌迂迴 (臨界均衡)',
      'ev.verdict.fold': '堅決棄胡防守 (保護籌碼)',
      'ev.res.push': '強攻期望 EV',
      'ev.res.fold': '棄胡期望 EV',
      'ev.res.edge': '進攻淨優勢',
      'ev.res.be': '點炮盈虧平衡點',
      'ev.res.risk': '估算點炮率：{r}%，盈虧臨界點：{be}%。',
      'ev.table.h': '貝葉斯防守危險度階梯（中巡面對聽牌對手統計均值）',
      'ev.table.th1': '安全等級',
      'ev.table.th2': '牌張類型',
      'ev.table.th3': '平均放銃率',
      'ev.table.th4': '概率學原理',

      'ai.lead': '微軟 Suphx、NAGA、Mortal 等深度強化學習 AI 分析數百萬高段對局，顛覆了許多傳統經驗。下方自動將你在本站牌桌的實時數據與頂尖人類及 Suphx AI 直接對比。',
      'ai.live.h': '你的實時牌桌數據 vs 鳳凰桌高手 & Suphx AI',
      'ai.live.empty': '在上方牌桌打完至少 1 局，系統將自動生成你與頂尖人類及 Suphx AI 的實時量化診斷報告。',
      'ai.live.hands': '當前統計樣本：已完成 {n} 局牌桌實戰。',
      'ai.m.win': '胡牌率',
      'ai.m.dealin': '點炮率',
      'ai.m.gap': '胡銃差 (胡−銃)',
      'ai.m.eff': '捨牌效率',
      'ai.who.you': '你（實時）',
      'ai.who.human': '頂尖人類均值',
      'ai.who.suphx': 'Suphx AI (十段)',
      'ai.coach.h': '基於你的數據的定制訓練處方',
      'ai.coach.lowsample': '建議在牌桌再實戰 10 局以上（或配合每日五題與防守訓練），使胡牌率與點炮率趨於統計穩定。',
      'ai.coach.dealin': '頭號提升項——壓低點炮率（當前 {d}%）：高於頂尖≤12%紅線。練習早巡先切孤立中張（先切理論），遇大牌威脅果斷棄掉廉價一向聽。',
      'ai.coach.eff': '頭號提升項——提高捨牌效率（當前 {e}%）：強化五搭子拆解與中張留存能最快拉高胡牌率。推薦進入「每日五題」與「清一色速算」訓練5分鐘。',
      'ai.coach.gap': '基本功紮實！你的胡銃差（{g}%）處於健康區間。下一步重點打磨地方規則特有EV：包賠風險、癩子倍增與賽制終局排位策略。',
      'ai.btn.defense': '進入防守避炮訓練',
      'ai.btn.daily': '進入每日五題',
      'ai.btn.pushfold': '進入攻守抉擇訓練',
      'ai.btn.blocks': '進入五搭子先切訓練',
      'ai.findings.h': '頂級麻將 AI 證實的五大制勝鐵律',
      'radar.h': '五維實戰能力雷達與雀算段位',
      'radar.sub': '實時彙總你的牌桌實戰與全部 7 項高階訓練數據。綠色虛線為鳳凰桌精英參考基準。',
      'radar.score': '綜合段位分',
      'radar.axis.eff': '牌理效率',
      'radar.axis.def': '防守紀律',
      'radar.axis.pf': '攻防期望',
      'radar.axis.wait': '聽口搭子',
      'radar.axis.reg': '多規則實戰',
      'radar.rank.1': '初階學徒',
      'radar.rank.2': '牌館常客',
      'radar.rank.3': '俱樂部高手',
      'radar.rank.4': '鳳凰桌精英',
      'radar.rank.5': '十段大師',
      'radar.weak': '最快升段突破口：{axis}（當前 {score}/100）。',

      'pb.lead': '通用概率決定下限，因地制宜決定上限。下方按六大地方打法體系提煉高階數學策略，並自動高亮你當前選中的規則。',
      'pb.active': '當前規則',
      'pb.play': '去牌桌實戰',
      'pb.drill': '專項效率訓練'
    }
  };

  const TIMELINE = [
    {
      era: '1600s–1700s',
      en: { t: 'Madiao & Penghe Leaf-Card Lineage', d: 'Late Ming and early Qing money-suited paper cards (Coins, Strings of Cash, Myriads) establish the three-suit numerical structure and draw-discard-meld ("peng") mechanics.' },
      'zh-Hans': { t: '明清“马吊”与“碰和”纸牌渊源', d: '明末清初流行的纸牌马吊、默和、碰和以钱币体系（文钱、索子、万贯）分门，奠定了抓打与“碰”成副的核心玩法骨架。' },
      'zh-Hant': { t: '明清「馬吊」與「碰和」紙牌淵源', d: '明末清初流行的紙牌馬吊、默和、碰和以錢幣體系（文錢、索子、萬貫）分門，奠定了抓打與「碰」成副的核心玩法骨架。' }
    },
    {
      era: 'c. 1850s–1870s',
      en: { t: 'Ningbo & Lower Yangtze Synthesis', d: 'Around Ningbo and Zhejiang–Jiangsu ports, paper cards transition into carved bamboo-and-bone tiles. Regional tradition credits Qing official Chen Yumen (陈鱼门) with codifying the Four Winds and Three Dragons.' },
      'zh-Hans': { t: '宁波与江浙定型：骨竹成牌', d: '咸丰同治年间，宁波及江南口岸将纸牌改制为骨面竹背立体牌。地方史传清代陈鱼门增设东南西北四风与中发白三箭，确立现代麻将雏形。' },
      'zh-Hant': { t: '寧波與江浙定型：骨竹成牌', d: '咸豐同治年間，寧波及江南口岸將紙牌改制為骨面竹背立體牌。地方史傳清代陳魚門增設東南西北四風與中發白三箭，確立現代麻將雛形。' }
    },
    {
      era: '1880s–1910s',
      en: { t: 'Urban Parlor Boom Across China', d: 'Documented by foreign observers like W. H. Wilkinson (1890s), "ma chioh" spreads rapidly through Shanghai, Guangzhou, Wuhan, and Sichuan, crossing social class and gender boundaries.' },
      'zh-Hans': { t: '清末民初：风靡南北商埠', d: '1890年代英籍学者威尔金森首次向英语世界记录“麻雀牌”。麻将自上海、宁波迅速传遍广州、武汉与巴蜀，成为跨阶层的城市社交活动。' },
      'zh-Hant': { t: '清末民初：風靡南北商埠', d: '1890年代英籍學者威爾金森首次向英語世界記錄「麻雀牌」。麻將自上海、寧波迅速傳遍廣州、武漢與巴蜀，成為跨階層的城市社交活動。' }
    },
    {
      era: '1920s',
      en: { t: 'Shanghai & the First Global Wave', d: 'American merchant Joseph Park Babcock learns the game in Shanghai, adds Arabic indices, and publishes the "Red Book" ("Mah-Jongg"), igniting a massive 1920s boom across Europe, North America, and Japan.' },
      'zh-Hans': { t: '1920年代：自上海走向世界', d: '在沪美商巴布科克为牌面加注阿拉伯数字与字母并出版《麻将红宝书》，引发欧美“麻将热”；同期麻将传入日本并孕育出立直规则前身。' },
      'zh-Hant': { t: '1920年代：自上海走向世界', d: '在滬美商巴布科克為牌面加註阿拉伯數字與字母並出版《麻將紅寶書》，引發歐美「麻將熱」；同期麻將傳入日本並孕育出立直規則前身。' }
    },
    {
      era: '1930s–1980s',
      en: { t: 'Regional Mathematical Divergence', d: 'Distinct scoring engines mature: Cantonese/HK fast-fan parlors, Singapore–Malaysia animal/flower & shooter-pays systems, Sichuan void-suit Blood Battle, Hubei Laizi wildcards, and Japanese Riichi (Dora, Furiten, Fu).' },
      'zh-Hans': { t: '20世纪中后期：地方规则百花齐放', d: '各地演化出截然不同的概率结构：粤港清章快节奏、新马动物花牌与包赔制、四川定缺血战、湖北开口翻癞子、以及日本立直振听与符数体系。' },
      'zh-Hant': { t: '20世紀中後期：地方規則百花齊放', d: '各地演化出截然不同的概率結構：粵港清章快節奏、新馬動物花牌與包賠制、四川定缺血戰、湖北開口翻癩子、以及日本立直振聽與符數體系。' }
    },
    {
      era: '1998–2005',
      en: { t: 'MCR Mind-Sport Standardization', d: 'China’s State Sports Commission recognizes Mahjong as an official mind sport (Jan 1998) with 81 patterns and an 8-fan minimum (Guobiao / MCR), followed by the World Mahjong Organization (2005).' },
      'zh-Hans': { t: '1998–2005：国标麻将(MCR)竞技化', d: '1998年1月中国国家体育总局正式将麻将列为智力运动并颁布81番种、8番起胡的《国标麻将规则》；2005年世界麻将组织成立，确立国际锦标赛体系。' },
      'zh-Hant': { t: '1998–2005：國標麻將(MCR)競技化', d: '1998年1月中國國家體育總局正式將麻將列為智力運動並頒布81番種、8番起胡的《國標麻將規則》；2005年世界麻將組織成立，確立國際錦標賽體系。' }
    },
    {
      era: '2019–Today',
      en: { t: 'The AI & Quantitative Strategy Era', d: 'Microsoft Suphx (2019, Tenhou 10-dan: 22.83% win, 10.06% deal-in), NAGA, and Mortal transform modern play into an exact science of tile efficiency, early dangerous-tile shedding, and Push-Fold EV.' },
      'zh-Hans': { t: '2019至今：深度强化学习与量化时代', d: '微软 Suphx（天凤十段：22.83%胡牌率、10.06%点炮率）与 NAGA、Mortal 等 AI 以大数据证实：精准舍牌效率、先切防守与严格EV纪律才是长期制胜之道。' },
      'zh-Hant': { t: '2019至今：深度強化學習與量化時代', d: '微軟 Suphx（天鳳十段：22.83%胡牌率、10.06%點炮率）與 NAGA、Mortal 等 AI 以大數據證實：精準捨牌效率、先切防守與嚴格EV紀律才是長期制勝之道。' }
    }
  ];

  const SHAPE_BARS = [
    { outs: 3, max: 16, en: 'Single wait (Tanki)', 'zh-Hans': '单钓将 (3张)', 'zh-Hant': '單釣將 (3張)' },
    { outs: 4, max: 16, en: 'Edge / Closed (1-2 / 4-6)', 'zh-Hans': '边张 / 嵌张 (4张)', 'zh-Hant': '邊張 / 嵌張 (4張)' },
    { outs: 4, max: 16, en: 'Dual-Pair (Shanpon)', 'zh-Hans': '双碰听 (4张)', 'zh-Hant': '雙碰聽 (4張)' },
    { outs: 8, max: 16, en: 'Two-Sided (Ryanmen 4-5)', 'zh-Hans': '两面听 (8张)', 'zh-Hant': '兩面聽 (8張)' },
    { outs: 11, max: 16, en: 'Three-Sided (3-4-5-6-7)', 'zh-Hans': '三面听 (11张)', 'zh-Hant': '三面聽 (11張)' },
    { outs: 15, max: 16, en: 'Complex Multi-Wait (Flush)', 'zh-Hans': '清一色多面听 (15张+)', 'zh-Hant': '清一色多面聽 (15張+)' }
  ];

  const DANGER_TIERS = [
    { id: 'genbutsu', base: 0.00, en: ['Absolute Safe', 'Genbutsu (in their discards)', '0.0%', 'Cannot win off a tile they already discarded (Furiten / passing rule).'],
      'zh-Hans': ['绝对安全', '现物（对手牌河已打出）', '0.0%', '立直规则下振听无法荣胡；其余规则亦极少回听刚弃之牌。'],
      'zh-Hant': ['絕對安全', '現物（對手牌河已打出）', '0.0%', '立直規則下振聽無法榮胡；其餘規則亦極少回聽剛棄之牌。'] },
    { id: 'suji_19', base: 0.025, en: ['Very Low', 'Suji Terminal (1 or 9)', '~2.5%', 'Blocks 2-3 / 7-8 two-sided waits; only loses to single-wait or pair-wait.'],
      'zh-Hans': ['极低风险', '筋牌幺九 (1、9)', '~2.5%', '排除两面顺子听口，仅剩单钓或双碰可能。'],
      'zh-Hant': ['極低風險', '筋牌么九 (1、9)', '~2.5%', '排除兩面順子聽口，僅剩單釣或雙碰可能。'] },
    { id: 'suji_456', base: 0.030, en: ['Low', 'Double-Suji Middle (4, 5, 6)', '~3.0%', 'Both adjacent two-sided lines blocked when both outer suji are discarded.'],
      'zh-Hans': ['低风险', '双筋中张 (4、5、6)', '~3.0%', '两侧筋牌均已打出时，彻底封死两面听口。'],
      'zh-Hant': ['低風險', '雙筋中張 (4、5、6)', '~3.0%', '兩側筋牌均已打出時，徹底封死兩面聽口。'] },
    { id: 'suji_28', base: 0.045, en: ['Low–Med', 'Suji Near-Terminal (2 or 8)', '~4.5%', 'Safe vs. 3-4 / 6-7 ryanmen, still open to edge (1-2/8-9) or inside waits.'],
      'zh-Hans': ['中低风险', '筋牌二八 (2、8)', '~4.5%', '排除两面，但仍可能点嵌张、边张或双碰。'],
      'zh-Hant': ['中低風險', '筋牌二八 (2、8)', '~4.5%', '排除兩面，但仍可能點嵌張、邊張或雙碰。'] },
    { id: 'suji_37', base: 0.062, en: ['Moderate', 'Suji Inner-Middle (3 or 7)', '~6.2%', 'Riskiest suji tier: still vulnerable to 1-2 edge, 2-4 closed, pair, or single waits.'],
      'zh-Hans': ['中等风险', '筋牌三七 (3、7)', '~6.2%', '最危险的筋牌：仍可点边张(1-2)、嵌张(2-4)、双碰与单钓。'],
      'zh-Hant': ['中等風險', '筋牌三七 (3、7)', '~6.2%', '最危險的筋牌：仍可點邊張(1-2)、嵌張(2-4)、雙碰與單釣。'] },
    { id: 'one_chance', base: 0.075, en: ['Moderate', 'One-Chance (3 copies of neighbor seen)', '~7.5%', 'Only 1 hidden neighbor remains, sharply reducing two-sided wait combinations.'],
      'zh-Hans': ['中等风险', '壁牌外侧 (邻张已见3张)', '~7.5%', '关键连接张仅剩1张未见，两面组合概率大幅收缩。'],
      'zh-Hant': ['中等風險', '壁牌外側 (鄰張已見3張)', '~7.5%', '關鍵連接張僅剩1張未見，兩面組合概率大幅收縮。'] },
    { id: 'musuji_19', base: 0.095, en: ['Elevated', 'Non-Suji Terminal (1 or 9)', '~9.5%', 'Can only form one two-sided wait (2-3 / 7-8); safer than live middle tiles.'],
      'zh-Hans': ['较高风险', '无筋幺九 (1、9)', '~9.5%', '仅能对应单侧两面听口，风险显著低于无筋中张。'],
      'zh-Hant': ['較高風險', '無筋么九 (1、9)', '~9.5%', '僅能對應單側兩面聽口，風險顯著低於無筋中張。'] },
    { id: 'musuji_28', base: 0.112, en: ['High', 'Non-Suji 2 or 8', '~11.2%', 'Open to 3-4 / 6-7 two-sided waits plus closed and pair shapes.'],
      'zh-Hans': ['高风险', '无筋二八 (2、8)', '~11.2%', '开放主要两面及嵌张听口，中后巡放铳率攀升。'],
      'zh-Hant': ['高風險', '無筋二八 (2、8)', '~11.2%', '開放主要兩面及嵌張聽口，中後巡放銃率攀升。'] },
    { id: 'musuji_37', base: 0.125, en: ['High', 'Non-Suji 3 or 7', '~12.5%', 'Connects strongly to central 4-5-6 blocks; high deal-in frequency.'],
      'zh-Hans': ['高风险', '无筋三七 (3、7)', '~12.5%', '直接串联4-5-6核心顺子区，中盘极易放炮。'],
      'zh-Hant': ['高風險', '無筋三七 (3、7)', '~12.5%', '直接串聯4-5-6核心順子區，中盤極易放炮。'] },
    { id: 'musuji_456', base: 0.165, en: ['Very High', 'Non-Suji Center (4, 5, 6)', '~16.5% (20%+ late)', 'Maximum combinatorial exposure: two independent two-sided waits plus inside/pair waits.'],
      'zh-Hans': ['极高风险', '无筋中张 (4、5、6)', '~16.5% (尾巡20%+)', '同时暴露于双侧两面听与嵌张听，是全牌局放铳率最高的牌区。'],
      'zh-Hant': ['極高風險', '無筋中張 (4、5、6)', '~16.5% (尾巡20%+)', '同時暴露於雙側兩面聽與嵌張聽，是全牌局放銃率最高的牌區。'] },
    { id: 'dora_adj', base: 0.210, en: ['Extreme', 'Dora / Wildcard-Adjacent / Flush Suit', '~21.0%+', 'Opponents actively build waits around Dora/Laizi or exposed flush suits (+30–50% danger uplift).'],
      'zh-Hans': ['致命高危', '宝牌邻张 / 副露清一色生张', '~21.0%+', '对手围绕宝牌/癞子或副露同花色做牌，放铳率额外暴涨30–50%。'],
      'zh-Hant': ['致命高危', '寶牌鄰張 / 副露清一色生張', '~21.0%+', '對手圍繞寶牌/癩子或副露同花色做牌，放銃率額外暴漲30–50%。'] }
  ];

  const AI_FINDINGS = [
    {
      num: '01',
      en: { h: 'Early Dangerous-Tile Shedding (Sakigiri)', d: 'Suphx and Mortal discard loose middle tiles (4–6) and risky honors in Turns 1–6 while opponents are still unready, while deliberately holding 1–2 absolute safe tiles as late-game insurance.' },
      'zh-Hans': { h: '早巡先切危险张（先切防守理论）', d: 'Suphx 与 Mortal 会在 1–6 巡对手尚未听牌时，优先处理无用孤立中张(4–6)与生张字牌，同时刻意留存1–2张安全现物作为中后巡避炮盾牌。' },
      'zh-Hant': { h: '早巡先切危險張（先切防守理論）', d: 'Suphx 與 Mortal 會在 1–6 巡對手尚未聽牌時，優先處理無用孤立中張(4–6)與生張字牌，同時刻意留存1–2張安全現物作為中後巡避炮盾牌。' }
    },
    {
      num: '02',
      en: { h: 'The +8% to +12% Win–Deal-In Gap Law', d: 'Across Tenhou Phoenix (21% win / 12.2% deal-in) and Suphx (22.83% win / 10.06% deal-in), reducing your deal-in rate by 3% boosts long-run rank significantly more than chasing 3% more wins.' },
      'zh-Hans': { h: '“胡铳差 +8%～+12%”黄金定律', d: '凤凰桌顶尖人类均值（胡21%/铳12.2%）与 Suphx（胡22.83%/铳10.06%）表明：把点炮率压低3%，对长期净胜分的提升远大于冒险多胡3%。' },
      'zh-Hant': { h: '「胡銃差 +8%～+12%」黃金定律', d: '鳳凰桌頂尖人類均值（胡21%/銃12.2%）與 Suphx（胡22.83%/銃10.06%）表明：把點炮率壓低3%，對長期淨勝分的提升遠大於冒險多胡3%。' }
    },
    {
      num: '03',
      en: { h: 'Speed & Flexibility Beat Greedy Big-Hand Chasing', d: 'Forcing rare high-fan hands (<1% base probability) destroys EV. Elite AIs lock in swift, medium-value hands early and pivot upward only when natural draws align.' },
      'zh-Hans': { h: '速度与弹性胜过强做大牌', d: '强求概率不足1%的极品大牌长期期望为负。顶级 AI 优先构建快速、可进可退的中等番牌，顺牌时自然升级，逆风时立刻止损。' },
      'zh-Hant': { h: '速度與彈性勝過強做大牌', d: '強求概率不足1%的極品大牌長期期望為負。頂級 AI 優先構建快速、可進可退的中等番牌，順牌時自然升級，逆風時立刻止損。' }
    },
    {
      num: '04',
      en: { h: 'Mathematical Call Discipline (Furo)', d: 'Every Chow/Pung cuts your defensive tile pool by 3 tiles. Open when it drops shanten AND delivers clear value or tempo; never make a dead-end 1-fan call with zero safe tiles against a threat.' },
      'zh-Hans': { h: '理性副露纪律（吃碰的隐性成本）', d: '每次吃碰都会让手牌防守余地减少3张。只有当副露能实质减向听且保证番值或抢速时才开口；面对威胁切忌为了1番小牌而失去安全牌退路。' },
      'zh-Hant': { h: '理性副露紀律（吃碰的隱性成本）', d: '每次吃碰都會讓手牌防守餘地減少3張。只有當副露能實質減向聽且保證番值或搶速時才開口；面對威脅切忌為了1番小牌而失去安全牌退路。' }
    },
    {
      num: '05',
      en: { h: 'Mawashi (Safe Pivot) & Score-Aware ICM', d: 'When a threat appears, dropping temporarily from 1-shanten to 2-shanten via a safe tile preserves both survival and comeback equity. Tighten risk dramatically when leading late in a match.' },
      'zh-Hans': { h: '兜牌迂回与局势筹码策略(ICM)', d: '面对进攻时，宁可用安全牌暂时退回两向听（兜牌）也不要硬冲无筋中张；在四局/十六局赛制领先收官阶段，更应大幅收紧放铳阈值。' },
      'zh-Hant': { h: '兜牌迂迴與局勢籌碼策略(ICM)', d: '面對進攻時，寧可用安全牌暫時退回兩向聽（兜牌）也不要硬衝無筋中張；在四局/十六局賽制領先收官階段，更應大幅收緊放銃閾值。' }
    }
  ];

  const PLAYBOOKS = [
    {
      id: 'hubei',
      regions: ['hb', 'jz', 'sz', 'kw'],
      defaultRegion: 'hb',
      en: {
        t: 'Hubei Laizi & Ka Wu Xing (Wuhan · Jingzhou · Songzi · KWX)',
        badge: 'Wildcard Doubling & Tempo',
        bullets: [
          'Laizi Combinatorial Edge: One Laizi cuts shanten by ~1.5–2 steps AND doubles fan on win (癞子翻翻). Never burn a Laizi early unless a Laizi kong locks an immediate high-multiplier payout.',
          'Open Early, Respect No-7-Pairs: Because Wuhan/Jingzhou/Songzi disallow Seven Pairs and allow any pair as eyes, open quickly on high-value sequences/pungs once your fan base is secure.',
          'Immediate Kong Cashflow & KWX Showdown: Track live kong payouts (见杠即钱) and in Ka Wu Xing only declare 亮倒 (Expose Ready) when your wait has 3+ live outs or a 卡五星 +2 fan multiplier.'
        ]
      },
      'zh-Hans': {
        t: '湖北癞子与卡五星（武汉 · 荆州 · 松滋 · 卡五星）',
        badge: '癞子翻倍与开口节奏',
        bullets: [
          '癞子组合红利：单张癞子可缩减约 1.5–2 步向听，且胡牌时每张癞子翻番。切忌草率打掉癞子，仅在番数起跳或确保听口质量时才考虑癞子杠。',
          '尽早开口，立足标准型：武汉/荆州/松滋不支持七对、且任意对子可做将，无需死守258将，凑齐番底后应果断吃碰抢速。',
          '见杠即钱与卡五星亮倒：充分利用明暗杠即时结算收益；卡五星仅在多张活听或带“卡五星+2番”高赔率时才选择亮倒。'
        ]
      },
      'zh-Hant': {
        t: '湖北癩子與卡五星（武漢 · 荊州 · 松滋 · 卡五星）',
        badge: '癩子翻倍與開口節奏',
        bullets: [
          '癩子組合紅利：單張癩子可縮減約 1.5–2 步向聽，且胡牌時每張癩子翻番。切忌草率打掉癩子，僅在番數起跳或確保聽口質量時才考慮癩子槓。',
          '盡早開口，立足標準型：武漢/荊州/松滋不支持七對、且任意對子可做將，無需死守258將，湊齊番底後應果斷吃碰搶速。',
          '見槓即錢與卡五星亮倒：充分利用明暗槓即時結算收益；卡五星僅在多張活聽或帶「卡五星+2番」高賠率時才選擇亮倒。'
        ]
      }
    },
    {
      id: 'sichuan',
      regions: ['sc', 'xl'],
      defaultRegion: 'sc',
      en: {
        t: 'Sichuan Blood-Battle & Blood-River (血战到底 · 血流成河)',
        badge: 'Void-Suit Speed & Multi-Win EV',
        bullets: [
          'Void-Suit Calculus: Drop your shortest, least-connected suit within Turns 1–3. Concentrating into 2 suits raises draw-match probability by ~50% per turn.',
          'Swap-3 (换三张) Discipline: Pass isolated terminals or your weakest 3-tile suit stub; never donate a connected 4-5-6 middle block to an opponent.',
          'Blood-River Multi-Win Equity: Because winners keep drawing and scoring in Blood-River, high-out two-sided/multi-sided waits out-earn narrow big waits by 2–3× over the wall.'
        ]
      },
      'zh-Hans': {
        t: '四川血战到底与血流成河',
        badge: '定缺提速与连胡期望',
        bullets: [
          '定缺概率法则：前3巡果断清掉张数最少、连接最弱的一门花色；聚焦两门后每巡有效进张密度提升约50%。',
          '换三张铁律：优先换出孤立幺九或最弱花色的零散边张，绝不把连贯的4-5-6中张顺子搭送给对手。',
          '血流多胡数学：血流成河胡牌后继续摸打，宽听口（两面/多面）在剩余牌墙中反复胡牌的期望收益远超窄口大牌。'
        ]
      },
      'zh-Hant': {
        t: '四川血戰到底與血流成河',
        badge: '定缺提速與連胡期望',
        bullets: [
          '定缺概率法則：前3巡果斷清掉張數最少、連接最弱的一門花色；聚焦兩門後每巡有效進張密度提升約50%。',
          '換三張鐵律：優先換出孤立么九或最弱花色的零散邊張，絕不把連貫的4-5-6中張順子搭送給對手。',
          '血流多胡數學：血流成河胡牌後繼續摸打，寬聽口（兩面/多面）在剩餘牌牆中反覆胡牌的期望收益遠超窄口大牌。'
        ]
      }
    },
    {
      id: 'sgmy',
      regions: ['sg', 'sgs', 'sg3', 'my3'],
      defaultRegion: 'sg',
      en: {
        t: 'Singapore & Malaysia (Half/Full Shooter · 3P Fei · Malaysian 3P)',
        badge: 'Shooter Liability & Fei Reclaim',
        bullets: [
          'Shooter-Pays 4× Risk Math: In Full Shooter-Pays (全铳), innocent seats pay 0 on discard while the discarder pays the full pot—your fold threshold against a 3+ tai flush/pung threat must be twice as strict.',
          'ZiMo & Bonus Thinning: Animals and Flowers thin the live wall for free while stacking instant bonus payouts; favor flexible shapes that maximize self-draw equity.',
          '3-Player Fei Reclaim (换飞): In SG 3P & Malaysian 3P, claim Fei-Pung to accelerate tempo, then reclaim your Fei wildcard whenever you draw the matching natural tile to multiply late-game flexibility.'
        ]
      },
      'zh-Hans': {
        t: '新加坡与马来西亚麻将（半铳/全铳 · 三人飞 · 马来三人）',
        badge: '包赔风控与换飞战术',
        bullets: [
          '全铳4倍风险计算：全铳制下未点炮两家零损失、放炮者独吞全额，面对对手3台以上清一色/碰碰胡副露时，防守弃胡阈值应加倍收紧。',
          '自摸加倍与花牌压缩：动物牌与花牌免费补牌并压缩牌墙，显著提高自摸概率，做牌优先追求广听自摸型。',
          '三人局“换飞”精髓：新马三人麻将可果断用飞牌碰牌抢速，摸回对应真牌后立即“换飞”收回百搭，兼顾速度与后程变阵空间。'
        ]
      },
      'zh-Hant': {
        t: '新加坡與馬來西亞麻將（半銃/全銃 · 三人飛 · 馬來三人）',
        badge: '包賠風控與換飛戰術',
        bullets: [
          '全銃4倍風險計算：全銃制下未點炮兩家零損失、放炮者獨吞全額，面對對手3台以上清一色/碰碰胡副露時，防守棄胡閾值應加倍收緊。',
          '自摸加倍與花牌壓縮：動物牌與花牌免費補牌並壓縮牌牆，顯著提高自摸概率，做牌優先追求廣聽自摸型。',
          '三人局「換飛」精髓：新馬三人麻將可果斷用飛牌碰牌搶速，摸回對應真牌後立即「換飛」收回百搭，兼顧速度與後程變陣空間。'
        ]
      }
    },
    {
      id: 'mcr',
      regions: ['cn'],
      defaultRegion: 'cn',
      en: {
        t: 'Mainland China MCR / Guobiao (81 Patterns, 8-Fan Minimum)',
        badge: 'Pattern-Convergence Portfolio',
        bullets: [
          'High-Frequency 8–16 Fan Composites: Skip <0.1% dream hands; stack overlapping patterns—Mixed Straight (8), Pure Straight (16), All Chows + Dragon Pung + Concealed, or Half Flush + Pungs.',
          'Flower Discipline: Remember flowers do NOT count toward the 8-fan entry threshold—always verify your core 8-fan path by Turn 4 before committing to open chows.',
          'Tournament Table Reading: Because every opponent must clear 8 fan, open melds telegraph exact pattern families (e.g., 1-2-3 + 4-5-6 signals Straight; 2-suited melds signal Half Flush).'
        ]
      },
      'zh-Hans': {
        t: '中国国标麻将 MCR（81番种 · 8番起胡）',
        badge: '番种组合收敛策略',
        bullets: [
          '高频 8–16 番主力组合：放弃概率不足 0.1% 的极品梦牌，主攻重叠度高的稳健组合（花龙8、清龙16、平和+箭刻+门清、混一色+碰碰）。',
          '花牌不计起胡：花牌仅在达标后加分，第4巡前务必先锁定保底8番路线，切忌盲目吃碰导致无番卡死。',
          '高阶读牌反推：全桌均受8番约束，对手副露直接暴露番种路径（例如吃123+456高度指向清龙/花龙，全吃单花色指向混/清一色）。'
        ]
      },
      'zh-Hant': {
        t: '中國國標麻將 MCR（81番種 · 8番起胡）',
        badge: '番種組合收斂策略',
        bullets: [
          '高頻 8–16 番主力組合：放棄概率不足 0.1% 的極品夢牌，主攻重疊度高的穩健組合（花龍8、清龍16、平和+箭刻+門清、混一色+碰碰）。',
          '花牌不計起胡：花牌僅在達標後加分，第4巡前務必先鎖定保底8番路線，切忌盲目吃碰導致無番卡死。',
          '高階讀牌反推：全桌均受8番約束，對手副露直接暴露番種路徑（例如吃123+456高度指向清龍/花龍，全吃單花色指向混/清一色）。'
        ]
      }
    },
    {
      id: 'southern',
      regions: ['hk', 'gd', 'cs', 'sh', 'zj', 'hz'],
      defaultRegion: 'hk',
      en: {
        t: 'Hong Kong & Southern Fast-Fan (HK · GD · CS · SH · ZJ · HZ)',
        badge: 'Tempo & Bonus Multiplier Timing',
        bullets: [
          'HK 3-Faan Pivot: Commit early between Half Flush (3 faan), All Pungs (3 faan), or Dragon/Flower/Self-Draw combos—avoid being trapped at 1–2 faan with an open hand.',
          'Zha-Ma & Fly-Draw Variance (GD / HZ / SH): Horse/Bird/Fly bonuses amplify every win uniformly, shifting optimal play dramatically toward pure speed over slow big hands.',
          'Shanghai Knock (敲) & Hangzhou Caishen: Declare Knock only with clean waits; in Hangzhou/Hongzhong, protect your wildcard until Tenpai unless a safe meld locks instant winning equity.'
        ]
      },
      'zh-Hans': {
        t: '香港及南方快番体系（港式 · 广东 · 长沙 · 上海 · 杭州 · 红中）',
        badge: '起胡门槛与奖码速度',
        bullets: [
          '港式三番定型：早巡在混一色(3番)、对对胡(3番)与箭刻+自摸之间明确路线，避免开口后停在1–2番无法胡牌。',
          '扎马/买马/抓鸟提速：广东、红中、长沙等奖码规则对任意胡牌均等倍增，数学上强烈奖励“先胡为王”的高效率快牌。',
          '上海敲牌与杭州财神：上海敲牌需挑宽听口；杭州财神与红中癞子应尽量留作百搭至听牌，最大化听口宽度与暴头收益。'
        ]
      },
      'zh-Hant': {
        t: '香港及南方快番體系（港式 · 廣東 · 長沙 · 上海 · 杭州 · 紅中）',
        badge: '起胡門檻與獎碼速度',
        bullets: [
          '港式三番定型：早巡在混一色(3番)、對對胡(3番)與箭刻+自摸之間明確路線，避免開口後停在1–2番無法胡牌。',
          '扎馬/買馬/抓鳥提速：廣東、紅中、長沙等獎碼規則對任意胡牌均等倍增，數學上強烈獎勵「先胡為王」的高效率快牌。',
          '上海敲牌與杭州財神：上海敲牌需挑寬聽口；杭州財神與紅中癩子應盡量留作百搭至聽牌，最大化聽口寬度與暴頭收益。'
        ]
      }
    },
    {
      id: 'riichi_north',
      regions: ['jp', 'db', 'bj', 'sx', 'gz', 'js'],
      defaultRegion: 'jp',
      en: {
        t: 'Japanese Riichi & Northern Tactical (JP · DB · BJ · SX · GZ · JS)',
        badge: 'Riichi EV, Fu Jumps & Side-Bet Sizing',
        bullets: [
          'Riichi > Silent Tenpai (Damaten): Statistically, declaring Riichi wins higher EV in >80% of concealed Tenpai spots thanks to +1 Han, Ippatsu, Ura-Dora, and forcing opponents to fold.',
          'Exact Fu Breakpoints & Red 5s: Crossing 30→40 fu or adding a Red 5 (赤ドラ) nearly doubles sub-Mangan payouts; never sacrifice a Red 5 or clean Pinfu shape for a marginal 1-out upgrade.',
          'Northern Mechanics: In Shaanxi (下炮子), match your 0–4 side bet to hand shape; in Guizhou (捉鸡), defend early against Charge/Liability Chicken exposure; in Harbin (东北), plan your closed-wait (夹胡) early.'
        ]
      },
      'zh-Hans': {
        t: '日本立直与北方博弈体系（日麻 · 东北 · 北京 · 陕西 · 贵阳 · 南京）',
        badge: '立直期望、符数跃迁与下炮子',
        bullets: [
          '立直优于默听：大数据证明超80%门清听牌局面下，立直凭借+1番、一发、里宝牌及压制对手弃胡的综合红利，长期EV显著高于默听。',
          '符数跃迁与红五宝牌：满贯以下牌型从30符跳至40符或保留红5(赤ドラ)可令点数接近翻倍，尽量维持平和两面与赤宝牌共存。',
          '北方特色博弈：陕西下炮子应按起手牌力分级下注(0–4)；贵阳捉鸡警惕冲锋鸡与责任鸡风险；东北麻将尽早规划开门与夹胡听口。'
        ]
      },
      'zh-Hant': {
        t: '日本立直與北方博弈體系（日麻 · 東北 · 北京 · 陝西 · 貴陽 · 南京）',
        badge: '立直期望、符數躍遷與下炮子',
        bullets: [
          '立直優於默聽：大數據證明超80%門清聽牌局面下，立直憑藉+1番、一發、裏寶牌及壓制對手棄胡的綜合紅利，長期EV顯著高於默聽。',
          '符數躍遷與紅五寶牌：滿貫以下牌型從30符跳至40符或保留紅5(赤ドラ)可令點數接近翻倍，盡量維持平和兩面與赤寶牌共存。',
          '北方特色博弈：陝西下炮子應按起手牌力分級下注(0–4)；貴陽捉雞警惕衝鋒雞與責任雞風險；東北麻將盡早規劃開門與夾胡聽口。'
        ]
      }
    }
  ];

  // ---------- Pure Mathematical Functions (exported for unit tests) ----------
  function calcHypergeom(N, k, d, wilds) {
    N = Math.max(1, Math.floor(Number(N) || 1));
    k = Math.max(0, Math.min(N, Math.floor(Number(k) || 0)));
    d = Math.max(1, Math.min(N, Math.floor(Number(d) || 1)));
    wilds = Math.max(0, Math.min(N - k, Math.floor(Number(wilds) || 0)));

    function probWithin(total, outs, draws) {
      if (outs <= 0) return 0;
      if (draws > total - outs) return 1;
      let miss = 1;
      for (let i = 0; i < draws; i++) {
        miss *= (total - outs - i) / (total - i);
      }
      return Math.max(0, Math.min(1, 1 - miss));
    }

    const nextDraw = k / N;
    const withinDraws = probWithin(N, k, d);
    const expectedDraws = k > 0 ? (N + 1) / (k + 1) : Infinity;
    const effOuts = Math.min(N, k + wilds);
    const withinWild = probWithin(N, effOuts, d);
    const nextWild = effOuts / N;
    return { N, k, d, wilds, effOuts, nextDraw, withinDraws, expectedDraws, nextWild, withinWild };
  }

  function calcPushFoldEV(opts) {
    const val = Math.max(50, Number(opts.val) || 400);
    const threat = Math.max(50, Number(opts.threat) || 400);
    const state = opts.state || 'good_tenpai';
    const stage = opts.stage || 'mid';
    const tier = DANGER_TIERS.find(x => x.id === opts.tile) || DANGER_TIERS[9];

    const stageMult = stage === 'early' ? 0.85 : stage === 'late' ? 1.25 : 1.0;
    const dealProb = Math.min(0.45, Math.max(0, tier.base * stageMult));

    const winTable = {
      good_tenpai: { early: 0.56, mid: 0.46, late: 0.32 },
      bad_tenpai:  { early: 0.34, mid: 0.27, late: 0.18 },
      good_1s:     { early: 0.28, mid: 0.21, late: 0.12 },
      slow_2s:     { early: 0.14, mid: 0.09, late: 0.04 }
    };
    const oppTsumoTable = { early: 0.32, mid: 0.26, late: 0.18 };
    const winProb = (winTable[state] && winTable[state][stage]) || 0.27;
    const oppTsumo = oppTsumoTable[stage] || 0.26;
    const isShooter = threat >= 1200;
    const tsumoCost = isShooter ? threat * 0.25 : threat * 0.38;

    const foldEV = -(oppTsumo * tsumoCost);
    const pushEV = -(dealProb * threat) + (1 - dealProb) * (winProb * val - (1 - winProb) * oppTsumo * tsumoCost);
    const edge = pushEV - foldEV;

    // Algebraic break-even deal-in probability p* where pushEV(p*) === foldEV
    const num = winProb * (val + oppTsumo * tsumoCost);
    const den = threat + winProb * val - (1 - winProb) * oppTsumo * tsumoCost;
    const breakEven = den > 0 ? Math.max(0, Math.min(1, num / den)) : 0;

    let verdict = 'pivot';
    if (dealProb <= breakEven - 0.02 || edge >= 25) verdict = 'push';
    else if (dealProb >= breakEven + 0.02 || edge <= -25) verdict = 'fold';

    return {
      val, threat, state, stage,
      dealProb, winProb, oppTsumo,
      pushEV: Math.round(pushEV),
      foldEV: Math.round(foldEV),
      edge: Math.round(edge),
      breakEven,
      verdict
    };
  }

  function calcSkillRadar(session, labs) {
    const s = session || {};
    const lb = labs || {};
    const clamp = (v) => Math.max(10, Math.min(100, Math.round(v)));

    // 1. Tile Efficiency (table opt discards + Discard EV drill + Daily 5)
    const effTot = (s.effTotal || 0) + (s.drillSolved || 0) + (lb.dailyS || 0);
    const effHit = (s.effHits || 0) + (s.drillOpt || 0) + (lb.dailyOpt || 0);
    const eff = effTot > 0 ? clamp((effHit / effTot) * 105) : 32;

    // 2. Defense Discipline (low deal-in rate + Defense lab)
    const hasHands = (s.hands || 0) > 0;
    const dealScore = hasHands ? clamp(100 - Math.max(0, ((s.dealIns || 0) / s.hands) * 100 - 8) * 5.2) : null;
    const defLabScore = (lb.defS || 0) > 0 ? clamp((lb.defC / lb.defS) * 100) : null;
    const def = (dealScore !== null && defLabScore !== null) ? clamp(dealScore * 0.6 + defLabScore * 0.4)
      : (dealScore !== null ? dealScore : (defLabScore !== null ? defLabScore : 34));

    // 3. Push-Fold EV (table EV decisions + Push-Fold drill)
    const pfTot = (s.evDecisions || 0) + (lb.pfS || 0);
    const pfHit = (s.evSafe || 0) + (lb.pfC || 0);
    const pf = pfTot > 0 ? clamp((pfHit / pfTot) * 102) : 30;

    // 4. Wait Reading & Five-Block (Flush Waits + Five-Block drill)
    const wtTot = (lb.flushS || 0) + (lb.blkS || 0);
    const wtHit = (lb.flushP || 0) + (lb.blkC || 0);
    const wait = wtTot > 0 ? clamp((wtHit / wtTot) * 102) : 28;

    // 5. Regional Mastery (distinct regions played + Call-or-Pass drill)
    const regCount = Array.isArray(s.regionsPlayed) ? s.regionsPlayed.length : 0;
    const regBase = Math.min(60, 18 + regCount * 11);
    const callPart = (lb.callS || 0) > 0 ? (lb.callC / lb.callS) * 40 : (regCount > 0 ? 18 : 12);
    const reg = clamp(regBase + callPart);

    const overall = Math.round((eff + def + pf + wait + reg) / 5);
    const rankIdx = overall >= 88 ? 5 : overall >= 73 ? 4 : overall >= 55 ? 3 : overall >= 35 ? 2 : 1;
    const axes = [
      { key: 'eff', score: eff, lab: 'daily' },
      { key: 'def', score: def, lab: 'defense' },
      { key: 'pf', score: pf, lab: 'pushfold' },
      { key: 'wait', score: wait, lab: 'blocks' },
      { key: 'reg', score: reg, lab: 'call' }
    ];
    const weakest = axes.slice().sort((a, b) => a.score - b.score)[0];
    return { axes, overall, rankIdx, weakest };
  }

  function buildRadarSVG(axes) {
    const cx = 195, cy = 134, rMax = 76;
    const pt = (idx, frac) => {
      const ang = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
      return [cx + Math.cos(ang) * rMax * frac, cy + Math.sin(ang) * rMax * frac];
    };
    const poly = (fracs) => fracs.map((f, i) => {
      const p = pt(i, f);
      return p[0].toFixed(1) + ',' + p[1].toFixed(1);
    }).join(' ');
    const rings = [0.25, 0.5, 0.75, 1.0].map((f) =>
      `<polygon points="${poly([f, f, f, f, f])}" fill="none" stroke="rgba(160,140,90,0.3)" stroke-width="1"/>`
    ).join('');
    const spokes = axes.map((_, i) => {
      const p = pt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="rgba(160,140,90,0.24)" stroke-width="1"/>`;
    }).join('');
    const elitePoly = `<polygon points="${poly([0.84, 0.82, 0.80, 0.82, 0.78])}" fill="rgba(46,184,134,0.1)" stroke="var(--acad-safe, #3ce2ad)" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    const userFracs = axes.map((a) => a.score / 100);
    const userPoly = `<polygon points="${poly(userFracs)}" fill="rgba(224,190,104,0.28)" stroke="var(--gold, #e0be68)" stroke-width="2.2"/>`;
    const dots = userFracs.map((f, i) => {
      const p = pt(i, f);
      return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="var(--panel-solid, #fff4cc)" stroke="var(--gold, #e0be68)" stroke-width="1.8"/>`;
    }).join('');
    const labels = axes.map((a, i) => {
      const p = pt(i, 1.24);
      const anchor = Math.abs(p[0] - cx) < 10 ? 'middle' : (p[0] > cx ? 'start' : 'end');
      const lx = p[0] + (anchor === 'start' ? 3 : anchor === 'end' ? -3 : 0);
      return `<text x="${lx.toFixed(1)}" y="${p[1].toFixed(1)}" text-anchor="${anchor}" dominant-baseline="central" fill="currentColor" font-size="11.2" font-weight="700">${esc(t('radar.axis.' + a.key))} ${a.score}</text>`;
    }).join('');
    return `<svg class="acad-radar-svg" viewBox="0 0 390 266" role="img" aria-label="${esc(t('radar.h'))}">${rings}${spokes}${elitePoly}${userPoly}${dots}${labels}</svg>`;
  }

  function downloadRadarCard(radar, st) {
    try {
      const c = document.createElement('canvas');
      c.width = 840; c.height = 480;
      const g = c.getContext('2d');
      const bg = g.createLinearGradient(0, 0, 840, 480);
      bg.addColorStop(0, '#0f362e'); bg.addColorStop(1, '#061916');
      g.fillStyle = bg; g.fillRect(0, 0, 840, 480);
      g.strokeStyle = '#e0be68'; g.lineWidth = 4; g.strokeRect(16, 16, 808, 448);
      g.strokeStyle = 'rgba(224,190,104,0.28)'; g.lineWidth = 1.5; g.strokeRect(26, 26, 788, 428);

      // Header
      g.fillStyle = '#e0be68'; g.font = 'bold 28px Georgia, serif';
      g.fillText('MahjongEdge · 雀算', 46, 72);
      g.fillStyle = '#9ec4b8'; g.font = '600 16px system-ui, sans-serif';
      g.fillText(t('radar.h'), 46, 100);

      // Draw Pentagon Radar on right half
      const cx = 615, cy = 248, rMax = 128;
      const pt = (idx, frac) => {
        const ang = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
        return [cx + Math.cos(ang) * rMax * frac, cy + Math.sin(ang) * rMax * frac];
      };
      [0.25, 0.5, 0.75, 1].forEach((f) => {
        g.beginPath();
        for (let i = 0; i < 5; i++) {
          const p = pt(i, f);
          if (i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]);
        }
        g.closePath();
        g.strokeStyle = 'rgba(224,190,104,0.25)'; g.lineWidth = 1.2; g.stroke();
      });
      for (let i = 0; i < 5; i++) {
        const p = pt(i, 1);
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(p[0], p[1]);
        g.strokeStyle = 'rgba(224,190,104,0.2)'; g.stroke();
      }
      // Phoenix Elite dashed polygon
      const eliteFracs = [0.84, 0.82, 0.80, 0.82, 0.78];
      g.save();
      g.setLineDash([6, 4]);
      g.beginPath();
      eliteFracs.forEach((f, i) => { const p = pt(i, f); if (i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); });
      g.closePath();
      g.fillStyle = 'rgba(60,226,173,0.09)'; g.fill();
      g.strokeStyle = '#3ce2ad'; g.lineWidth = 2; g.stroke();
      g.restore();

      // User polygon
      g.beginPath();
      radar.axes.forEach((a, i) => { const p = pt(i, a.score / 100); if (i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); });
      g.closePath();
      g.fillStyle = 'rgba(224,190,104,0.32)'; g.fill();
      g.strokeStyle = '#e0be68'; g.lineWidth = 3; g.stroke();
      radar.axes.forEach((a, i) => {
        const p = pt(i, a.score / 100);
        g.beginPath(); g.arc(p[0], p[1], 5, 0, Math.PI * 2);
        g.fillStyle = '#fff5d4'; g.fill(); g.strokeStyle = '#e0be68'; g.lineWidth = 2; g.stroke();
        const lp = pt(i, 1.22);
        g.fillStyle = '#f4ecd8'; g.font = 'bold 14px system-ui, sans-serif';
        g.textAlign = Math.abs(lp[0] - cx) < 14 ? 'center' : (lp[0] > cx ? 'left' : 'right');
        g.textBaseline = 'middle';
        g.fillText(t('radar.axis.' + a.key) + ' ' + a.score, lp[0], lp[1]);
      });

      // Left stats summary
      g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      g.fillStyle = '#f4ecd8'; g.font = 'bold 46px Georgia, serif';
      g.fillText(radar.overall + ' / 100', 46, 192);
      g.fillStyle = '#3ce2ad'; g.font = 'bold 24px system-ui, sans-serif';
      g.fillText(t('radar.rank.' + radar.rankIdx), 46, 232);

      const hands = st.hands || 0;
      const winTxt = hands > 0 ? ((st.wins / hands) * 100).toFixed(1) + '%' : '—';
      const dealTxt = hands > 0 ? ((st.dealIns / hands) * 100).toFixed(1) + '%' : '—';
      const effTxt = st.effTotal > 0 ? ((st.effHits / st.effTotal) * 100).toFixed(0) + '%' : '—';
      g.fillStyle = '#d6e5df'; g.font = '600 17px system-ui, sans-serif';
      g.fillText(t('ai.m.win') + ': ' + winTxt + '   ·   ' + t('ai.m.dealin') + ': ' + dealTxt, 46, 290);
      g.fillText(t('ai.m.eff') + ': ' + effTxt + '   ·   Hands: ' + hands, 46, 322);
      g.fillStyle = '#e0be68'; g.font = '600 15px system-ui, sans-serif';
      g.fillText('Suphx Benchmark: 22.8% Win · 10.1% Deal-In', 46, 368);
      g.fillStyle = '#89b0a4'; g.font = '500 14px system-ui, sans-serif';
      g.fillText('https://mjqsk.github.io/mahjongedge/  ·  100% Offline · 23 Regional Rules', 46, 426);

      const url = c.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url; a.download = 'mahjongedge-rank-card.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (_) {}
  }

  // ---------- UI Controller ----------
  let ctx = null;
  let activeTab = 'history';
  let starterStep = 1;
  let starterSolved = false;
  let starterWrong = false;
  const mathState = { N: 70, k: 8, d: 6, wilds: 0 };
  const evState = { val: 400, state: 'good_tenpai', threat: 400, tile: 'musuji_456', stage: 'mid' };

  function lang() { return (ctx && ctx.getLang && ctx.getLang()) || 'en'; }
  function t(key, vars) {
    const l = lang();
    const dict = I18N[l] || I18N.en;
    let s = dict[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(k => { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k])); });
    }
    return s;
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderTabs() {
    const tabs = ['starter', 'history', 'math', 'ev', 'ai', 'playbooks'];
    tabs.forEach(id => {
      const btn = document.getElementById('acad-tab-' + id);
      const panel = document.getElementById('acad-panel-' + id);
      if (btn) {
        btn.textContent = t('tab.' + id);
        btn.setAttribute('aria-selected', String(activeTab === id));
      }
      if (panel) panel.hidden = activeTab !== id;
    });
  }

  const STARTER_STEPS = [
    { step: 1, show: [0, 1], choices: [2, 5, 13, 27], answer: 2 },          // 1-2 Wan -> pick 3 Wan (2)
    { step: 2, show: [31, 31], choices: [31, 32, 33, 8], answer: 31 },      // Red Dragon pair -> pick Red Dragon (31)
    { step: 3, show: [0, 1, 2, 15, 16, 17, 31, 31, 31, 13, 13, 21, 22, 27], choices: null, answer: 27 }, // Cut East Wind (27)
    { step: 4, show: [0, 1, 2, 15, 16, 17, 31, 31, 31, 13, 13, 18, 21, 22], choices: null, answer: 18 }, // Cut lone 1-Bam (18) to keep 4-5 Bam
    { step: 5, show: [0, 1, 2, 15, 16, 17, 31, 31, 31, 13, 13, 21, 22, 23], choices: null, answer: -1 }  // Winning hand! Tap Win
  ];

  function renderStarter() {
    const host = document.getElementById('acad-panel-starter');
    if (!host) return;
    const makeTile = (tid) => (ctx && ctx.tileEl) ? ctx.tileEl(tid) : (() => { const s = document.createElement('span'); s.className = 'tile'; s.textContent = String(tid); return s; })();

    if (starterStep > 5) {
      host.innerHTML = `
        <p class="acad-lead">${esc(t('st.lead'))}</p>
        <div class="acad-card">
          <h4>${esc(t('st.done.h'))}</h4>
          <p style="margin:6px 0 12px">${esc(t('st.done.p'))}</p>
          <div class="hand" id="st-win-hand"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
            <button type="button" class="btn sm" id="st-play-btn">${esc(t('st.play'))}</button>
            <button type="button" class="btn quiet sm" id="st-restart-btn">${esc(t('st.restart'))}</button>
          </div>
        </div>`;
      const wh = document.getElementById('st-win-hand');
      if (wh) STARTER_STEPS[4].show.forEach((tid) => wh.appendChild(makeTile(tid)));
      const pb = document.getElementById('st-play-btn');
      if (pb) pb.addEventListener('click', () => { if (ctx && ctx.setVariantAndJump) ctx.setVariantAndJump(ctx.getVariant(), 'table-section'); });
      const rb = document.getElementById('st-restart-btn');
      if (rb) rb.addEventListener('click', () => { starterStep = 1; starterSolved = false; starterWrong = false; renderStarter(); });
      return;
    }

    const cfg = STARTER_STEPS[starterStep - 1];
    const progressDots = [1, 2, 3, 4, 5].map((n) =>
      `<span class="acad-rank-step${n === starterStep ? ' current' : n < starterStep ? ' done' : ''}">${n}</span>`
    ).join('');

    let fb = '';
    if (starterSolved) fb = `<p class="game-msg win" style="margin-top:10px">${esc(t('st.ok') + t('st.s' + starterStep + '.ok'))}</p>`;
    else if (starterWrong) fb = `<p class="game-msg loss" style="margin-top:10px">${esc(t('st.try'))}</p>`;

    host.innerHTML = `
      <p class="acad-lead">${esc(t('st.lead'))}</p>
      <div class="acad-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
          <span class="acad-active-pill">${esc(t('st.step', { i: starterStep }))}</span>
          <div class="acad-rank-ladder" style="margin:0">${progressDots}</div>
        </div>
        <h4>${esc(t('st.s' + starterStep + '.h'))}</h4>
        <p style="margin:4px 0 10px">${esc(t('st.s' + starterStep + '.p'))}</p>
        <div class="hand" id="st-show-hand"></div>
        ${cfg.choices ? '<div class="hand" id="st-choice-hand" style="margin-top:12px"></div>' : ''}
        ${fb}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          ${starterStep === 5 ? `<button type="button" class="btn sm" id="st-win-btn">${esc(t('st.winbtn'))}</button>` : ''}
          ${starterSolved ? `<button type="button" class="btn sm" id="st-next-btn">${esc(t('st.next'))}</button>` : ''}
        </div>
      </div>`;

    const showEl = document.getElementById('st-show-hand');
    cfg.show.forEach((tid, idx) => {
      const el = makeTile(tid);
      if (starterStep === 5 && idx === cfg.show.length - 1) el.classList.add('drawn', 'best');
      if (!cfg.choices && cfg.answer >= 0) {
        if (starterSolved && tid === cfg.answer) el.classList.add('best');
        if (!starterSolved) {
          el.setAttribute('role', 'button'); el.tabIndex = 0;
          el.addEventListener('click', () => {
            if (tid === cfg.answer) { starterSolved = true; starterWrong = false; }
            else { starterWrong = true; }
            renderStarter();
          });
        }
      }
      showEl.appendChild(el);
    });

    if (cfg.choices) {
      const chEl = document.getElementById('st-choice-hand');
      cfg.choices.forEach((tid) => {
        const el = makeTile(tid);
        if (starterSolved && tid === cfg.answer) el.classList.add('best');
        if (!starterSolved) {
          el.setAttribute('role', 'button'); el.tabIndex = 0;
          el.addEventListener('click', () => {
            if (tid === cfg.answer) { starterSolved = true; starterWrong = false; }
            else { starterWrong = true; }
            renderStarter();
          });
        }
        chEl.appendChild(el);
      });
    }

    const nb = document.getElementById('st-next-btn');
    if (nb) nb.addEventListener('click', () => { starterStep++; starterSolved = false; starterWrong = false; renderStarter(); });
    const wb = document.getElementById('st-win-btn');
    if (wb) wb.addEventListener('click', () => { starterStep = 6; starterSolved = false; starterWrong = false; renderStarter(); });
  }

  function renderHistory() {
    const host = document.getElementById('acad-panel-history');
    if (!host) return;
    const l = lang();
    const items = TIMELINE.map(item => {
      const d = item[l] || item.en;
      return `<div class="acad-tl-item"><div class="acad-tl-era">${esc(item.era)}</div><div class="acad-tl-body"><b>${esc(d.t)}</b><p>${esc(d.d)}</p></div></div>`;
    }).join('');
    host.innerHTML = `
      <p class="acad-lead">${esc(t('hist.lead'))}</p>
      <div class="acad-timeline">${items}</div>
      <div class="acad-callout">
        <b>${esc(t('hist.myth.h'))}</b>
        <ul>
          <li>${esc(t('hist.myth.1'))}</li>
          <li>${esc(t('hist.myth.2'))}</li>
          <li>${esc(t('hist.myth.3'))}</li>
        </ul>
      </div>`;
  }

  function renderMath() {
    const host = document.getElementById('acad-panel-math');
    if (!host) return;
    const l = lang();
    const res = calcHypergeom(mathState.N, mathState.k, mathState.d, mathState.wilds);
    const bars = SHAPE_BARS.map(b => {
      const pct = Math.round((b.outs / b.max) * 100);
      return `<div class="acad-bar-row"><span class="acad-bar-lbl">${esc(b[l] || b.en)}</span><div class="acad-bar-track"><div class="acad-bar-fill" style="width:${pct}%"></div></div><span class="acad-bar-val">${b.outs}</span></div>`;
    }).join('');

    const expTxt = Number.isFinite(res.expectedDraws) ? res.expectedDraws.toFixed(1) : '∞';
    host.innerHTML = `
      <p class="acad-lead">${esc(t('math.lead'))}</p>
      <div class="acad-two-col">
        <div class="acad-card">
          <h4>${esc(t('math.five.h'))}</h4>
          <p>${esc(t('math.five.p'))}</p>
        </div>
        <div class="acad-card">
          <h4>${esc(t('math.rank.h'))}</h4>
          <div class="acad-bars">${bars}</div>
        </div>
      </div>
      <div class="acad-card" style="margin-top:14px">
        <h4>${esc(t('math.calc.h'))}</h4>
        <p class="acad-sub">${esc(t('math.calc.sub'))}</p>
        <div class="acad-form-grid">
          <label><span>${esc(t('math.calc.unseen'))}</span>
            <select id="acad-m-n">${[30, 45, 60, 70, 85, 100, 120].map(v => `<option value="${v}"${mathState.N === v ? ' selected' : ''}>${v}</option>`).join('')}</select>
          </label>
          <label><span>${esc(t('math.calc.outs'))}</span>
            <select id="acad-m-k">${[1, 2, 3, 4, 6, 8, 11, 12, 16, 20].map(v => `<option value="${v}"${mathState.k === v ? ' selected' : ''}>${v}</option>`).join('')}</select>
          </label>
          <label><span>${esc(t('math.calc.draws'))}</span>
            <select id="acad-m-d">${[1, 3, 5, 6, 8, 10, 14, 18].map(v => `<option value="${v}"${mathState.d === v ? ' selected' : ''}>${v}</option>`).join('')}</select>
          </label>
          <label><span>${esc(t('math.calc.wild'))}</span>
            <select id="acad-m-w">${[0, 1, 2, 3, 4].map(v => `<option value="${v}"${mathState.wilds === v ? ' selected' : ''}>${v}</option>`).join('')}</select>
          </label>
        </div>
        <div class="acad-kpis">
          <div class="acad-kpi"><div class="lbl">${esc(t('math.kpi.next'))}</div><div class="val">${(res.nextDraw * 100).toFixed(1)}%</div><div class="sub">${res.k} / ${res.N}</div></div>
          <div class="acad-kpi"><div class="lbl">${esc(t('math.kpi.within', { d: res.d }))}</div><div class="val">${(res.withinDraws * 100).toFixed(1)}%</div><div class="sub">d = ${res.d}</div></div>
          <div class="acad-kpi"><div class="lbl">${esc(t('math.kpi.exp'))}</div><div class="val">${expTxt}</div><div class="sub">(N+1)/(k+1)</div></div>
          <div class="acad-kpi accent"><div class="lbl">${esc(t('math.kpi.wild', { w: res.wilds }))}</div><div class="val">${(res.withinWild * 100).toFixed(1)}%</div><div class="sub">${esc(t('math.kpi.wild.sub', { k: res.effOuts, w: res.wilds }))}</div></div>
        </div>
        <div class="acad-formula">${esc(t('math.formula'))}</div>
      </div>`;

    const bind = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', () => { mathState[key] = Number(el.value); renderMath(); });
    };
    bind('acad-m-n', 'N');
    bind('acad-m-k', 'k');
    bind('acad-m-d', 'd');
    bind('acad-m-w', 'wilds');
  }

  function renderEV() {
    const host = document.getElementById('acad-panel-ev');
    if (!host) return;
    const l = lang();
    const res = calcPushFoldEV(evState);
    const verdictCls = res.verdict === 'push' ? 'push' : res.verdict === 'fold' ? 'fold' : 'pivot';
    const riskPct = (res.dealProb * 100).toFixed(1);
    const bePct = (res.breakEven * 100).toFixed(1);
    const barRisk = Math.min(100, Math.round((res.dealProb / 0.35) * 100));
    const barBe = Math.min(100, Math.round((res.breakEven / 0.35) * 100));

    const tierOpts = DANGER_TIERS.map(dt => {
      const row = dt[l] || dt.en;
      return `<option value="${dt.id}"${evState.tile === dt.id ? ' selected' : ''}>${esc(row[1])} (${esc(row[2])})</option>`;
    }).join('');

    const dangerRows = DANGER_TIERS.map(dt => {
      const row = dt[l] || dt.en;
      const cls = dt.base <= 0.03 ? 'safe' : dt.base <= 0.08 ? 'mid' : 'danger';
      return `<tr class="tier-${cls}"><td><b>${esc(row[0])}</b></td><td>${esc(row[1])}</td><td class="num"><b>${esc(row[2])}</b></td><td>${esc(row[3])}</td></tr>`;
    }).join('');

    host.innerHTML = `
      <p class="acad-lead">${esc(t('ev.lead'))}</p>
      <div class="acad-card">
        <h4>${esc(t('ev.calc.h'))}</h4>
        <p class="acad-sub">${esc(t('ev.calc.sub'))}</p>
        <div class="acad-form-grid">
          <label><span>${esc(t('ev.val'))}</span>
            <select id="acad-ev-val">${[150, 250, 400, 600, 800, 1200].map(v => `<option value="${v}"${evState.val === v ? ' selected' : ''}>+${v}</option>`).join('')}</select>
          </label>
          <label><span>${esc(t('ev.state'))}</span>
            <select id="acad-ev-state">
              <option value="good_tenpai"${evState.state === 'good_tenpai' ? ' selected' : ''}>${esc(t('ev.state.good_tenpai'))}</option>
              <option value="bad_tenpai"${evState.state === 'bad_tenpai' ? ' selected' : ''}>${esc(t('ev.state.bad_tenpai'))}</option>
              <option value="good_1s"${evState.state === 'good_1s' ? ' selected' : ''}>${esc(t('ev.state.good_1s'))}</option>
              <option value="slow_2s"${evState.state === 'slow_2s' ? ' selected' : ''}>${esc(t('ev.state.slow_2s'))}</option>
            </select>
          </label>
          <label><span>${esc(t('ev.threat'))}</span>
            <select id="acad-ev-threat">
              <option value="150"${evState.threat === 150 ? ' selected' : ''}>${esc(t('ev.threat.small'))}</option>
              <option value="400"${evState.threat === 400 ? ' selected' : ''}>${esc(t('ev.threat.med'))}</option>
              <option value="800"${evState.threat === 800 ? ' selected' : ''}>${esc(t('ev.threat.big'))}</option>
              <option value="1200"${evState.threat === 1200 ? ' selected' : ''}>${esc(t('ev.threat.shooter'))}</option>
            </select>
          </label>
          <label><span>${esc(t('ev.tile'))}</span>
            <select id="acad-ev-tile">${tierOpts}</select>
          </label>
          <label><span>${esc(t('ev.stage'))}</span>
            <select id="acad-ev-stage">
              <option value="early"${evState.stage === 'early' ? ' selected' : ''}>${esc(t('ev.stage.early'))}</option>
              <option value="mid"${evState.stage === 'mid' ? ' selected' : ''}>${esc(t('ev.stage.mid'))}</option>
              <option value="late"${evState.stage === 'late' ? ' selected' : ''}>${esc(t('ev.stage.late'))}</option>
            </select>
          </label>
        </div>
        <div class="acad-verdict ${verdictCls}">
          <span class="acad-verdict-badge">${esc(t('ev.verdict.' + res.verdict))}</span>
          <span class="acad-verdict-note">${esc(t('ev.res.risk', { r: riskPct, be: bePct }))}</span>
        </div>
        <div class="acad-kpis">
          <div class="acad-kpi"><div class="lbl">${esc(t('ev.res.push'))}</div><div class="val">${res.pushEV >= 0 ? '+' : ''}${res.pushEV}</div></div>
          <div class="acad-kpi"><div class="lbl">${esc(t('ev.res.fold'))}</div><div class="val">${res.foldEV >= 0 ? '+' : ''}${res.foldEV}</div></div>
          <div class="acad-kpi accent"><div class="lbl">${esc(t('ev.res.edge'))}</div><div class="val">${res.edge >= 0 ? '+' : ''}${res.edge}</div></div>
          <div class="acad-kpi"><div class="lbl">${esc(t('ev.res.be'))}</div><div class="val">${bePct}%</div></div>
        </div>
        <div class="acad-frontier">
          <div class="acad-frontier-track">
            <div class="acad-frontier-fill ${verdictCls}" style="width:${barRisk}%"></div>
            <div class="acad-frontier-mark" style="left:${barBe}%" title="Break-even ${bePct}%"></div>
          </div>
        </div>
      </div>
      <div class="acad-card" style="margin-top:14px">
        <h4>${esc(t('ev.table.h'))}</h4>
        <div class="table-wrap">
          <table class="acad-table">
            <thead><tr><th>${esc(t('ev.table.th1'))}</th><th>${esc(t('ev.table.th2'))}</th><th class="num">${esc(t('ev.table.th3'))}</th><th>${esc(t('ev.table.th4'))}</th></tr></thead>
            <tbody>${dangerRows}</tbody>
          </table>
        </div>
      </div>`;

    const bindNum = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', () => { evState[key] = Number(el.value); renderEV(); });
    };
    const bindStr = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', () => { evState[key] = el.value; renderEV(); });
    };
    bindNum('acad-ev-val', 'val');
    bindStr('acad-ev-state', 'state');
    bindNum('acad-ev-threat', 'threat');
    bindStr('acad-ev-tile', 'tile');
    bindStr('acad-ev-stage', 'stage');
  }

  function renderAI() {
    const host = document.getElementById('acad-panel-ai');
    if (!host) return;
    const l = lang();
    const st = (ctx && ctx.getSessionStats && ctx.getSessionStats()) || { hands: 0, wins: 0, dealIns: 0, effHits: 0, effTotal: 0 };
    const labs = (window.MahjongLabs && window.MahjongLabs.getLabStats) ? window.MahjongLabs.getLabStats() : {};
    const radar = calcSkillRadar(st, labs);
    const hasHands = st.hands > 0;
    const winRate = hasHands ? (st.wins / st.hands) * 100 : null;
    const dealRate = hasHands ? (st.dealIns / st.hands) * 100 : null;
    const gap = hasHands ? (winRate - dealRate) : null;
    const effRate = st.effTotal > 0 ? (st.effHits / st.effTotal) * 100 : null;

    let coachMsg = t('ai.coach.lowsample');
    if (st.hands >= 3) {
      if (dealRate > 14) coachMsg = t('ai.coach.dealin', { d: dealRate.toFixed(1) });
      else if (effRate !== null && effRate < 74) coachMsg = t('ai.coach.eff', { e: effRate.toFixed(0) });
      else coachMsg = t('ai.coach.gap', { g: (gap >= 0 ? '+' : '') + gap.toFixed(1) });
    }

    const fmt = (v, sign) => v === null ? '—' : ((sign && v > 0 ? '+' : '') + v.toFixed(1) + '%');
    const findingsHtml = AI_FINDINGS.map(f => {
      const d = f[l] || f.en;
      return `<div class="acad-finding"><span class="acad-num">${f.num}</span><div><b>${esc(d.h)}</b><p>${esc(d.d)}</p></div></div>`;
    }).join('');

    const ladderHtml = [1, 2, 3, 4, 5].map(idx =>
      `<span class="acad-rank-step${radar.rankIdx === idx ? ' current' : radar.rankIdx > idx ? ' done' : ''}">${esc(t('radar.rank.' + idx))}</span>`
    ).join('');

    host.innerHTML = `
      <p class="acad-lead">${esc(t('ai.lead'))}</p>
      <div class="acad-card" style="margin-bottom:14px">
        <h4>${esc(t('radar.h'))}</h4>
        <p class="acad-sub">${esc(t('radar.sub'))}</p>
        <div class="acad-radar-wrap">
          ${buildRadarSVG(radar.axes)}
          <div class="acad-radar-meta">
            <div class="acad-kpi accent">
              <div class="lbl">${esc(t('radar.score'))}</div>
              <div class="val">${radar.overall} / 100 · ${esc(t('radar.rank.' + radar.rankIdx))}</div>
            </div>
            <div class="acad-rank-ladder">${ladderHtml}</div>
            <p class="acad-sub" style="margin:8px 0">${esc(t('radar.weak', { axis: t('radar.axis.' + radar.weakest.key), score: radar.weakest.score }))}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn sm" id="acad-go-pf">${esc(t('ai.btn.pushfold'))}</button>
              <button type="button" class="btn quiet sm" id="acad-go-blk">${esc(t('ai.btn.blocks'))}</button>
              <button type="button" class="btn quiet sm" id="acad-save-radar">${esc(t('radar.save'))}</button>
            </div>
          </div>
        </div>
      </div>
      <div class="acad-card">
        <h4>${esc(t('ai.live.h'))}</h4>
        <p class="acad-sub">${esc(hasHands ? t('ai.live.hands', { n: st.hands }) : t('ai.live.empty'))}</p>
        <div class="table-wrap">
          <table class="acad-table">
            <thead><tr><th></th><th class="num">${esc(t('ai.m.win'))}</th><th class="num">${esc(t('ai.m.dealin'))}</th><th class="num">${esc(t('ai.m.gap'))}</th><th class="num">${esc(t('ai.m.eff'))}</th></tr></thead>
            <tbody>
              <tr class="acad-you-row"><td><b>${esc(t('ai.who.you'))}</b></td><td class="num"><b>${fmt(winRate)}</b></td><td class="num"><b>${fmt(dealRate)}</b></td><td class="num"><b>${fmt(gap, true)}</b></td><td class="num"><b>${fmt(effRate)}</b></td></tr>
              <tr><td>${esc(t('ai.who.human'))}</td><td class="num">21.0%</td><td class="num">12.2%</td><td class="num">+8.8%</td><td class="num">~82%</td></tr>
              <tr class="acad-ai-row"><td><b>${esc(t('ai.who.suphx'))}</b></td><td class="num"><b>22.8%</b></td><td class="num"><b>10.1%</b></td><td class="num"><b>+12.8%</b></td><td class="num"><b>~90%+</b></td></tr>
            </tbody>
          </table>
        </div>
        <div class="acad-callout" style="margin-top:12px">
          <b>${esc(t('ai.coach.h'))}</b>
          <p style="margin:6px 0 10px">${esc(coachMsg)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn sm" id="acad-go-daily">${esc(t('ai.btn.daily'))}</button>
            <button type="button" class="btn quiet sm" id="acad-go-def">${esc(t('ai.btn.defense'))}</button>
          </div>
        </div>
      </div>
      <div class="acad-card" style="margin-top:14px">
        <h4>${esc(t('ai.findings.h'))}</h4>
        <div class="acad-findings">${findingsHtml}</div>
      </div>`;

    const bDaily = document.getElementById('acad-go-daily');
    if (bDaily) bDaily.addEventListener('click', () => { if (ctx && ctx.jumpToLab) ctx.jumpToLab('daily'); });
    const bDef = document.getElementById('acad-go-def');
    if (bDef) bDef.addEventListener('click', () => { if (ctx && ctx.jumpToLab) ctx.jumpToLab('defense'); });
    const bPf = document.getElementById('acad-go-pf');
    if (bPf) bPf.addEventListener('click', () => { if (ctx && ctx.jumpToLab) ctx.jumpToLab('pushfold'); });
    const bBlk = document.getElementById('acad-go-blk');
    if (bBlk) bBlk.addEventListener('click', () => { if (ctx && ctx.jumpToLab) ctx.jumpToLab('blocks'); });
    const bSaveR = document.getElementById('acad-save-radar');
    if (bSaveR) bSaveR.addEventListener('click', () => downloadRadarCard(radar, st));
  }

  function renderPlaybooks() {
    const host = document.getElementById('acad-panel-playbooks');
    if (!host) return;
    const l = lang();
    const curVar = (ctx && ctx.getVariant && ctx.getVariant()) || 'cn';
    // Put active regional playbook first
    const ordered = PLAYBOOKS.slice().sort((a, b) => {
      const aAct = a.regions.indexOf(curVar) >= 0 ? 0 : 1;
      const bAct = b.regions.indexOf(curVar) >= 0 ? 0 : 1;
      return aAct - bAct;
    });

    const cards = ordered.map(pb => {
      const d = pb[l] || pb.en;
      const isActive = pb.regions.indexOf(curVar) >= 0;
      const lis = d.bullets.map(b => `<li>${esc(b)}</li>`).join('');
      const targetVar = isActive ? curVar : pb.defaultRegion;
      return `
        <div class="acad-pb-card${isActive ? ' active' : ''}">
          <div class="acad-pb-head">
            <div>
              ${isActive ? `<span class="acad-active-pill">${esc(t('pb.active'))}</span>` : ''}
              <h4>${esc(d.t)}</h4>
            </div>
            <span class="acad-pb-badge">${esc(d.badge)}</span>
          </div>
          <ul>${lis}</ul>
          <div class="acad-pb-actions">
            <button type="button" class="btn sm" data-acad-play="${esc(targetVar)}">${esc(t('pb.play'))}</button>
            <button type="button" class="btn quiet sm" data-acad-drill="${esc(targetVar)}">${esc(t('pb.drill'))}</button>
          </div>
        </div>`;
    }).join('');

    host.innerHTML = `<p class="acad-lead">${esc(t('pb.lead'))}</p><div class="acad-pb-grid">${cards}</div>`;
    host.querySelectorAll('[data-acad-play]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (ctx && ctx.setVariantAndJump) ctx.setVariantAndJump(btn.getAttribute('data-acad-play'), 'table-section');
      });
    });
    host.querySelectorAll('[data-acad-drill]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (ctx && ctx.setVariantAndJump) ctx.setVariantAndJump(btn.getAttribute('data-acad-drill'), 'drill-section');
      });
    });
  }

  function renderAll() {
    renderTabs();
    renderStarter();
    renderHistory();
    renderMath();
    renderEV();
    renderAI();
    renderPlaybooks();
  }

  function init(context) {
    ctx = context || {};
    ['starter', 'history', 'math', 'ev', 'ai', 'playbooks'].forEach(id => {
      const btn = document.getElementById('acad-tab-' + id);
      if (btn) {
        btn.addEventListener('click', () => {
          activeTab = id;
          renderTabs();
        });
      }
    });
    renderAll();
  }

  const API = {
    I18N,
    TIMELINE,
    DANGER_TIERS,
    AI_FINDINGS,
    PLAYBOOKS,
    STARTER_STEPS,
    calcHypergeom,
    calcPushFoldEV,
    calcSkillRadar,
    downloadRadarCard,
    init,
    setTab: (id) => { activeTab = id; renderTabs(); },
    refresh: renderAll
  };

  if (typeof module === 'object' && module.exports) module.exports = API;
  else root.MahjongAcademy = API;
})(typeof globalThis !== 'undefined' ? globalThis : window);
