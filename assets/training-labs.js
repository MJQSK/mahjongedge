/* MahjongEdge Pro Training Labs — Daily 5-Hand Challenge, Flush Wait Speed Trainer,
 * Defense & Pao-Reading Drill, Call-or-Pass Drill, Side-by-Side Rule Comparator, and Offline Share Cards.
 * 100% offline, ES2019-compatible (WeChat X5 / iOS / Android / HarmonyOS), trilingual (en / zh-Hans / zh-Hant). */
(function() {
  'use strict';

  const LAB_I18N = {
    en: {
      'tab.eff': 'Discard EV',
      'tab.daily': 'Daily 5',
      'tab.flush': 'Flush Waits',
      'tab.defense': 'Defense',
      'tab.call': 'Call or Pass',
      'tab.pushfold': 'Push-Fold EV',
      'tab.blocks': 'Five-Block',
      'tab.mistakes': 'Mistake Bank',
      'mb.sub': 'Spaced-repetition Mistake Bank: your biggest table blunders are saved here automatically. Solve each spot twice cleanly to master it.',
      'mb.demo': 'No table blunders saved yet — practicing 3 built-in Classic Parlor Traps. Play hands at the table and your own mistakes will appear here automatically!',
      'mb.due': 'Active',
      'mb.mastered': 'Mastered',
      'mb.clear': 'Clear mastered',
      'mb.next': 'Next mistake',
      'mb.replay': 'Replay live at table',
      'mb.tag.eff': 'Efficiency / Five-Block blunder',
      'mb.tag.pf': 'Push-Fold EV blunder',
      'mb.tag.dealin': 'Deal-in blunder',
      'mb.prompt.eff': 'From {region} (Turn {n}): you previously discarded {chosen}. Tap the faster optimal discard:',
      'mb.prompt.pf': 'From {region} (Turn {n}): pushing {chosen} carried ~{p}% deal-in risk ({ev} EV). Tap the safest fold tile:',
      'mb.good': 'Nailed it! {best} was the winning play (streak {st}/2 — {status}).',
      'mb.status.mastered': 'Mastered!',
      'mb.status.more': '1 more clean solve to master',
      'mb.bad': 'Not quite — you tapped {pick}. The stronger play here is {best} ({why}). Streak reset so you will see it again.',
      'mb.why.eff': '{k} live outs vs. {ck} on your original discard',
      'mb.why.pf': 'safest Bayesian fold (~{sp}% risk vs. {p}%)',
      'mb.alldone': 'All saved mistakes mastered! Play more hands at the table or reset traps to keep sharpening.',
      'mb.reloadtraps': 'Practice Classic Traps',
      'pf.sub': 'Opponent is threatening! Weigh your hand value, wait speed, and Bayesian tile risk — decide whether to Push, Pivot (Mawashi), or Fold (Betaori).',
      'pf.next': 'New Push-Fold spot',
      'pf.btn.push': 'PUSH (Attack)',
      'pf.btn.pivot': 'PIVOT (Mawashi)',
      'pf.btn.fold': 'FOLD (Betaori)',
      'pf.card.hand': 'Your hand',
      'pf.card.threat': 'Opponent threat',
      'pf.card.tile': 'Tile to discard',
      'pf.card.stage': 'Stage',
      'pf.good': 'Exact EV call! {v} wins — Push EV {pev} vs. Fold EV {fev} (tile risk {r}% vs. break-even {be}%).',
      'pf.bad': 'EV favors {v}. Pushing has {pev} EV vs. Folding {fev} EV (tile risk {r}% vs. break-even {be}%).',
      'pf.solved': 'Solved',
      'pf.acc': 'EV Accuracy',
      'blk.sub': 'Early-game Five-Block & Sakigiri drill: trim a bloated 6-block hand to 5 clean blocks (or shed an isolated risky middle tile early) to maximize Tenpai speed.',
      'blk.next': 'New Five-Block hand',
      'blk.info': 'Current structure: {b} blocks ({comp} complete, {pairs} pairs, {taatsu} proto-melds). Tap the best cut:',
      'blk.good': 'Sharp cut! Discarding {t} streamlines your hand to {b2} blocks with {k} live outs ({s}).',
      'blk.close': 'Playable ({t}, {pk} outs), though {best} ({k} outs, {b2} blocks) keeps cleaner 5-block shape.',
      'blk.bad': 'Slows your hand: {t} leaves {pk} outs. Cutting {best} trims cleanly to {b2} blocks with {k} outs ({s}).',
      'blk.solved': 'Solved',
      'blk.acc': 'Accuracy',
      'daily.sub': 'Same 5 hands worldwide every day (100% offline). Pick the highest-efficiency discard on each hand.',
      'daily.hand': 'Hand {i} of 5',
      'daily.streak': 'Daily streak',
      'daily.score': 'Score',
      'daily.ev': 'Avg EV',
      'daily.done': 'Today’s 5-Hand Challenge Complete!',
      'daily.copy': 'Copy Share Text',
      'daily.copied': 'Copied!',
      'daily.png': 'Save Share Card',
      'daily.replay': 'Practice Random Set',
      'daily.opt': 'Optimal! Best discard: {t} ({k} outs).',
      'daily.close': 'Close! You picked {p} ({pk} outs); best was {t} ({k} outs).',
      'daily.miss': 'Slower choice: {p} ({pk} outs). Best was {t} ({k} outs, {s}).',
      'daily.next': 'Next hand',
      'flush.sub': 'Speed-read a 13-tile single-suit ready hand. Tap every tile (1–9) that completes a winning hand.',
      'flush.check': 'Check waits',
      'flush.next': 'New flush hand',
      'flush.solved': 'Solved',
      'flush.acc': 'Perfect',
      'flush.time': 'Last',
      'flush.perfect': 'Perfect! You found all {n} winning tile(s) in {sec}s.',
      'flush.partial': 'Found {hit}/{total} waits ({extra} extra) in {sec}s. Highlighted below:',
      'flush.pick': 'Select all winning tiles from 1–9:',
      'def.sub': 'Read the visible rivers and open melds (zero peeking). Pick the safest discard to avoid dealing in or triggering pao liability.',
      'def.next': 'New defense spot',
      'def.rivers': 'Visible discards & open melds',
      'def.pick': 'Choose the safest discard from your 5 candidates:',
      'def.best': 'Safest play! {t} has the lowest visible danger ({r}).',
      'def.ok': 'Playable, but {best} (danger {br}) was safer than {pick} (danger {pr}).',
      'def.why.genbutsu': 'Already discarded by an opponent (genbutsu safe).',
      'def.why.dead': '{v} copies already visible on the table.',
      'def.why.flushpao': 'Danger: an opponent has exposed melds in this suit (flush / pao threat).',
      'def.why.dragonpao': 'Critical danger: opponent shows 2 dragon pungs (dragon pao risk).',
      'def.why.live': 'Live center tile with few copies visible.',
      'call.sub': 'Under the active regional rules ({region}), should you claim this discard or pass?',
      'call.discarded': 'Opponent discarded:',
      'call.pass': 'Pass',
      'call.pung': 'Pung',
      'call.chow': 'Chow ({tiles})',
      'call.next': 'New claim spot',
      'call.good': 'Strong call! {act} is recommended here.',
      'call.bad': 'Better option: {best}. {why}',
      'call.why.open': 'This region requires an open meld (or rewards open melds) — claiming speeds up a legal win.',
      'call.why.speed': 'Claiming drops shanten from {s1} to {s2} with strong acceptance.',
      'call.why.conceal': 'Passing preserves concealed hand value and flexibility without losing speed.',
      'cmp.h': 'Compare regional rules side by side',
      'cmp.sub': 'Pick any two rule sets from all 23 profiles to inspect exact differences.',
      'cmp.a': 'Rule set A',
      'cmp.b': 'Rule set B',
      'cmp.row.tiles': 'Tiles / Seats',
      'cmp.row.wild': 'Bonus / Wildcards',
      'cmp.row.chow': 'Chows / 7 Pairs',
      'cmp.row.min': 'Minimum / Cap',
      'cmp.row.kong': 'Immediate Kong Pay',
      'cmp.row.special': 'Signature Mechanic',
      'cmp.yes': 'Yes',
      'cmp.no': 'No',
      'cmp.none': 'None',
      'cmp.nocap': 'No cap',
      'cmp.seats': '{n} players'
    },
    'zh-Hans': {
      'tab.eff': '何切牌效',
      'tab.daily': '每日五题',
      'tab.flush': '清一色速算',
      'tab.defense': '防守避炮',
      'tab.call': '吃碰决策',
      'tab.pushfold': '攻守抉择',
      'tab.blocks': '五搭子先切',
      'tab.mistakes': '错题本',
      'mb.sub': '间隔重复错题本：你在牌桌上的高代价失误会自动收录于此。连续答对 2 次即标记“已掌握”。',
      'mb.demo': '暂未收录实战失误——先练习 3 道经典实战陷阱题！在牌桌打牌后，你自己的错牌会自动进入错题本。',
      'mb.due': '待巩固',
      'mb.mastered': '已掌握',
      'mb.clear': '清除已掌握',
      'mb.next': '下一道错题',
      'mb.replay': '回到牌桌重演此局',
      'mb.tag.eff': '牌效 / 五搭子失误',
      'mb.tag.pf': '攻防 EV 失误',
      'mb.tag.dealin': '点炮失误',
      'mb.prompt.eff': '来自 {region}（第 {n} 巡）：此前你打出了 {chosen}。请点选进张更快的最佳舍牌：',
      'mb.prompt.pf': '来自 {region}（第 {n} 巡）：强打 {chosen} 放铳风险约 {p}%（{ev} EV）。请点选最安全的防守牌：',
      'mb.good': '纠正成功！{best} 才是正解（连对 {st}/2 — {status}）。',
      'mb.status.mastered': '已掌握！',
      'mb.status.more': '再答对 1 次即可掌握',
      'mb.bad': '还差一点——你选了 {pick}，更优解是 {best}（{why}）。已重置连对以便再次巩固。',
      'mb.why.eff': '有效进张 {k} 张，高于原舍牌的 {ck} 张',
      'mb.why.pf': '最安全防守张（风险约 {sp}% vs {p}%）',
      'mb.alldone': '当前错题本已全部掌握！继续在牌桌实战或重温经典陷阱题保持手感。',
      'mb.reloadtraps': '练习经典陷阱题',
      'pf.sub': '对手已构成高危威胁！综合己方番值、听口速度与贝叶斯放铳率，决定「强攻」「兜牌」还是「弃胡」。',
      'pf.next': '换一题攻防',
      'pf.btn.push': '果断强攻 (Push)',
      'pf.btn.pivot': '安全兜牌 (Pivot)',
      'pf.btn.fold': '坚决弃胡 (Fold)',
      'pf.card.hand': '己方牌力',
      'pf.card.threat': '对手威胁',
      'pf.card.tile': '待切危险牌',
      'pf.card.stage': '巡目阶段',
      'pf.good': '期望精准！正解为「{v}」—— 进攻 EV {pev} vs 弃胡 EV {fev}（点炮率 {r}% vs 平衡点 {be}%）。',
      'pf.bad': '数学上更优选择为「{v}」。强攻 EV {pev} vs 弃胡 EV {fev}（点炮率 {r}% vs 平衡点 {be}%）。',
      'pf.solved': '已完成',
      'pf.acc': 'EV 命中率',
      'blk.sub': '早巡五搭子与先切训练：识别臃肿的 6 搭手牌或孤立危险中张，果断切牌收敛到最优 5 搭子结构。',
      'blk.next': '换一题五搭子',
      'blk.info': '当前结构：{b} 个搭子（{comp} 组已成副、{pairs} 对、{taatsu} 组半搭）。点选最佳舍牌：',
      'blk.good': '拆搭漂亮！切 {t} 收敛至 {b2} 搭子，保持 {k} 张有效进张（{s}）。',
      'blk.close': '尚可（{t}，{pk} 进张），但切 {best}（{k} 进张，{b2} 搭子）牌型更清爽。',
      'blk.bad': '略慢：切 {t} 仅剩 {pk} 张进张。切 {best} 可清爽收敛至 {b2} 搭子，保留 {k} 张进张（{s}）。',
      'blk.solved': '已完成',
      'blk.acc': '正确率',
      'daily.sub': '全球每日同步五道经典手牌（完全离线）。为每手牌选出牌效最高的舍牌。',
      'daily.hand': '第 {i} / 5 题',
      'daily.streak': '连续打卡',
      'daily.score': '得分',
      'daily.ev': '平均牌效',
      'daily.done': '今日五题挑战已完成！',
      'daily.copy': '复制战绩文案',
      'daily.copied': '已复制！',
      'daily.png': '保存战绩图',
      'daily.replay': '再来一组随机练习',
      'daily.opt': '最佳舍牌！打出 {t}（进张 {k} 张）。',
      'daily.close': '很接近！你选了 {p}（{pk} 张）；最佳为 {t}（{k} 张）。',
      'daily.miss': '稍慢一步：{p}（{pk} 张）。最佳为 {t}（{k} 张，{s}）。',
      'daily.next': '下一题',
      'flush.sub': '清一色听牌速算训练：观察 13 张单花色听牌手牌，点选 1–9 中所有能胡的牌。',
      'flush.check': '核对听口',
      'flush.next': '换一题清一色',
      'flush.solved': '已完成',
      'flush.acc': '全对',
      'flush.time': '用时',
      'flush.perfect': '完全正确！用时 {sec} 秒找出全部 {n} 个听口。',
      'flush.partial': '用时 {sec} 秒命中 {hit}/{total} 个听口（多选 {extra} 个），下方已标出答案：',
      'flush.pick': '点选 1–9 中所有胡牌听口：',
      'def.sub': '仅凭牌河与副露读牌（不看暗牌），从 5 张候选牌中选出最安全的防守舍牌，避开点炮与包牌风险。',
      'def.next': '换一题防守',
      'def.rivers': '桌面牌河与明副露',
      'def.pick': '从这 5 张候选牌中选出最安全的一张：',
      'def.best': '最稳防守！{t} 的可见风险最低（风险值 {r}）。',
      'def.ok': '尚可，但 {best}（风险 {br}）比 {pick}（风险 {pr}）更安全。',
      'def.why.genbutsu': '对手牌河已现同张（现物安全牌）。',
      'def.why.dead': '桌面已可见 {v} 张，成对点炮概率极低。',
      'def.why.flushpao': '高危：有对手明副露集中在该花色（清一色／包牌风险）。',
      'def.why.dragonpao': '极危：对手已碰出两组箭牌（大三元包牌风险）。',
      'def.why.live': '生张中张牌，桌面可见张数少。',
      'call.sub': '在当前地区规则（{region}）下，面对这张舍牌应该吃／碰还是过牌？',
      'call.discarded': '对手打出：',
      'call.pass': '过牌',
      'call.pung': '碰',
      'call.chow': '吃（{tiles}）',
      'call.next': '换一题决策',
      'call.good': '判断精准！此局面推荐选择「{act}」。',
      'call.bad': '更优选择是「{best}」。{why}',
      'call.why.open': '该玩法要求开口或奖励开口，鸣牌可加速达成合法胡牌。',
      'call.why.speed': '鸣牌可将向听从 {s1} 推进至 {s2} 且进张宽广。',
      'call.why.conceal': '过牌可保留门清番值与手牌灵活度，且不拖慢进度。',
      'cmp.h': '地区规则并排对比',
      'cmp.sub': '从 23 种玩法中任选两种，一眼看清牌数、百搭、起胡与结算差异。',
      'cmp.a': '规则 A',
      'cmp.b': '规则 B',
      'cmp.row.tiles': '牌数／人数',
      'cmp.row.wild': '花牌／百搭',
      'cmp.row.chow': '吃牌／七对',
      'cmp.row.min': '起胡／封顶',
      'cmp.row.kong': '杠牌即时结算',
      'cmp.row.special': '核心特色',
      'cmp.yes': '允许',
      'cmp.no': '不允许',
      'cmp.none': '无',
      'cmp.nocap': '不封顶',
      'cmp.seats': '{n} 人局'
    },
    'zh-Hant': {
      'tab.eff': '何切牌效',
      'tab.daily': '每日五題',
      'tab.flush': '清一色速算',
      'tab.defense': '防守避炮',
      'tab.call': '吃碰決策',
      'tab.pushfold': '攻守抉擇',
      'tab.blocks': '五搭子先切',
      'tab.mistakes': '錯題本',
      'mb.sub': '間隔重複錯題本：你在牌桌上的高代價失誤會自動收錄於此。連續答對 2 次即標記「已掌握」。',
      'mb.demo': '暫未收錄實戰失誤——先練習 3 道經典實戰陷阱題！在牌桌打牌後，你自己的錯牌會自動進入錯題本。',
      'mb.due': '待鞏固',
      'mb.mastered': '已掌握',
      'mb.clear': '清除已掌握',
      'mb.next': '下一道錯題',
      'mb.replay': '回到牌桌重演此局',
      'mb.tag.eff': '牌效 / 五搭子失誤',
      'mb.tag.pf': '攻防 EV 失誤',
      'mb.tag.dealin': '點炮失誤',
      'mb.prompt.eff': '來自 {region}（第 {n} 巡）：此前你打出了 {chosen}。請點選進張更快的最佳捨牌：',
      'mb.prompt.pf': '來自 {region}（第 {n} 巡）：強打 {chosen} 放銃風險約 {p}%（{ev} EV）。請點選最安全的防守牌：',
      'mb.good': '糾正成功！{best} 才是正解（連對 {st}/2 — {status}）。',
      'mb.status.mastered': '已掌握！',
      'mb.status.more': '再答對 1 次即可掌握',
      'mb.bad': '還差一點——你選了 {pick}，更優解是 {best}（{why}）。已重置連對以便再次鞏固。',
      'mb.why.eff': '有效進張 {k} 張，高於原捨牌的 {ck} 張',
      'mb.why.pf': '最安全防守張（風險約 {sp}% vs {p}%）',
      'mb.alldone': '目前錯題本已全部掌握！繼續在牌桌實戰或重溫經典陷阱題保持手感。',
      'mb.reloadtraps': '練習經典陷阱題',
      'pf.sub': '對手已構成高危威脅！綜合己方番值、聽口速度與貝葉斯放銃率，決定「強攻」「兜牌」還是「棄胡」。',
      'pf.next': '換一題攻防',
      'pf.btn.push': '果斷強攻 (Push)',
      'pf.btn.pivot': '安全兜牌 (Pivot)',
      'pf.btn.fold': '堅決棄胡 (Fold)',
      'pf.card.hand': '己方牌力',
      'pf.card.threat': '對手威脅',
      'pf.card.tile': '待切危險牌',
      'pf.card.stage': '巡目階段',
      'pf.good': '期望精準！正解為「{v}」—— 進攻 EV {pev} vs 棄胡 EV {fev}（點炮率 {r}% vs 平衡點 {be}%）。',
      'pf.bad': '數學上更優選擇為「{v}」。強攻 EV {pev} vs 棄胡 EV {fev}（點炮率 {r}% vs 平衡點 {be}%）。',
      'pf.solved': '已完成',
      'pf.acc': 'EV 命中率',
      'blk.sub': '早巡五搭子與先切訓練：識別臃腫的 6 搭手牌或孤立危險中張，果斷切牌收斂到最優 5 搭子結構。',
      'blk.next': '換一題五搭子',
      'blk.info': '當前結構：{b} 個搭子（{comp} 組已成副、{pairs} 對、{taatsu} 組半搭）。點選最佳捨牌：',
      'blk.good': '拆搭漂亮！切 {t} 收斂至 {b2} 搭子，保持 {k} 張有效進張（{s}）。',
      'blk.close': '尚可（{t}，{pk} 進張），但切 {best}（{k} 進張，{b2} 搭子）牌型更清爽。',
      'blk.bad': '略慢：切 {t} 僅剩 {pk} 張進張。切 {best} 可清爽收斂至 {b2} 搭子，保留 {k} 張進張（{s}）。',
      'blk.solved': '已完成',
      'blk.acc': '正確率',
      'daily.sub': '全球每日同步五道經典手牌（完全離線）。為每手牌選出牌效最高的捨牌。',
      'daily.hand': '第 {i} / 5 題',
      'daily.streak': '連續打卡',
      'daily.score': '得分',
      'daily.ev': '平均牌效',
      'daily.done': '今日五題挑戰已完成！',
      'daily.copy': '複製戰績文案',
      'daily.copied': '已複製！',
      'daily.png': '儲存戰績圖',
      'daily.replay': '再來一組隨機練習',
      'daily.opt': '最佳捨牌！打出 {t}（進張 {k} 張）。',
      'daily.close': '很接近！你選了 {p}（{pk} 張）；最佳為 {t}（{k} 張）。',
      'daily.miss': '稍慢一步：{p}（{pk} 張）。最佳為 {t}（{k} 張，{s}）。',
      'daily.next': '下一題',
      'flush.sub': '清一色聽牌速算訓練：觀察 13 張單花色聽牌手牌，點選 1–9 中所有能胡的牌。',
      'flush.check': '核對聽口',
      'flush.next': '換一題清一色',
      'flush.solved': '已完成',
      'flush.acc': '全對',
      'flush.time': '用時',
      'flush.perfect': '完全正確！用時 {sec} 秒找出全部 {n} 個聽口。',
      'flush.partial': '用時 {sec} 秒命中 {hit}/{total} 個聽口（多選 {extra} 個），下方已標出答案：',
      'flush.pick': '點選 1–9 中所有胡牌聽口：',
      'def.sub': '僅憑牌河與副露讀牌（不看暗牌），從 5 張候選牌中選出最安全的防守捨牌，避開點炮與包牌風險。',
      'def.next': '換一題防守',
      'def.rivers': '桌面牌河與明副露',
      'def.pick': '從這 5 張候選牌中選出最安全的一張：',
      'def.best': '最穩防守！{t} 的可見風險最低（風險值 {r}）。',
      'def.ok': '尚可，但 {best}（風險 {br}）比 {pick}（風險 {pr}）更安全。',
      'def.why.genbutsu': '對手牌河已現同張（現物安全牌）。',
      'def.why.dead': '桌面已可見 {v} 張，成對點炮機率極低。',
      'def.why.flushpao': '高危：有對手明副露集中在該花色（清一色／包牌風險）。',
      'def.why.dragonpao': '極危：對手已碰出兩組箭牌（大三元包牌風險）。',
      'def.why.live': '生張中張牌，桌面可見張數少。',
      'call.sub': '在目前地區規則（{region}）下，面對這張捨牌應該吃／碰還是過牌？',
      'call.discarded': '對手打出：',
      'call.pass': '過牌',
      'call.pung': '碰',
      'call.chow': '吃（{tiles}）',
      'call.next': '換一題決策',
      'call.good': '判斷精準！此局面推薦選擇「{act}」。',
      'call.bad': '更優選擇是「{best}」。{why}',
      'call.why.open': '該玩法要求開口或獎勵開口，鳴牌可加速達成合法胡牌。',
      'call.why.speed': '鳴牌可將向聽從 {s1} 推進至 {s2} 且進張寬廣。',
      'call.why.conceal': '過牌可保留門清番值與手牌靈活度，且不拖慢進度。',
      'cmp.h': '地區規則並排對比',
      'cmp.sub': '從 23 種玩法中任選兩種，一眼看清牌數、百搭、起胡與結算差異。',
      'cmp.a': '規則 A',
      'cmp.b': '規則 B',
      'cmp.row.tiles': '牌數／人數',
      'cmp.row.wild': '花牌／百搭',
      'cmp.row.chow': '吃牌／七對',
      'cmp.row.min': '起胡／封頂',
      'cmp.row.kong': '槓牌即時結算',
      'cmp.row.special': '核心特色',
      'cmp.yes': '允許',
      'cmp.no': '不允許',
      'cmp.none': '無',
      'cmp.nocap': '不封頂',
      'cmp.seats': '{n} 人局'
    }
  };

  let ctx = null;
  let activeTab = 'eff';

  function lt(key, vars) {
    const lang = (ctx && ctx.getLang()) || 'en';
    let s = (LAB_I18N[lang] && LAB_I18N[lang][key]) || LAB_I18N.en[key] || key;
    if (vars) {
      for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
    }
    return s;
  }

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function dayNumber() {
    const d = new Date();
    const start = new Date(2026, 0, 1);
    return Math.max(1, Math.floor((d - start) / 86400000) + 1);
  }

  // Offline client-side Canvas Share Card PNG generator (zero network, WeChat/iOS/Android friendly)
  function downloadShareCard(opts) {
    try {
      const c = document.createElement('canvas');
      c.width = 760; c.height = 420;
      const g = c.getContext('2d');
      const bg = g.createLinearGradient(0, 0, 760, 420);
      bg.addColorStop(0, '#0f362e'); bg.addColorStop(1, '#071b18');
      g.fillStyle = bg; g.fillRect(0, 0, 760, 420);
      g.strokeStyle = '#e0be68'; g.lineWidth = 4; g.strokeRect(16, 16, 728, 388);
      g.fillStyle = '#e0be68';
      g.font = 'bold 26px Georgia, serif';
      g.fillText(opts.brand || 'MahjongEdge · 雀算', 44, 68);
      g.fillStyle = '#a4c7bd';
      g.font = '600 17px system-ui, sans-serif';
      g.fillText(opts.subtitle || '', 44, 100);
      g.fillStyle = '#f4ecd8';
      g.font = 'bold 42px Georgia, serif';
      g.fillText(opts.headline || '', 44, 174);
      g.fillStyle = '#3bc294';
      g.font = 'bold 26px system-ui, sans-serif';
      g.fillText(opts.metric || '', 44, 224);
      g.fillStyle = '#d6e3dd';
      g.font = '500 20px system-ui, sans-serif';
      const lines = (opts.lines || []).slice(0, 4);
      lines.forEach((ln, idx) => g.fillText(ln, 44, 272 + idx * 30));
      g.fillStyle = '#9db5ad';
      g.font = '500 15px system-ui, sans-serif';
      g.fillText('mjqsk.github.io/mahjongedge · Offline Mahjong Trainer', 44, 386);
      const url = c.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = (opts.filename || 'mahjongedge-card') + '.png';
      document.body.appendChild(a); a.click(); a.remove();
    } catch (_) {}
  }

  // ---------- 1. Daily 5-Hand Challenge ----------
  const DAILY_KEY = 'mahjong-daily-v1';
  const dailyState = { seed: '', hands: [], idx: 0, picks: [], done: false, streak: 0, practiceMode: false };

  function loadDailyMeta() {
    try {
      const raw = JSON.parse(localStorage.getItem(DAILY_KEY) || 'null');
      if (raw && typeof raw === 'object') return raw;
    } catch (_) {}
    return { lastDate: '', streak: 0, results: {} };
  }
  function saveDailyMeta(meta) {
    try { localStorage.setItem(DAILY_KEY, JSON.stringify(meta)); } catch (_) {}
  }
  function buildDailySet(seedStr) {
    const E = window.RegionalMahjong;
    const rng = E.createRng(seedStr);
    const hands = [];
    for (let h = 0; h < 5; h++) {
      let chosen = null;
      for (let attempt = 0; attempt < 25; attempt++) {
        const deck = E.deckFor('hk'); // crisp 136-tile deck
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          const tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
        }
        const c = E.counts(deck.slice(0, 14));
        const seen = Array(34).fill(0);
        const s = E.shantenFor('cn', c, 0, null, null);
        if (s >= 1 && s <= 3) {
          const ranked = E.rankDiscards('cn', c, seen, 0, null, null, null);
          if (ranked.length >= 2 && ranked[0].outs > ranked[ranked.length - 1].outs) {
            chosen = { c, ranked };
            break;
          }
        }
      }
      if (!chosen) {
        const c = E.counts([0, 1, 2, 4, 5, 10, 11, 12, 14, 15, 20, 21, 27, 31]);
        chosen = { c, ranked: E.rankDiscards('cn', c, Array(34).fill(0), 0, null, null, null) };
      }
      hands.push(chosen);
    }
    return hands;
  }

  function initDaily(randomPractice) {
    const dk = todayKey();
    const meta = loadDailyMeta();
    dailyState.practiceMode = !!randomPractice;
    dailyState.seed = randomPractice ? ('PRACTICE-' + window.RegionalMahjong.randomSeed()) : ('DAILY-' + dk);
    dailyState.hands = buildDailySet(dailyState.seed);
    dailyState.streak = meta.streak || 0;
    if (!randomPractice && meta.results && meta.results[dk]) {
      dailyState.picks = meta.results[dk].picks.slice();
      dailyState.idx = 5;
      dailyState.done = true;
    } else {
      dailyState.picks = [];
      dailyState.idx = 0;
      dailyState.done = false;
    }
    renderDaily();
  }

  function renderDaily() {
    const host = document.getElementById('lab-daily-host');
    if (!host || !ctx) return;
    if (!dailyState.hands.length) { initDaily(false); return; }
    const E = window.RegionalMahjong;
    const scorePts = dailyState.picks.reduce((a, x) => a + x.pts, 0);
    const avgEv = dailyState.picks.length ? Math.round(dailyState.picks.reduce((a, x) => a + x.ev, 0) / dailyState.picks.length) : 0;

    let html = '<p class="hand-help">' + lt('daily.sub') + '</p>';
    html += '<div class="drill-head"><div class="drill-badges">';
    html += '<span class="pill">' + lt('daily.hand', { i: Math.min(5, dailyState.idx + 1) }) + '</span>';
    html += '<span class="pill">' + lt('daily.streak') + ' <b>' + dailyState.streak + '</b></span>';
    html += '<span class="pill">' + lt('daily.score') + ' <b>' + scorePts + '/500</b></span>';
    if (dailyState.picks.length) html += '<span class="pill">' + lt('daily.ev') + ' <b>' + avgEv + '%</b></span>';
    html += '</div></div>';

    if (dailyState.done) {
      const icons = dailyState.picks.map((p) => p.grade === 'opt' ? '🟩' : p.grade === 'close' ? '🟨' : '🟥').join('');
      const shareTxt = 'MahjongEdge 雀算 #' + dayNumber() + ' (' + todayKey() + ')\n' + icons + ' ' + scorePts + '/500 · ' + avgEv + '% EV\nhttps://mjqsk.github.io/mahjongedge/';
      html += '<div class="drill-verdict opt">' + lt('daily.done') + ' ' + icons + '</div>';
      html += '<div class="controls-actions" style="margin-top:10px">';
      html += '<button type="button" class="btn sm" id="daily-copy-btn">' + lt('daily.copy') + '</button>';
      html += '<button type="button" class="btn quiet sm" id="daily-png-btn">' + lt('daily.png') + '</button>';
      html += '<button type="button" class="btn quiet sm" id="daily-replay-btn">' + lt('daily.replay') + '</button>';
      html += '</div>';
      host.innerHTML = html;
      const copyBtn = document.getElementById('daily-copy-btn');
      if (copyBtn) copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareTxt).catch(() => {});
        copyBtn.textContent = lt('daily.copied');
        setTimeout(() => { copyBtn.textContent = lt('daily.copy'); }, 1500);
      });
      const pngBtn = document.getElementById('daily-png-btn');
      if (pngBtn) pngBtn.addEventListener('click', () => {
        downloadShareCard({
          subtitle: 'Daily 5-Hand Discard Challenge #' + dayNumber() + ' · ' + todayKey(),
          headline: scorePts + ' / 500',
          metric: 'Avg EV: ' + avgEv + '%  ·  Streak: ' + dailyState.streak,
          lines: [icons, '100% Offline Probability Trainer · 23 Regional Rules'],
          filename: 'mahjongedge-daily-' + todayKey()
        });
      });
      const repBtn = document.getElementById('daily-replay-btn');
      if (repBtn) repBtn.addEventListener('click', () => initDaily(true));
      return;
    }

    const cur = dailyState.hands[dailyState.idx];
    const picked = dailyState.picks[dailyState.idx] || null;
    html += '<div class="hand" id="daily-hand"></div>';
    if (picked) {
      const best = cur.ranked[0];
      const cls = picked.grade === 'opt' ? 'opt' : picked.grade === 'close' ? 'close' : 'slow';
      const msgKey = picked.grade === 'opt' ? 'daily.opt' : picked.grade === 'close' ? 'daily.close' : 'daily.miss';
      html += '<div class="drill-result"><div class="drill-verdict ' + cls + '">' + lt(msgKey, {
        t: ctx.tileName(best.tile), k: best.outs, p: ctx.tileName(picked.tile), pk: picked.outs, s: ctx.shantenText(best.shanten)
      }) + '</div><button type="button" class="btn sm" id="daily-next-btn">' + lt('daily.next') + '</button></div>';
    }
    host.innerHTML = html;

    const handHost = document.getElementById('daily-hand');
    const tiles = E.tilesOf(cur.c);
    tiles.forEach((id) => {
      const e = ctx.tileEl(id);
      if (picked) {
        if (id === cur.ranked[0].tile) e.classList.add('best');
        if (id === picked.tile) e.classList.add('picked');
      } else {
        ctx.wirePlayableTile(e, () => answerDaily(id));
      }
      handHost.appendChild(e);
    });
    const nextBtn = document.getElementById('daily-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', () => {
      dailyState.idx++;
      if (dailyState.idx >= 5) {
        dailyState.done = true;
        if (!dailyState.practiceMode) {
          const meta = loadDailyMeta();
          const dk = todayKey();
          if (meta.lastDate !== dk) {
            meta.streak = (meta.streak || 0) + 1;
            meta.lastDate = dk;
          }
          meta.results = meta.results || {};
          meta.results[dk] = { picks: dailyState.picks.slice() };
          dailyState.streak = meta.streak;
          saveDailyMeta(meta);
        }
      }
      renderDaily();
    });
  }

  function answerDaily(tile) {
    const cur = dailyState.hands[dailyState.idx];
    const best = cur.ranked[0];
    const mine = cur.ranked.find((r) => r.tile === tile) || best;
    const isOpt = mine.shanten === best.shanten && mine.outs >= best.outs;
    const isClose = !isOpt && mine.shanten === best.shanten && best.outs - mine.outs <= 3;
    const ev = best.outs > 0 ? Math.min(100, Math.round((mine.shanten === best.shanten ? mine.outs / best.outs : 0.45) * 100)) : 100;
    dailyState.picks[dailyState.idx] = {
      tile, outs: mine.outs,
      grade: isOpt ? 'opt' : isClose ? 'close' : 'miss',
      pts: isOpt ? 100 : isClose ? 70 : 25,
      ev
    };
    renderDaily();
  }

  // ---------- 2. Flush Wait Speed Trainer ----------
  const flushState = { suit: 0, c13: null, waits: [], selected: new Set(), checked: false, t0: 0, lastSec: null, solved: 0, perfect: 0 };

  function generateFlushHand() {
    const E = window.RegionalMahjong;
    const suit = Math.floor(Math.random() * 3);
    const base = suit * 9;
    let bestHand = null;
    for (let attempt = 0; attempt < 90; attempt++) {
      // Build a complete 14-tile single-suit hand (4 sets + 1 pair), then remove 1 tile to guarantee real tenpai
      const c = Array(34).fill(0);
      let ok = true;
      for (let g = 0; g < 4; g++) {
        if (Math.random() < 0.72) {
          const r = Math.floor(Math.random() * 7);
          if (c[base + r] < 4 && c[base + r + 1] < 4 && c[base + r + 2] < 4) { c[base + r]++; c[base + r + 1]++; c[base + r + 2]++; }
          else { ok = false; break; }
        } else {
          const r = Math.floor(Math.random() * 9);
          if (c[base + r] <= 1) c[base + r] += 3;
          else { ok = false; break; }
        }
      }
      if (!ok) continue;
      const pr = Math.floor(Math.random() * 9);
      if (c[base + pr] > 2) continue;
      c[base + pr] += 2;
      const present = [];
      for (let r = 0; r < 9; r++) if (c[base + r] > 0) present.push(base + r);
      const drop = present[Math.floor(Math.random() * present.length)];
      c[drop]--;
      const waits = [];
      const pl = { ...E.player(), c: c.slice() };
      for (let r = 0; r < 9; r++) {
        const tid = base + r;
        if (c[tid] < 4 && E.shape('hk', pl, tid)) waits.push(tid);
      }
      if (waits.length >= 2 && waits.length <= 6) { bestHand = { suit, c13: c, waits }; break; }
    }
    if (!bestHand) {
      // Classic 9-gates lite / 3-wait fallback
      const c = E.counts([base + 1, base + 1, base + 1, base + 2, base + 3, base + 4, base + 4, base + 4, base + 5, base + 6, base + 6, base + 6, base + 7]);
      const pl = { ...E.player(), c: c.slice() };
      const waits = [];
      for (let r = 0; r < 9; r++) if (c[base + r] < 4 && E.shape('hk', pl, base + r)) waits.push(base + r);
      bestHand = { suit, c13: c, waits };
    }
    flushState.suit = bestHand.suit;
    flushState.c13 = bestHand.c13;
    flushState.waits = bestHand.waits;
    flushState.selected = new Set();
    flushState.checked = false;
    flushState.t0 = Date.now();
    renderFlush();
  }

  function renderFlush() {
    const host = document.getElementById('lab-flush-host');
    if (!host || !ctx) return;
    if (!flushState.c13) { generateFlushHand(); return; }
    const E = window.RegionalMahjong;
    const base = flushState.suit * 9;
    let html = '<p class="hand-help">' + lt('flush.sub') + '</p>';
    html += '<div class="drill-head"><div class="drill-badges">';
    html += '<span class="pill">' + lt('flush.solved') + ' <b>' + flushState.solved + '</b></span>';
    html += '<span class="pill">' + lt('flush.acc') + ' <b>' + (flushState.solved ? Math.round((flushState.perfect / flushState.solved) * 100) + '%' : '–') + '</b></span>';
    if (flushState.lastSec !== null) html += '<span class="pill">' + lt('flush.time') + ' <b>' + flushState.lastSec + 's</b></span>';
    html += '</div><button type="button" class="btn sm quiet" id="flush-next-btn">' + lt('flush.next') + '</button></div>';
    html += '<div class="hand" id="flush-hand"></div>';
    html += '<p class="hand-help" style="margin-top:8px">' + lt('flush.pick') + '</p>';
    html += '<div class="hand" id="flush-choices"></div>';
    if (!flushState.checked) {
      html += '<div class="controls-actions" style="margin-top:8px"><button type="button" class="btn sm" id="flush-check-btn">' + lt('flush.check') + '</button></div>';
    } else {
      const hit = flushState.waits.filter((w) => flushState.selected.has(w)).length;
      const extra = [...flushState.selected].filter((x) => !flushState.waits.includes(x)).length;
      const isPerf = hit === flushState.waits.length && extra === 0;
      html += '<div class="drill-result"><div class="drill-verdict ' + (isPerf ? 'opt' : 'close') + '">' +
        (isPerf ? lt('flush.perfect', { n: flushState.waits.length, sec: flushState.lastSec })
          : lt('flush.partial', { hit, total: flushState.waits.length, extra, sec: flushState.lastSec })) + '</div></div>';
    }
    host.innerHTML = html;

    const handHost = document.getElementById('flush-hand');
    E.tilesOf(flushState.c13).forEach((id) => handHost.appendChild(ctx.tileEl(id)));

    const chHost = document.getElementById('flush-choices');
    for (let r = 0; r < 9; r++) {
      const tid = base + r;
      const e = ctx.tileEl(tid);
      e.setAttribute('role', 'button');
      e.setAttribute('tabindex', '0');
      const isSel = flushState.selected.has(tid);
      const isWait = flushState.waits.includes(tid);
      if (flushState.checked) {
        if (isWait) e.classList.add('best');
        else if (isSel) e.classList.add('danger');
      } else {
        e.setAttribute('aria-pressed', String(isSel));
        e.addEventListener('click', () => {
          if (flushState.selected.has(tid)) flushState.selected.delete(tid);
          else flushState.selected.add(tid);
          renderFlush();
        });
      }
      chHost.appendChild(e);
    }
    const chk = document.getElementById('flush-check-btn');
    if (chk) chk.addEventListener('click', () => {
      flushState.checked = true;
      flushState.lastSec = Math.max(0.5, Math.round((Date.now() - flushState.t0) / 100) / 10);
      flushState.solved++;
      const hit = flushState.waits.filter((w) => flushState.selected.has(w)).length;
      const extra = [...flushState.selected].filter((x) => !flushState.waits.includes(x)).length;
      if (hit === flushState.waits.length && extra === 0) flushState.perfect++;
      renderFlush();
    });
    const nxt = document.getElementById('flush-next-btn');
    if (nxt) nxt.addEventListener('click', generateFlushHand);
  }

  // ---------- 3. Defense & Pao-Reading Drill ----------
  const defState = { scenario: null, picked: null };

  function generateDefenseSpot() {
    const E = window.RegionalMahjong;
    const t = new E.Table('sg', { seed: E.randomSeed() }).start();
    // Play ~18 quick turns so realistic rivers & open melds develop
    for (let step = 0; step < 26 && t.phase !== 'ended'; step++) {
      if (t.phase === 'draw') t.draw();
      else if (t.phase === 'discard') {
        const d = E.chooseSmartDiscard(t, t.turn, 'medium');
        t.discard(d);
      } else if (t.phase === 'claim' || t.phase === 'rob') {
        const from = t.last.from;
        for (let n = 1; n < 4; n++) {
          const i = (from + n) % 4;
          if (!t.active().includes(i)) continue;
          const o = t.claimOptions(i);
          if (o.pung && Math.random() < 0.65) t.respond(i, 'pung');
          else if (o.chows.length && Math.random() < 0.35) t.respond(i, 'chow', 0);
          else t.respond(i, 'pass');
        }
        t.resolveClaims();
      }
    }
    // Inject a clear pao / threat cue if no opponent has >= 2 melds yet so the drill is richly educational
    if (!t.players.slice(1).some((pl) => pl.melds.length >= 2)) {
      const suit = Math.floor(Math.random() * 3);
      t.players[1].melds = [
        { type: 'pung', tiles: [suit * 9 + 1, suit * 9 + 1, suit * 9 + 1], concealed: false, from: 0 },
        { type: 'chow', tiles: [suit * 9 + 3, suit * 9 + 4, suit * 9 + 5], concealed: false, from: 0 }
      ];
      t.players[2].declaredReady = true;
    }
    // Pick 5 distinct candidate tiles (including at least 1 genbutsu/safe and 1 dangerous tile)
    const oppRiverTiles = [...new Set([...t.river[1], ...t.river[2], ...t.river[3]])];
    const pool = [...new Set([...E.tilesOf(t.players[0].c), ...oppRiverTiles.slice(0, 2)])];
    const scored = pool.map((tile) => ({ tile, ...E.estimateDiscardDanger(t, 0, tile) })).sort((a, b) => a.risk - b.risk);
    const picks = [];
    if (scored.length >= 5) {
      picks.push(scored[0], scored[Math.floor(scored.length * 0.25)], scored[Math.floor(scored.length * 0.5)], scored[Math.floor(scored.length * 0.75)], scored[scored.length - 1]);
    } else {
      picks.push(...scored);
    }
    const uniq = [];
    const seenIds = new Set();
    for (const item of picks) if (!seenIds.has(item.tile)) { seenIds.add(item.tile); uniq.push(item); }
    for (const item of scored) if (uniq.length < 5 && !seenIds.has(item.tile)) { seenIds.add(item.tile); uniq.push(item); }
    const displayOrder = uniq.slice().sort((a, b) => a.tile - b.tile);
    const ranked = uniq.slice().sort((a, b) => a.risk - b.risk);
    defState.scenario = { table: t, candidates: displayOrder, ranked };
    defState.picked = null;
    renderDefense();
  }

  function reasonTextForDefense(item, t) {
    if (item.reasons.some((r) => r.kind === 'dragon-pao')) return lt('def.why.dragonpao');
    if (item.reasons.some((r) => r.kind === 'flush-pao')) return lt('def.why.flushpao');
    if (t.river.slice(1).some((r) => r.includes(item.tile))) return lt('def.why.genbutsu');
    if (item.totalVisible >= 2) return lt('def.why.dead', { v: item.totalVisible });
    return lt('def.why.live');
  }

  function renderDefense() {
    const host = document.getElementById('lab-def-host');
    if (!host || !ctx) return;
    if (!defState.scenario) { generateDefenseSpot(); return; }
    const sc = defState.scenario, t = sc.table;
    let html = '<p class="hand-help">' + lt('def.sub') + '</p>';
    html += '<div class="drill-head"><span class="lbl" style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:var(--ivory-mute);font-weight:700">' + lt('def.rivers') + '</span><button type="button" class="btn sm quiet" id="def-next-btn">' + lt('def.next') + '</button></div>';
    html += '<div class="lab-def-grid">';
    [1, 2, 3].forEach((seat) => {
      const pl = t.players[seat];
      html += '<div class="lab-def-seat"><div class="lab-def-head"><b>' + ctx.seatName(seat) + '</b>' +
        (pl.declaredReady ? ' <span class="seat-tag">Ready</span>' : '') + '</div>';
      if (pl.melds.length) {
        html += '<div class="rank-tiles">' + pl.melds.map((m) => m.tiles.map((id) => '<span class="tile">' + ctx.tileSVG(id) + '</span>').join('')).join('<span style="width:6px"></span>') + '</div>';
      }
      html += '<div class="rank-tiles" style="margin-top:4px">' + t.river[seat].slice(-8).map((id) => '<span class="tile">' + ctx.tileSVG(id) + '</span>').join('') + '</div></div>';
    });
    html += '</div>';
    html += '<p class="hand-help" style="margin-top:10px">' + lt('def.pick') + '</p><div class="hand" id="def-candidates"></div>';

    if (defState.picked !== null) {
      const best = sc.ranked[0];
      const mine = sc.ranked.find((x) => x.tile === defState.picked) || best;
      const isBest = mine.risk <= best.risk + 0.4;
      html += '<div class="drill-result"><div class="drill-verdict ' + (isBest ? 'opt' : 'slow') + '">' +
        (isBest ? lt('def.best', { t: ctx.tileName(mine.tile), r: mine.risk })
          : lt('def.ok', { best: ctx.tileName(best.tile), br: best.risk, pick: ctx.tileName(mine.tile), pr: mine.risk })) +
        '</div><div class="rank-list">' + sc.ranked.map((item) =>
          '<div class="rank-row' + (item.tile === best.tile ? ' best-row' : '') + (item.tile === defState.picked ? ' picked' : '') + '">' +
          '<span class="tile" style="width:32px;height:44px">' + ctx.tileSVG(item.tile) + '</span>' +
          '<div class="rank-meta"><b>' + ctx.tileName(item.tile) + '</b> · ' + item.risk + '<div style="color:var(--ivory-dim);font-size:12.5px">' + reasonTextForDefense(item, t) + '</div></div></div>'
        ).join('') + '</div></div>';
    }
    host.innerHTML = html;

    const candHost = document.getElementById('def-candidates');
    sc.candidates.forEach((item) => {
      const e = ctx.tileEl(item.tile);
      if (defState.picked !== null) {
        if (item.tile === sc.ranked[0].tile) e.classList.add('best');
        if (item.tile === defState.picked) e.classList.add('picked');
      } else {
        ctx.wirePlayableTile(e, () => {
          defState.picked = item.tile;
          recordProStat('def', item.risk <= sc.ranked[0].risk + 0.4);
          renderDefense();
        });
      }
      candHost.appendChild(e);
    });
    const nxt = document.getElementById('def-next-btn');
    if (nxt) nxt.addEventListener('click', generateDefenseSpot);
  }

  // ---------- 4. Call-or-Pass Drill ----------
  const callState = { spot: null, answered: null };

  function generateCallSpot() {
    const E = window.RegionalMahjong;
    const vid = (ctx && ctx.getVariant()) || 'hk';
    const prof = E.PROFILES[vid] || E.PROFILES.hk;
    let spot = null;
    for (let attempt = 0; attempt < 60; attempt++) {
      const deck = E.deckFor(vid).filter((x) => x < 34);
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
      }
      const c = E.counts(deck.slice(0, 13));
      const tile = deck[13];
      const p = { ...E.player(), c };
      if (vid === 'sc' || vid === 'xl') p.missing = [0, 1, 2].sort((a, b) => c.slice(a * 9, a * 9 + 9).reduce((x, y) => x + y, 0) - c.slice(b * 9, b * 9 + 9).reduce((x, y) => x + y, 0))[0];
      const canPung = c[tile] >= 2 && !(vid === 'hb' && tile === 31);
      const chows = [];
      if (prof.chow && tile < 27) {
        for (let st = tile - 2; st <= tile; st++) {
          if (st >= 0 && Math.floor(st / 9) === Math.floor(tile / 9) && st % 9 <= 6) {
            const o = [st, st + 1, st + 2]; o.splice(o.indexOf(tile), 1);
            if (o.every((x) => c[x] > 0)) chows.push(o);
          }
        }
      }
      if (!canPung && !chows.length) continue;
      const seen = Array(34).fill(0); seen[tile] = 1;
      const evalRes = E.evaluateCallDecision(vid, p, tile, { pung: canPung, chows }, seen, { seat: 0, round: 0 });
      spot = { vid, p, tile, opts: { pung: canPung, chows }, evalRes };
      break;
    }
    callState.spot = spot;
    callState.answered = null;
    renderCall();
  }

  function renderCall() {
    const host = document.getElementById('lab-call-host');
    if (!host || !ctx) return;
    if (!callState.spot || callState.spot.vid !== ctx.getVariant()) { generateCallSpot(); return; }
    const sp = callState.spot, E = window.RegionalMahjong;
    const labelOf = (act, chIdx) => act === 'pass' ? lt('call.pass') : act === 'pung' ? lt('call.pung') : lt('call.chow', { tiles: sp.opts.chows[chIdx || 0].map(ctx.tileName).join(' + ') });

    let html = '<p class="hand-help">' + lt('call.sub', { region: ctx.t('v.' + sp.vid) }) + '</p>';
    html += '<div class="drill-head"><span class="pill">' + lt('call.discarded') + ' <span class="tile" style="width:24px;height:34px;vertical-align:middle;margin-left:4px">' + ctx.tileSVG(sp.tile) + '</span> <b>' + ctx.tileName(sp.tile) + '</b></span><button type="button" class="btn sm quiet" id="call-next-btn">' + lt('call.next') + '</button></div>';
    html += '<div class="hand" id="call-hand"></div>';
    html += '<div class="controls-actions" id="call-btns" style="margin-top:10px"></div>';

    if (callState.answered) {
      const best = sp.evalRes.best;
      const ok = callState.answered.action === best.action && (best.action !== 'chow' || callState.answered.choice === best.choice);
      const prof = E.PROFILES[sp.vid];
      const why = best.action === 'pass'
        ? lt('call.why.conceal')
        : (prof.openRequired ? lt('call.why.open') : lt('call.why.speed', { s1: sp.evalRes.baseShanten, s2: best.shanten }));
      html += '<div class="drill-result"><div class="drill-verdict ' + (ok ? 'opt' : 'close') + '">' +
        (ok ? lt('call.good', { act: labelOf(best.action, best.choice) }) : lt('call.bad', { best: labelOf(best.action, best.choice), why })) +
        '</div></div>';
    }
    host.innerHTML = html;

    const handHost = document.getElementById('call-hand');
    E.tilesOf(sp.p.c).forEach((id) => handHost.appendChild(ctx.tileEl(id)));

    const btnHost = document.getElementById('call-btns');
    const actions = [{ action: 'pass', choice: 0 }];
    if (sp.opts.pung) actions.push({ action: 'pung', choice: 0 });
    sp.opts.chows.forEach((_, idx) => actions.push({ action: 'chow', choice: idx }));
    actions.forEach((a) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm' + (a.action === 'pass' ? ' quiet' : '');
      b.textContent = labelOf(a.action, a.choice);
      b.disabled = !!callState.answered;
      b.addEventListener('click', () => {
        callState.answered = a;
        recordProStat('call', a.action === callState.evalRes.best.action);
        renderCall();
      });
      btnHost.appendChild(b);
    });
    const nxt = document.getElementById('call-next-btn');
    if (nxt) nxt.addEventListener('click', generateCallSpot);
  }

  // ---------- Persisted Pro-Lab Stats (feeds Academy 5-Axis Skill Radar) ----------
  const PRO_STATS_KEY = 'mahjong-pro-labs-v1';
  let proStats = { defS: 0, defC: 0, callS: 0, callC: 0, pfS: 0, pfC: 0, blkS: 0, blkC: 0 };
  try {
    const raw = JSON.parse(localStorage.getItem(PRO_STATS_KEY) || 'null');
    if (raw && typeof raw === 'object') proStats = Object.assign(proStats, raw);
  } catch (_) {}
  function recordProStat(kind, ok) {
    if (kind === 'def') { proStats.defS++; if (ok) proStats.defC++; }
    else if (kind === 'call') { proStats.callS++; if (ok) proStats.callC++; }
    else if (kind === 'pf') { proStats.pfS++; if (ok) proStats.pfC++; }
    else if (kind === 'blk') { proStats.blkS++; if (ok) proStats.blkC++; }
    try { localStorage.setItem(PRO_STATS_KEY, JSON.stringify(proStats)); } catch (_) {}
    if (window.MahjongAcademy && window.MahjongAcademy.refresh) window.MahjongAcademy.refresh();
  }

  // ---------- 4B. Push-Fold EV Decision Drill ----------
  let pfSpot = null;
  const PF_PRESETS = [
    { val: 800, state: 'good_tenpai', threat: 400, tile: 'suji_28', stage: 'mid', visualTile: 1 },
    { val: 150, state: 'slow_2s', threat: 1200, tile: 'musuji_456', stage: 'late', visualTile: 13 },
    { val: 400, state: 'good_tenpai', threat: 400, tile: 'genbutsu', stage: 'mid', visualTile: 27 },
    { val: 250, state: 'bad_tenpai', threat: 800, tile: 'dora_adj', stage: 'late', visualTile: 22 },
    { val: 600, state: 'good_1s', threat: 400, tile: 'suji_19', stage: 'early', visualTile: 0 },
    { val: 150, state: 'good_1s', threat: 800, tile: 'musuji_456', stage: 'late', visualTile: 4 },
    { val: 1200, state: 'good_tenpai', threat: 800, tile: 'musuji_37', stage: 'mid', visualTile: 11 },
    { val: 250, state: 'slow_2s', threat: 400, tile: 'musuji_37', stage: 'mid', visualTile: 20 },
    { val: 400, state: 'bad_tenpai', threat: 400, tile: 'one_chance', stage: 'mid', visualTile: 7 },
    { val: 800, state: 'good_tenpai', threat: 1200, tile: 'suji_456', stage: 'mid', visualTile: 14 }
  ];

  function generatePfSpot() {
    const idx = Math.floor(Math.random() * PF_PRESETS.length);
    const base = PF_PRESETS[idx];
    const calc = window.MahjongAcademy && window.MahjongAcademy.calcPushFoldEV
      ? window.MahjongAcademy.calcPushFoldEV(base)
      : { pushEV: 0, foldEV: 0, edge: 0, dealProb: 0.1, breakEven: 0.1, verdict: 'pivot' };
    pfSpot = { spec: base, calc, picked: null };
    renderPushFold();
  }

  function renderPushFold() {
    const host = document.getElementById('lab-pf-host');
    if (!host || !ctx) return;
    if (!pfSpot) { generatePfSpot(); return; }
    const l = ctx.getLang();
    const AI = window.MahjongAcademy ? (window.MahjongAcademy.I18N[l] || window.MahjongAcademy.I18N.en) : {};
    const dt = window.MahjongAcademy ? window.MahjongAcademy.DANGER_TIERS.find((x) => x.id === pfSpot.spec.tile) : null;
    const dtName = dt ? (dt[l] || dt.en)[1] : pfSpot.spec.tile;
    const stName = AI['ev.state.' + pfSpot.spec.state] || pfSpot.spec.state;
    const thKey = pfSpot.spec.threat >= 1200 ? 'shooter' : pfSpot.spec.threat >= 800 ? 'big' : pfSpot.spec.threat >= 400 ? 'med' : 'small';
    const thName = AI['ev.threat.' + thKey] || String(pfSpot.spec.threat);
    const sgName = AI['ev.stage.' + pfSpot.spec.stage] || pfSpot.spec.stage;
    const accPct = proStats.pfS ? Math.round((proStats.pfC / proStats.pfS) * 100) + '%' : '—';

    let fbHTML = '';
    if (pfSpot.picked) {
      const ok = pfSpot.picked === pfSpot.calc.verdict;
      const vLabel = lt('pf.btn.' + pfSpot.calc.verdict);
      const vars = {
        v: vLabel,
        pev: (pfSpot.calc.pushEV >= 0 ? '+' : '') + pfSpot.calc.pushEV,
        fev: (pfSpot.calc.foldEV >= 0 ? '+' : '') + pfSpot.calc.foldEV,
        r: (pfSpot.calc.dealProb * 100).toFixed(1),
        be: (pfSpot.calc.breakEven * 100).toFixed(1)
      };
      fbHTML = '<p class="game-msg ' + (ok ? 'win' : 'loss') + '" style="margin-top:10px">' + lt(ok ? 'pf.good' : 'pf.bad', vars) + '</p>';
    }

    host.innerHTML =
      '<div class="drill-head"><p class="hand-help" style="margin:0">' + lt('pf.sub') + '</p>' +
      '<div class="drill-stats"><span>' + lt('pf.solved') + ': <b>' + proStats.pfS + '</b></span><span>' + lt('pf.acc') + ': <b>' + accPct + '</b></span>' +
      '<button type="button" class="btn sm" id="pf-next-btn">' + lt('pf.next') + '</button></div></div>' +
      '<div class="lab-def-grid" style="margin-top:10px">' +
      '<div class="lab-def-box"><b>' + lt('pf.card.hand') + '</b><p style="margin:4px 0 0;font-size:13.5px;color:var(--ivory)">+' + pfSpot.spec.val + ' · ' + stName + '</p></div>' +
      '<div class="lab-def-box"><b>' + lt('pf.card.threat') + '</b><p style="margin:4px 0 0;font-size:13.5px;color:var(--acad-danger, #f07b6e)">' + thName + ' · ' + sgName + '</p></div>' +
      '</div>' +
      '<div class="lab-def-box" style="margin-top:10px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
      '<div><b>' + lt('pf.card.tile') + ':</b> <span style="color:var(--gold)">' + dtName + '</span></div>' +
      '<div id="pf-tile-mount"></div></div>' +
      '<div class="game-controls" style="margin-top:12px" id="pf-btns"></div>' + fbHTML;

    const mount = document.getElementById('pf-tile-mount');
    if (mount) mount.appendChild(ctx.tileEl(pfSpot.spec.visualTile));
    const btnHost = document.getElementById('pf-btns');
    ['push', 'pivot', 'fold'].forEach((v) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm' + (v === 'push' ? '' : ' quiet');
      b.textContent = lt('pf.btn.' + v);
      b.disabled = !!pfSpot.picked;
      b.addEventListener('click', () => {
        pfSpot.picked = v;
        recordProStat('pf', v === pfSpot.calc.verdict);
        renderPushFold();
      });
      btnHost.appendChild(b);
    });
    const nxt = document.getElementById('pf-next-btn');
    if (nxt) nxt.addEventListener('click', generatePfSpot);
  }

  // ---------- 4C. Five-Block & Sakigiri Early-Game Drill ----------
  let blkSpot = null;

  function generateBlockSpot() {
    const E = window.RegionalMahjong;
    const v = ctx.getVariant();
    const prof = E.PROFILES[v] || E.PROFILES.cn;
    const seen = Array(34).fill(0);
    let chosen = null;
    for (let tries = 0; tries < 90; tries++) {
      const deck = [];
      for (const k of prof.tileKinds) for (let n = 0; n < 4; n++) deck.push(k);
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
      }
      const hand = deck.slice(0, 14).sort((a, b) => a - b);
      const c = E.counts(hand);
      const blk = E.countHandBlocks(c, 0);
      const ranked = E.rankDiscards(v, c, seen, 0, null, null, null, null);
      if (ranked.length >= 2 && blk.total >= 6 && ranked[0].shanten >= 1 && ranked[0].shanten <= 2 && (ranked[0].outs - ranked[ranked.length - 1].outs >= 4)) {
        chosen = { hand, c, blk, ranked, picked: null };
        break;
      }
    }
    if (!chosen) {
      // Deterministic clean 6-block fallback hand (always valid across standard suited modes)
      const hand = [0, 1, 3, 4, 7, 8, 10, 11, 12, 15, 16, 20, 20, 25];
      const c = E.counts(hand);
      chosen = { hand, c, blk: E.countHandBlocks(c, 0), ranked: E.rankDiscards('cn', c, seen, 0, null, null, null, null), picked: null };
    }
    blkSpot = chosen;
    renderBlocks();
  }

  function renderBlocks() {
    const host = document.getElementById('lab-blocks-host');
    if (!host || !ctx) return;
    if (!blkSpot) { generateBlockSpot(); return; }
    const E = window.RegionalMahjong;
    const accPct = proStats.blkS ? Math.round((proStats.blkC / proStats.blkS) * 100) + '%' : '—';
    const best = blkSpot.ranked[0];
    const cAfterBest = blkSpot.c.slice(); cAfterBest[best.tile]--;
    const bestBlk = E.countHandBlocks(cAfterBest, 0).total;

    let fbHTML = '';
    if (blkSpot.picked !== null) {
      const pick = blkSpot.ranked.find((r) => r.tile === blkSpot.picked) || best;
      const isOpt = pick.shanten === best.shanten && pick.outs >= best.outs;
      const isClose = !isOpt && pick.shanten === best.shanten && best.outs - pick.outs <= 2;
      const cAfterPick = blkSpot.c.slice(); cAfterPick[pick.tile]--;
      const pickBlk = E.countHandBlocks(cAfterPick, 0).total;
      const msgKey = isOpt ? 'blk.good' : isClose ? 'blk.close' : 'blk.bad';
      fbHTML = '<p class="game-msg ' + (isOpt ? 'win' : isClose ? '' : 'loss') + '" style="margin-top:10px">' +
        lt(msgKey, { t: ctx.tileName(pick.tile), best: ctx.tileName(best.tile), k: best.outs, pk: pick.outs, b2: isOpt ? pickBlk : bestBlk, s: ctx.shantenText(best.shanten) }) + '</p>';
    }

    host.innerHTML =
      '<div class="drill-head"><p class="hand-help" style="margin:0">' + lt('blk.sub') + '</p>' +
      '<div class="drill-stats"><span>' + lt('blk.solved') + ': <b>' + proStats.blkS + '</b></span><span>' + lt('blk.acc') + ': <b>' + accPct + '</b></span>' +
      '<button type="button" class="btn sm" id="blk-next-btn">' + lt('blk.next') + '</button></div></div>' +
      '<p class="hand-help" style="margin:8px 0">' + lt('blk.info', { b: blkSpot.blk.total, comp: blkSpot.blk.complete, pairs: blkSpot.blk.pairs, taatsu: blkSpot.blk.taatsu }) + '</p>' +
      '<div class="hand" id="blk-hand"></div>' + fbHTML;

    const handHost = document.getElementById('blk-hand');
    blkSpot.hand.forEach((tid) => {
      const el = ctx.tileEl(tid);
      if (blkSpot.picked !== null) {
        if (tid === best.tile) el.classList.add('best');
        if (tid === blkSpot.picked && tid !== best.tile) el.classList.add('danger');
      } else {
        ctx.wirePlayableTile(el, () => {
          blkSpot.picked = tid;
          const pick = blkSpot.ranked.find((r) => r.tile === tid);
          const ok = !!(pick && pick.shanten === best.shanten && pick.outs >= best.outs - 2);
          recordProStat('blk', ok);
          renderBlocks();
        });
      }
      handHost.appendChild(el);
    });
    const nxt = document.getElementById('blk-next-btn');
    if (nxt) nxt.addEventListener('click', generateBlockSpot);
  }

  // ---------- 4D. Persistent Mistake Bank (Spaced Repetition) ----------
  const MISTAKE_KEY = 'mahjong-mistakes-v1';
  const CLASSIC_TRAPS = [
    {
      id: 'trap-eff-1', isTrap: true, kind: 'eff', variant: 'cn', turn: 5,
      hand: [0, 1, 3, 4, 7, 8, 10, 11, 12, 15, 16, 20, 20, 25],
      chosen: 15, best: 0, bestOuts: 20, chosenOuts: 12, streak: 0, mastered: false, nextDue: 0
    },
    {
      id: 'trap-pf-1', isTrap: true, kind: 'pf', variant: 'sgs', turn: 14,
      hand: [4, 11, 14, 17, 20, 22, 25, 27, 30, 31, 32, 33, 18, 19],
      chosen: 4, best: 27, dealProb: 0.21, safestProb: 0.0, pfEdge: -195, streak: 0, mastered: false, nextDue: 0
    },
    {
      id: 'trap-eff-2', isTrap: true, kind: 'eff', variant: 'hb', turn: 6,
      hand: [1, 2, 3, 5, 6, 11, 12, 13, 19, 21, 22, 24, 24, 29],
      chosen: 19, best: 29, bestOuts: 18, chosenOuts: 11, streak: 0, mastered: false, nextDue: 0
    }
  ];

  let mistakeBank = [];
  try {
    const raw = JSON.parse(localStorage.getItem(MISTAKE_KEY) || '[]');
    if (Array.isArray(raw)) mistakeBank = raw;
  } catch (_) {}
  let mbIndex = 0;
  let mbPicked = null;
  let mbUsingTraps = false;

  function saveMistakes() {
    try { localStorage.setItem(MISTAKE_KEY, JSON.stringify(mistakeBank.slice(-40))); } catch (_) {}
  }

  function addMistake(entry) {
    if (!entry || !Array.isArray(entry.hand) || entry.hand.length < 13) return;
    const id = entry.id || (entry.kind + '-' + entry.variant + '-' + entry.chosen + '-' + entry.best + '-' + entry.turn);
    const existing = mistakeBank.find((m) => m.id === id);
    if (existing) {
      existing.mastered = false;
      existing.streak = 0;
      existing.nextDue = Date.now();
      if (entry.snap) existing.snap = entry.snap;
    } else {
      const clean = Object.assign({ id, streak: 0, mastered: false, nextDue: Date.now() }, entry);
      mistakeBank.push(clean);
      const withSnaps = mistakeBank.filter((m) => m.snap);
      if (withSnaps.length > 8) {
        for (let i = 0; i < withSnaps.length - 8; i++) delete withSnaps[i].snap;
      }
      if (mistakeBank.length > 40) mistakeBank = mistakeBank.slice(-40);
    }
    saveMistakes();
    updateMistakeBadge();
    if (activeTab === 'mistakes') renderMistakes();
  }

  function activeMistakePool() {
    const userDue = mistakeBank.filter((m) => !m.mastered).sort((a, b) => (a.nextDue || 0) - (b.nextDue || 0));
    if (userDue.length) { mbUsingTraps = false; return userDue; }
    if (mistakeBank.length === 0) {
      mbUsingTraps = true;
      return CLASSIC_TRAPS.filter((m) => !m.mastered);
    }
    mbUsingTraps = false;
    return [];
  }

  function updateMistakeBadge() {
    const btn = document.getElementById('lab-tab-mistakes');
    if (!btn) return;
    const dueCount = mistakeBank.filter((m) => !m.mastered).length;
    btn.textContent = lt('tab.mistakes') + (dueCount > 0 ? ' (' + dueCount + ')' : '');
  }

  function renderMistakes() {
    const host = document.getElementById('lab-mistakes-host');
    if (!host || !ctx) return;
    const pool = activeMistakePool();
    const dueCount = mbUsingTraps ? pool.length : mistakeBank.filter((m) => !m.mastered).length;
    const masteredCount = mbUsingTraps ? CLASSIC_TRAPS.filter((m) => m.mastered).length : mistakeBank.filter((m) => m.mastered).length;

    if (!pool.length) {
      host.innerHTML =
        '<div class="drill-head"><p class="hand-help" style="margin:0">' + lt('mb.sub') + '</p>' +
        '<div class="drill-stats"><span>' + lt('mb.due') + ': <b>0</b></span><span>' + lt('mb.mastered') + ': <b>' + masteredCount + '</b></span></div></div>' +
        '<p class="game-msg win" style="margin-top:12px">' + lt('mb.alldone') + '</p>' +
        '<div class="game-controls" style="margin-top:10px"><button type="button" class="btn sm" id="mb-reload-traps">' + lt('mb.reloadtraps') + '</button></div>';
      const rb = document.getElementById('mb-reload-traps');
      if (rb) rb.addEventListener('click', () => {
        CLASSIC_TRAPS.forEach((tr) => { tr.mastered = false; tr.streak = 0; });
        mistakeBank = mistakeBank.filter((m) => !m.mastered);
        saveMistakes();
        mbIndex = 0; mbPicked = null;
        renderMistakes();
      });
      return;
    }

    const spot = pool[mbIndex % pool.length];
    const regName = ctx.t('v.' + (spot.variant || 'cn'));
    const isPF = spot.kind === 'pf' || spot.kind === 'dealin';
    const promptTxt = isPF
      ? lt('mb.prompt.pf', { region: regName, n: spot.turn || 10, chosen: ctx.tileName(spot.chosen), p: Math.round((spot.dealProb || 0.16) * 100), ev: spot.pfEdge || -120 })
      : lt('mb.prompt.eff', { region: regName, n: spot.turn || 5, chosen: ctx.tileName(spot.chosen) });

    let fbHTML = '';
    if (mbPicked !== null) {
      const ok = mbPicked === spot.best;
      if (ok) {
        const statusTxt = spot.mastered ? lt('mb.status.mastered') : lt('mb.status.more');
        fbHTML = '<p class="game-msg win" style="margin-top:10px">' + lt('mb.good', { best: ctx.tileName(spot.best), st: spot.streak, status: statusTxt }) + '</p>';
      } else {
        const whyTxt = isPF
          ? lt('mb.why.pf', { sp: Math.round((spot.safestProb || 0) * 100), p: Math.round((spot.dealProb || 0.16) * 100) })
          : lt('mb.why.eff', { k: spot.bestOuts || 16, ck: spot.chosenOuts || 8 });
        fbHTML = '<p class="game-msg loss" style="margin-top:10px">' + lt('mb.bad', { pick: ctx.tileName(mbPicked), best: ctx.tileName(spot.best), why: whyTxt }) + '</p>';
      }
    }

    const demoBanner = mbUsingTraps ? '<p class="hand-help" style="color:var(--gold);margin:6px 0 8px">' + lt('mb.demo') + '</p>' : '';
    const replayBtn = spot.snap && ctx.replaySnapshot ? '<button type="button" class="btn quiet sm" id="mb-replay-btn">' + lt('mb.replay') + '</button>' : '';
    const clearBtn = masteredCount > 0 && !mbUsingTraps ? '<button type="button" class="btn quiet sm" id="mb-clear-btn">' + lt('mb.clear') + '</button>' : '';

    host.innerHTML =
      '<div class="drill-head"><p class="hand-help" style="margin:0">' + lt('mb.sub') + '</p>' +
      '<div class="drill-stats"><span>' + lt('mb.due') + ': <b>' + dueCount + '</b></span><span>' + lt('mb.mastered') + ': <b>' + masteredCount + '</b></span>' +
      clearBtn + '<button type="button" class="btn sm" id="mb-next-btn">' + lt('mb.next') + '</button></div></div>' +
      demoBanner +
      '<div class="lab-def-box" style="margin-top:8px"><span class="tag ' + (isPF ? 'cost' : 'eff') + '" style="margin-right:8px">' + lt('mb.tag.' + (spot.kind || 'eff')) + '</span>' +
      '<span style="font-size:13.5px;color:var(--ivory)">' + promptTxt + '</span></div>' +
      '<div class="hand" id="mb-hand" style="margin-top:10px"></div>' + fbHTML +
      (replayBtn ? '<div class="game-controls" style="margin-top:10px">' + replayBtn + '</div>' : '');

    const handHost = document.getElementById('mb-hand');
    spot.hand.forEach((tid) => {
      const el = ctx.tileEl(tid);
      if (mbPicked !== null) {
        if (tid === spot.best) el.classList.add('best');
        if (tid === mbPicked && tid !== spot.best) el.classList.add('danger');
      } else {
        if (tid === spot.chosen) el.classList.add('danger');
        ctx.wirePlayableTile(el, () => {
          mbPicked = tid;
          if (tid === spot.best) {
            spot.streak = (spot.streak || 0) + 1;
            if (spot.streak >= 2) spot.mastered = true;
            else spot.nextDue = Date.now() + 60000;
          } else {
            spot.streak = 0;
            spot.nextDue = Date.now();
          }
          if (!spot.isTrap) saveMistakes();
          updateMistakeBadge();
          renderMistakes();
        });
      }
      handHost.appendChild(el);
    });

    const nb = document.getElementById('mb-next-btn');
    if (nb) nb.addEventListener('click', () => { mbIndex++; mbPicked = null; renderMistakes(); });
    const cb = document.getElementById('mb-clear-btn');
    if (cb) cb.addEventListener('click', () => { mistakeBank = mistakeBank.filter((m) => !m.mastered); saveMistakes(); mbIndex = 0; mbPicked = null; updateMistakeBadge(); renderMistakes(); });
    const rpb = document.getElementById('mb-replay-btn');
    if (rpb) rpb.addEventListener('click', () => { if (ctx.replaySnapshot) ctx.replaySnapshot(spot.snap, spot.turn || 1); });
  }

  function getLabStats() {
    let flushS = 0, flushP = 0;
    try {
      const f = JSON.parse(localStorage.getItem('mahjong-flush-v1') || 'null');
      if (f) { flushS = f.solved || 0; flushP = f.perfect || 0; }
    } catch (_) {}
    let dailyS = 0, dailyOpt = 0;
    try {
      const d = JSON.parse(localStorage.getItem('mahjong-daily-v1') || 'null');
      if (d && Array.isArray(d.answers)) {
        dailyS = d.answers.length;
        dailyOpt = d.answers.filter((a) => a && a.score >= 85).length;
      }
    } catch (_) {}
    return {
      defS: proStats.defS, defC: proStats.defC,
      callS: proStats.callS, callC: proStats.callC,
      pfS: proStats.pfS, pfC: proStats.pfC,
      blkS: proStats.blkS, blkC: proStats.blkC,
      flushS, flushP, dailyS, dailyOpt
    };
  }

  // ---------- 5. Side-by-Side Regional Rule Comparator ----------
  let cmpA = 'hb', cmpB = 'sg';

  function describeWild(id, p) {
    const parts = [];
    if (p.bonus) parts.push(p.bonus + ' bonus');
    if (p.wildcard) parts.push('Laizi/Wild');
    if (p.fixedWild === 31) parts.push('Red Dragon Wild');
    if (p.fixedWild === 33) parts.push('Fei (White Dragon)');
    if (p.pizi) parts.push('Pizi');
    if (p.dora) parts.push('Dora');
    if (p.treasure) parts.push('Treasure');
    return parts.length ? parts.join(' · ') : lt('cmp.none');
  }

  function renderComparator() {
    const host = document.getElementById('rules-compare-host');
    if (!host || !ctx) return;
    const E = window.RegionalMahjong;
    const ids = ctx.ALL_VARIANTS;
    const optsHTML = (sel) => ids.map((id) => '<option value="' + id + '"' + (id === sel ? ' selected' : '') + '>' + ctx.t('v.' + id) + '</option>').join('');
    const pA = E.PROFILES[cmpA], pB = E.PROFILES[cmpB];
    const rA = ctx.getRuleText(cmpA), rB = ctx.getRuleText(cmpB);
    const rows = [
      [lt('cmp.row.tiles'), pA.tiles + ' / ' + lt('cmp.seats', { n: pA.seats }), pB.tiles + ' / ' + lt('cmp.seats', { n: pB.seats })],
      [lt('cmp.row.wild'), describeWild(cmpA, pA), describeWild(cmpB, pB)],
      [lt('cmp.row.chow'), (pA.chow ? lt('cmp.yes') : lt('cmp.no')) + ' / ' + (pA.pairs ? lt('cmp.yes') : lt('cmp.no')), (pB.chow ? lt('cmp.yes') : lt('cmp.no')) + ' / ' + (pB.pairs ? lt('cmp.yes') : lt('cmp.no'))],
      [lt('cmp.row.min'), pA.min + ' ' + ctx.t('tb.unit.' + cmpA) + ' / ' + (pA.cap !== null ? pA.cap : lt('cmp.nocap')), pB.min + ' ' + ctx.t('tb.unit.' + cmpB) + ' / ' + (pB.cap !== null ? pB.cap : lt('cmp.nocap'))],
      [lt('cmp.row.kong'), pA.immediateKongPay ? lt('cmp.yes') : lt('cmp.no'), pB.immediateKongPay ? lt('cmp.yes') : lt('cmp.no')],
      [lt('cmp.row.special'), rA.note, rB.note]
    ];
    host.innerHTML =
      '<div class="lab-card" style="margin-top:16px">' +
      '<div class="drill-head"><div><h3 style="margin:0;font-family:var(--serif);font-size:18px;color:var(--gold)">' + lt('cmp.h') + '</h3><p class="hand-help" style="margin:3px 0 0">' + lt('cmp.sub') + '</p></div></div>' +
      '<div class="controls" style="margin-top:8px;margin-bottom:10px">' +
      '<label><span>' + lt('cmp.a') + '</span><select id="cmp-sel-a">' + optsHTML(cmpA) + '</select></label>' +
      '<label><span>' + lt('cmp.b') + '</span><select id="cmp-sel-b">' + optsHTML(cmpB) + '</select></label>' +
      '</div>' +
      '<div class="table-wrap"><table class="cmp-table"><thead><tr><th></th><th>' + ctx.t('v.' + cmpA) + '</th><th>' + ctx.t('v.' + cmpB) + '</th></tr></thead><tbody>' +
      rows.map(([k, a, b]) => '<tr' + (a !== b ? ' class="cmp-diff"' : '') + '><td><b>' + k + '</b></td><td>' + a + '</td><td>' + b + '</td></tr>').join('') +
      '</tbody></table></div></div>';

    document.getElementById('cmp-sel-a').addEventListener('change', (ev) => { cmpA = ev.target.value; renderComparator(); });
    document.getElementById('cmp-sel-b').addEventListener('change', (ev) => { cmpB = ev.target.value; renderComparator(); });
  }

  // ---------- Drill Tabs Wiring ----------
  function setTab(tab) {
    activeTab = tab;
    const tabs = ['eff', 'daily', 'flush', 'defense', 'call', 'pushfold', 'blocks', 'mistakes'];
    tabs.forEach((id) => {
      const btn = document.getElementById('lab-tab-' + id);
      const panel = document.getElementById('lab-panel-' + id);
      if (btn) btn.setAttribute('aria-selected', String(id === tab));
      if (panel) panel.hidden = id !== tab;
    });
    if (tab === 'daily') renderDaily();
    else if (tab === 'flush') renderFlush();
    else if (tab === 'defense') renderDefense();
    else if (tab === 'call') renderCall();
    else if (tab === 'pushfold') renderPushFold();
    else if (tab === 'blocks') renderBlocks();
    else if (tab === 'mistakes') renderMistakes();
  }

  function refreshAll() {
    const tabs = ['eff', 'daily', 'flush', 'defense', 'call', 'pushfold', 'blocks', 'mistakes'];
    tabs.forEach((id) => {
      const btn = document.getElementById('lab-tab-' + id);
      if (btn) btn.textContent = lt('tab.' + id);
    });
    updateMistakeBadge();
    if (activeTab === 'daily') renderDaily();
    else if (activeTab === 'flush') renderFlush();
    else if (activeTab === 'defense') renderDefense();
    else if (activeTab === 'call') renderCall();
    else if (activeTab === 'pushfold') renderPushFold();
    else if (activeTab === 'blocks') renderBlocks();
    else if (activeTab === 'mistakes') renderMistakes();
    renderComparator();
  }

  function init(bridge) {
    ctx = bridge;
    const tabs = ['eff', 'daily', 'flush', 'defense', 'call', 'pushfold', 'blocks', 'mistakes'];
    tabs.forEach((id) => {
      const btn = document.getElementById('lab-tab-' + id);
      if (btn) btn.addEventListener('click', () => setTab(id));
    });
    refreshAll();
  }

  function resetAll() {
    proStats = { defS: 0, defC: 0, callS: 0, callC: 0, pfS: 0, pfC: 0, blkS: 0, blkC: 0 };
    mistakeBank = [];
    CLASSIC_TRAPS.forEach((tr) => { tr.mastered = false; tr.streak = 0; });
    mbIndex = 0; mbPicked = null;
    updateMistakeBadge();
    refreshAll();
  }

  window.MahjongLabs = { init, refreshAll, resetAll, setTab, downloadShareCard, getLabStats, addMistake, LAB_I18N };
})();
