/* @masaue/jan-js-lib 2.0.0; Copyright 2021 masaue; Apache-2.0. See jan-js-lib-LICENSE.txt. */
(function(){const modules={
"index.js":function(module,exports,require){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WIND = exports.Mentsu = exports.MCR_YAKU = exports.McrUtil = exports.McrComplete = exports.JanUtil = exports.JANPAI_ID = exports.Janpai = exports.Hand = exports.COMPLETE_TYPE = exports.CompleteInfo = exports.CALL_TYPE = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const call_type_1 = require("jan/call-type.js");
Object.defineProperty(exports, "CALL_TYPE", { enumerable: true, get: function () { return call_type_1.CALL_TYPE; } });
const complete_info_1 = require("jan/complete-info.js");
Object.defineProperty(exports, "CompleteInfo", { enumerable: true, get: function () { return complete_info_1.CompleteInfo; } });
const complete_type_1 = require("jan/complete-type.js");
Object.defineProperty(exports, "COMPLETE_TYPE", { enumerable: true, get: function () { return complete_type_1.COMPLETE_TYPE; } });
const hand_1 = require("jan/hand.js");
Object.defineProperty(exports, "Hand", { enumerable: true, get: function () { return hand_1.Hand; } });
const janpai_1 = require("jan/janpai.js");
Object.defineProperty(exports, "Janpai", { enumerable: true, get: function () { return janpai_1.Janpai; } });
const janpai_id_1 = require("jan/janpai-id.js");
Object.defineProperty(exports, "JANPAI_ID", { enumerable: true, get: function () { return janpai_id_1.JANPAI_ID; } });
const JanUtil = __importStar(require("jan/jan-util.js"));
exports.JanUtil = JanUtil;
const mcr_complete_1 = require("jan/mcr-complete.js");
Object.defineProperty(exports, "McrComplete", { enumerable: true, get: function () { return mcr_complete_1.McrComplete; } });
const mcr_util_1 = __importDefault(require("jan/mcr-util.js"));
exports.McrUtil = mcr_util_1.default;
const mcr_yaku_1 = require("jan/mcr-yaku.js");
Object.defineProperty(exports, "MCR_YAKU", { enumerable: true, get: function () { return mcr_yaku_1.MCR_YAKU; } });
const mentsu_1 = require("jan/mentsu.js");
Object.defineProperty(exports, "Mentsu", { enumerable: true, get: function () { return mentsu_1.Mentsu; } });
const wind_1 = require("jan/wind.js");
Object.defineProperty(exports, "WIND", { enumerable: true, get: function () { return wind_1.WIND; } });
//# sourceMappingURL=index.js.map
},
"jan/call-type.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CALL_TYPE = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
exports.CALL_TYPE = {
    RON: 'RON',
    CHI: 'CHI',
    PON: 'PON',
    KAN_LIGHT: 'KAN_LIGHT',
    KAN_ADD: 'KAN_ADD',
    KAN_DARK: 'KAN_DARK',
};
//# sourceMappingURL=call-type.js.map
},
"jan/complete-info.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompleteInfo = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const complete_type_1 = require("jan/complete-type.js");
const wind_1 = require("jan/wind.js");
class CompleteInfo {
    constructor(_janpai, _last = false, _prevalent = wind_1.WIND.TON, _seat = wind_1.WIND.TON, _type = complete_type_1.COMPLETE_TYPE.DISCARD) {
        this._janpai = _janpai;
        this._last = _last;
        this._prevalent = _prevalent;
        this._seat = _seat;
        this._type = _type;
    }
    get janpai() {
        return this._janpai;
    }
    get last() {
        return this._last;
    }
    get prevalent() {
        return this._prevalent;
    }
    get seat() {
        return this._seat;
    }
    get type() {
        return this._type;
    }
}
exports.CompleteInfo = CompleteInfo;
//# sourceMappingURL=complete-info.js.map
},
"jan/complete-type.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.COMPLETE_TYPE = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
exports.COMPLETE_TYPE = {
    FINAL_DRAW_AND_WIN_ON_KONG: { tsumo: true, name: '妙手回春、槓上開花' },
    FINAL_DRAW: { tsumo: true, name: '妙手回春' },
    FINAL_DISCARD: { tsumo: false, name: '海底撈月' },
    WIN_ON_KONG: { tsumo: true, name: '槓上開花' },
    ROBBING_A_KONG: { tsumo: false, name: '搶槓' },
    DRAW: { tsumo: true, name: 'ツモ' },
    DISCARD: { tsumo: false, name: 'ロン' },
};
//# sourceMappingURL=complete-type.js.map
},
"jan/wind.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WIND = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
exports.WIND = {
    TON: '東',
    NAN: '南',
    SHA: '西',
    PEI: '北',
};
//# sourceMappingURL=wind.js.map
},
"jan/hand.js":function(module,exports,require){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Hand = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const call_type_1 = require("jan/call-type.js");
const hand_util_1 = require("jan/hand-util.js");
const JanUtil = __importStar(require("jan/jan-util.js"));
const mentsu_util_1 = require("jan/mentsu-util.js");
class Hand {
    constructor(_janpaiList) {
        this._janpaiList = _janpaiList;
        this._fixedList = [];
        this._waitTable = {
            [call_type_1.CALL_TYPE.RON]: [],
            [call_type_1.CALL_TYPE.CHI]: [],
            [call_type_1.CALL_TYPE.PON]: [],
            [call_type_1.CALL_TYPE.KAN_LIGHT]: [],
        };
    }
    allCount(janpai) {
        return JanUtil.count(this.allJanpaiList, janpai);
    }
    calledCount(janpai) {
        return JanUtil.count(this.calledJanpaiList, janpai);
    }
    count(janpai) {
        return JanUtil.count(this._janpaiList, janpai);
    }
    discard(janpai) {
        return JanUtil.discard(this._janpaiList, janpai);
    }
    fix(fixed) {
        this._fixedList.push(fixed);
    }
    includes(janpai) {
        return JanUtil.hasJanpai(this._janpaiList, janpai);
    }
    kongableList(tsumo) {
        return JanUtil.getAllJanpai().filter((j) => {
            return this._kongable(tsumo, j);
        });
    }
    pop() {
        return this._janpaiList.pop();
    }
    push(janpai) {
        this._janpaiList.push(janpai);
    }
    remove(janpai, count = 1) {
        JanUtil.remove(this._janpaiList, janpai, count);
    }
    toObject() {
        return {
            fixedObjectList: JanUtil.objectedList(this._fixedList),
            janpaiObjectList: JanUtil.objectedList(this._janpaiList),
            waitObjectTable: {
                [call_type_1.CALL_TYPE.RON]: JanUtil.objectedList(this._waitTable[call_type_1.CALL_TYPE.RON]),
                [call_type_1.CALL_TYPE.CHI]: JanUtil.objectedList(this._waitTable[call_type_1.CALL_TYPE.CHI]),
                [call_type_1.CALL_TYPE.PON]: JanUtil.objectedList(this._waitTable[call_type_1.CALL_TYPE.PON]),
                [call_type_1.CALL_TYPE.KAN_LIGHT]: JanUtil.objectedList(this._waitTable[call_type_1.CALL_TYPE.KAN_LIGHT]),
            },
        };
    }
    updateWaitTable() {
        this._waitTable[call_type_1.CALL_TYPE.RON] = this.completableList;
        this._waitTable[call_type_1.CALL_TYPE.CHI] = this._chowableList();
        this._waitTable[call_type_1.CALL_TYPE.PON] = this._pungableList();
        this._waitTable[call_type_1.CALL_TYPE.KAN_LIGHT] = this._lightKongableList();
    }
    get allJanpaiList() {
        const janpaiList = [...this._janpaiList];
        janpaiList.push(...(0, mentsu_util_1.toJanpaiList)(this._fixedList));
        JanUtil.sortJanpaiList(janpaiList);
        return janpaiList;
    }
    get callCount() {
        return this.calledList.length;
    }
    get calledJanpaiList() {
        const janpaiList = [];
        janpaiList.push(...(0, mentsu_util_1.toJanpaiList)(this.calledList));
        JanUtil.sortJanpaiList(janpaiList);
        return janpaiList;
    }
    get completableList() {
        return JanUtil.getAllJanpai().filter((j) => {
            return this.allCount(j) < 4 && (0, hand_util_1.completable)(this, j);
        });
    }
    get calledList() {
        return this._fixedList.filter((f) => { return !f.dark; });
    }
    get fixedList() {
        return this._fixedList;
    }
    get janpaiList() {
        return this._janpaiList;
    }
    get waitTable() {
        return this._waitTable;
    }
    _chowableList() {
        return JanUtil.getAllJanpai().filter((j) => {
            return JanUtil.chowable(this, j);
        });
    }
    _kongable(tsumo, janpai) {
        // 暗槓判定
        switch (this.count(janpai)) {
            case 3:
                return janpai.equals(tsumo);
            case 4:
                return true;
            default:
                break;
        }
        // 加槓判定
        return this._fixedList.some((f) => {
            if (f.isKongableTo(janpai)) {
                if (janpai.equals(tsumo)) {
                    return true;
                }
                if (this.includes(janpai)) {
                    return true;
                }
            }
            return false;
        });
    }
    _lightKongableList() {
        return JanUtil.getAllJanpai().filter((j) => {
            return this.count(j) === 3;
        });
    }
    _pungableList() {
        return JanUtil.getAllJanpai().filter((j) => {
            return this.count(j) >= 2;
        });
    }
}
exports.Hand = Hand;
//# sourceMappingURL=hand.js.map
},
"jan/hand-util.js":function(module,exports,require){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.janpaiListWith = exports.completePatternList = exports.completable = exports.allJanpaiListWith = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const complete_info_1 = require("jan/complete-info.js");
const complete_pattern_1 = require("jan/complete-pattern.js");
const janpai_1 = require("jan/janpai.js");
const janpai_id_1 = require("jan/janpai-id.js");
const jan_util_1 = require("jan/jan-util.js");
const knitted_straight_1 = require("jan/knitted-straight.js");
const mentsu_1 = require("jan/mentsu.js");
const YakuUtil = __importStar(require("jan/yaku-util.js"));
function allJanpaiListWith(hand, janpai) {
    return (0, jan_util_1.janpaiListWith)(hand.allJanpaiList, janpai);
}
exports.allJanpaiListWith = allJanpaiListWith;
function completable(hand, janpai) {
    const janpaiList = janpaiListWith(hand, janpai);
    const excludeHeadMap = _excludeHeadMap(janpaiList);
    if (excludeHeadMap.size === 0) {
        return YakuUtil.honorsAndKnittedTiles(janpaiList);
    }
    const completable = [...excludeHeadMap].some(([k, v]) => {
        if (v.length === 0) {
            // 裸単騎状態で和了
            return true;
        }
        const pungList = _pungList([...v]);
        // JANPAI_IDは何でも問題ない
        const completeInfo = new complete_info_1.CompleteInfo(new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_01));
        return [...Array(2 ** pungList.length).keys()].some((number) => {
            return _completePattern(v, k, pungList, number, completeInfo, hand);
        });
    });
    if (completable) {
        return true;
    }
    if (YakuUtil.sevenPairs(janpaiList)) {
        return true;
    }
    return YakuUtil.thirteenOrphans(janpaiList);
}
exports.completable = completable;
// completable()でtrueだったhand, completeInfo.janpaiのみ保証する
function completePatternList(hand, completeInfo) {
    const completePatternList = [];
    const janpaiList = janpaiListWith(hand, completeInfo.janpai);
    const excludeHeadMap = _excludeHeadMap(janpaiList);
    excludeHeadMap.forEach((v, k) => {
        const pungList = _pungList([...v]);
        [...Array(2 ** pungList.length).keys()].forEach((number) => {
            const completePattern = _completePattern(v, k, pungList, number, completeInfo, hand);
            if (completePattern) {
                completePatternList.push(completePattern);
            }
        });
    });
    return completePatternList;
}
exports.completePatternList = completePatternList;
function janpaiListWith(hand, janpai) {
    return (0, jan_util_1.janpaiListWith)(hand.janpaiList, janpai);
}
exports.janpaiListWith = janpaiListWith;
function _chowable(head, middle, tail) {
    if (head.ji || middle.ji || tail.ji) {
        return false;
    }
    return middle.equals(head.next) && tail.equals(middle.next);
}
function _chowList(janpaiList) {
    const chowList = [];
    let found;
    do {
        const uniqueJanpaiList = (0, jan_util_1.uniqueList)(janpaiList);
        found = uniqueJanpaiList.slice(0, -2).some((head, index) => {
            const middle = uniqueJanpaiList[index + 1];
            const tail = uniqueJanpaiList[index + 2];
            if (_chowable(head, middle, tail)) {
                [head, middle, tail].forEach((j) => {
                    (0, jan_util_1.remove)(janpaiList, j);
                });
                chowList.push(mentsu_1.Mentsu.createChowMentsu(head, true));
                return true;
            }
            return false;
        });
    } while (found && janpaiList.length !== 0);
    return chowList;
}
function _completePattern(janpaiList, head, pungList, number, completeInfo, hand) {
    const use = number.toString(2).padStart(pungList.length, "0");
    const useList = use.split('').map((n) => { return parseInt(n); });
    const removeList = pungList.filter((p, i) => { return useList[i]; });
    const copyList = [...janpaiList];
    const pungMentsuList = _PungMentsuList(copyList, removeList, completeInfo);
    pungMentsuList.push(...hand.fixedList);
    const mentsuList = _mentsuList(copyList, pungMentsuList);
    if (mentsuList.length !== 0) {
        return new complete_pattern_1.CompletePattern(mentsuList, head);
    }
    return undefined;
}
function _createLightPungMentsu(janpaiList, janpai, completeInfo) {
    return (0, jan_util_1.count)(janpaiList, janpai) === 3 &&
        completeInfo.janpai.equals(janpai) && !completeInfo.type.tsumo;
}
function _excludeHeadMap(janpaiList) {
    const excludeHeadMap = new Map();
    (0, jan_util_1.uniqueList)(janpaiList).forEach((j) => {
        if ((0, jan_util_1.count)(janpaiList, j) >= 2) {
            const excludeHeadList = [...janpaiList];
            (0, jan_util_1.remove)(excludeHeadList, j, 2);
            excludeHeadMap.set(j, excludeHeadList);
        }
    });
    return excludeHeadMap;
}
function _knittedChowList(janpaiList, knittedType) {
    const chowList = [];
    knittedType.split('').forEach((k, i) => {
        const numberChar = `${i + 1}`;
        const suitChar = `${k.toLowerCase()}`;
        chowList.push(mentsu_1.Mentsu.createKnittedChowMentsu(new janpai_1.Janpai(`${numberChar}${suitChar}`)));
    });
    _removeKnittedStraight(janpaiList, knittedType);
    return chowList;
}
function _pungList(janpaiList) {
    return (0, jan_util_1.uniqueList)(janpaiList).filter((j) => {
        if ((0, jan_util_1.count)(janpaiList, j) >= 3) {
            (0, jan_util_1.remove)(janpaiList, j, 3);
            return true;
        }
        return false;
    });
}
function _PungMentsuList(janpaiList, pungList, completeInfo) {
    return pungList.map((p) => {
        const light = _createLightPungMentsu(janpaiList, p, completeInfo);
        // pungListを必ず削除できることは_pungList()で検証済み
        (0, jan_util_1.remove)(janpaiList, p, 3);
        return mentsu_1.Mentsu.createPungMentsu(p, !light);
    });
}
function _removeKnittedStraight(janpaiList, knittedType) {
    knitted_straight_1.KNITTED_STRAIGHT[knittedType].forEach((j) => {
        (0, jan_util_1.remove)(janpaiList, j);
    });
}
function _mentsuList(janpaiList, fixedList) {
    const copyList1 = [...janpaiList];
    const chowList1 = _chowList(copyList1);
    if (copyList1.length === 0) {
        chowList1.push(...fixedList);
        return chowList1;
    }
    const copyList2 = [...janpaiList];
    const knittedType = YakuUtil.knittedStraight(copyList2);
    if (!knittedType) {
        return [];
    }
    const chowList2 = _knittedChowList(copyList2, knittedType);
    chowList2.push(..._chowList(copyList2));
    if (copyList2.length === 0) {
        chowList2.push(...fixedList);
        return chowList2;
    }
    return [];
}
//# sourceMappingURL=hand-util.js.map
},
"jan/complete-pattern.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompletePattern = void 0;
class CompletePattern {
    constructor(_mentsuList, _head) {
        this._mentsuList = _mentsuList;
        this._head = _head;
    }
    get chowList() {
        return this._mentsuList.filter((m) => {
            return m.chow;
        });
    }
    get concealedPungCount() {
        return this.pungList.filter((p) => { return p.dark; }).length;
    }
    get darkKongCount() {
        return this.kongList.filter((k) => { return k.dark; }).length;
    }
    get dragonCount() {
        return this.pungList.filter((p) => { return p.head.dragon; }).length;
    }
    get head() {
        return this._head;
    }
    get hasJi() {
        return this._mentsuList.some((m) => { return m.hasJi; }) ||
            this._head.ji;
    }
    get jiAll() {
        return this._mentsuList.every((m) => { return m.hasJi; }) &&
            this._head.ji;
    }
    get knittedChowList() {
        return this._mentsuList.filter((m) => {
            return m.knittedChow;
        });
    }
    get kongCount() {
        return this.kongList.length;
    }
    get kongList() {
        return this._mentsuList.filter((m) => {
            return m.kong;
        });
    }
    get mentsuList() {
        return this._mentsuList;
    }
    get pungList() {
        return this._mentsuList.filter((m) => {
            return m.pung || m.kong;
        });
    }
    get windCount() {
        return this.pungList.filter((p) => { return p.head.wind; }).length;
    }
    get yaoAll() {
        return this._mentsuList.every((m) => { return m.hasYao; }) &&
            this._head.yao;
    }
}
exports.CompletePattern = CompletePattern;
//# sourceMappingURL=complete-pattern.js.map
},
"jan/janpai.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Janpai = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const janpai_id_1 = require("jan/janpai-id.js");
const suit_1 = require("jan/suit.js");
class Janpai {
    constructor(_id, _red = false) {
        this._id = _id;
        this._red = _red;
    }
    clone() {
        return new Janpai(this._id, this._red);
    }
    equals(target) {
        return this._id === target._id;
    }
    toObject() {
        return { id: this._id, red: this._red };
    }
    toString() {
        return `[${this._id}]`;
    }
    get dragon() {
        switch (this._id) {
            case janpai_id_1.JANPAI_ID.BAI:
            case janpai_id_1.JANPAI_ID.FA:
            case janpai_id_1.JANPAI_ID.CHUN:
                return true;
            default:
                return false;
        }
    }
    get even() {
        return /^[2|4|6|8]./.test(this._id);
    }
    get five() {
        return /^5./.test(this._id);
    }
    get id() {
        return this._id;
    }
    get ji() {
        return !/^[1-9]./.test(this._id);
    }
    get next() {
        switch (this._id) {
            case janpai_id_1.JANPAI_ID.MAN_09:
            case janpai_id_1.JANPAI_ID.PIN_09:
            // suitCharの多重定義でエラーが出ないよう、{}で囲む
            case janpai_id_1.JANPAI_ID.SOU_09: {
                const suitChar = this._id[1];
                return new Janpai(`1${suitChar}`);
            }
            case janpai_id_1.JANPAI_ID.TON:
                return new Janpai(janpai_id_1.JANPAI_ID.NAN);
            case janpai_id_1.JANPAI_ID.NAN:
                return new Janpai(janpai_id_1.JANPAI_ID.SHA);
            case janpai_id_1.JANPAI_ID.SHA:
                return new Janpai(janpai_id_1.JANPAI_ID.PEI);
            case janpai_id_1.JANPAI_ID.PEI:
                return new Janpai(janpai_id_1.JANPAI_ID.TON);
            case janpai_id_1.JANPAI_ID.BAI:
                return new Janpai(janpai_id_1.JANPAI_ID.FA);
            case janpai_id_1.JANPAI_ID.FA:
                return new Janpai(janpai_id_1.JANPAI_ID.CHUN);
            case janpai_id_1.JANPAI_ID.CHUN:
                return new Janpai(janpai_id_1.JANPAI_ID.BAI);
            // suitCharの多重定義でエラーが出ないよう、{}で囲む
            default: {
                const numberChar = this._id[0];
                const nextNumberChar = `${parseInt(numberChar) + 1}`;
                const suitChar = this._id[1];
                return new Janpai(`${nextNumberChar}${suitChar}`);
            }
        }
    }
    get number() {
        if (!this.ji) {
            return parseInt(this._id[0]);
        }
        else {
            return 0;
        }
    }
    get prev() {
        switch (this._id) {
            case janpai_id_1.JANPAI_ID.MAN_01:
            case janpai_id_1.JANPAI_ID.PIN_01:
            // suitCharの多重定義でエラーが出ないよう、{}で囲む
            case janpai_id_1.JANPAI_ID.SOU_01: {
                const suitChar = this._id[1];
                return new Janpai(`9${suitChar}`);
            }
            case janpai_id_1.JANPAI_ID.TON:
                return new Janpai(janpai_id_1.JANPAI_ID.PEI);
            case janpai_id_1.JANPAI_ID.NAN:
                return new Janpai(janpai_id_1.JANPAI_ID.TON);
            case janpai_id_1.JANPAI_ID.SHA:
                return new Janpai(janpai_id_1.JANPAI_ID.NAN);
            case janpai_id_1.JANPAI_ID.PEI:
                return new Janpai(janpai_id_1.JANPAI_ID.SHA);
            case janpai_id_1.JANPAI_ID.BAI:
                return new Janpai(janpai_id_1.JANPAI_ID.CHUN);
            case janpai_id_1.JANPAI_ID.FA:
                return new Janpai(janpai_id_1.JANPAI_ID.BAI);
            case janpai_id_1.JANPAI_ID.CHUN:
                return new Janpai(janpai_id_1.JANPAI_ID.FA);
            // suitCharの多重定義でエラーが出ないよう、{}で囲む
            default: {
                const numberChar = this._id[0];
                const prevNumberChar = `${parseInt(numberChar) - 1}`;
                const suitChar = this._id[1];
                return new Janpai(`${prevNumberChar}${suitChar}`);
            }
        }
    }
    get red() {
        return this._red;
    }
    get suit() {
        switch (this._id[this._id.length - 1]) {
            case 'm':
                return suit_1.SUIT.MAN;
            case 'p':
                return suit_1.SUIT.PIN;
            case 's':
                return suit_1.SUIT.SOU;
            default:
                return suit_1.SUIT.JI;
        }
    }
    get yao() {
        switch (this._id) {
            case janpai_id_1.JANPAI_ID.MAN_01:
            case janpai_id_1.JANPAI_ID.MAN_09:
            case janpai_id_1.JANPAI_ID.PIN_01:
            case janpai_id_1.JANPAI_ID.PIN_09:
            case janpai_id_1.JANPAI_ID.SOU_01:
            case janpai_id_1.JANPAI_ID.SOU_09:
            case janpai_id_1.JANPAI_ID.TON:
            case janpai_id_1.JANPAI_ID.NAN:
            case janpai_id_1.JANPAI_ID.SHA:
            case janpai_id_1.JANPAI_ID.PEI:
            case janpai_id_1.JANPAI_ID.BAI:
            case janpai_id_1.JANPAI_ID.FA:
            case janpai_id_1.JANPAI_ID.CHUN:
                return true;
            default:
                return false;
        }
    }
    get wind() {
        switch (this._id) {
            case janpai_id_1.JANPAI_ID.TON:
            case janpai_id_1.JANPAI_ID.NAN:
            case janpai_id_1.JANPAI_ID.SHA:
            case janpai_id_1.JANPAI_ID.PEI:
                return true;
            default:
                return false;
        }
    }
}
exports.Janpai = Janpai;
//# sourceMappingURL=janpai.js.map
},
"jan/janpai-id.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JANPAI_ID = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
exports.JANPAI_ID = {
    MAN_01: '1m',
    MAN_02: '2m',
    MAN_03: '3m',
    MAN_04: '4m',
    MAN_05: '5m',
    MAN_06: '6m',
    MAN_07: '7m',
    MAN_08: '8m',
    MAN_09: '9m',
    PIN_01: '1p',
    PIN_02: '2p',
    PIN_03: '3p',
    PIN_04: '4p',
    PIN_05: '5p',
    PIN_06: '6p',
    PIN_07: '7p',
    PIN_08: '8p',
    PIN_09: '9p',
    SOU_01: '1s',
    SOU_02: '2s',
    SOU_03: '3s',
    SOU_04: '4s',
    SOU_05: '5s',
    SOU_06: '6s',
    SOU_07: '7s',
    SOU_08: '8s',
    SOU_09: '9s',
    TON: '東',
    NAN: '南',
    SHA: '西',
    PEI: '北',
    BAI: '白',
    FA: '發',
    CHUN: '中',
};
//# sourceMappingURL=janpai-id.js.map
},
"jan/suit.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SUIT = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
exports.SUIT = {
    MAN: 'MAN',
    PIN: 'PIN',
    SOU: 'SOU',
    JI: 'JI',
};
//# sourceMappingURL=suit.js.map
},
"jan/jan-util.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uniqueList = exports.suitCount = exports.sortJanpaiList = exports.shuffleList = exports.remove = exports.objectedTable = exports.objectedList = exports.numbers = exports.nextWind = exports.janpaiListWith = exports.janpaiList = exports.hasSuit = exports.hasJanpai = exports.getAllJanpai = exports.discard = exports.createDeck = exports.count = exports.chowableList = exports.chowable = void 0;
const janpai_1 = require("jan/janpai.js");
const janpai_id_1 = require("jan/janpai-id.js");
const mentsu_1 = require("jan/mentsu.js");
const wind_1 = require("jan/wind.js");
function chowable(hand, janpai) {
    if (janpai.ji) {
        return false;
    }
    switch (janpai.number) {
        case 1:
            return hand.includes(janpai.next) && hand.includes(janpai.next.next);
        case 2:
            return hand.includes(janpai.next) && hand.includes(janpai.next.next) ||
                hand.includes(janpai.prev) && hand.includes(janpai.next);
        case 8:
            return hand.includes(janpai.prev) && hand.includes(janpai.next) ||
                hand.includes(janpai.prev) && hand.includes(janpai.prev.prev);
        case 9:
            return hand.includes(janpai.prev) && hand.includes(janpai.prev.prev);
        default:
            return hand.includes(janpai.next) && hand.includes(janpai.next.next) ||
                hand.includes(janpai.prev) && hand.includes(janpai.next) ||
                hand.includes(janpai.prev) && hand.includes(janpai.prev.prev);
    }
}
exports.chowable = chowable;
function chowableList(hand, janpai) {
    const chowableList = [];
    if (janpai.ji) {
        return chowableList;
    }
    const number = janpai.number;
    if (number > 2 && hand.includes(janpai.prev.prev) && hand.includes(janpai.prev)) {
        chowableList.push(mentsu_1.Mentsu.createChowMentsu(janpai.prev.prev));
    }
    if (1 < number && number < 9 && hand.includes(janpai.prev) && hand.includes(janpai.next)) {
        chowableList.push(mentsu_1.Mentsu.createChowMentsu(janpai.prev));
    }
    if (number < 8 && hand.includes(janpai.next) && hand.includes(janpai.next.next)) {
        chowableList.push(mentsu_1.Mentsu.createChowMentsu(janpai));
    }
    return chowableList;
}
exports.chowableList = chowableList;
function count(target, janpai) {
    return target.filter((j) => { return j.equals(janpai); }).length;
}
exports.count = count;
function createDeck() {
    const deck = [];
    getAllJanpai().forEach((janpai) => {
        for (let i = 0; i < 4; i++) {
            deck.push(janpai.clone());
        }
    });
    return deck;
}
exports.createDeck = createDeck;
function discard(target, janpai) {
    const found = target.find((j, index) => {
        if (j.equals(janpai)) {
            target.splice(index, 1);
            return true;
        }
        return false;
    });
    return found ? found.clone() : undefined;
}
exports.discard = discard;
function getAllJanpai() {
    return Object.values(janpai_id_1.JANPAI_ID).map((id) => { return new janpai_1.Janpai(id); });
}
exports.getAllJanpai = getAllJanpai;
function hasJanpai(target, janpai) {
    return target.some((j) => { return j.equals(janpai); });
}
exports.hasJanpai = hasJanpai;
function hasSuit(target, suit) {
    return target.map((j) => { return j.suit; }).includes(suit);
}
exports.hasSuit = hasSuit;
function janpaiList(objectList) {
    return objectList.map((o) => { return new janpai_1.Janpai(o.id, o.red); });
}
exports.janpaiList = janpaiList;
function janpaiListWith(target, janpai) {
    const janpaiListWith = [...target];
    janpaiListWith.push(janpai);
    sortJanpaiList(janpaiListWith);
    return janpaiListWith;
}
exports.janpaiListWith = janpaiListWith;
function nextWind(wind) {
    switch (wind) {
        case wind_1.WIND.TON:
            return wind_1.WIND.NAN;
        case wind_1.WIND.NAN:
            return wind_1.WIND.SHA;
        case wind_1.WIND.SHA:
            return wind_1.WIND.PEI;
        case wind_1.WIND.PEI:
            return wind_1.WIND.TON;
    }
}
exports.nextWind = nextWind;
function numbers(target) {
    return target.map((j) => { return j.number; });
}
exports.numbers = numbers;
function objectedList(target) {
    return target.map((t) => {
        return t.toObject();
    });
}
exports.objectedList = objectedList;
function objectedTable(targetTable) {
    return Object.fromEntries(Object.entries(targetTable).map(([k, v]) => {
        return [k, v.toObject()];
    }));
}
exports.objectedTable = objectedTable;
function remove(target, janpai, count = 1) {
    for (let i = 0; i < count; i++) {
        discard(target, janpai);
    }
}
exports.remove = remove;
function shuffleList(target) {
    for (let n = target.length; n > 0; n--) {
        const s = n - 1;
        const t = Math.floor(Math.random() * n);
        const temp = target[s];
        target[s] = target[t];
        target[t] = temp;
    }
}
exports.shuffleList = shuffleList;
function sortJanpaiList(target) {
    target.sort((s, t) => {
        const sIndex = Object.values(janpai_id_1.JANPAI_ID).findIndex((id) => { return id === s.id; });
        const tIndex = Object.values(janpai_id_1.JANPAI_ID).findIndex((id) => { return id === t.id; });
        return (sIndex < tIndex) ? -1 : 1;
    });
}
exports.sortJanpaiList = sortJanpaiList;
function suitCount(target) {
    return (new Set(target.map((j) => { return j.suit; }))).size;
}
exports.suitCount = suitCount;
function uniqueList(target) {
    const result = [];
    target.forEach((t) => {
        if (!result.some((r) => { return r.equals(t); })) {
            result.push(t);
        }
    });
    return result;
}
exports.uniqueList = uniqueList;
//# sourceMappingURL=jan-util.js.map
},
"jan/mentsu.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Mentsu = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const jan_util_1 = require("jan/jan-util.js");
const mentsu_type_1 = require("jan/mentsu-type.js");
class Mentsu {
    constructor(_type, _janpaiList, _dark = false) {
        this._type = _type;
        this._janpaiList = _janpaiList;
        this._dark = _dark;
    }
    static createChowMentsu(head, dark = false) {
        const middle = head.next;
        const tail = middle.next;
        return new Mentsu(mentsu_type_1.MENTSU_TYPE.CHOW, [head.clone(), middle, tail], dark);
    }
    static createKnittedChowMentsu(head) {
        const middle = head.next.next.next;
        const tail = middle.next.next.next;
        return new Mentsu(mentsu_type_1.MENTSU_TYPE.KNITTED_CHOW, [head.clone(), middle, tail], true);
    }
    static createKongMentsu(janpai, dark = false) {
        return new Mentsu(mentsu_type_1.MENTSU_TYPE.KONG, [janpai.clone(), janpai.clone(), janpai.clone(), janpai.clone()], dark);
    }
    static createPungMentsu(janpai, dark = false) {
        return new Mentsu(mentsu_type_1.MENTSU_TYPE.PUNG, [janpai.clone(), janpai.clone(), janpai.clone()], dark);
    }
    isKongableTo(janpai) {
        return (this._type === mentsu_type_1.MENTSU_TYPE.PUNG) && (this._janpaiList[0].id === janpai.id);
    }
    pungToKong(janpai) {
        if (this.isKongableTo(janpai)) {
            this._type = mentsu_type_1.MENTSU_TYPE.KONG;
            this._janpaiList.push(janpai);
        }
    }
    toObject() {
        return {
            dark: this._dark,
            janpaiObjectList: (0, jan_util_1.objectedList)(this._janpaiList),
            type: this._type,
        };
    }
    get chow() {
        return this._type === mentsu_type_1.MENTSU_TYPE.CHOW;
    }
    get concealedChow() {
        return this._dark && this.chow;
    }
    get dark() {
        return this._dark;
    }
    get five() {
        return this._janpaiList.some((j) => { return j.five; });
    }
    get hasJi() {
        return this._janpaiList.some((j) => { return j.ji; });
    }
    get hasYao() {
        return this._janpaiList.some((j) => { return j.yao; });
    }
    get head() {
        return this._janpaiList[0];
    }
    get janpaiList() {
        return this._janpaiList;
    }
    get knittedChow() {
        return this._type === mentsu_type_1.MENTSU_TYPE.KNITTED_CHOW;
    }
    get kong() {
        return this._type === mentsu_type_1.MENTSU_TYPE.KONG;
    }
    get middle() {
        return this._janpaiList[1];
    }
    get pung() {
        return this._type === mentsu_type_1.MENTSU_TYPE.PUNG;
    }
    get suit() {
        return this._janpaiList[0].suit;
    }
}
exports.Mentsu = Mentsu;
//# sourceMappingURL=mentsu.js.map
},
"jan/mentsu-type.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MENTSU_TYPE = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
exports.MENTSU_TYPE = {
    CHOW: '順子',
    KNITTED_CHOW: '組合龍順子',
    PUNG: '刻子',
    KONG: '槓子',
};
//# sourceMappingURL=mentsu-type.js.map
},
"jan/knitted-straight.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KNITTED_STRAIGHT = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const janpai_1 = require("jan/janpai.js");
const janpai_id_1 = require("jan/janpai-id.js");
exports.KNITTED_STRAIGHT = {
    MPS: [new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_01),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_04),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_07),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_02),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_05),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_08),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_03),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_06),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_09)],
    MSP: [new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_01),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_04),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_07),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_02),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_05),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_08),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_03),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_06),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_09)],
    PSM: [new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_01),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_04),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_07),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_02),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_05),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_08),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_03),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_06),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_09)],
    PMS: [new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_01),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_04),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_07),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_02),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_05),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_08),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_03),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_06),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_09)],
    SMP: [new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_01),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_04),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_07),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_02),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_05),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_08),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_03),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_06),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_09)],
    SPM: [new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_01),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_04),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_07),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_02),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_05),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_08),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_03),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_06),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.MAN_09)],
};
//# sourceMappingURL=knitted-straight.js.map
},
"jan/yaku-util.js":function(module,exports,require){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.triplePung = exports.tileHogCount = exports.thirteenOrphans = exports.terminalsYaku = exports.singleWait = exports.shortStraight = exports.sevenShiftedPairs = exports.sevenPairs = exports.selfDrawn = exports.reversibleTiles = exports.quadrupleChow = exports.pureTripleChow = exports.pureStraight = exports.pureShiftedPungs = exports.pureShiftedChows = exports.pureDoubleChow = exports.oneVoidedSuit = exports.noHonors = exports.nineGates = exports.mixedTripleChow = exports.mixedStraight = exports.mixedShiftedPungs = exports.mixedShiftedChows = exports.mixedDoubleChow = exports.middleTiles = exports.meldedHand = exports.lowerTiles = exports.lowerFour = exports.lastTile = exports.knittedStraight = exports.incidentalBonusesYakuList = exports.honorsAndKnittedTiles = exports.halfFlush = exports.greaterHonorsAndKnittedTiles = exports.fullyConcealed = exports.fullFlush = exports.fourShiftedChows = exports.fourPureShiftedPungs = exports.edgeWait = exports.doublePung = exports.concealedHand = exports.closedWait = exports.chickenHand = exports.allTypes = exports.allTerminalsAndHonors = exports.allTerminals = exports.allSimples = exports.allHonors = exports.allGreen = exports.allFives = void 0;
exports.upperTiles = exports.upperFour = exports.twoTerminalChows = exports.twoIdenticalSequencesTwice = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const complete_type_1 = require("jan/complete-type.js");
const hand_util_1 = require("jan/hand-util.js");
const janpai_1 = require("jan/janpai.js");
const janpai_id_1 = require("jan/janpai-id.js");
const JanUtil = __importStar(require("jan/jan-util.js"));
const knitted_straight_1 = require("jan/knitted-straight.js");
const MentsuUtil = __importStar(require("jan/mentsu-util.js"));
const suit_1 = require("jan/suit.js");
const zjm_yaku_1 = require("jan/zjm-yaku.js");
function allFives(completePattern) {
    return completePattern.head.five &&
        completePattern.mentsuList.every((m) => { return m.five; });
}
exports.allFives = allFives;
function allGreen(janpaiList) {
    const greenList = [
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_02), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_03),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_04), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_06),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_08), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.FA),
    ];
    return JanUtil.uniqueList(janpaiList).every((j) => {
        return JanUtil.hasJanpai(greenList, j);
    });
}
exports.allGreen = allGreen;
function allHonors(janpaiList) {
    return janpaiList.every((j) => { return j.ji; });
}
exports.allHonors = allHonors;
function allSimples(janpaiList) {
    return !janpaiList.some((j) => { return j.yao; });
}
exports.allSimples = allSimples;
function allTerminals(janpaiList) {
    return janpaiList.every((j) => { return j.yao && !j.ji; });
}
exports.allTerminals = allTerminals;
function allTerminalsAndHonors(janpaiList) {
    return janpaiList.every((j) => { return j.yao; }) &&
        !allHonors(janpaiList) &&
        !allTerminals(janpaiList);
}
exports.allTerminalsAndHonors = allTerminalsAndHonors;
function allTypes(janpaiList) {
    return JanUtil.suitCount(janpaiList) === 4 &&
        janpaiList.some((j) => { return j.wind; }) &&
        janpaiList.some((j) => { return j.dragon; });
}
exports.allTypes = allTypes;
function chickenHand(yakuList) {
    return yakuList.length === 0;
}
exports.chickenHand = chickenHand;
function closedWait(completePattern, janpai) {
    return completePattern.chowList.some((c) => {
        return c.middle.number === janpai.number && c.concealedChow;
    });
}
exports.closedWait = closedWait;
function concealedHand(hand, completeInfo) {
    return hand.callCount === 0 && !completeInfo.type.tsumo;
}
exports.concealedHand = concealedHand;
function doublePung(doublePung) {
    return mixedTripleChow(doublePung);
}
exports.doublePung = doublePung;
function edgeWait(completePattern, janpai) {
    return completePattern.chowList.some((c) => {
        return (c.head.number === 1 && c.head.next.next.equals(janpai) ||
            c.head.number === 7 && c.head.equals(janpai)) && c.concealedChow;
    });
}
exports.edgeWait = edgeWait;
function fourPureShiftedPungs(fourPungs) {
    return fullFlush(MentsuUtil.toJanpaiList(fourPungs)) &&
        MentsuUtil.shifted(fourPungs, 4, 1);
}
exports.fourPureShiftedPungs = fourPureShiftedPungs;
function fourShiftedChows(fourChows) {
    return fullFlush(MentsuUtil.toJanpaiList(fourChows)) &&
        MentsuUtil.shifted(fourChows, 4, 2);
}
exports.fourShiftedChows = fourShiftedChows;
function fullFlush(janpaiList) {
    return JanUtil.suitCount(janpaiList) === 1 && !janpaiList[0].ji;
}
exports.fullFlush = fullFlush;
function fullyConcealed(hand, completeInfo) {
    return hand.callCount === 0 && completeInfo.type.tsumo;
}
exports.fullyConcealed = fullyConcealed;
// honorsAndKnittedTiles()がtrueなjanpaiListのみ保証する
function greaterHonorsAndKnittedTiles(janpaiList) {
    // janpaiListがuniqueであることはhonorsAndKnittedTiles()で判定済み
    return janpaiList.filter((j) => { return j.ji; }).length === 7;
}
exports.greaterHonorsAndKnittedTiles = greaterHonorsAndKnittedTiles;
function halfFlush(janpaiList) {
    return JanUtil.suitCount(janpaiList) === 2 &&
        JanUtil.hasSuit(janpaiList, suit_1.SUIT.JI);
}
exports.halfFlush = halfFlush;
function honorsAndKnittedTiles(janpaiList) {
    if (janpaiList.length !== JanUtil.uniqueList(janpaiList).length) {
        return false;
    }
    const numberTileList = janpaiList.filter((j) => { return !j.ji; });
    switch (numberTileList.length) {
        case 7:
            return !!_knittedStraight(numberTileList, _knittedStraight);
        case 8:
            return !!_knittedStraight(numberTileList);
        case 9:
            return !!knittedStraight(numberTileList);
    }
    return false;
}
exports.honorsAndKnittedTiles = honorsAndKnittedTiles;
function incidentalBonusesYakuList(completeInfo) {
    switch (completeInfo.type) {
        case complete_type_1.COMPLETE_TYPE.FINAL_DRAW_AND_WIN_ON_KONG:
            return [zjm_yaku_1.ZJM_YAKU.FINAL_DRAW, zjm_yaku_1.ZJM_YAKU.WIN_ON_KONG];
        case complete_type_1.COMPLETE_TYPE.FINAL_DRAW:
            return [zjm_yaku_1.ZJM_YAKU.FINAL_DRAW];
        case complete_type_1.COMPLETE_TYPE.FINAL_DISCARD:
            return [zjm_yaku_1.ZJM_YAKU.FINAL_DISCARD];
        case complete_type_1.COMPLETE_TYPE.WIN_ON_KONG:
            return [zjm_yaku_1.ZJM_YAKU.WIN_ON_KONG];
        case complete_type_1.COMPLETE_TYPE.ROBBING_A_KONG:
            return [zjm_yaku_1.ZJM_YAKU.ROBBING_A_KONG];
    }
    return [];
}
exports.incidentalBonusesYakuList = incidentalBonusesYakuList;
function knittedStraight(janpaiList) {
    const knittedTypes = Object.keys(knitted_straight_1.KNITTED_STRAIGHT);
    return knittedTypes.find((k) => {
        return knitted_straight_1.KNITTED_STRAIGHT[k].every((j) => {
            return JanUtil.hasJanpai(janpaiList, j);
        });
    });
}
exports.knittedStraight = knittedStraight;
function lastTile(completeInfo) {
    return completeInfo.last;
}
exports.lastTile = lastTile;
function lowerFour(janpaiList) {
    return _minToMax(janpaiList, 1, 4);
}
exports.lowerFour = lowerFour;
function lowerTiles(janpaiList) {
    return _minToMax(janpaiList, 1, 3);
}
exports.lowerTiles = lowerTiles;
function meldedHand(hand, completeInfo) {
    return hand.callCount === 4 && !completeInfo.type.tsumo;
}
exports.meldedHand = meldedHand;
function middleTiles(janpaiList) {
    return _minToMax(janpaiList, 4, 6);
}
exports.middleTiles = middleTiles;
function mixedDoubleChow(doubleChow) {
    return mixedTripleChow(doubleChow);
}
exports.mixedDoubleChow = mixedDoubleChow;
function mixedShiftedChows(threeChows) {
    return MentsuUtil.mixed(threeChows) && MentsuUtil.shifted(threeChows, 3, 1);
}
exports.mixedShiftedChows = mixedShiftedChows;
function mixedShiftedPungs(threePungs) {
    return mixedShiftedChows(threePungs);
}
exports.mixedShiftedPungs = mixedShiftedPungs;
function mixedStraight(threeChows) {
    return MentsuUtil.mixed(threeChows) && MentsuUtil.straight(threeChows);
}
exports.mixedStraight = mixedStraight;
function mixedTripleChow(tripleChow) {
    return MentsuUtil.mixed(tripleChow) && MentsuUtil.multiplicative(tripleChow);
}
exports.mixedTripleChow = mixedTripleChow;
function nineGates(janpaiList) {
    const numberList = JanUtil.numbers(janpaiList);
    return [1, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 9].every((n, i) => {
        return n === numberList[i];
    }) && fullFlush(janpaiList);
}
exports.nineGates = nineGates;
function noHonors(janpaiList) {
    return janpaiList.every((j) => { return !j.ji; });
}
exports.noHonors = noHonors;
function oneVoidedSuit(janpaiList) {
    return JanUtil.suitCount(janpaiList.filter((j) => { return !j.ji; })) === 2;
}
exports.oneVoidedSuit = oneVoidedSuit;
function pureDoubleChow(doubleChow) {
    return doubleChow[0].head.equals(doubleChow[1].head);
}
exports.pureDoubleChow = pureDoubleChow;
function pureShiftedChows(threeChows) {
    return fullFlush(MentsuUtil.toJanpaiList(threeChows)) &&
        MentsuUtil.shifted(threeChows, 3, 2);
}
exports.pureShiftedChows = pureShiftedChows;
function pureShiftedPungs(threePungs) {
    return fullFlush(MentsuUtil.toJanpaiList(threePungs)) &&
        MentsuUtil.shifted(threePungs, 3, 1);
}
exports.pureShiftedPungs = pureShiftedPungs;
function pureStraight(threeChows) {
    return fullFlush(MentsuUtil.toJanpaiList(threeChows)) &&
        MentsuUtil.straight(threeChows);
}
exports.pureStraight = pureStraight;
function pureTripleChow(tripleChow) {
    return tripleChow[0].head.equals(tripleChow[1].head) &&
        tripleChow[1].head.equals(tripleChow[2].head);
}
exports.pureTripleChow = pureTripleChow;
function quadrupleChow(quadrupleChow) {
    return quadrupleChow[0].head.equals(quadrupleChow[1].head) &&
        quadrupleChow[1].head.equals(quadrupleChow[2].head) &&
        quadrupleChow[2].head.equals(quadrupleChow[3].head);
}
exports.quadrupleChow = quadrupleChow;
function reversibleTiles(janpaiList) {
    const reversibleList = [
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_01), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_02),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_03), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_04),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_05), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_08),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.PIN_09), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_02),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_04), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_05),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_06), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_08),
        new janpai_1.Janpai(janpai_id_1.JANPAI_ID.SOU_09), new janpai_1.Janpai(janpai_id_1.JANPAI_ID.BAI),
    ];
    return JanUtil.uniqueList(janpaiList).every((j) => {
        return JanUtil.hasJanpai(reversibleList, j);
    });
}
exports.reversibleTiles = reversibleTiles;
function selfDrawn(hand, completeInfo) {
    return hand.callCount !== 0 && completeInfo.type === complete_type_1.COMPLETE_TYPE.DRAW;
}
exports.selfDrawn = selfDrawn;
function sevenPairs(janpaiList) {
    let pairCount = 0;
    JanUtil.uniqueList(janpaiList).every((u) => {
        let count = JanUtil.count(janpaiList, u);
        if (count % 2 !== 0) {
            return false;
        }
        pairCount += count / 2;
        return true;
    });
    return pairCount === 7;
}
exports.sevenPairs = sevenPairs;
// sevenPairs()がtrueなjanpaiListのみ保証する
function sevenShiftedPairs(janpaiList) {
    if (janpaiList[0].number > 3) {
        return false;
    }
    const uniqueList = JanUtil.uniqueList(janpaiList);
    return uniqueList.slice(0, -1).every((j, i) => {
        return j.next.equals(uniqueList[i + 1]);
    }) && uniqueList.length === 7;
}
exports.sevenShiftedPairs = sevenShiftedPairs;
function shortStraight(twoChows) {
    return fullFlush(MentsuUtil.toJanpaiList(twoChows)) &&
        MentsuUtil.shortStraight(twoChows);
}
exports.shortStraight = shortStraight;
function singleWait(completePattern, janpai) {
    return completePattern.head.equals(janpai);
}
exports.singleWait = singleWait;
function terminalsYaku(completePattern) {
    if (completePattern.yaoAll) {
        if (completePattern.hasJi) {
            if (completePattern.pungList.length === 4) {
                return zjm_yaku_1.ZJM_YAKU.MIXED_GREATER_TERMINALS;
            }
            return zjm_yaku_1.ZJM_YAKU.MIXED_LESSER_TERMINALS;
        }
        else {
            if (completePattern.pungList.length === 4) {
                return zjm_yaku_1.ZJM_YAKU.PURE_GREATER_TERMINALS;
            }
            return zjm_yaku_1.ZJM_YAKU.PURE_LESSER_TERMINALS;
        }
    }
    return undefined;
}
exports.terminalsYaku = terminalsYaku;
function thirteenOrphans(janpaiList) {
    const uniqueList = JanUtil.uniqueList(janpaiList);
    return uniqueList.length === 13 && uniqueList.every((u) => {
        return u.yao;
    });
}
exports.thirteenOrphans = thirteenOrphans;
function tileHogCount(hand, janpai) {
    const janpaiList = (0, hand_util_1.allJanpaiListWith)(hand, janpai);
    return JanUtil.uniqueList(janpaiList).filter((u) => {
        return JanUtil.count(janpaiList, u) === 4 &&
            !hand.fixedList.some((f) => { return f.head.equals(u) && f.kong; });
    }).length;
}
exports.tileHogCount = tileHogCount;
function triplePung(triplePung) {
    return mixedTripleChow(triplePung);
}
exports.triplePung = triplePung;
function twoIdenticalSequencesTwice(quadrupleChow) {
    const headList = quadrupleChow.map((m) => { return m.head; });
    return JanUtil.uniqueList(headList).every((u) => {
        return headList.filter((h) => { return h.equals(u); }).length === 2;
    });
}
exports.twoIdenticalSequencesTwice = twoIdenticalSequencesTwice;
function twoTerminalChows(twoChows) {
    return fullFlush(MentsuUtil.toJanpaiList(twoChows)) &&
        MentsuUtil.terminalChows(twoChows);
}
exports.twoTerminalChows = twoTerminalChows;
function upperFour(janpaiList) {
    return _minToMax(janpaiList, 6);
}
exports.upperFour = upperFour;
function upperTiles(janpaiList) {
    return _minToMax(janpaiList, 7);
}
exports.upperTiles = upperTiles;
function _knittedStraight(janpaiList, callback = knittedStraight) {
    const knittedTypes = Object.keys(knitted_straight_1.KNITTED_STRAIGHT);
    return knittedTypes.find((_) => {
        return JanUtil.getAllJanpai().some((j) => {
            if (j.ji || JanUtil.hasJanpai(janpaiList, j)) {
                return false;
            }
            return callback(JanUtil.janpaiListWith(janpaiList, j));
        });
    });
}
function _minToMax(janpaiList, min, max = undefined) {
    const numberList = JanUtil.numbers(janpaiList);
    return max ? numberList.every((n) => { return min <= n && n <= max; }) :
        numberList.every((n) => { return n >= min; });
}
//# sourceMappingURL=yaku-util.js.map
},
"jan/mentsu-util.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toJanpaiList = exports.terminalChows = exports.straight = exports.sortMentsuList = exports.shortStraight = exports.shifted = exports.multiplicative = exports.mixed = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
const janpai_id_1 = require("jan/janpai-id.js");
function mixed(mentsuList) {
    const suitSet = new Set(mentsuList.filter((m) => {
        return !m.hasJi;
    }).map((m) => { return m.suit; }));
    return suitSet.size === mentsuList.length;
}
exports.mixed = mixed;
function multiplicative(mentsuList) {
    const numberSet = new Set(mentsuList.map((c) => { return c.head.number; }));
    return numberSet.size === 1;
}
exports.multiplicative = multiplicative;
function shifted(mentsuList, shiftedCount, maxShiftNumber) {
    for (let number = 1; number <= maxShiftNumber; number++) {
        if (_shifted(mentsuList, shiftedCount, number)) {
            return true;
        }
    }
    return false;
}
exports.shifted = shifted;
function shortStraight(mentsuList) {
    return _shifted(mentsuList, 2, 3);
}
exports.shortStraight = shortStraight;
function sortMentsuList(target) {
    target.sort((s, t) => {
        const sIndex = Object.values(janpai_id_1.JANPAI_ID).findIndex((id) => { return id === s.head.id; });
        const tIndex = Object.values(janpai_id_1.JANPAI_ID).findIndex((id) => { return id === t.head.id; });
        return (sIndex < tIndex) ? -1 : 1;
    });
}
exports.sortMentsuList = sortMentsuList;
function straight(mentsuList) {
    return _shifted(mentsuList, 3, 3);
}
exports.straight = straight;
function terminalChows(mentsuList) {
    return _shifted(mentsuList, 2, 6);
}
exports.terminalChows = terminalChows;
function toJanpaiList(mentsuList) {
    return mentsuList.map((m) => { return m.janpaiList; }).flat();
}
exports.toJanpaiList = toJanpaiList;
function _shifted(mentsuList, shiftedCount, shiftNumber) {
    const numberList = mentsuList.map((m) => { return m.head.number; });
    numberList.sort();
    const expectedList = [];
    const number = numberList[0];
    for (let count = 0; count < shiftedCount; count++) {
        expectedList.push(number + shiftNumber * count);
    }
    return numberList.toString() === expectedList.toString();
}
//# sourceMappingURL=mentsu-util.js.map
},
"jan/zjm-yaku.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZJM_YAKU = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
exports.ZJM_YAKU = {
    ALL_SEQUENCES: { point: 5, name: '平和' },
    CONCEALED_HAND: { point: 5, name: '門前清' },
    NO_TERMINALS: { point: 5, name: '斷么九' },
    MIXED_ONE_SUIT: { point: 40, name: '混一色' },
    PURE_ONE_SUIT: { point: 80, name: '清一色' },
    NINE_GATES: { point: 480, name: '九蓮寶燈' },
    VALUE_HONOR: { point: 10, name: '番牌' },
    SMALL_THREE_DRAGONS: { point: 40, name: '小三元' },
    BIG_THREE_DRAGONS: { point: 130, name: '大三元' },
    SMALL_THREE_WINDS: { point: 30, name: '小三風' },
    BIG_THREE_WINDS: { point: 120, name: '大三風' },
    SMALL_FOUR_WINDS: { point: 320, name: '小四喜' },
    BIG_FOUR_WINDS: { point: 400, name: '大四喜' },
    ALL_HONORS: { point: 320, name: '字一色' },
    ALL_TRIPLETS: { point: 30, name: '對對和' },
    TWO_CONCEALED_TRIPLETS: { point: 5, name: '二暗刻' },
    THREE_CONCEALED_TRIPLETS: { point: 30, name: '三暗刻' },
    FOUR_CONCEALED_TRIPLETS: { point: 125, name: '四暗刻' },
    ONE_KONG: { point: 5, name: '一槓' },
    TWO_KONG: { point: 20, name: '二槓' },
    THREE_KONG: { point: 120, name: '三槓' },
    FOUR_KONG: { point: 480, name: '四槓' },
    TWO_INDENTICAL_SEQUENCES: { point: 10, name: '一般高' },
    TWO_INDENTICAL_SEQUENCES_TWICE: { point: 60, name: '兩般高' },
    THREE_INDENTICAL_SEQUENCES: { point: 120, name: '一色三同順' },
    FOUR_INDENTICAL_SEQUENCES: { point: 480, name: '一色四同順' },
    THREE_SIMILAR_SEQUENCES: { point: 35, name: '三色同順' },
    SMALL_THREE_SIMILAR_TRIPLETS: { point: 30, name: '三色小同刻' },
    THREE_SIMILAR_TRIPLETS: { point: 120, name: '三色同刻' },
    NINE_TILE_STRAIGHT: { point: 40, name: '一氣通貫' },
    THREE_CONSECUTIVE_TRIPLETS: { point: 100, name: '三連刻' },
    FOUR_CONSECUTIVE_TRIPLETS: { point: 200, name: '四連刻' },
    MIXED_LESSER_TERMINALS: { point: 40, name: '混全帶么' },
    PURE_LESSER_TERMINALS: { point: 50, name: '純全帶么' },
    MIXED_GREATER_TERMINALS: { point: 100, name: '混么九' },
    PURE_GREATER_TERMINALS: { point: 400, name: '清么九' },
    FINAL_DRAW: { point: 10, name: '海底撈月' },
    FINAL_DISCARD: { point: 10, name: '河底撈魚' },
    WIN_ON_KONG: { point: 10, name: '嶺上開花' },
    ROBBING_A_KONG: { point: 10, name: '搶槓' },
    BLESSING_OF_HEAVEN: { point: 155, name: '天和' },
    BLESSING_OF_EARTH: { point: 155, name: '地和' },
    THIRTEEN_TERMINALS: { point: 160, name: '十三么九' },
    SEVEN_PAIRS: { point: 30, name: '七對子' },
};
//# sourceMappingURL=zjm-yaku.js.map
},
"jan/mcr-complete.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.McrComplete = void 0;
class McrComplete {
    constructor(_yakuList) {
        this._yakuList = _yakuList;
        this._point = this._totalPoint(_yakuList);
    }
    toObject() {
        return { yakuList: this._yakuList };
    }
    get point() {
        return this._point;
    }
    get yakuList() {
        return this._yakuList;
    }
    _totalPoint(yakuList) {
        if (yakuList.length === 0) {
            return 0;
        }
        const yakuPointList = yakuList.map((y) => { return y.point; });
        return yakuPointList.reduce((p, c) => { return p + c; });
    }
}
exports.McrComplete = McrComplete;
//# sourceMappingURL=mcr-complete.js.map
},
"jan/mcr-util.js":function(module,exports,require){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const HandUtil = __importStar(require("jan/hand-util.js"));
const jan_util_1 = require("jan/jan-util.js");
const mcr_complete_1 = require("jan/mcr-complete.js");
const mcr_yaku_1 = require("jan/mcr-yaku.js");
const mentsu_util_1 = require("jan/mentsu-util.js");
const YakuUtil = __importStar(require("jan/yaku-util.js"));
const zjm_yaku_1 = require("jan/zjm-yaku.js");
class McrUtil {
    static complete(hand, completeInfo) {
        const yakuList = [];
        const janpaiList = HandUtil.janpaiListWith(hand, completeInfo.janpai);
        if (YakuUtil.honorsAndKnittedTiles(janpaiList)) {
            yakuList.push(...this._brokenYakuList(janpaiList));
            yakuList.push(...this._beingWholeYakuList(hand, completeInfo));
            return new mcr_complete_1.McrComplete(this._removeExcludeYaku(yakuList, completeInfo));
        }
        if (YakuUtil.thirteenOrphans(janpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.THIRTEEN_ORPHANS);
            yakuList.push(...this._beingWholeYakuList(hand, completeInfo));
            return new mcr_complete_1.McrComplete(this._removeExcludeYaku(yakuList, completeInfo));
        }
        yakuList.push(...this._mentsuYakuList(hand, completeInfo));
        const allJanpaiList = HandUtil.allJanpaiListWith(hand, completeInfo.janpai);
        // 七対と複合できるよう、字一色は_honorTilesYakuList()でなくここで判定
        if (YakuUtil.allHonors(allJanpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.ALL_HONORS);
        }
        // 七対と複合できるよう、幺九類は幺九刻を除きここで判定
        this._push(yakuList, this._terminalsOrHonorsYaku(allJanpaiList));
        yakuList.push(...this._fullChowsYakuList(hand, completeInfo.janpai));
        yakuList.push(...this._limitedNumberYakuList(allJanpaiList));
        yakuList.push(...this._beingWholeYakuList(hand, completeInfo));
        this._specialYakuList(yakuList, hand, completeInfo.janpai);
        return new mcr_complete_1.McrComplete(this._removeExcludeYaku(yakuList, completeInfo));
    }
    static _allChows(completePattern) {
        const length = completePattern.chowList.length + completePattern.knittedChowList.length;
        return length === 4 && !completePattern.head.ji;
    }
    static _allInvolvedYaku(completePattern) {
        switch (YakuUtil.terminalsYaku(completePattern)) {
            case zjm_yaku_1.ZJM_YAKU.PURE_LESSER_TERMINALS:
            case zjm_yaku_1.ZJM_YAKU.MIXED_LESSER_TERMINALS:
                return mcr_yaku_1.MCR_YAKU.OUTSIDE_HAND;
        }
        // 全大、全中、全小、大于五、小于五、断幺は_limitedNumberYakuList()で判定
        return YakuUtil.allFives(completePattern) ? mcr_yaku_1.MCR_YAKU.ALL_FIVES : undefined;
    }
    static _allEvenPungs(completePattern) {
        return completePattern.head.even &&
            (0, mentsu_util_1.toJanpaiList)(completePattern.mentsuList).every((j) => { return j.even; });
    }
    static _beingWholeYakuList(hand, completeInfo) {
        const yakuList = YakuUtil.incidentalBonusesYakuList(completeInfo).map((y) => {
            switch (y) {
                case zjm_yaku_1.ZJM_YAKU.FINAL_DRAW:
                    return mcr_yaku_1.MCR_YAKU.LAST_TILE_DRAW;
                case zjm_yaku_1.ZJM_YAKU.FINAL_DISCARD:
                    return mcr_yaku_1.MCR_YAKU.LAST_TILE_CLAIM;
                case zjm_yaku_1.ZJM_YAKU.WIN_ON_KONG:
                    return mcr_yaku_1.MCR_YAKU.OUT_WITH_REPLACEMENT_TILE;
                case zjm_yaku_1.ZJM_YAKU.ROBBING_A_KONG:
                    return mcr_yaku_1.MCR_YAKU.ROBBING_THE_KONG;
                default:
                    // 到達不能コードだが、戻り値の型にundefinedが含まれないよう記載
                    throw new Error('Unexpected value');
            }
        });
        if (YakuUtil.meldedHand(hand, completeInfo)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.MELDED_HAND);
        }
        else if (YakuUtil.fullyConcealed(hand, completeInfo)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.FULLY_CONCEALED_HAND);
        }
        else if (YakuUtil.concealedHand(hand, completeInfo)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.CONCEALED_HAND);
        }
        else if (YakuUtil.selfDrawn(hand, completeInfo)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.SELF_DRAWN);
        }
        if (YakuUtil.lastTile(completeInfo)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.LAST_TILE);
        }
        // 待ち類は_mentsuYakuList()で判定
        return yakuList;
    }
    static _brokenYakuList(janpaiList) {
        if (YakuUtil.greaterHonorsAndKnittedTiles(janpaiList)) {
            return [mcr_yaku_1.MCR_YAKU.GREATER_HONORS_AND_KNITTED_TILES];
        }
        const yakuList = [mcr_yaku_1.MCR_YAKU.LESSER_HONORS_AND_KNITTED_TILES];
        if (YakuUtil.knittedStraight(janpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.KNITTED_STRAIGHT);
        }
        return yakuList;
    }
    static _concealedPungsAndKongsYakuList(completePattern) {
        const yakuList = [];
        this._push(yakuList, this._concealedPungsYaku(completePattern));
        yakuList.push(...this._kongsYakuList(completePattern));
        if (yakuList.includes(mcr_yaku_1.MCR_YAKU.TWO_CONCEALED_KONGS)) {
            return yakuList.filter((y) => { return y !== mcr_yaku_1.MCR_YAKU.TWO_CONCEALED_PUNGS; });
        }
        return yakuList;
    }
    static _concealedPungsYaku(completePattern) {
        switch (completePattern.concealedPungCount) {
            case 4:
                return mcr_yaku_1.MCR_YAKU.FOUR_CONCEALED_PUNGS;
            case 3:
                return mcr_yaku_1.MCR_YAKU.THREE_CONCEALED_PUNGS;
            case 2:
                return mcr_yaku_1.MCR_YAKU.TWO_CONCEALED_PUNGS;
        }
        return undefined;
    }
    static _dragonsYaku(completePattern) {
        switch (completePattern.dragonCount) {
            case 3:
                return mcr_yaku_1.MCR_YAKU.BIG_THREE_DRAGONS;
            case 2:
                if (completePattern.head.dragon) {
                    return mcr_yaku_1.MCR_YAKU.LITTLE_THREE_DRAGONS;
                }
                else {
                    return mcr_yaku_1.MCR_YAKU.TWO_DRAGON_PUNGS;
                }
            case 1:
                return mcr_yaku_1.MCR_YAKU.DRAGON_PUNG;
        }
        return undefined;
    }
    static _fullChowsYakuList(hand, janpai) {
        if (YakuUtil.nineGates(hand.janpaiList)) {
            return [mcr_yaku_1.MCR_YAKU.NINE_GATES];
        }
        const yakuList = [];
        const allJanpaiList = HandUtil.allJanpaiListWith(hand, janpai);
        if (YakuUtil.allGreen(allJanpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.ALL_GREEN);
        }
        if (YakuUtil.fullFlush(allJanpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.FULL_FLUSH);
        }
        else if (YakuUtil.halfFlush(allJanpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.HALF_FLUSH);
        }
        else if (YakuUtil.allTypes(allJanpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.ALL_TYPES);
        }
        else if (YakuUtil.oneVoidedSuit(allJanpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.ONE_VOIDED_SUIT);
        }
        if (YakuUtil.noHonors(allJanpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.NO_HONORS);
        }
        return yakuList;
    }
    static _higherYakuList(yakuList, newYakuList) {
        const complete = new mcr_complete_1.McrComplete(yakuList);
        const newComplete = new mcr_complete_1.McrComplete(newYakuList);
        return complete.point > newComplete.point ? yakuList : newYakuList;
    }
    static _honorTilesYakuList(completePattern, completeInfo) {
        const yakuList = [];
        // 字一色はyakuList()で判定
        yakuList.push(...this._windsYakuList(completePattern, completeInfo));
        this._push(yakuList, this._dragonsYaku(completePattern));
        return yakuList;
    }
    static _kongsYakuList(completePattern) {
        switch (completePattern.kongCount) {
            case 4:
                if (completePattern.darkKongCount === 1) {
                    return [mcr_yaku_1.MCR_YAKU.FOUR_KONGS, mcr_yaku_1.MCR_YAKU.CONCEALED_KONG];
                }
                return [mcr_yaku_1.MCR_YAKU.FOUR_KONGS];
            case 3:
                return [mcr_yaku_1.MCR_YAKU.THREE_KONGS];
            case 2:
                switch (completePattern.darkKongCount) {
                    case 2:
                        return [mcr_yaku_1.MCR_YAKU.TWO_CONCEALED_KONGS];
                    case 1:
                        return [mcr_yaku_1.MCR_YAKU.TWO_MELDED_KONGS, mcr_yaku_1.MCR_YAKU.CONCEALED_KONG];
                    case 0:
                        return [mcr_yaku_1.MCR_YAKU.TWO_MELDED_KONGS];
                }
            case 1:
                if (completePattern.darkKongCount === 1) {
                    return [mcr_yaku_1.MCR_YAKU.CONCEALED_KONG];
                }
                else {
                    return [mcr_yaku_1.MCR_YAKU.MELDED_KONG];
                }
        }
        return [];
    }
    static _limitedNumberYakuList(janpaiList) {
        const yakuList = [];
        if (YakuUtil.upperTiles(janpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.UPPER_TILES);
        }
        else if (YakuUtil.middleTiles(janpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.MIDDLE_TILES);
        }
        else if (YakuUtil.lowerTiles(janpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.LOWER_TILES);
        }
        else if (YakuUtil.upperFour(janpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.UPPER_FOUR);
        }
        else if (YakuUtil.lowerFour(janpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.LOWER_FOUR);
        }
        if (YakuUtil.allSimples(janpaiList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.ALL_SIMPLES);
        }
        return yakuList;
    }
    static _mentsuYakuList(hand, completeInfo) {
        const janpaiList = HandUtil.janpaiListWith(hand, completeInfo.janpai);
        let yakuList = YakuUtil.sevenPairs(janpaiList) ? [this._sevenPairsYaku(janpaiList)] :
            [];
        HandUtil.completePatternList(hand, completeInfo).forEach((c) => {
            const newYakuList = [];
            newYakuList.push(...this._honorTilesYakuList(c, completeInfo));
            newYakuList.push(...this._numberTilesYakuList(c));
            newYakuList.push(...this._pungsYakuList(c));
            // _allInvolvedYaku(), _waitYaku()は面子が必要なため、ここで判定
            this._push(newYakuList, this._allInvolvedYaku(c));
            this._push(newYakuList, this._waitYaku(c, completeInfo.janpai, hand.completableList));
            // removeExcludeYaku()ではcompletePattenがわからないため、ここで判定
            this._removeWaitYaku(newYakuList, c.knittedChowList, completeInfo.janpai);
            yakuList = this._higherYakuList(yakuList, newYakuList);
        });
        return yakuList;
    }
    static _numberTilesYakuList(completePattern) {
        const yakuList = [];
        if (this._allChows(completePattern)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.ALL_CHOWS);
        }
        if (completePattern.knittedChowList.length === 3) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.KNITTED_STRAIGHT);
        }
        else {
            const chowList = completePattern.chowList;
            switch (chowList.length) {
                case 2:
                    this._push(yakuList, this._twoChowsYaku(chowList));
                    break;
                case 3:
                    yakuList.push(...this._yakuListWithThreeChows(chowList));
                    break;
                case 4:
                    const head = completePattern.head;
                    yakuList.push(...this._yakuListWithFourChows(chowList, head));
                    break;
            }
        }
        return yakuList;
    }
    static _pungsOfTerminalsOrHonors(completePattern) {
        return completePattern.pungList.filter((p) => {
            return p.hasYao;
        }).map((_) => { return mcr_yaku_1.MCR_YAKU.PUNG_OF_TERMINALS_OR_HONORS; });
    }
    static _pungsYakuList(completePattern) {
        const yakuList = [];
        const pungList = completePattern.pungList;
        switch (pungList.length) {
            case 2:
                this._push(yakuList, this._twoPungsYaku(pungList));
                break;
            case 3:
                yakuList.push(...this._yakuListWithThreePungs(pungList));
                break;
            case 4:
                if (this._allEvenPungs(completePattern)) {
                    yakuList.push(mcr_yaku_1.MCR_YAKU.ALL_EVEN_PUNGS);
                }
                else {
                    yakuList.push(mcr_yaku_1.MCR_YAKU.ALL_PUNGS);
                }
                yakuList.push(...this._yakuListWithFourPungs(pungList));
                break;
        }
        yakuList.push(...this._pungsOfTerminalsOrHonors(completePattern));
        yakuList.push(...this._concealedPungsAndKongsYakuList(completePattern));
        return yakuList;
    }
    static _pureTerminalChows(fourChows, head) {
        const yakuList = this._twoMentsuYakuList(fourChows, 4);
        const expectedYakuList = [mcr_yaku_1.MCR_YAKU.PURE_DOUBLE_CHOW, mcr_yaku_1.MCR_YAKU.TWO_TERMINAL_CHOWS,
            mcr_yaku_1.MCR_YAKU.TWO_TERMINAL_CHOWS, mcr_yaku_1.MCR_YAKU.PURE_DOUBLE_CHOW];
        return expectedYakuList.every((y, i) => { return y === yakuList[i]; }) &&
            head.five && fourChows[0].suit === head.suit;
    }
    static _push(yakuList, yaku) {
        if (yaku) {
            yakuList.push(yaku);
        }
    }
    static _removeExcludeYaku(yakuList, completeInfo) {
        let excludedYakuList = [...yakuList];
        yakuList.forEach((yaku) => {
            switch (yaku) {
                case mcr_yaku_1.MCR_YAKU.ALL_TERMINALS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.NO_HONORS);
                case mcr_yaku_1.MCR_YAKU.BIG_FOUR_WINDS:
                case mcr_yaku_1.MCR_YAKU.ALL_HONORS:
                case mcr_yaku_1.MCR_YAKU.ALL_TERMINALS_AND_HONORS:
                    excludedYakuList = excludedYakuList.filter((y) => {
                        return y !== mcr_yaku_1.MCR_YAKU.ALL_PUNGS &&
                            y !== mcr_yaku_1.MCR_YAKU.PUNG_OF_TERMINALS_OR_HONORS;
                    });
                    break;
                case mcr_yaku_1.MCR_YAKU.BIG_THREE_DRAGONS:
                case mcr_yaku_1.MCR_YAKU.LITTLE_FOUR_WINDS:
                case mcr_yaku_1.MCR_YAKU.BIG_THREE_WINDS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.PUNG_OF_TERMINALS_OR_HONORS);
                case mcr_yaku_1.MCR_YAKU.LITTLE_THREE_DRAGONS:
                case mcr_yaku_1.MCR_YAKU.TWO_DRAGON_PUNGS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.PUNG_OF_TERMINALS_OR_HONORS);
                case mcr_yaku_1.MCR_YAKU.DRAGON_PUNG:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.PUNG_OF_TERMINALS_OR_HONORS);
                    break;
                case mcr_yaku_1.MCR_YAKU.NINE_GATES:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.PUNG_OF_TERMINALS_OR_HONORS);
                case mcr_yaku_1.MCR_YAKU.THIRTEEN_ORPHANS:
                case mcr_yaku_1.MCR_YAKU.SEVEN_PAIRS:
                case mcr_yaku_1.MCR_YAKU.GREATER_HONORS_AND_KNITTED_TILES:
                case mcr_yaku_1.MCR_YAKU.LESSER_HONORS_AND_KNITTED_TILES:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.CONCEALED_HAND);
                    break;
                case mcr_yaku_1.MCR_YAKU.FOUR_KONGS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.ALL_PUNGS);
                case mcr_yaku_1.MCR_YAKU.MELDED_HAND:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.SINGLE_WAIT);
                    break;
                case mcr_yaku_1.MCR_YAKU.SEVEN_SHIFTED_PAIRS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.FULL_FLUSH);
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.CONCEALED_HAND);
                    break;
                case mcr_yaku_1.MCR_YAKU.FOUR_CONCEALED_PUNGS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.CONCEALED_HAND);
                case mcr_yaku_1.MCR_YAKU.FOUR_PURE_SHIFTED_PUNGS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.ALL_PUNGS);
                    break;
                case mcr_yaku_1.MCR_YAKU.PURE_TERMINAL_CHOWS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.FULL_FLUSH);
                case mcr_yaku_1.MCR_YAKU.THREE_SUITED_TERMINAL_CHOWS:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.ALL_CHOWS);
                    break;
                case mcr_yaku_1.MCR_YAKU.QUADRUPLE_CHOW:
                    excludedYakuList = excludedYakuList.filter((y) => {
                        return y !== mcr_yaku_1.MCR_YAKU.TILE_HOG;
                    });
                    break;
                case mcr_yaku_1.MCR_YAKU.ALL_EVEN_PUNGS:
                case mcr_yaku_1.MCR_YAKU.MIDDLE_TILES:
                case mcr_yaku_1.MCR_YAKU.ALL_FIVES:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.ALL_SIMPLES);
                    break;
                case mcr_yaku_1.MCR_YAKU.FULL_FLUSH:
                case mcr_yaku_1.MCR_YAKU.UPPER_TILES:
                case mcr_yaku_1.MCR_YAKU.LOWER_TILES:
                case mcr_yaku_1.MCR_YAKU.UPPER_FOUR:
                case mcr_yaku_1.MCR_YAKU.LOWER_FOUR:
                case mcr_yaku_1.MCR_YAKU.ALL_CHOWS:
                case mcr_yaku_1.MCR_YAKU.ALL_SIMPLES:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.NO_HONORS);
                    break;
                case mcr_yaku_1.MCR_YAKU.REVERSIBLE_TILES:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.ONE_VOIDED_SUIT);
                    break;
                case mcr_yaku_1.MCR_YAKU.ROBBING_THE_KONG:
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.LAST_TILE);
                    break;
                case mcr_yaku_1.MCR_YAKU.PREVALENT_WIND:
                    if (completeInfo.prevalent &&
                        completeInfo.prevalent === completeInfo.seat) {
                        break;
                    }
                case mcr_yaku_1.MCR_YAKU.SEAT_WIND:
                    if (yakuList.includes(mcr_yaku_1.MCR_YAKU.LITTLE_FOUR_WINDS) ||
                        yakuList.includes(mcr_yaku_1.MCR_YAKU.BIG_THREE_WINDS)) {
                        break;
                    }
                    this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.PUNG_OF_TERMINALS_OR_HONORS);
                    break;
            }
        });
        return this._removeExcludeYakuWithCombined(excludedYakuList);
    }
    static _removeExcludeYakuWithCombined(yakuList) {
        const excludedYakuList = [...yakuList];
        if (yakuList.includes(mcr_yaku_1.MCR_YAKU.ALL_GREEN) && yakuList.includes(mcr_yaku_1.MCR_YAKU.SEVEN_PAIRS)) {
            // TODO 削除対象は全てなのか、必ず重複する1つだけなのか調査
            this._removeYaku(excludedYakuList, mcr_yaku_1.MCR_YAKU.TILE_HOG);
        }
        return excludedYakuList;
    }
    static _removePureDoubleChow(chowList) {
        return chowList.slice(0, -1).some((m1, i) => {
            return chowList.slice(i + 1).some((m2) => {
                if (YakuUtil.pureDoubleChow([m1, m2])) {
                    chowList.splice(i, 1);
                    return true;
                }
                return false;
            });
        });
    }
    static _removeWaitYaku(yakuList, knittedChowList, janpai) {
        if (yakuList.includes(mcr_yaku_1.MCR_YAKU.ALL_CHOWS) && yakuList.includes(mcr_yaku_1.MCR_YAKU.KNITTED_STRAIGHT) &&
            (0, jan_util_1.hasJanpai)((0, mentsu_util_1.toJanpaiList)(knittedChowList), janpai)) {
            this._removeYaku(yakuList, mcr_yaku_1.MCR_YAKU.EDGE_WAIT);
            this._removeYaku(yakuList, mcr_yaku_1.MCR_YAKU.CLOSED_WAIT);
            this._removeYaku(yakuList, mcr_yaku_1.MCR_YAKU.SINGLE_WAIT);
        }
    }
    static _removeYaku(yakuList, yaku) {
        const index = yakuList.indexOf(yaku);
        if (index >= 0) {
            yakuList.splice(index, 1);
        }
    }
    static _sevenPairsYaku(janpaiList) {
        if (YakuUtil.sevenShiftedPairs(janpaiList)) {
            return mcr_yaku_1.MCR_YAKU.SEVEN_SHIFTED_PAIRS;
        }
        return mcr_yaku_1.MCR_YAKU.SEVEN_PAIRS;
    }
    static _specialYakuList(yakuList, hand, janpai) {
        // 十三幺はyakuList()で判定
        if (YakuUtil.reversibleTiles(HandUtil.allJanpaiListWith(hand, janpai))) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.REVERSIBLE_TILES);
        }
        const count = YakuUtil.tileHogCount(hand, janpai);
        yakuList.push(...[...Array(count)].map((_) => { return mcr_yaku_1.MCR_YAKU.TILE_HOG; }));
        if (YakuUtil.chickenHand(yakuList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.CHICKEN_HAND);
        }
        // 花牌は未実装
    }
    static _terminalsOrHonorsYaku(janpaiList) {
        if (YakuUtil.allTerminals(janpaiList)) {
            return mcr_yaku_1.MCR_YAKU.ALL_TERMINALS;
        }
        return YakuUtil.allTerminalsAndHonors(janpaiList) ? mcr_yaku_1.MCR_YAKU.ALL_TERMINALS_AND_HONORS :
            undefined;
    }
    static _threeChowsYaku(threeChows) {
        if (YakuUtil.pureTripleChow(threeChows)) {
            return mcr_yaku_1.MCR_YAKU.PURE_TRIPLE_CHOW;
        }
        if (YakuUtil.pureStraight(threeChows)) {
            return mcr_yaku_1.MCR_YAKU.PURE_STRAIGHT;
        }
        if (YakuUtil.pureShiftedChows(threeChows)) {
            return mcr_yaku_1.MCR_YAKU.PURE_SHIFTED_CHOWS;
        }
        if (YakuUtil.mixedStraight(threeChows)) {
            return mcr_yaku_1.MCR_YAKU.MIXED_STRAIGHT;
        }
        if (YakuUtil.mixedTripleChow(threeChows)) {
            return mcr_yaku_1.MCR_YAKU.MIXED_TRIPLE_CHOW;
        }
        if (YakuUtil.mixedShiftedChows(threeChows)) {
            return mcr_yaku_1.MCR_YAKU.MIXED_SHIFTED_CHOWS;
        }
        return undefined;
    }
    static _threeMentsuYakuListWithFourMentsu(fourMentsu, chow = true) {
        let yakuList = [];
        const threeMentsuCallBack = chow ? this._threeChowsYaku : this._threePungsYaku;
        fourMentsu.some((m, i) => {
            const excludedList = [...fourMentsu];
            excludedList.splice(i, 1);
            const threeMentsuYaku = threeMentsuCallBack(excludedList);
            if (threeMentsuYaku) {
                yakuList.push(threeMentsuYaku);
                excludedList.some((e) => {
                    const twoMentsu = [m, e];
                    (0, mentsu_util_1.sortMentsuList)(twoMentsu);
                    const twoMentsuCallBack = chow ? this._twoChowsYaku : this._twoPungsYaku;
                    const yaku = twoMentsuCallBack(twoMentsu);
                    if (yaku) {
                        yakuList.push(yaku);
                        return true;
                    }
                    return false;
                });
                return true;
            }
            return false;
        });
        return yakuList;
    }
    static _threePungsYaku(threePungs) {
        if (YakuUtil.pureShiftedPungs(threePungs)) {
            return mcr_yaku_1.MCR_YAKU.PURE_SHIFTED_PUNGS;
        }
        if (YakuUtil.triplePung(threePungs)) {
            return mcr_yaku_1.MCR_YAKU.TRIPLE_PUNG;
        }
        if (YakuUtil.mixedShiftedPungs(threePungs)) {
            return mcr_yaku_1.MCR_YAKU.MIXED_SHIFTED_PUNGS;
        }
        return undefined;
    }
    static _threeSuitedTerminalChows(fourChows, head) {
        const yakuList = this._twoMentsuYakuList(fourChows, 4);
        const expectedYakuList = [mcr_yaku_1.MCR_YAKU.TWO_TERMINAL_CHOWS, mcr_yaku_1.MCR_YAKU.MIXED_DOUBLE_CHOW,
            mcr_yaku_1.MCR_YAKU.MIXED_DOUBLE_CHOW, mcr_yaku_1.MCR_YAKU.TWO_TERMINAL_CHOWS];
        return expectedYakuList.every((y, i) => { return y === yakuList[i]; }) &&
            head.five && fourChows[0].suit !== head.suit && fourChows[2].suit !== head.suit;
    }
    static _twoChowsYaku(twoChows) {
        if (YakuUtil.pureDoubleChow(twoChows)) {
            return mcr_yaku_1.MCR_YAKU.PURE_DOUBLE_CHOW;
        }
        if (YakuUtil.mixedDoubleChow(twoChows)) {
            return mcr_yaku_1.MCR_YAKU.MIXED_DOUBLE_CHOW;
        }
        if (YakuUtil.shortStraight(twoChows)) {
            return mcr_yaku_1.MCR_YAKU.SHORT_STRAIGHT;
        }
        if (YakuUtil.twoTerminalChows(twoChows)) {
            return mcr_yaku_1.MCR_YAKU.TWO_TERMINAL_CHOWS;
        }
        return undefined;
    }
    static _twoMentsuYakuList(mentsuList, max, chow = true) {
        const yakuList = [];
        const callBack = chow ? this._twoChowsYaku : this._twoPungsYaku;
        const excludedList = [...mentsuList];
        if (chow && this._removePureDoubleChow(excludedList)) {
            yakuList.push(mcr_yaku_1.MCR_YAKU.PURE_DOUBLE_CHOW);
        }
        excludedList.slice(0, -1).some((m, i) => {
            return excludedList.slice(i + 1).some((e) => {
                this._push(yakuList, callBack([m, e]));
                if (yakuList.length === max) {
                    return true;
                }
                return false;
            });
        });
        return yakuList;
    }
    static _twoPungsYaku(twoPungs) {
        if (YakuUtil.doublePung(twoPungs)) {
            return mcr_yaku_1.MCR_YAKU.DOUBLE_PUNG;
        }
        return undefined;
    }
    static _waitYaku(completePattern, janpai, completableList) {
        if (completableList.length !== 1) {
            return undefined;
        }
        if (YakuUtil.edgeWait(completePattern, janpai)) {
            return mcr_yaku_1.MCR_YAKU.EDGE_WAIT;
        }
        if (YakuUtil.closedWait(completePattern, janpai)) {
            return mcr_yaku_1.MCR_YAKU.CLOSED_WAIT;
        }
        return YakuUtil.singleWait(completePattern, janpai) ? mcr_yaku_1.MCR_YAKU.SINGLE_WAIT :
            undefined;
    }
    static _windsYakuList(completePattern, completeInfo) {
        const yakuList = [];
        switch (completePattern.windCount) {
            case 4:
                return [mcr_yaku_1.MCR_YAKU.BIG_FOUR_WINDS];
            case 3:
                yakuList.push(completePattern.head.wind ? mcr_yaku_1.MCR_YAKU.LITTLE_FOUR_WINDS :
                    mcr_yaku_1.MCR_YAKU.BIG_THREE_WINDS);
                break;
        }
        completePattern.pungList.forEach((p) => {
            if (p.head.id === completeInfo.prevalent) {
                yakuList.push(mcr_yaku_1.MCR_YAKU.PREVALENT_WIND);
            }
            if (p.head.id === completeInfo.seat) {
                yakuList.push(mcr_yaku_1.MCR_YAKU.SEAT_WIND);
            }
        });
        return yakuList;
    }
    static _yakuListWithFourChows(fourChows, head) {
        if (this._pureTerminalChows(fourChows, head)) {
            return [mcr_yaku_1.MCR_YAKU.PURE_TERMINAL_CHOWS];
        }
        if (YakuUtil.quadrupleChow(fourChows)) {
            return [mcr_yaku_1.MCR_YAKU.QUADRUPLE_CHOW];
        }
        if (YakuUtil.fourShiftedChows(fourChows)) {
            return [mcr_yaku_1.MCR_YAKU.FOUR_PURE_SHIFTED_CHOWS];
        }
        if (this._threeSuitedTerminalChows(fourChows, head)) {
            return [mcr_yaku_1.MCR_YAKU.THREE_SUITED_TERMINAL_CHOWS];
        }
        const yakuList = this._threeMentsuYakuListWithFourMentsu(fourChows);
        if (yakuList.length > 0) {
            return yakuList;
        }
        return this._twoMentsuYakuList(fourChows, 3);
    }
    static _yakuListWithFourPungs(fourPungs) {
        if (YakuUtil.fourPureShiftedPungs(fourPungs)) {
            return [mcr_yaku_1.MCR_YAKU.FOUR_PURE_SHIFTED_PUNGS];
        }
        const yakuList = this._threeMentsuYakuListWithFourMentsu(fourPungs, false);
        if (yakuList.length > 0) {
            return yakuList;
        }
        return this._twoMentsuYakuList(fourPungs, 2, false);
    }
    static _yakuListWithThreeChows(threeChows) {
        const yaku = this._threeChowsYaku(threeChows);
        if (yaku) {
            return [yaku];
        }
        return this._twoMentsuYakuList(threeChows, 2);
    }
    static _yakuListWithThreePungs(threePungs) {
        const yaku = this._threePungsYaku(threePungs);
        if (yaku) {
            return [yaku];
        }
        return this._twoMentsuYakuList(threePungs, 1, false);
    }
}
exports.default = McrUtil;
//# sourceMappingURL=mcr-util.js.map
},
"jan/mcr-yaku.js":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MCR_YAKU = void 0;
/*
Copyright 2021 masaue

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
 */
exports.MCR_YAKU = {
    BIG_FOUR_WINDS: { point: 88, englishName: 'Big Four Winds', name: '大四喜' },
    BIG_THREE_DRAGONS: { point: 88, englishName: 'Big Three Dragons', name: '大三元' },
    ALL_GREEN: { point: 88, englishName: 'All Green', name: '緑一色' },
    NINE_GATES: { point: 88, englishName: 'Nine Gates', name: '九蓮宝燈' },
    FOUR_KONGS: { point: 88, englishName: 'Four Kongs', name: '四槓' },
    SEVEN_SHIFTED_PAIRS: { point: 88, englishName: 'Seven Shifted Pairs', name: '連七対' },
    THIRTEEN_ORPHANS: { point: 88, englishName: 'Thirteen Orphans', name: '十三幺' },
    ALL_TERMINALS: { point: 64, englishName: 'All Terminals', name: '清幺九' },
    LITTLE_FOUR_WINDS: { point: 64, englishName: 'Little Four Winds', name: '小四喜' },
    LITTLE_THREE_DRAGONS: { point: 64, englishName: 'Little Three Dragons', name: '小三元' },
    ALL_HONORS: { point: 64, englishName: 'All Honors', name: '字一色' },
    FOUR_CONCEALED_PUNGS: { point: 64, englishName: 'Four Concealed Pungs', name: '四暗刻' },
    PURE_TERMINAL_CHOWS: { point: 64, englishName: 'Pure Terminal Chows', name: '一色双龍会' },
    QUADRUPLE_CHOW: { point: 48, englishName: 'Quadruple Chow', name: '一色四同順' },
    FOUR_PURE_SHIFTED_PUNGS: { point: 48, englishName: 'Four Pure Shifted Pungs', name: '一色四節高' },
    FOUR_PURE_SHIFTED_CHOWS: { point: 32, englishName: 'Four Pure Shifted Chows', name: '一色四歩高' },
    THREE_KONGS: { point: 32, englishName: 'Three Kongs', name: '三槓' },
    ALL_TERMINALS_AND_HONORS: { point: 32, englishName: 'All Terminals and Honors', name: '混幺九' },
    SEVEN_PAIRS: { point: 24, englishName: 'Seven Pairs', name: '七対' },
    GREATER_HONORS_AND_KNITTED_TILES: { point: 24, englishName: 'Greater Honors and Knitted Tiles', name: '七星不靠' },
    ALL_EVEN_PUNGS: { point: 24, englishName: 'All Even Pungs', name: '全双刻' },
    FULL_FLUSH: { point: 24, englishName: 'Full Flush', name: '清一色' },
    PURE_TRIPLE_CHOW: { point: 24, englishName: 'Pure Triple Chow', name: '一色三同順' },
    PURE_SHIFTED_PUNGS: { point: 24, englishName: 'Pure Shifted Pungs', name: '一色三節高' },
    UPPER_TILES: { point: 24, englishName: 'Upper Tiles', name: '全大' },
    MIDDLE_TILES: { point: 24, englishName: 'Middle Tiles', name: '全中' },
    LOWER_TILES: { point: 24, englishName: 'Lower Tiles', name: '全小' },
    PURE_STRAIGHT: { point: 16, englishName: 'Pure Straight', name: '清龍' },
    THREE_SUITED_TERMINAL_CHOWS: { point: 16, englishName: 'Three-Suited Terminal Chows', name: '三色双龍会' },
    PURE_SHIFTED_CHOWS: { point: 16, englishName: 'Pure Shifted Chows', name: '一色三歩高' },
    ALL_FIVES: { point: 16, englishName: 'All Fives', name: '全帯五' },
    TRIPLE_PUNG: { point: 16, englishName: 'Triple Pung', name: '三同刻' },
    THREE_CONCEALED_PUNGS: { point: 16, englishName: 'Three Concealed Pungs', name: '三暗刻' },
    LESSER_HONORS_AND_KNITTED_TILES: { point: 12, englishName: 'Lesser Honors and Knitted Tiles', name: '全不靠' },
    KNITTED_STRAIGHT: { point: 12, englishName: 'Knitted Straight', name: '組合龍' },
    UPPER_FOUR: { point: 12, englishName: 'Upper Four', name: '大于五' },
    LOWER_FOUR: { point: 12, englishName: 'Lower Four', name: '小于五' },
    BIG_THREE_WINDS: { point: 12, englishName: 'Big Three Winds', name: '三風刻' },
    MIXED_STRAIGHT: { point: 8, englishName: 'Mixed Straight', name: '花龍' },
    REVERSIBLE_TILES: { point: 8, englishName: 'Reversible Tiles', name: '推不倒' },
    MIXED_TRIPLE_CHOW: { point: 8, englishName: 'Mixed Triple Chow', name: '三色三同順' },
    MIXED_SHIFTED_PUNGS: { point: 8, englishName: 'Mixed Shifted Pungs', name: '三色三節高' },
    CHICKEN_HAND: { point: 8, englishName: 'Chicken Hand', name: '無番和' },
    LAST_TILE_DRAW: { point: 8, englishName: 'Last Tile Draw', name: '妙手回春' },
    LAST_TILE_CLAIM: { point: 8, englishName: 'Last Tile Claim', name: '海底撈月' },
    OUT_WITH_REPLACEMENT_TILE: { point: 8, englishName: 'Out with Replacement Tile', name: '槓上開花' },
    ROBBING_THE_KONG: { point: 8, englishName: 'Robbing the Kong', name: '搶槓和' },
    TWO_CONCEALED_KONGS: { point: 8, englishName: 'Two Concealed Kongs', name: '双暗槓' },
    ALL_PUNGS: { point: 6, englishName: 'All Pungs', name: '碰碰和' },
    HALF_FLUSH: { point: 6, englishName: 'Half Flush', name: '混一色' },
    MIXED_SHIFTED_CHOWS: { point: 6, englishName: 'Mixed Shifted Chows', name: '三色三歩高' },
    ALL_TYPES: { point: 6, englishName: 'All Types', name: '五門斉' },
    MELDED_HAND: { point: 6, englishName: 'Melded Hand', name: '全求人' },
    TWO_DRAGON_PUNGS: { point: 6, englishName: 'Two Dragon Pungs', name: '双箭刻' },
    OUTSIDE_HAND: { point: 4, englishName: 'Outside Hand', name: '全帯幺' },
    FULLY_CONCEALED_HAND: { point: 4, englishName: 'Fully Cncealed Hand', name: '不求人' },
    TWO_MELDED_KONGS: { point: 4, englishName: 'Two Melded Kongs', name: '双明槓' },
    LAST_TILE: { point: 4, englishName: 'Last Tile', name: '和絶張' },
    DRAGON_PUNG: { point: 2, englishName: 'Dragon Pung', name: '箭刻' },
    PREVALENT_WIND: { point: 2, englishName: 'Prevalent Wind', name: '圈風刻' },
    SEAT_WIND: { point: 2, englishName: 'Seat Wind', name: '門風刻' },
    CONCEALED_HAND: { point: 2, englishName: 'Concealed Hand', name: '門前清' },
    ALL_CHOWS: { point: 2, englishName: 'All Chows', name: '平和' },
    TILE_HOG: { point: 2, englishName: 'Tile Hog', name: '四帰一' },
    DOUBLE_PUNG: { point: 2, englishName: 'Double Pung', name: '双同刻' },
    TWO_CONCEALED_PUNGS: { point: 2, englishName: 'Two Concealed Pungs', name: '双暗刻' },
    CONCEALED_KONG: { point: 2, englishName: 'Concealed Kong', name: '暗槓' },
    ALL_SIMPLES: { point: 2, englishName: 'All Simples', name: '断幺' },
    PURE_DOUBLE_CHOW: { point: 1, englishName: 'Pure Double Chow', name: '一般高' },
    MIXED_DOUBLE_CHOW: { point: 1, englishName: 'Mixed Double Chow', name: '喜相逢' },
    SHORT_STRAIGHT: { point: 1, englishName: 'Short Straight', name: '連六' },
    TWO_TERMINAL_CHOWS: { point: 1, englishName: 'Two Terminal Chows', name: '老少副' },
    PUNG_OF_TERMINALS_OR_HONORS: { point: 1, englishName: 'Pung of Terminals or Honors', name: '幺九刻' },
    MELDED_KONG: { point: 1, englishName: 'Melded Kong', name: '明槓' },
    ONE_VOIDED_SUIT: { point: 1, englishName: 'One Voided Suit', name: '缺一門' },
    NO_HONORS: { point: 1, englishName: 'No Honors', name: '無字' },
    EDGE_WAIT: { point: 1, englishName: 'Edge Wait', name: '辺張' },
    CLOSED_WAIT: { point: 1, englishName: 'Closed Wait', name: '坎張' },
    SINGLE_WAIT: { point: 1, englishName: 'Single Wait', name: '単調将' },
    SELF_DRAWN: { point: 1, englishName: 'Self-drawn', name: '自摸' },
    FLOWER_TILES: { point: 1, englishName: 'Flower Tiles', name: '花牌' },
};
//# sourceMappingURL=mcr-yaku.js.map
},
};const cache={};function load(id){if(cache[id])return cache[id].exports;const m=cache[id]={exports:{}};modules[id](m,m.exports,load);return m.exports;}globalThis.MCR=load("index.js");globalThis.MCR.isComplete=load("jan/hand-util.js").completable;})();