// riichi, agari, syanten — MIT License, Copyright (c) 2020 takayama-lily
// MIT License
// 
// Copyright (c) 2020 takayama-lily
// 
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// 
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// 
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // node_modules/agari/index.js
  var require_agari = __commonJS({
    "node_modules/agari/index.js"(exports, module) {
      (() => {
        "use strict";
        const sum = (arr) => {
          let s = 0;
          for (let i = 0; i < arr.length; i++)
            s += arr[i];
          return s;
        };
        const check7 = (hai_arr) => {
          let arr = [...hai_arr[0], ...hai_arr[1], ...hai_arr[2], ...hai_arr[3]];
          let s = 0;
          for (let i = 0; i < arr.length; i++) {
            if (arr[i] && arr[i] != 2) return false;
            s += arr[i];
          }
          return s == 14;
        };
        const check13 = (hai_arr) => {
          let arr = [hai_arr[0][0], hai_arr[0][8], hai_arr[1][0], hai_arr[1][8], hai_arr[2][0], hai_arr[2][8], ...hai_arr[3]];
          return !arr.includes(0) && sum(arr) == 14;
        };
        const _check = (arr, is_jihai = false) => {
          arr = [...arr];
          let s = sum(arr);
          if (s === 0)
            return true;
          if (s % 3 == 2) {
            for (let i = 0; i < arr.length; i++) {
              if (arr[i] >= 2)
                arr[i] -= 2;
              else
                continue;
              if (!_check(arr, is_jihai))
                arr[i] += 2;
              else
                return true;
            }
            return false;
          }
          for (let i = 0; i < arr.length; i++) {
            if (arr[i] === 0) {
              continue;
            } else if (arr[i] === 3) {
              delete arr[i];
              continue;
            } else {
              if (is_jihai || i >= 7)
                return false;
              if (arr[i] === 4)
                arr[i] -= 3;
              arr[i + 1] -= arr[i];
              arr[i + 2] -= arr[i];
              if (arr[i + 1] < 0 || arr[i + 2] < 0)
                return false;
              arr[i] = 0;
            }
          }
          return true;
        };
        const check = (hai_arr) => {
          let j = 0;
          for (let i = 0; i < hai_arr.length; i++) {
            if (sum(hai_arr[i]) % 3 === 1)
              return false;
            j += sum(hai_arr[i]) % 3 === 2;
          }
          return j === 1 && _check(hai_arr[3], true) && _check(hai_arr[0]) && _check(hai_arr[1]) && _check(hai_arr[2]);
        };
        const checkAll = (hai_arr) => {
          return check7(hai_arr) || check13(hai_arr) || check(hai_arr);
        };
        const MPSZ = ["m", "p", "s", "z"];
        const sumAll = (hai_arr) => {
          let s = 0;
          for (let arr of hai_arr)
            s += sum(arr);
          return s;
        };
        const findKotsu = (hai_arr) => {
          let res2 = [];
          for (let i = 0; i < hai_arr.length; i++) {
            for (let ii = 0; ii < hai_arr[i].length; ii++) {
              if (hai_arr[i][ii] >= 3) {
                hai_arr[i][ii] -= 3;
                if (check(hai_arr)) {
                  res2.push([ii + 1 + MPSZ[i]]);
                } else {
                  hai_arr[i][ii] += 3;
                }
              }
            }
          }
          return res2;
        };
        const findJyuntsu = (hai_arr) => {
          let res2 = [];
          for (let i = 0; i < hai_arr.length; i++) {
            if (i === 3)
              break;
            for (let ii = 0; ii < hai_arr[i].length; ii++) {
              while (hai_arr[i][ii] >= 1 && hai_arr[i][ii + 1] >= 1 && hai_arr[i][ii + 2] >= 1) {
                hai_arr[i][ii]--;
                hai_arr[i][ii + 1]--;
                hai_arr[i][ii + 2]--;
                if (check(hai_arr)) {
                  res2.push([ii + 1 + MPSZ[i], ii + 2 + MPSZ[i], ii + 3 + MPSZ[i]]);
                } else {
                  hai_arr[i][ii]++;
                  hai_arr[i][ii + 1]++;
                  hai_arr[i][ii + 2]++;
                  break;
                }
              }
            }
          }
          return res2;
        };
        const findJyanto = (hai_arr) => {
          for (let i = 0; i < hai_arr.length; i++) {
            for (let ii = 0; ii < hai_arr[i].length; ii++) {
              if (hai_arr[i][ii] >= 2) {
                return ii + 1 + MPSZ[i];
              }
            }
          }
        };
        let res = [];
        const calc = (hai_arr, j) => {
          let tmp_hai_arr = [[...hai_arr[0]], [...hai_arr[1]], [...hai_arr[2]], [...hai_arr[3]]];
          let first_res = findKotsu(tmp_hai_arr).concat(j);
          if (sumAll(tmp_hai_arr) === 2) {
            res.push(first_res.sort());
          } else if (first_res.length > 0) {
            first_res = first_res.concat(findJyuntsu(tmp_hai_arr));
            res.push(first_res.sort());
          }
          tmp_hai_arr = [[...hai_arr[0]], [...hai_arr[1]], [...hai_arr[2]], [...hai_arr[3]]];
          let second_res = findJyuntsu(tmp_hai_arr).concat(j);
          if (sumAll(tmp_hai_arr) === 2) {
            res.push(second_res.sort());
          } else {
            second_res = second_res.concat(findKotsu(tmp_hai_arr));
            res.push(second_res.sort());
          }
        };
        const findAllAgariPatterns = (hai_arr) => {
          hai_arr = [[...hai_arr[0]], [...hai_arr[1]], [...hai_arr[2]], [...hai_arr[3]]];
          res = [];
          if (!check(hai_arr)) {
            return res;
          }
          if (sumAll(hai_arr) === 2) {
            res.push([findJyanto(hai_arr)]);
            return res;
          }
          let j;
          for (let i = 0; i < hai_arr[3].length; i++) {
            if (hai_arr[3][i] === 0) {
              hai_arr[3][i] += 2;
              j = i;
              break;
            }
          }
          for (let i = 0; i < hai_arr.length; i++) {
            for (let ii = 0; ii < hai_arr[i].length; ii++) {
              if (i === 3 && ii === j)
                continue;
              if (hai_arr[i][ii] >= 2) {
                hai_arr[i][ii] -= 2;
                if (check(hai_arr))
                  calc(hai_arr, ii + 1 + MPSZ[i]);
                hai_arr[i][ii] += 2;
              }
            }
          }
          let final_res = [];
          for (let v of res) {
            let is_duplicate = false;
            for (let vv of final_res) {
              if (JSON.stringify(v) === JSON.stringify(vv))
                is_duplicate = true;
            }
            if (!is_duplicate)
              final_res.push(v);
          }
          return final_res;
        };
        const exports2 = findAllAgariPatterns;
        exports2.check = check;
        exports2.check7 = check7;
        exports2.check13 = check13;
        exports2.checkAll = checkAll;
        if (typeof module === "object" && module && module.exports) {
          module.exports = exports2;
        } else if (typeof define === "function" && define.amd) {
          define(() => {
            return exports2;
          });
        } else if (typeof self === "object" && self) {
          self.agari = exports2;
        }
      })();
    }
  });

  // node_modules/syanten/index.js
  var require_syanten = __commonJS({
    "node_modules/syanten/index.js"(exports, module) {
      (() => {
        "use strict";
        const sum = (arr) => {
          let s = 0;
          for (let i = 0; i < arr.length; i++)
            s += arr[i];
          return s;
        };
        const syanten = (hai_arr) => {
          let res = 9;
          let mentsu, tatsu, alone, furo;
          mentsu = tatsu = alone = furo = 0;
          const search = (arr2, is_jihai = false) => {
            const searchHelper = (arr3, index, is_jihai2 = false, mentsu2, tatsu2, alone2) => {
              let tmp2 = [0, 0, 0];
              let max = [mentsu2, tatsu2, alone2];
              if (index === (is_jihai2 ? 7 : 9)) {
                return max;
              }
              if (arr3[index] === 0) {
                tmp2 = searchHelper(arr3, index + 1, is_jihai2, mentsu2, tatsu2, alone2);
                if (tmp2 > max) {
                  max = tmp2;
                }
              }
              if (arr3[index] >= 3) {
                arr3[index] -= 3;
                tmp2 = searchHelper(arr3, index, is_jihai2, mentsu2 + 1, tatsu2, alone2);
                if (tmp2 > max) {
                  max = tmp2;
                }
                arr3[index] += 3;
              }
              if (arr3[index] >= 2) {
                arr3[index] -= 2;
                tmp2 = searchHelper(arr3, index, is_jihai2, mentsu2, tatsu2 + 1, alone2);
                if (tmp2 > max) {
                  max = tmp2;
                }
                arr3[index] += 2;
              }
              if (arr3[index] >= 1) {
                arr3[index] -= 1;
                tmp2 = searchHelper(arr3, index, is_jihai2, mentsu2, tatsu2, alone2 + 1);
                if (tmp2 > max) {
                  max = tmp2;
                }
                arr3[index] += 1;
              }
              if (!is_jihai2) {
                if (arr3[index] > 0 && arr3[index + 1] > 0 && arr3[index + 2] > 0) {
                  arr3[index]--, arr3[index + 1]--, arr3[index + 2]--;
                  tmp2 = searchHelper(arr3, index, is_jihai2, mentsu2 + 1, tatsu2, alone2);
                  if (tmp2 > max) {
                    max = tmp2;
                  }
                  arr3[index]++, arr3[index + 1]++, arr3[index + 2]++;
                }
                if (arr3[index] > 0 && arr3[index + 2] > 0) {
                  arr3[index]--, arr3[index + 2]--;
                  tmp2 = searchHelper(arr3, index, is_jihai2, mentsu2, tatsu2 + 1, alone2);
                  if (tmp2 > max) {
                    max = tmp2;
                  }
                  arr3[index]++, arr3[index + 2]++;
                }
                if (arr3[index] > 0 && arr3[index + 1] > 0) {
                  arr3[index]--, arr3[index + 1]--;
                  tmp2 = searchHelper(arr3, index, is_jihai2, mentsu2, tatsu2 + 1, alone2);
                  if (tmp2 > max) {
                    max = tmp2;
                  }
                  arr3[index]++, arr3[index + 1]++;
                }
              }
              return max;
            };
            let tmp = searchHelper(arr2, 0, is_jihai, 0, 0, 0);
            mentsu += tmp[0], tatsu += tmp[1], alone += tmp[2];
          };
          const calc = () => {
            let tmp_res = -1;
            while (mentsu < 4 - furo) {
              if (tatsu && alone) {
                tatsu--, alone--, mentsu++, tmp_res++;
                continue;
              }
              if (tatsu && !alone) {
                tatsu--, alone++, mentsu++, tmp_res++;
                continue;
              }
              if (!tatsu && alone) {
                alone -= 2, mentsu++, tmp_res += 2;
              }
            }
            if (alone > 0) tmp_res++;
            res = tmp_res < res ? tmp_res : res;
            mentsu = tatsu = alone = 0;
          };
          hai_arr = [[...hai_arr[0]], [...hai_arr[1]], [...hai_arr[2]], [...hai_arr[3]]];
          let arr = [...hai_arr[0], ...hai_arr[1], ...hai_arr[2], ...hai_arr[3]];
          let s = sum(arr);
          if (s > 14 || s % 3 === 0)
            return -2;
          furo = Math.round((14 - s) / 3);
          if (s % 3 === 1) {
            for (let i = 33; ; i--) {
              if (!arr[i]) {
                arr[i]++;
                hai_arr[Math.floor(i / 9)][i % 9]++;
                break;
              }
            }
          }
          for (let i = 0; i < 34; i++) {
            if (arr[i] === 0)
              continue;
            let t = [];
            t[0] = [...hai_arr[0]], t[1] = [...hai_arr[1]], t[2] = [...hai_arr[2]], t[3] = [...hai_arr[3]];
            t[Math.floor(i / 9)][i % 9] -= arr[i] >= 2 ? 2 : arr[i];
            search(t[0]);
            search(t[1]);
            search(t[2]);
            search(t[3], true);
            calc();
          }
          return res;
        };
        const syanten7 = (hai_arr) => {
          let cnt = sum(hai_arr[0]) + sum(hai_arr[1]) + sum(hai_arr[2]) + sum(hai_arr[3]);
          if (cnt < 13 || cnt > 14)
            return -2;
          let arr = [...hai_arr[0], ...hai_arr[1], ...hai_arr[2], ...hai_arr[3]];
          let s = 0, t = 0;
          for (let i = 0; i < 34; i++) {
            if (arr[i] >= 2) s++;
            if (arr[i] === 1) t++;
          }
          if (s + t >= 7)
            return 6 - s;
          else
            return 6 - s + (7 - s - t);
        };
        const syanten13 = (hai_arr) => {
          let cnt = sum(hai_arr[0]) + sum(hai_arr[1]) + sum(hai_arr[2]) + sum(hai_arr[3]);
          if (cnt < 13 || cnt > 14)
            return -2;
          let arr = [hai_arr[0][0], hai_arr[0][8], hai_arr[1][0], hai_arr[1][8], hai_arr[2][0], hai_arr[2][8], ...hai_arr[3]];
          let s = 0, t = 0;
          for (let i = 0; i < 13; i++) {
            if (arr[i]) s++;
            if (arr[i] > 1) t = 1;
          }
          return 13 - s - t;
        };
        const syantenAll = (hai_arr) => {
          let s7 = syanten7(hai_arr);
          let s13 = syanten13(hai_arr);
          if (s7 === -2 || s13 === -2)
            return syanten(hai_arr);
          else
            return Math.min(syanten(hai_arr), s7, s13);
        };
        const MPSZ = ["m", "p", "s", "z"];
        const hairi = (hai_arr, is7or13 = false) => {
          let syantenCalc = !is7or13 ? syanten : (haiArr) => {
            return Math.min(syanten7(haiArr), syanten13(haiArr));
          };
          let sht = syantenCalc(hai_arr);
          let res = { now: sht };
          if (sht < 0)
            return res;
          let self2 = [];
          const calcHairi = () => {
            let map = {};
            for (let i = 0; i < 4; i++) {
              for (let ii = 0; ii < 9; ii++) {
                if (hai_arr[i][ii] === void 0)
                  continue;
                if (i === self2[0] && ii === self2[1])
                  continue;
                if (!is7or13 && i == 3 && hai_arr[i][ii] === 0)
                  continue;
                if (!is7or13 && i < 3 && (hai_arr[i][ii] === 0 && !hai_arr[i][ii - 1] === 0 && !hai_arr[i][ii - 2] === 0 && !hai_arr[i][ii + 1] === 0 && !hai_arr[i][ii + 1] === 0))
                  continue;
                hai_arr[i][ii]++;
                if (syantenCalc(hai_arr) < sht) {
                  map[ii + 1 + MPSZ[i]] = 5 - hai_arr[i][ii];
                }
                hai_arr[i][ii]--;
              }
            }
            return map;
          };
          if ((sum(hai_arr[0]) + sum(hai_arr[1]) + sum(hai_arr[2]) + sum(hai_arr[3])) % 3 === 1) {
            res.wait = calcHairi();
            return res;
          }
          for (let i = 0; i < 4; i++) {
            for (let ii = 0; ii < 9; ii++) {
              if (hai_arr[i][ii] === 0 || hai_arr[i][ii] === void 0)
                continue;
              hai_arr[i][ii]--;
              if (syantenCalc(hai_arr) === sht) {
                self2 = [i, ii];
                res[ii + 1 + MPSZ[i]] = calcHairi();
              }
              hai_arr[i][ii]++;
            }
          }
          return res;
        };
        const exports2 = syantenAll;
        exports2.syanten = syanten;
        exports2.syanten7 = syanten7;
        exports2.syanten13 = syanten13;
        exports2.syantenAll = syantenAll;
        exports2.hairi = hairi;
        if (typeof module === "object" && module && module.exports) {
          module.exports = exports2;
        } else if (typeof define === "function" && define.amd) {
          define(() => {
            return exports2;
          });
        } else if (typeof self === "object" && self) {
          self.syanten = exports2;
        }
      })();
    }
  });

  // node_modules/riichi/yaku.js
  var require_yaku = __commonJS({
    "node_modules/riichi/yaku.js"(exports, module) {
      "use strict";
      var agari = require_agari();
      var MPSZ = ["m", "p", "s", "z"];
      var checkAllowed = (o, allowed) => {
        for (let v of o.hai)
          if (!allowed.includes(v))
            return false;
        for (let v of o.furo)
          for (let vv of v)
            if (!allowed.includes(vv))
              return false;
        return true;
      };
      var checkChanta = (o, allow) => {
        let hasJyuntsu = false;
        for (let v of o.currentPattern) {
          if (typeof v === "string") {
            if (!allow.includes(v))
              return false;
          } else if (v.length <= 2 || v[0] === v[1]) {
            if (!allow.includes(v[0]))
              return false;
          } else {
            hasJyuntsu = true;
            let add2 = parseInt(v[0]) + parseInt(v[1]) + parseInt(v[2]);
            if (add2 > 6 && add2 < 24)
              return false;
          }
        }
        return hasJyuntsu;
      };
      var checkYakuhai = (o, pos) => {
        for (let v of o.currentPattern) {
          if (typeof v !== "string" && v[0] === pos + "z")
            return true;
        }
        return false;
      };
      var YAKU = {
        "国士無双十三面待ち": { "yakuman": 2, "isMenzenOnly": true, "check": (o) => {
          return agari.check13(o.haiArray) && o.hai.reduce((total, v) => {
            return v === o.agari ? ++total : total;
          }, 0) === 2;
        } },
        "国士無双": { "yakuman": 1, "isMenzenOnly": true, "check": (o) => {
          return agari.check13(o.haiArray) && o.hai.reduce((total, v) => {
            return v === o.agari ? ++total : total;
          }, 0) === 1;
        } },
        "純正九蓮宝燈": { "yakuman": 2, "isMenzenOnly": true, "check": (o) => {
          let i = MPSZ.indexOf(o.agari[1]);
          let arr = o.haiArray[i].concat();
          if (arr[0] < 3 || arr[8] < 3 || arr.includes(0))
            return false;
          return [2, 4].includes(arr[parseInt(o.agari) - 1]);
        } },
        "九蓮宝燈": { "yakuman": 1, "isMenzenOnly": true, "check": (o) => {
          let i = MPSZ.indexOf(o.agari[1]);
          let arr = o.haiArray[i].concat();
          if (arr[0] < 3 || arr[8] < 3 || arr.includes(0))
            return false;
          return [1, 3].includes(arr[parseInt(o.agari) - 1]);
        } },
        "四暗刻単騎待ち": { "yakuman": 2, "isMenzenOnly": true, "check": (o) => {
          let res = 0;
          for (let v of o.currentPattern) {
            if (typeof v === "string" && v !== o.agari)
              return false;
            if (typeof v !== "string" && v.length <= 2)
              res++;
          }
          return res === 4;
        } },
        "四暗刻": { "yakuman": 1, "isMenzenOnly": true, "check": (o) => {
          let res = 0;
          for (let v of o.currentPattern) {
            if (typeof v === "string" && v === o.agari)
              return false;
            if (typeof v !== "string" && v.length <= 2)
              res++;
          }
          return res === 4;
        } },
        "大四喜": { "yakuman": 2, "check": (o) => {
          let need = ["1z", "2z", "3z", "4z"];
          let res = 0;
          for (let v of o.currentPattern) {
            if (typeof v === "object" && need.includes(v[0]))
              res++;
          }
          return res === 4;
        } },
        "小四喜": { "yakuman": 1, "check": (o) => {
          let need = ["1z", "2z", "3z", "4z"];
          let res = 0;
          for (let v of o.currentPattern) {
            if (typeof v === "string" && !need.includes(v))
              return false;
            if (typeof v === "object" && need.includes(v[0]))
              res++;
          }
          return res === 3;
        } },
        "大三元": { "yakuman": 1, "check": (o) => {
          let need = ["5z", "6z", "7z"];
          let res = 0;
          for (let v of o.currentPattern) {
            if (typeof v === "object" && need.includes(v[0]))
              res++;
          }
          return res === 3;
        } },
        "字一色": { "yakuman": 1, "check": (o) => {
          if ((o.settings.allLocalYaku || o.settings.localYaku.includes("大七星")) && YAKU["大七星"].check(o))
            return false;
          let allow = ["1z", "2z", "3z", "4z", "5z", "6z", "7z"];
          return checkAllowed(o, allow);
        } },
        "緑一色": { "yakuman": 1, "check": (o) => {
          let allow = ["2s", "3s", "4s", "6s", "8s", "6z"];
          if (o.settings.ryuuiisouHatsu) {
            let need = ["6z"];
            let found = false;
            for (let v of o.currentPattern) {
              if (typeof v === "string" && need.includes(v) || typeof v === "object" && need.includes(v[0])) {
                found = true;
                break;
              }
            }
            return checkAllowed(o, allow) && found;
          }
          return checkAllowed(o, allow);
        } },
        "紅孔雀": { "yakuman": 1, "isLocal": true, "check": (o) => {
          let allow = ["1s", "5s", "7s", "9s", "7z"];
          return checkAllowed(o, allow);
        } },
        "黒一色": { "yakuman": 1, "isLocal": true, "check": (o) => {
          let allow = ["2p", "4p", "8p", "1z", "2z", "3z", "4z"];
          return checkAllowed(o, allow);
        } },
        "百万石": { "yakuman": 1, "isLocal": true, "check": (o) => {
          let count = 0;
          for (let v of o.hai) {
            if (v[1] !== "m") {
              return false;
            }
            count += parseInt(v);
          }
          for (let v of o.furo) {
            for (let vv of v) {
              if (vv[1] !== "m") {
                return false;
              }
              count += parseInt(v);
            }
          }
          return count >= 100;
        } },
        "清老頭": { "yakuman": 1, "check": (o) => {
          let allow = ["1m", "9m", "1p", "9p", "1s", "9s"];
          return checkAllowed(o, allow);
        } },
        "四槓子": { "yakuman": 1, "check": (o) => {
          let res = 0;
          for (let v of o.currentPattern)
            if (typeof v !== "string" && (v.length === 2 || v.length === 4))
              res++;
          return res === 4;
        } },
        "天和": { "yakuman": 1, "isMenzenOnly": true, "check": (o) => {
          return o.extra.includes("t") && o.isTsumo && o.isOya && !o.furo.length && !o.nukidora;
        } },
        "地和": { "yakuman": 1, "isMenzenOnly": true, "check": (o) => {
          return o.extra.includes("t") && o.isTsumo && !o.isOya && !o.furo.length && !o.nukidora;
        } },
        "人和": { "yakuman": 1, "isMenzenOnly": true, "isLocal": true, "check": (o) => {
          return o.extra.includes("t") && !o.isTsumo && !o.isOya && !o.furo.length && !o.nukidora;
        } },
        "大七星": { "yakuman": 2, "isMenzenOnly": true, "isLocal": true, "check": (o) => {
          let allow = ["1z", "2z", "3z", "4z", "5z", "6z", "7z"];
          return checkAllowed(o, allow) && YAKU["七対子"].check(o);
        } },
        "大数隣": { "yakuman": 1, "isMenzenOnly": true, "isLocal": true, "check": (o) => {
          let allow = ["2m", "3m", "4m", "5m", "6m", "7m", "8m"];
          return checkAllowed(o, allow) && agari.check7(o.haiArray);
        } },
        "大車輪": { "yakuman": 1, "isMenzenOnly": true, "isLocal": true, "check": (o) => {
          let allow = ["2p", "3p", "4p", "5p", "6p", "7p", "8p"];
          return checkAllowed(o, allow) && agari.check7(o.haiArray);
        } },
        "大竹林": { "yakuman": 1, "isMenzenOnly": true, "isLocal": true, "check": (o) => {
          let allow = ["2s", "3s", "4s", "5s", "6s", "7s", "8s"];
          return checkAllowed(o, allow) && agari.check7(o.haiArray);
        } },
        "清一色": { "han": 6, "isFuroMinus": true, "check": (o) => {
          let must = o.agari[1];
          let allow = [];
          for (let i = 1; i <= 9; i++)
            allow.push(i + must);
          return checkAllowed(o, allow);
        } },
        "混一色": { "han": 3, "isFuroMinus": true, "check": (o) => {
          let allow = ["1z", "2z", "3z", "4z", "5z", "6z", "7z"];
          let d = "";
          for (let v of o.hai) {
            if (["m", "p", "s"].includes(v[1])) {
              d = v[1];
              break;
            }
          }
          if (!d) {
            for (let v of o.furo) {
              for (let vv of v) {
                if (["m", "p", "s"].includes(vv[1])) {
                  d = vv[1];
                  break;
                }
              }
            }
          }
          if (!d)
            return false;
          for (let i = 1; i <= 9; i++)
            allow.push(i + d);
          return checkAllowed(o, allow) && !YAKU["清一色"].check(o);
        } },
        "二盃口": { "han": 3, "isMenzenOnly": true, "check": (o) => {
          let arr = [];
          for (let v of o.currentPattern) {
            if (typeof v === "string")
              continue;
            if (v.length !== 3 || v[0] === v[1])
              return false;
            arr.push(v[0]);
          }
          return arr[0] + arr[2] === arr[1] + arr[3];
        } },
        "純全帯么九": { "han": 3, "isFuroMinus": true, "check": (o) => {
          let allow = ["1m", "9m", "1p", "9p", "1s", "9s"];
          return checkChanta(o, allow);
        } },
        "一色三順": { "han": 3, "isLocal": true, "isFuroMinus": true, "check": (o) => {
          let arr = [];
          for (let v of o.currentPattern) {
            if (typeof v === "string")
              continue;
            if (v.length !== 3 || v[0] === v[1])
              return false;
            arr.push(v[0]);
          }
          return arr.some((x) => arr.filter((y) => x === y).length === 3);
        } },
        "混全帯么九": { "han": 2, "isFuroMinus": true, "check": (o) => {
          let allow = ["1m", "9m", "1p", "9p", "1s", "9s", "1z", "2z", "3z", "4z", "5z", "6z", "7z"];
          return checkChanta(o, allow) && !YAKU["純全帯么九"].check(o);
        } },
        "対々和": { "han": 2, "check": (o) => {
          let res = 0;
          for (let v of o.currentPattern)
            if (v.length === 1 || v[0] === v[1])
              res++;
          return res === 4;
        } },
        "混老頭": { "han": 2, "check": (o) => {
          let allow = ["1m", "9m", "1p", "9p", "1s", "9s", "1z", "2z", "3z", "4z", "5z", "6z", "7z"];
          return checkAllowed(o, allow);
        } },
        "三槓子": { "han": 2, "check": (o) => {
          let res = 0;
          for (let v of o.currentPattern)
            if (typeof v !== "string" && (v.length === 2 || v.length === 4))
              res++;
          return res === 3;
        } },
        "小三元": { "han": 2, "check": (o) => {
          let need = ["5z", "6z", "7z"];
          let res = 0;
          for (let v of o.currentPattern) {
            if (typeof v === "string" && !need.includes(v))
              return false;
            if (typeof v === "object" && need.includes(v[0]))
              res++;
          }
          return res === 2;
        } },
        "三色同刻": { "han": 2, "check": (o) => {
          let res = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          for (let v of o.currentPattern) {
            if ((v.length === 1 || v[0] === v[1]) && !v[0].includes("z"))
              res[parseInt(v[0]) - 1]++;
            else
              continue;
          }
          return res.includes(3);
        } },
        "三暗刻": { "han": 2, "check": (o) => {
          let res = 0;
          for (let v of o.currentPattern)
            if (typeof v !== "string" && v.length <= 2)
              res++;
          return res === 3;
        } },
        "七対子": { "han": 2, "isMenzenOnly": true, "check": (o) => {
          return agari.check7(o.haiArray) && !YAKU["二盃口"].check(o);
        } },
        "ダブル立直": { "han": 2, "isMenzenOnly": true, "check": (o) => {
          return o.extra.includes("w");
        } },
        "三連刻": { "han": 2, "isLocal": true, "check": (o) => {
          let res = {
            m: [0, 0, 0, 0, 0, 0, 0, 0, 0],
            p: [0, 0, 0, 0, 0, 0, 0, 0, 0],
            s: [0, 0, 0, 0, 0, 0, 0, 0, 0]
          };
          for (let v of o.currentPattern) {
            if ((v.length === 1 || v[0] === v[1]) && !v[0].includes("z"))
              res[v[0][1]][parseInt(v[0]) - 1]++;
            else
              continue;
          }
          for (let suit of ["m", "p", "s"]) {
            for (let i = 0; i < 7; i++) {
              if (res[suit][i] && res[suit][i + 1] && res[suit][i + 2]) {
                return true;
              }
            }
          }
          return false;
        } },
        "五門斉": { "han": 2, "isLocal": true, "check": (o) => {
          let suits = /* @__PURE__ */ new Set();
          for (let v of o.currentPattern) {
            let suit;
            if (typeof v === "string") {
              suit = v[1];
            } else if (typeof v === "object") {
              suit = v[0][1];
            }
            if (suit === "z" && parseInt(v) > 4) {
              suits.add("d");
            } else {
              suits.add(suit);
            }
          }
          return suits.size === 5;
        } },
        "一気通貫": { "han": 2, "isFuroMinus": true, "check": (o) => {
          let res = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          for (let v of o.currentPattern) {
            if (v.length <= 2 || v[0] === v[1])
              continue;
            if ([1, 4, 7].includes(parseInt(v[0]))) {
              let i = MPSZ.indexOf(v[0][1]) * 3 + (parseInt(v[0]) - 1) / 3;
              res[i]++;
            }
          }
          return res[0] && res[1] && res[2] || res[3] && res[4] && res[5] || res[6] && res[7] && res[8];
        } },
        "三色同順": { "han": 2, "isFuroMinus": true, "check": (o) => {
          let res = [];
          for (let v of o.currentPattern) {
            if (v.length <= 2 || v[0] === v[1] || v[0].includes("z")) continue;
            let value = parseInt(v[0]);
            res[value] = res[value] ? res[value] : /* @__PURE__ */ new Set();
            res[value].add(v[0][1]);
          }
          return res.some((value) => value.size === 3);
        } },
        "断么九": { "han": 1, "check": (o) => {
          for (let v of o.furo)
            if (!o.settings.kuitan && v.length !== 2)
              return false;
          let allow = ["2m", "3m", "4m", "5m", "6m", "7m", "8m", "2p", "3p", "4p", "5p", "6p", "7p", "8p", "2s", "3s", "4s", "5s", "6s", "7s", "8s"];
          return checkAllowed(o, allow);
        } },
        "平和": { "han": 1, "isMenzenOnly": true, "check": (o) => {
          let hasAgariFu = true;
          for (let v of o.currentPattern) {
            if (typeof v === "string") {
              if (v.includes("z") && ([o.bakaze, o.jikaze, 5, 6, 7].includes(parseInt(v)) || o.settings.otakazePei && parseInt(v) === 4))
                return false;
            } else if (v.length !== 3 || v[0] === v[1]) {
              return false;
            } else if (v[0] === o.agari && parseInt(v[2]) !== 9 || v[2] === o.agari && parseInt(v[0]) !== 1) {
              hasAgariFu = false;
            }
          }
          return !hasAgariFu;
        } },
        "一盃口": { "han": 1, "isMenzenOnly": true, "check": (o) => {
          if (YAKU["二盃口"].check(o))
            return false;
          if ((o.settings.allLocalYaku || o.settings.localYaku.includes("一色三順")) && YAKU["一色三順"].check(o))
            return false;
          for (let i in o.currentPattern) {
            i = parseInt(i);
            let v = o.currentPattern[i];
            if (v.length === 3 && v[0] != v[1]) {
              while (i < 4) {
                i++;
                if (v.toString() == o.currentPattern[i]) {
                  return true;
                }
              }
            }
          }
          return false;
        } },
        "門前清自摸和": { "han": 1, "isMenzenOnly": true, "check": (o) => {
          return o.isTsumo;
        } },
        "立直": { "han": 1, "isMenzenOnly": true, "check": (o) => {
          return (YAKU["一発"].check(o) || (o.extra.includes("r") || o.extra.includes("l"))) && !YAKU["ダブル立直"].check(o);
        } },
        "一発": { "han": 1, "isMenzenOnly": true, "check": (o) => {
          return o.extra.includes("i") || o.extra.includes("y");
        } },
        "嶺上開花": { "han": 1, "check": (o) => {
          let hasKantsu = false;
          for (let v of o.furo) {
            if (v.length === 2 || v.length === 4) {
              hasKantsu = true;
              break;
            }
          }
          return (hasKantsu || o.nukidora) && o.extra.includes("k") && !o.extra.includes("h") && o.isTsumo && !YAKU["一発"].check(o);
        } },
        "十二落抬": { "han": 1, "isLocal": true, check: (o) => {
          let opens = 0;
          for (let v of o.furo) {
            if (v.length !== 2) {
              opens++;
            }
          }
          return opens === 4;
        } },
        "搶槓": { "han": 1, "check": (o) => {
          return o.extra.includes("k") && !o.extra.includes("h") && !o.isTsumo;
        } },
        "海底摸月": { "han": 1, "check": (o) => {
          return o.extra.includes("h") && o.isTsumo;
        } },
        "河底撈魚": { "han": 1, "check": (o) => {
          return o.extra.includes("h") && !o.isTsumo && !YAKU["一発"].check(o);
        } },
        "場風東": { "han": 1, "check": (o) => {
          return o.bakaze === 1 && checkYakuhai(o, 1);
        } },
        "場風南": { "han": 1, "check": (o) => {
          return o.bakaze === 2 && checkYakuhai(o, 2);
        } },
        "場風西": { "han": 1, "check": (o) => {
          return o.bakaze === 3 && checkYakuhai(o, 3);
        } },
        "場風北": { "han": 1, "check": (o) => {
          return o.bakaze === 4 && checkYakuhai(o, 4);
        } },
        "自風東": { "han": 1, "check": (o) => {
          return o.jikaze === 1 && checkYakuhai(o, 1);
        } },
        "自風南": { "han": 1, "check": (o) => {
          return o.jikaze === 2 && checkYakuhai(o, 2);
        } },
        "自風西": { "han": 1, "check": (o) => {
          return o.jikaze === 3 && checkYakuhai(o, 3);
        } },
        "自風北": { "han": 1, "check": (o) => {
          return o.jikaze === 4 && checkYakuhai(o, 4);
        } },
        "客風北": { "han": 1, "check": (o) => {
          return o.settings.otakazePei && checkYakuhai(o, 4);
        } },
        "役牌白": { "han": 1, "check": (o) => {
          return checkYakuhai(o, 5);
        } },
        "役牌発": { "han": 1, "check": (o) => {
          return checkYakuhai(o, 6);
        } },
        "役牌中": { "han": 1, "check": (o) => {
          return checkYakuhai(o, 7);
        } }
      };
      module.exports = YAKU;
    }
  });

  // node_modules/riichi/index.js
  var require_riichi = __commonJS({
    "node_modules/riichi/index.js"(exports, module) {
      "use strict";
      var agari = require_agari();
      var syanten = require_syanten();
      var YAKU = require_yaku();
      var MPSZ = ["m", "p", "s", "z"];
      var KAZE2 = [void 0, "東", "南", "西", "北", "白", "發", "中"];
      var ceil10 = (num) => {
        return Math.ceil(num / 10) * 10;
      };
      var ceil100 = (num) => {
        return Math.ceil(num / 100) * 100;
      };
      var isHai = (text) => {
        return typeof text === "string" && text.length === 2 && !isNaN(text[0]) && MPSZ.includes(text[1]);
      };
      var is19 = (text) => {
        return isHai(text) && (text.includes("1") || text.includes("9") || text.includes("z"));
      };
      var isFuro = (arr) => {
        if (arr instanceof Array !== true || arr.length > 4 || arr.length < 2)
          return false;
        let set = new Set(arr);
        if (set.size === 1)
          return isHai(arr[0]);
        else {
          if (set.size !== 3)
            return false;
          let minus1 = parseInt(arr[1]) - parseInt(arr[0]);
          let minus2 = parseInt(arr[2]) - parseInt(arr[1]);
          if (minus1 !== minus2 || minus1 !== 1)
            return false;
        }
        return true;
      };
      var parse = (text) => {
        let tmp = [];
        let aka = 0;
        for (let v of text) {
          if (!isNaN(v)) {
            if (v === "0")
              v = "5", aka++;
            tmp.push(v);
          }
          if (MPSZ.includes(v)) {
            for (let k in tmp)
              if (!isNaN(tmp[k]))
                tmp[k] += v;
          }
        }
        let res = [];
        for (let v of tmp)
          if (isNaN(v))
            res.push(v);
        return { "res": tmp, "aka": aka };
      };
      var Riichi = class {
        /**
         * @param string data
         */
        constructor(data, settings) {
          this.hai = [];
          this.haiArray = [
            // 複合array型手牌(和了牌含)
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0]
          ];
          this.furo = [];
          this.agari = "";
          this.dora = [];
          this.uradora = [];
          this.nukidora = 0;
          this.extraYaku = 0;
          this.extraYakuman = 0;
          this.extraDora = 0;
          this.extra = "";
          this.isTsumo = true;
          this.isOya = false;
          this.bakaze = 1;
          this.jikaze = 2;
          this.aka = 0;
          this.agariPatterns = [];
          this.currentPattern;
          this.tmpResult = {
            //臨時計算結果
            "isAgari": false,
            //和了?
            "yakuman": 0,
            //役満倍数
            "yaku": {},
            //手役 例:{'天和':'役満','大四喜':'2役満'} 例:{'立直':'1飜','清一色':'6飜'}
            "noYaku": true,
            "han": 0,
            //飜数
            "fu": 0,
            //符数
            "pattern": [],
            "ten": 0,
            //点数(this.isOya=undefined場合，計算不能)
            "name": "",
            //例:'満貫'、'跳満'、'倍満'、'三倍満'、'数え役満'
            "text": "",
            //結果text 例:'30符4飜'、'40符4飜 満貫'、'6倍役満'
            "oya": [0, 0, 0],
            //親家得点 例:[2600,2600,2600]、[7700]
            "ko": [0, 0, 0],
            //子家得点 例:[3900,2000,2000]、[7700]
            "error": true
            //input error
          };
          this.finalResult;
          this.hairi = true;
          this.settings = {
            allLocalYaku: false,
            localYaku: [],
            disabledYaku: [],
            multiYakuman: true,
            wyakuman: true,
            kuitan: true,
            aka: true,
            sanma: false,
            sanmaBisection: false,
            noYakuFu: false,
            noYakuDora: false,
            doubleWindFu: false,
            rinshanFu: true,
            kiriageMangan: false,
            kazoeYakuman: true,
            ryuuiisouHatsu: false,
            otakazePei: false
          };
          Object.assign(this.settings, settings);
          if (typeof data !== "string")
            return;
          data = data.toLowerCase();
          let arr = data.split("+");
          let hai = arr.shift();
          for (let v of arr) {
            if (v[0] === "n")
              this.nukidora = Number(v.substr(1));
            else if (v.startsWith("xy"))
              this.extraYaku = Number(v.substr(2));
            else if (v.startsWith("xm"))
              this.extraYakuman = Number(v.substr(2));
            else if (v.startsWith("xd"))
              this.extraDora = Number(v.substr(2));
            else if (!v.includes("m") && !v.includes("p") && !v.includes("s") && !v.includes("z"))
              this.extra = v;
            else if (v[0] === "d")
              this.dora = parse(v.substr(1)).res;
            else if (v[0] === "u")
              this.uradora = parse(v.substr(1)).res;
            else if (isHai(v)) {
              hai += v;
              this.isTsumo = false;
            } else {
              let tmp2 = [];
              for (let vv of v) {
                if (MPSZ.includes(vv)) {
                  for (let k in tmp2)
                    tmp2[k] += vv;
                  if (isFuro(tmp2))
                    this.furo.push(tmp2.sort());
                  tmp2 = [];
                } else {
                  if (vv === "0")
                    vv = "5", this.aka++;
                  tmp2.push(vv);
                }
              }
            }
          }
          for (let v of this.furo) v.furo = true;
          let tmp = parse(hai);
          this.hai = tmp.res;
          this.aka += tmp.aka;
          this.agari = this.hai.slice(-1)[0];
          if (this.hai.length % 3 === 0)
            return;
          if (this.hai.length + this.furo.length * 3 > 14)
            return;
          for (let v of this.hai) {
            let n = parseInt(v);
            let i = MPSZ.indexOf(v.replace(n, ""));
            this.haiArray[i][n - 1]++;
          }
          let kaze = this.extra.replace(/[a-z]/g, "");
          if (kaze.length === 1)
            this.jikaze = parseInt(kaze);
          if (kaze.length > 1) {
            this.bakaze = parseInt(kaze[0]);
            this.jikaze = parseInt(kaze[1]);
          }
          if (this.jikaze === 1)
            this.isOya = true;
          else
            this.isOya = false;
          this.tmpResult.error = false;
          this.finalResult = JSON.parse(JSON.stringify(this.tmpResult));
        }
        /**
         * 門前判定
         */
        isMenzen() {
          for (let v of this.furo)
            if (v.length > 2)
              return false;
          return true;
        }
        /**
         * dora枚数計算
         */
        calcDora() {
          let dora = this.calcDoraSet(false);
          let uradora = "立直" in this.tmpResult.yaku || "ダブル立直" in this.tmpResult.yaku ? this.calcDoraSet(true) : 0;
          if (dora) {
            this.tmpResult.han += dora;
            this.tmpResult.yaku["ドラ"] = dora + "飜";
          }
          if (uradora) {
            this.tmpResult.han += uradora;
            this.tmpResult.yaku["裏ドラ"] = uradora + "飜";
          }
          if (this.settings.aka && this.aka) {
            this.tmpResult.han += this.aka;
            this.tmpResult.yaku["赤ドラ"] = this.aka + "飜";
          }
          if (this.nukidora) {
            this.tmpResult.han += this.nukidora;
            this.tmpResult.yaku["抜きドラ"] = this.nukidora + "飜";
          }
          if (this.extraDora) {
            this.tmpResult.han += this.extraDora;
            this.tmpResult.yaku["他のドラ"] = this.extraDora + "飜";
          }
        }
        calcDoraSet(isUra) {
          let set = isUra ? this.uradora : this.dora;
          let dora = 0;
          for (let v of this.hai) {
            for (let vv of set) {
              if (v === vv)
                dora++;
            }
          }
          for (let v of this.furo) {
            if (v.length === 2)
              v = v.concat(v);
            for (let vv of v) {
              for (let vvv of set) {
                if (vvv === vv)
                  dora++;
              }
            }
          }
          for (let vv of set) {
            if (vv == "4z") {
              dora += this.nukidora;
            }
          }
          return dora;
        }
        /**
         * 符計算
         */
        calcFu() {
          let fu = 0;
          let pattern = [];
          if (this.tmpResult.yaku["七対子"]) {
            fu = 25;
            pattern.push({ t: "chiitoi", fu: 25 });
          } else if (this.tmpResult.yaku["平和"]) {
            fu = this.isTsumo ? 20 : 30;
            pattern.push({ t: "base", fu: 20 });
            if (this.isTsumo) {
              pattern.push({ t: "pinfuTsumo", fu: 0 });
            } else {
              pattern.push({ t: "closedRon", fu: 10 });
            }
          } else {
            fu = 20;
            pattern.push({ t: "base", fu: 20 });
            let agariWait = null;
            let agariPattern = null;
            if (!this.isTsumo && this.isMenzen()) {
              fu += 10;
              pattern.push({ t: "closedRon", fu: 10 });
            }
            for (let v of this.currentPattern) {
              if (typeof v === "string") {
                if (v.includes("z")) {
                  let n = parseInt(v);
                  if ([5, 6, 7].includes(n)) {
                    fu += 2;
                    pattern.push({ t: "yakuhaiPair", double: false, fu: 2, v });
                  } else if (this.bakaze === n || this.jikaze === n || this.settings.otakazePei && n === 4) {
                    fu += 2;
                    if (this.settings.doubleWindFu && (n === this.bakaze && this.bakaze === this.jikaze || this.settings.otakazePei && n === 4 && this.jikaze === 4)) {
                      fu += 2;
                      pattern.push({ t: "yakuhaiPair", double: true, fu: 4, v });
                    } else {
                      pattern.push({ t: "yakuhaiPair", double: false, fu: 2, v });
                    }
                  }
                }
                if (this.agari === v) {
                  agariWait = "tanki";
                  agariPattern = v;
                }
              } else {
                if (v.length === 4) {
                  fu += is19(v[0]) ? 16 : 8;
                  pattern.push({ t: "quad", yaochuu: is19(v[0]), open: true, fu: is19(v[0]) ? 16 : 8, v });
                } else if (v.length === 2) {
                  fu += is19(v[0]) ? 32 : 16;
                  pattern.push({ t: "quad", yaochuu: is19(v[0]), open: false, fu: is19(v[0]) ? 32 : 16, v });
                } else if (v.length === 1) {
                  fu += is19(v[0]) ? 8 : 4;
                  pattern.push({ t: "triplet", yaochuu: is19(v[0]), open: false, fu: is19(v[0]) ? 8 : 4, v });
                  if (!agariWait && v[0] === this.agari) {
                    agariWait = "shanpon";
                    agariPattern = v;
                  }
                } else if (v.length === 3 && v[0] === v[1]) {
                  fu += is19(v[0]) ? 4 : 2;
                  pattern.push({ t: "triplet", yaochuu: is19(v[0]), open: true, fu: is19(v[0]) ? 4 : 2, v });
                  if (!agariWait && v[0] === this.agari) {
                    agariWait = "shanpon";
                    agariPattern = v;
                  }
                } else if (!agariWait && !v.furo) {
                  if (v[1] === this.agari) {
                    agariWait = "kanchan";
                    agariPattern = v;
                  } else if (v[0] === this.agari && parseInt(v[2]) === 9) {
                    agariWait = "penchan";
                    agariPattern = v;
                  } else if (v[2] === this.agari && parseInt(v[0]) === 1) {
                    agariWait = "penchan";
                    agariPattern = v;
                  } else if (v[0] === this.agari || v[2] === this.agari) {
                    agariWait = "ryanmen";
                    agariPattern = v;
                  }
                }
              }
            }
            if (agariWait === "kanchan" || agariWait === "penchan" || agariWait === "tanki") {
              fu += 2;
              pattern.push({ t: "wait", w: agariWait, fu: 2, v: agariPattern });
            } else {
              pattern.push({ t: "wait", w: agariWait, fu: 0, v: agariPattern });
            }
            if (this.isTsumo) {
              if (this.tmpResult.yaku["嶺上開花"]) {
                if (this.settings.rinshanFu) {
                  fu += 2;
                  pattern.push({ t: "tsumo", fu: 2 });
                } else {
                  pattern.push({ t: "rinshanTsumo", fu: 0 });
                }
              } else {
                fu += 2;
                pattern.push({ t: "tsumo", fu: 2 });
              }
            }
            fu = ceil10(fu);
            if (fu < 30) {
              fu = 30;
              pattern.push({ t: "openPinfu", fu: 2 });
            }
          }
          this.tmpResult.fu = fu;
          this.tmpResult.pattern = pattern;
        }
        /**
         * 点数計算
         */
        calcTen() {
          this.tmpResult.name = "";
          let base;
          this.tmpResult.text = `(${KAZE2[this.bakaze]}場`;
          this.tmpResult.text += KAZE2[this.jikaze] + "家)";
          this.tmpResult.text += this.isTsumo ? "自摸" : "栄和";
          if (this.tmpResult.yakuman) {
            base = 8e3 * (this.settings.multiYakuman ? this.tmpResult.yakuman : 1);
            this.tmpResult.name = this.tmpResult.yakuman > 1 ? this.tmpResult.yakuman + "倍役満" : "役満";
          } else {
            base = this.tmpResult.fu * Math.pow(2, this.tmpResult.han + 2);
            this.tmpResult.text += " " + this.tmpResult.fu + "符" + this.tmpResult.han + "飜";
            if (this.settings.kiriageMangan ? base >= 1920 : base > 2e3) {
              if (this.settings.kazoeYakuman && this.tmpResult.han >= 13) {
                base = 8e3;
                this.tmpResult.name = "数え役満";
              } else if (this.tmpResult.han >= 11) {
                base = 6e3;
                this.tmpResult.name = "三倍満";
              } else if (this.tmpResult.han >= 8) {
                base = 4e3;
                this.tmpResult.name = "倍満";
              } else if (this.tmpResult.han >= 6) {
                base = 3e3;
                this.tmpResult.name = "跳満";
              } else {
                base = 2e3;
                this.tmpResult.name = "満貫";
              }
            }
          }
          this.tmpResult.text += (this.tmpResult.name ? " " : "") + this.tmpResult.name;
          if (this.isTsumo) {
            this.tmpResult.oya = [ceil100(base * 2), ceil100(base * 2), ceil100(base * 2)];
            this.tmpResult.ko = [ceil100(base * 2), ceil100(base), ceil100(base)];
            if (this.settings.sanma) {
              this.tmpResult.oya.pop();
              this.tmpResult.ko.pop();
              if (this.settings.sanmaBisection) {
                let halfNorthOya = ceil100(ceil100(base * 2) / 2);
                for (let i = 0; i < this.tmpResult.oya.length; i++) {
                  this.tmpResult.oya[i] += halfNorthOya;
                }
                let halfNorthKo = ceil100(ceil100(base) / 2);
                for (let i = 0; i < this.tmpResult.ko.length; i++) {
                  this.tmpResult.ko[i] += halfNorthKo;
                }
              }
            }
          } else {
            this.tmpResult.oya = [ceil100(base * 6)];
            this.tmpResult.ko = [ceil100(base * 4)];
          }
          this.tmpResult.ten = this.isOya ? this.tmpResult.oya.reduce((a, b) => a + b, 0) : this.tmpResult.ko.reduce((a, b) => a + b, 0);
          this.tmpResult.text += " " + this.tmpResult.ten + "点";
          if (this.isTsumo) {
            this.tmpResult.text += "(";
            if (this.isOya)
              this.tmpResult.text += this.tmpResult.oya[0] + "all";
            else
              this.tmpResult.text += this.tmpResult.ko[0] + "," + this.tmpResult.ko[1];
            this.tmpResult.text += ")";
          }
        }
        /**
         * 手役計算
         */
        calcYaku() {
          this.tmpResult.yaku = {};
          this.tmpResult.yakuman = 0;
          this.tmpResult.han = 0;
          if (this.extraYakuman) {
            this.tmpResult.yaku["他の役満"] = this.extraYakuman > 1 ? this.extraYakuman + "倍役満" : "役満";
            this.tmpResult.yakuman += this.extraYakuman;
          } else if (this.extraYaku) {
            this.tmpResult.yaku["他の役"] = this.extraYaku + "飜";
            this.tmpResult.han += this.extraYaku;
          }
          for (let k in YAKU) {
            let v = YAKU[k];
            if (this.settings.disabledYaku.includes(k))
              continue;
            if (v.isLocal && !this.settings.allLocalYaku && !this.settings.localYaku.includes(k))
              continue;
            if (this.tmpResult.yakuman && !v.yakuman)
              continue;
            if (v.isMenzenOnly && !this.isMenzen())
              continue;
            if (v.check(this)) {
              if (v.yakuman) {
                let n = this.settings.wyakuman ? v.yakuman : 1;
                this.tmpResult.yakuman += n;
                this.tmpResult.yaku[k] = n > 1 ? "2倍役満" : "役満";
              } else {
                let n = v.han;
                if (v.isFuroMinus && !this.isMenzen())
                  n--;
                this.tmpResult.yaku[k] = n + "飜";
                this.tmpResult.han += n;
              }
            }
          }
        }
        setHairi(hairi) {
          this.hairi = hairi;
        }
        /**
         * main
         */
        calc() {
          if (this.tmpResult.error) {
            return this.tmpResult;
          }
          this.tmpResult.isAgari = agari.checkAll(this.haiArray);
          if (!this.tmpResult.isAgari || this.hai.length + this.furo.length * 3 !== 14) {
            if (this.hairi) {
              this.tmpResult.hairi = syanten.hairi(this.haiArray);
              this.tmpResult.hairi7and13 = syanten.hairi(this.haiArray, true);
            }
            return this.tmpResult;
          }
          this.finalResult.isAgari = true;
          this.agariPatterns = agari(this.haiArray);
          if (!this.agariPatterns.length)
            this.agariPatterns.push([]);
          for (let v of this.agariPatterns) {
            if (!this.isTsumo) {
              for (let k in v) {
                let vv = v[k];
                if (vv.length === 1 && vv[0] === this.agari) {
                  let i = MPSZ.indexOf(this.agari[1]);
                  if (this.haiArray[i][parseInt(this.agari) - 1] < 4)
                    v[k] = [vv[0], vv[0], vv[0]];
                }
              }
            }
            this.currentPattern = v.concat(this.furo);
            this.calcYaku();
            if (!this.tmpResult.yakuman && !this.tmpResult.han && !this.settings.noYakuDora && !this.settings.noYakuFu)
              continue;
            if (this.tmpResult.han) {
              this.tmpResult.noYaku = false;
              this.calcDora();
              this.calcFu();
            } else if (!this.tmpResult.yakuman) {
              if (this.settings.noYakuDora) {
                this.calcDora();
              }
              if (this.settings.noYakuFu) {
                this.calcFu();
              }
            }
            this.calcTen();
            if (this.tmpResult.ten > this.finalResult.ten)
              this.finalResult = JSON.parse(JSON.stringify(this.tmpResult));
            else if (this.tmpResult.ten === this.finalResult.ten && this.tmpResult.yakuman > this.finalResult.yakuman)
              this.finalResult = JSON.parse(JSON.stringify(this.tmpResult));
            else if (this.tmpResult.ten === this.finalResult.ten && this.tmpResult.han > this.finalResult.han)
              this.finalResult = JSON.parse(JSON.stringify(this.tmpResult));
          }
          return this.finalResult;
        }
      };
      module.exports = Riichi;
    }
  });

  // src/core.js
  var require_core = __commonJS({
    "src/core.js"(exports, module) {
      var Riichi = require_riichi();
      var libFu = Riichi.prototype.calcFu;
      Riichi.prototype.calcFu = function() {
        libFu.call(this);
        const res = this.tmpResult, w = this.agari, wait = res.pattern.find((p) => p.t === "wait");
        if (!wait || wait.fu) return;
        if (!this.isTsumo && wait.w === "shanpon" && wait.v.length === 3) return;
        for (const v of this.currentPattern) {
          if (typeof v === "string" || v.furo || v.length !== 3 || v[0] === v[1]) continue;
          const kind = v[1] === w ? "kanchan" : v[0] === w && v[2][0] === "9" || v[2] === w && v[0][0] === "1" ? "penchan" : null;
          if (!kind) continue;
          Object.assign(wait, { w: kind, fu: 2, v });
          res.pattern = res.pattern.filter((p) => p.t !== "openPinfu");
          res.fu = Math.max(30, Math.ceil(res.pattern.reduce((a, p) => a + p.fu, 0) / 10) * 10);
          return;
        }
      };
      var T2 = /^([0-9][mps]|[1-7]z)$/;
      var YAKU_KO = { 国士無双十三面待ち: "국사무쌍 13면", 国士無双: "국사무쌍", 純正九蓮宝燈: "순정구련보등", 九蓮宝燈: "구련보등", 四暗刻単騎待ち: "스안커 단기", 四暗刻: "스안커", 大四喜: "대사희", 小四喜: "소사희", 大三元: "대삼원", 字一色: "자일색", 緑一色: "녹일색", 清老頭: "청노두", 四槓子: "스깡쯔", 天和: "천화", 地和: "지화", 清一色: "청일색", 混一色: "혼일색", 二盃口: "량페코", 純全帯么九: "준찬타", 混全帯么九: "찬타", 対々和: "또이또이", 混老頭: "혼노두", 三槓子: "산깡쯔", 小三元: "소삼원", 三色同刻: "삼색동각", 三暗刻: "산안커", 七対子: "치또이쯔", ダブル立直: "더블리치", 一気通貫: "일기통관", 三色同順: "삼색동순", 断么九: "탕야오", 平和: "핑후", 一盃口: "이페코", 門前清自摸和: "멘젠쯔모", 立直: "리치", 一発: "일발", 嶺上開花: "영상개화", 搶槓: "창깡", 海底摸月: "해저로월", 河底撈魚: "하저로어", 場風東: "장풍 동", 場風南: "장풍 남", 場風西: "장풍 서", 場風北: "장풍 북", 自風東: "자풍 동", 自風南: "자풍 남", 自風西: "자풍 서", 自風北: "자풍 북", 役牌白: "역패 백", 役牌発: "역패 발", 役牌中: "역패 중", ドラ: "도라", 裏ドラ: "뒷도라", 赤ドラ: "적도라" };
      var norm2 = (t) => t[0] === "0" ? "5" + t[1] : t;
      function doraOf(ind) {
        const n = +norm2(ind)[0], s = ind[1];
        if (s !== "z") return n % 9 + 1 + s;
        return (n <= 4 ? n % 4 + 1 : n === 7 ? 5 : n + 1) + s;
      }
      var order = (t) => "mpsz".indexOf(t[1]) * 20 + +norm2(t)[0] * 2 - (t[0] === "0");
      var sortTiles2 = (a) => a.slice().sort((x, y) => order(x) - order(y));
      var isMenzen2 = (q) => q.melds.every((m) => m.type === "ankan");
      function blank2() {
        return { hand: [], win: null, melds: [], dora: [], ura: [], tsumo: false, bakaze: 1, jikaze: 2, riichi: 0, honba: 0, ippatsu: false, haitei: false, kan: false, first: false, memo: "" };
      }
      function meldOk(m) {
        if (!m || !Array.isArray(m.tiles) || !m.tiles.every((t) => T2.test(t))) return false;
        const n = m.tiles.map(norm2);
        const same = n.every((t) => t === n[0]);
        if (m.type === "pon") return n.length === 3 && same;
        if (m.type === "minkan" || m.type === "ankan") return n.length === 4 && same;
        if (m.type !== "chi" || n.length !== 3 || n[0][1] === "z") return false;
        const s = sortTiles2(n);
        return s.every((t) => t[1] === s[0][1]) && +s[1][0] === +s[0][0] + 1 && +s[2][0] === +s[0][0] + 2;
      }
      var tileKo = (t) => t[1] === "z" ? ["동", "남", "서", "북", "백", "발", "중"][+t[0] - 1] : norm2(t)[0] + { m: "만", p: "통", s: "삭" }[t[1]];
      var YAKU_DESC2 = {
        리치: "멘젠 텐파이에서 선언",
        더블리치: "첫 순에 선언한 리치",
        일발: "리치 후 한 순 안에 화료",
        멘젠쯔모: "울지 않고 직접 뽑아 화료",
        핑후: "슌쯔 4개 + 역패 아닌 머리 + 양면 대기",
        탕야오: "2~8 수패로만 구성",
        이페코: "같은 슌쯔 2개 (멘젠)",
        량페코: "이페코 2쌍 (멘젠)",
        "장풍 동": "장풍패 커쯔",
        "장풍 남": "장풍패 커쯔",
        "장풍 서": "장풍패 커쯔",
        "장풍 북": "장풍패 커쯔",
        "자풍 동": "자풍패 커쯔",
        "자풍 남": "자풍패 커쯔",
        "자풍 서": "자풍패 커쯔",
        "자풍 북": "자풍패 커쯔",
        "역패 백": "백 커쯔",
        "역패 발": "발 커쯔",
        "역패 중": "중 커쯔",
        치또이쯔: "서로 다른 머리 7개",
        또이또이: "커쯔(깡쯔) 4개",
        산안커: "안커 3개",
        산깡쯔: "깡 3번",
        삼색동순: "세 종류로 같은 숫자 슌쯔",
        삼색동각: "세 종류로 같은 숫자 커쯔",
        일기통관: "한 종류로 123·456·789",
        찬타: "모든 몸통·머리에 1·9·자패",
        준찬타: "모든 몸통·머리에 1·9 (자패 없음)",
        혼노두: "1·9·자패로만 구성",
        소삼원: "삼원패 커쯔 2개 + 머리",
        혼일색: "한 종류 수패 + 자패",
        청일색: "한 종류 수패만",
        영상개화: "깡 뒤 영상패로 화료",
        창깡: "남의 가깡패로 론",
        해저로월: "마지막 패 쯔모",
        하저로어: "마지막 버림패 론",
        도라: "도라표시패의 다음 패",
        뒷도라: "리치 화료 때 여는 도라",
        적도라: "빨간 5"
      };
      var WAIT = { ryanmen: "양면", kanchan: "간짱", penchan: "변짱", tanki: "단기", shanpon: "샤보" };
      var up1002 = (n) => Math.ceil(n / 100) * 100;
      var Calc = class extends Riichi {
        calcTen() {
          super.calcTen();
          this.tmpResult.sets = this.currentPattern.map((v) => Array.isArray(v) ? [...v] : v);
        }
      };
      var hasFinal = (w) => (w.charCodeAt(w.length - 1) - 44032) % 28 > 0;
      var josa2 = (w, a, b) => w + (hasFinal(w) ? a : b);
      var SUIT_KO = { m: "만", p: "통", s: "삭" };
      var isSeq = (g) => g.length === 3 && norm2(g[0]) !== norm2(g[1]);
      var groupKo = (g) => isSeq(g) ? g.map((t) => norm2(t)[0]).join("") + SUIT_KO[g[0][1]] : `${tileKo(g[0])} ${g.length === 2 || g.length === 4 ? "깡" : "3장"}`;
      function reasons(r, q) {
        const all = [...q.hand, q.win, ...q.melds.flatMap((m) => m.tiles)].map(norm2);
        const sets = (r.sets || []).filter(Array.isArray), pair = (r.sets || []).find((v) => typeof v === "string");
        const seqs = sets.filter(isSeq), trips = sets.filter((g) => !isSeq(g));
        const list = (a) => a.map(groupKo).join(", ");
        const count = (t) => all.filter((x) => x === t).length;
        const suit = [...new Set(all.filter((t) => t[1] !== "z").map((t) => SUIT_KO[t[1]]))].join("");
        const honors = [...new Set(all.filter((t) => t[1] === "z"))].map(tileKo).join("·");
        const dup = () => {
          const seen = {};
          for (const g of seqs) {
            const k = groupKo(g);
            seen[k] = (seen[k] || 0) + 1;
          }
          return Object.keys(seen).filter((k) => seen[k] > 1);
        };
        const sameNum = (arr) => {
          for (const g of arr) {
            const n = norm2(g[0])[0];
            const hit = ["m", "p", "s"].map((s) => arr.find((x) => norm2(x[0]) === n + s));
            if (hit.every(Boolean)) return list(hit);
          }
          return "";
        };
        const straight = () => {
          for (const s of ["m", "p", "s"]) if ([1, 4, 7].every((n) => seqs.some((g) => norm2(g[0]) === n + s))) return `123·456·789${SUIT_KO[s]}`;
          return "";
        };
        const withEnd = () => `${list(sets)}, 머리 ${tileKo(pair || q.win)}`;
        const wind = (i) => `${KAZE_KO[i - 1]} 3장이 있고, ${KAZE_KO[i - 1]}`;
        const waitSet = (r.pattern || []).find((p) => p.t === "wait");
        return {
          리치: "리치를 선언하고 화료했어요.",
          더블리치: "첫 순에 리치를 선언했어요.",
          일발: "리치한 뒤 한 순이 돌기 전에 화료했어요.",
          멘젠쯔모: "한 번도 울지 않고 화료패를 직접 뽑았어요.",
          해저로월: "마지막 패를 쯔모해서 화료했어요.",
          하저로어: "마지막에 버려진 패로 론했어요.",
          영상개화: "깡을 하고 가져온 패로 화료했어요.",
          창깡: "상대가 가깡하는 패로 론했어요.",
          천화: "친이 처음 받은 14장으로 화료했어요.",
          지화: "자가 첫 쯔모로 화료했어요.",
          핑후: `몸통 4개가 모두 슌쯔(${list(seqs)})이고, 머리 ${pair ? josa2(tileKo(pair), "은", "는") : ""} 역패가 아니에요. ${waitSet && waitSet.v ? groupKo(waitSet.v) + "를 " : ""}양면으로 기다려 ${tileKo(q.win)}에 화료했어요.`,
          탕야오: "모든 패가 2~8 수패예요. 1·9와 자패가 하나도 없어요.",
          이페코: `같은 슌쯔 ${josa2(dup()[0] || "", "이", "가")} 2개 있고, 울지 않았어요.`,
          량페코: `같은 슌쯔 2개짜리가 두 쌍(${dup().join(", ")})이에요.`,
          "장풍 동": wind(1) + "이 장풍이에요.",
          "장풍 남": wind(2) + "이 장풍이에요.",
          "장풍 서": wind(3) + "가 장풍이에요.",
          "장풍 북": wind(4) + "이 장풍이에요.",
          "자풍 동": wind(1) + "이 내 자풍이에요.",
          "자풍 남": wind(2) + "이 내 자풍이에요.",
          "자풍 서": wind(3) + "가 내 자풍이에요.",
          "자풍 북": wind(4) + "이 내 자풍이에요.",
          "역패 백": "백이 3장 모였어요.",
          "역패 발": "발이 3장 모였어요.",
          "역패 중": "중이 3장 모였어요.",
          치또이쯔: `서로 다른 머리가 7개예요: ${[...new Set(all)].map(tileKo).join(", ")}.`,
          또이또이: `몸통 4개가 모두 커쯔·깡쯔예요: ${list(trips)}.`,
          산안커: `내 힘으로 만든 커쯔·안깡이 3개 있어요 (${list(trips)} 중에서).`,
          산깡쯔: "깡을 3번 했어요.",
          삼색동순: `만·통·삭에 같은 숫자 슌쯔가 있어요: ${sameNum(seqs)}.`,
          삼색동각: `만·통·삭에 같은 숫자 커쯔가 있어요: ${sameNum(trips)}.`,
          일기통관: `한 종류로 1부터 9까지 이어져요: ${straight()}.`,
          찬타: `모든 몸통과 머리에 1·9 또는 자패가 들어 있어요: ${withEnd()}.`,
          준찬타: `모든 몸통과 머리에 1 또는 9가 들어 있고 자패는 없어요: ${withEnd()}.`,
          혼노두: "1·9와 자패만으로 만들었어요.",
          소삼원: `백·발·중 가운데 2개는 3장, 1개는 머리예요 (백 ${count("5z")}장, 발 ${count("6z")}장, 중 ${count("7z")}장).`,
          혼일색: `수패는 ${suit}수 한 종류뿐이고, 나머지는 자패(${honors})예요.`,
          청일색: `모든 패가 ${suit}수 한 종류예요.`,
          국사무쌍: "1·9·자패 13종류를 모두 모았어요.",
          "국사무쌍 13면": "13종류를 1장씩 갖춘 13면 대기였어요.",
          스안커: "내 힘으로 만든 커쯔가 4개예요.",
          "스안커 단기": "안커 4개에 머리 단기 대기였어요.",
          대삼원: "백·발·중이 모두 3장씩이에요.",
          소사희: "동남서북 중 3개는 커쯔, 1개는 머리예요.",
          대사희: "동남서북이 모두 커쯔예요.",
          자일색: "자패만으로 만들었어요.",
          녹일색: "녹색 패(2·3·4·6·8삭, 발)만 썼어요.",
          청노두: "1·9 수패만으로 만들었어요.",
          구련보등: "한 종류로 1112345678999 모양이에요.",
          순정구련보등: "구련보등 9면 대기였어요.",
          스깡쯔: "깡을 4번 했어요."
        };
      }
      var KAZE_KO = ["동", "남", "서", "북"];
      var keyOf = (v) => [].concat(v).map(norm2).join();
      function fuLines(pattern, q) {
        const lines = [];
        for (const p of pattern) {
          const t = p.v ? tileKo(Array.isArray(p.v) ? p.v[0] : p.v) : "";
          if (p.t === "base") lines.push(["기본 부", p.fu, "화료하면 누구나 받고 시작하는 부예요."]);
          else if (p.t === "chiitoi") lines.push(["치또이쯔", 25, "치또이쯔는 다른 부를 더하지 않고 25부로 고정이에요."]);
          else if (p.t === "closedRon") lines.push(["멘젠 론", 10, "멘젠(한 번도 울지 않은 손패)로 론해서 10부가 붙어요."]);
          else if (p.t === "tsumo") lines.push(["쯔모", 2, "쯔모는 화료패를 내가 직접 뽑는 거예요. 2부가 붙어요."]);
          else if (p.t === "pinfuTsumo") lines.push(["핑후 쯔모", 0, "핑후로 쯔모하면 쯔모 2부를 붙이지 않고 20부예요."]);
          else if (p.t === "rinshanTsumo") lines.push(["영상 쯔모", 0, "이 룰에서는 영상패 쯔모에 부가 없어요."]);
          else if (p.t === "openPinfu") lines.push(["울어서 만든 핑후 모양", 10, "울었고 붙은 부가 하나도 없으면 30부로 쳐요."]);
          else if (p.t === "yakuhaiPair") lines.push([`머리 ${t}`, p.fu, p.double ? "머리는 같은 패 2장이에요. 장풍이면서 자풍인 패(연풍패)라 2부씩 두 번, 4부가 붙어요." : "머리는 같은 패 2장이에요. 역패(삼원패·장풍·자풍)를 머리로 써서 2부가 붙어요.", keyOf(p.v)]);
          else if (p.t === "quad" || p.t === "triplet") {
            const quad = p.t === "quad";
            const name = quad ? p.open ? "명깡" : "안깡" : p.open ? "밍커" : "안커";
            const byRon = !quad && p.open && !q.melds.some((m) => norm2(m.tiles[0]) === norm2(p.v[0]) && m.type === "pon");
            const base = quad ? p.open ? 8 : 16 : p.open ? 2 : 4;
            const made = quad ? p.open ? "남의 패를 받아 깡했어요" : "내 패만으로 깡했어요" : byRon ? "론한 패로 완성해서 운 것(밍커)으로 쳐요" : p.open ? "퐁해서 만들었어요" : "내 손패에서 만들었어요";
            const what = { 안커: "안커는 남의 패 없이 내 손패에서 모은 같은 패 3장이에요", 밍커: "밍커는 남의 패를 받아 완성한 같은 패 3장이에요", 안깡: "안깡은 내 손패의 같은 패 4장으로 한 깡이에요", 명깡: "명깡은 남의 패를 쓴 같은 패 4장 깡이에요" }[name];
            lines.push([`${t} ${name}`, p.fu, `${what}. ${made}. ${josa2(name, "은", "는")} ${base}부${p.yaochuu ? `이고, 1·9·자패라 2배인 ${base * 2}부예요.` : "예요 (2~8 수패)."}`, keyOf(p.v)]);
          } else if (p.t === "wait" && p.w) {
            const note = { ryanmen: "양면은 23처럼 이어진 두 장이 1이나 4를 기다리는 모양이에요. 양쪽 두 종류를 기다리는 모양이라 부가 없어요.", shanpon: "샤보는 같은 패 2장짜리가 두 쌍인 모양이에요. 두 머리 중 하나가 커쯔가 되는 대기는 부가 없어요.", kanchan: "간짱은 46처럼 사이가 빈 모양이에요. 가운데 빠진 한 종류만 기다려서 2부예요.", penchan: "변짱은 끝이 막힌 모양이에요. 12에서 3, 89에서 7처럼 한쪽만 기다려서 2부예요.", tanki: "단기는 몸통 4개가 다 되고 한 장만 남은 모양이에요. 머리 한 장을 기다려서 2부예요." }[p.w];
            lines.push([`${WAIT[p.w]} 대기 (${tileKo(q.win)})`, p.fu, note, "win"]);
          }
        }
        return lines;
      }
      function scoreLines(r, q) {
        const oya = q.jikaze === 1, lines = [];
        let base;
        if (r.yakuman) {
          base = 8e3 * r.yakuman;
          lines.push(`역만: 기본점 ${base}`);
        } else {
          const raw = r.fu * 2 ** (r.han + 2);
          if (raw > 2e3) {
            base = r.han >= 13 ? 8e3 : r.han >= 11 ? 6e3 : r.han >= 8 ? 4e3 : r.han >= 6 ? 3e3 : 2e3;
            lines.push(r.han >= 5 ? `${r.han}판은 부수와 상관없이 기본점 ${base}` : `${r.fu} × 2^(${r.han}+2) = ${raw}, 2000을 넘어 만관 (기본점 2000)`);
          } else {
            base = raw;
            lines.push(`기본점 = 부 × 2^(판+2) = ${r.fu} × ${2 ** (r.han + 2)} = ${raw}`);
          }
        }
        const part = (m) => `${base} × ${m} = ${base * m}${up1002(base * m) !== base * m ? ` → ${up1002(base * m)}` : ""}`;
        if (!q.tsumo) lines.push(`${oya ? "친" : "자"} 론: ${part(oya ? 6 : 4)}`);
        else if (oya) lines.push(`친 쯔모: 한 사람당 ${part(2)}`, `합계 ${up1002(base * 2)} × 3 = ${r.ten}`);
        else lines.push(`자 쯔모: 친은 ${part(2)}`, `다른 자는 ${part(1)}`, `합계 ${up1002(base * 2)} + ${up1002(base)} × 2 = ${r.ten}`);
        if (!q.tsumo || !oya) lines.push("100점 미만은 올림");
        return lines;
      }
      function payText(han, fu, q) {
        const base = han >= 13 ? 8e3 : han >= 11 ? 6e3 : han >= 8 ? 4e3 : han >= 6 ? 3e3 : han >= 5 ? 2e3 : Math.min(2e3, fu * 2 ** (han + 2));
        const oya = q.jikaze === 1, x = q.honba || 0;
        if (!q.tsumo) return `${up1002(base * (oya ? 6 : 4)) + 300 * x}`;
        if (oya) return `${up1002(base * 2) + 100 * x} 올`;
        return `${up1002(base) + 100 * x} / ${up1002(base * 2) + 100 * x}`;
      }
      function groupsOf(r, q, names) {
        const pool = [...q.hand, q.win, ...q.melds.flatMap((m) => m.tiles)];
        const take = (t) => {
          const i = pool.findIndex((x) => norm2(x) === norm2(t));
          return i < 0 ? t : pool.splice(i, 1)[0];
        };
        const key = (v) => [].concat(v).map(norm2).join();
        const sets = names.includes("치또이쯔") ? [...new Set(sortTiles2(pool).map(norm2))] : r.sets || [];
        const groups = sets.map((v) => {
          const a = [].concat(v);
          const full = typeof v === "string" ? [v, v] : a.length === 1 ? [a[0], a[0], a[0]] : a.length === 2 ? [a[0], a[0], a[0], a[0]] : a;
          const pair = full.length === 2, seq = !pair && isSeq(full);
          return { key: key(v), pair, seq, tiles: sortTiles2(full.map(take)), name: pair ? "머리" : seq ? "슌쯔" : "커쯔", fu: 0, yaku: [], wait: "", closedTrip: false, called: "" };
        });
        if (!groups.length || pool.length) return { groups: [], whole: names };
        for (const p of r.pattern || []) {
          if (!["triplet", "quad", "yakuhaiPair", "wait"].includes(p.t)) continue;
          const g = groups.find((x) => x.key === key(p.v));
          if (!g) continue;
          g.fu += p.fu;
          if (p.t === "triplet" || p.t === "quad") {
            g.name = p.t === "quad" ? p.open ? "명깡" : "안깡" : p.open ? "밍커" : "안커";
            g.closedTrip = !p.open;
          }
          if (p.t === "yakuhaiPair") g.name = "역패 머리";
          if (p.t === "wait" && p.w) g.wait = WAIT[p.w] + " 대기";
        }
        for (const m of q.melds) {
          const k = sortTiles2(m.tiles).map(norm2).join(), same = groups.filter((x) => !x.called && x.tiles.map(norm2).join() === k), g = same.find((x) => !x.wait) || same[0];
          if (g) g.called = m.type;
        }
        const win = norm2(q.win);
        if (names.includes("핑후")) {
          const g = groups.find((x) => x.seq && (norm2(x.tiles[0]) === win && +win[0] < 7 || norm2(x.tiles[2]) === win && +win[0] > 3));
          if (g) g.wait = "양면 대기";
        }
        if (names.includes("치또이쯔")) {
          const g = groups.find((x) => x.key === win);
          if (g) g.wait = "단기 대기";
        }
        const winG = groups.find((g) => g.wait) || groups.find((g) => !g.called && g.tiles.some((t) => norm2(t) === win));
        if (winG) {
          winG.win = true;
          if (!winG.tiles.includes(q.win)) {
            const other = groups.find((g) => g.tiles.includes(q.win)), i = winG.tiles.findIndex((t) => norm2(t) === win);
            if (other && i >= 0) {
              const j = other.tiles.indexOf(q.win);
              [winG.tiles[i], other.tiles[j]] = [other.tiles[j], winG.tiles[i]];
            }
          }
        }
        const first = (g) => norm2(g.tiles[0]);
        const mark = (name, list) => list.forEach((g) => g.yaku.push(name));
        const seqs = groups.filter((g) => g.seq), trips = groups.filter((g) => !g.seq && !g.pair);
        const sameNum = (list) => {
          for (const g of list) {
            const hit = ["m", "p", "s"].map((s) => list.find((x) => first(x) === first(g)[0] + s));
            if (hit.every(Boolean)) return hit;
          }
          return [];
        };
        const whole = [];
        for (const n of names) {
          const honor = n.startsWith("역패 ") ? { 백: "5z", 발: "6z", 중: "7z" }[n.slice(3)] : /^(장풍|자풍) /.test(n) ? "동남서북".indexOf(n.slice(3)) + 1 + "z" : null;
          if (honor) mark(n, trips.filter((g) => first(g) === honor));
          else if (n === "이페코" || n === "량페코") mark(n, seqs.filter((g) => seqs.filter((x) => x.key === g.key).length > 1));
          else if (n === "삼색동순") mark(n, sameNum(seqs));
          else if (n === "삼색동각") mark(n, sameNum(trips));
          else if (n === "일기통관") {
            const s = ["m", "p", "s"].find((s2) => [1, 4, 7].every((k) => seqs.some((g) => first(g) === k + s2)));
            mark(n, [1, 4, 7].map((k) => seqs.find((g) => first(g) === k + s)).filter(Boolean));
          } else if (n === "산안커" || n === "스안커") mark(n, groups.filter((g) => g.closedTrip));
          else if (n === "산깡쯔" || n === "스깡쯔") mark(n, trips.filter((g) => g.tiles.length === 4));
          else if (n === "소삼원" || n === "대삼원") mark(n, groups.filter((g) => ["5z", "6z", "7z"].includes(first(g))));
          else whole.push(n);
        }
        return { groups, whole };
      }
      function solve2(q) {
        const need = 13 - 3 * q.melds.length;
        if (q.hand.length !== need) return { error: `손패를 ${need}장 넣어 주세요 (지금 ${q.hand.length}장)` };
        if (!q.win) return { error: "화료패를 골라 주세요" };
        if (!q.melds.every(meldOk)) return { error: "후로 모양이 올바르지 않아요" };
        const all = [...q.hand, q.win, ...q.melds.flatMap((m) => m.tiles)];
        const count = {};
        for (const t of [...all, ...q.dora, ...q.ura]) {
          count[norm2(t)] = (count[norm2(t)] || 0) + 1;
          if (t[0] === "0") count[t] = (count[t] || 0) + 1;
        }
        for (const [t, c] of Object.entries(count))
          if (c > (t[0] === "0" ? t === "0p" ? 2 : 1 : 4)) return { error: "실제보다 많이 쓴 패가 있어요" };
        const closed = !isMenzen2(q) ? 0 : q.riichi;
        const kans = q.melds.some((m) => m.type.endsWith("kan"));
        if (q.riichi && !isMenzen2(q)) return { error: "후로한 손패는 리치할 수 없어요" };
        if (q.ippatsu && !q.riichi) return { error: "일발은 리치일 때만 가능해요" };
        if (q.kan && q.haitei) return { error: "영상·창깡과 해저·하저는 함께 고를 수 없어요" };
        if (q.kan && q.tsumo && !kans) return { error: "영상개화는 깡이 있어야 해요" };
        if (q.first && (!q.tsumo || q.melds.length || q.riichi)) return { error: "천화·지화는 울지 않은 첫 쯔모만 가능해요" };
        const code = (m) => m.tiles.map((t) => t[0]).join("").slice(0, m.type === "ankan" ? 2 : 4) + m.tiles[0][1];
        const meldStr = (m) => m.type === "ankan" ? m.tiles.map((t) => t[0]).sort().slice(0, 2).join("") + m.tiles[0][1] : code(m);
        let s = q.hand.join("") + (q.tsumo ? q.win : "");
        if (!q.tsumo) s += "+" + q.win;
        for (const m of q.melds) s += "+" + meldStr(m);
        if (q.dora.length) s += "+d" + q.dora.map(doraOf).join("");
        if (closed && q.ura.length) s += "+u" + q.ura.map(doraOf).join("");
        let extra = `${q.bakaze}${q.jikaze}`;
        if (closed === 1) extra += "r";
        if (closed === 2) extra += "w";
        if (q.ippatsu) extra += "i";
        if (q.haitei) extra += "h";
        if (q.kan) extra += "k";
        if (q.first) extra += "t";
        s += "+" + extra;
        const r = new Calc(s, { allLocalYaku: false, doubleWindFu: true }).calc();
        if (!r.isAgari) return { error: "화료 모양이 아니에요" };
        if (!r.yakuman && !r.han) return { error: "역이 없어요 (도라만으로는 화료할 수 없어요)" };
        let pay;
        const oya = q.jikaze === 1;
        const list = oya ? r.oya : r.ko;
        if (!q.tsumo) pay = `론 ${r.ten}`;
        else if (oya) pay = `${list[0]} 올`;
        else pay = `${list[1]} / ${list[0]} (자 / 친)`;
        const yaku = Object.entries(r.yaku).map(([k, v]) => [YAKU_KO[k] || k, v.replace("飜", "판").replace("倍役満", "배 역만").replace("役満", "역만")]);
        const name = { 満貫: "만관", 跳満: "하네만", 倍満: "배만", 三倍満: "삼배만", 数え役満: "헤아림 역만", 役満: "역만" }[r.name] || (r.yakuman > 1 ? r.yakuman + "배 역만" : "");
        const fl = r.yakuman ? [] : fuLines(r.pattern, q);
        const why = reasons(r, q);
        const yakuInfo = yaku.map(([n, v]) => {
          let desc = why[n] || YAKU_DESC2[n] || "";
          const doraWhy = (list2) => list2.map((d) => `표시패가 ${josa2(tileKo(d), "이라서", "라서")} 다음 패인 ${josa2(tileKo(doraOf(d)), "이", "가")} 도라예요.`).join(" ");
          if (n === "도라") desc = doraWhy(q.dora);
          if (n === "뒷도라") desc = "리치로 화료해서 뒷도라도 봐요. " + doraWhy(q.ura);
          if (n === "적도라") desc = "빨간 5는 1장에 1판이에요.";
          return [n, v, desc];
        });
        const honba = q.honba || 0, lines = scoreLines(r, q);
        if (honba) {
          if (!q.tsumo) pay = `론 ${r.ten + 300 * honba}`;
          else if (oya) pay = `${list[0] + 100 * honba} 올`;
          else pay = `${list[1] + 100 * honba} / ${list[0] + 100 * honba} (자 / 친)`;
          lines.push(`${honba}본장: ${q.tsumo ? `한 사람당 ${100 * honba}점` : `${300 * honba}점`}을 더해요`);
        }
        const shapeNames = yaku.map((y) => y[0]).filter((n) => !["리치", "더블리치", "일발", "멘젠쯔모", "해저로월", "하저로어", "영상개화", "창깡", "천화", "지화", "도라", "뒷도라", "적도라"].includes(n));
        return { ...groupsOf(r, q, shapeNames), honba, honbaAdd: 300 * honba, base: r.ten, tsumo: q.tsumo, fuLines: fl, fuSum: fl.reduce((a, l) => a + l[1], 0), scoreLines: lines, yakuInfo, han: r.yakuman ? 13 : Math.min(r.han, 13), rawHan: r.han, fu: r.fu, ten: r.ten + 300 * honba, yakuman: r.yakuman, pay, yaku, name };
      }
      module.exports = { payText, YAKU_DESC: YAKU_DESC2, blank: blank2, solve: solve2, doraOf, sortTiles: sortTiles2, meldOk, norm: norm2, isMenzen: isMenzen2, T: T2, josa: josa2 };
    }
  });

  // src/random.js
  var require_random = __commonJS({
    "src/random.js"(exports, module) {
      var { blank: blank2, solve: solve2 } = require_core();
      var R = (n) => Math.floor(Math.random() * n);
      var chance = (p) => Math.random() < p;
      var pick = (a) => a[R(a.length)];
      var SUIT = ["m", "p", "s"];
      var run = (n, s) => [n + s, n + 1 + s, n + 2 + s];
      var LEVELS = [
        { share: 78, themes: [
          ["탕야오", 2, true],
          ["핑후", 2, false],
          ["이페코", 1, false],
          ["역패", 2, true],
          ["장풍", 1, true],
          ["자풍", 1, true],
          ["치또이쯔", 1, false],
          ["또이또이", 1.5, true],
          ["혼일색", 1.5, true],
          ["삼색동순", 1.5, true],
          ["일기통관", 1.5, true],
          ["없음", 1, false]
        ] },
        { share: 16, themes: [["찬타", 1, true], ["준찬타", 1, true], ["산안커", 1, true], ["량페코", 1, false], ["청일색", 1, true]] },
        { share: 5, themes: [["산깡쯔", 1, true], ["삼색동각", 1, true], ["혼노두", 1, true], ["소삼원", 1, true]] },
        { share: 1, yakuman: true, themes: [["국사무쌍", 3, false], ["스안커", 3, false], ["대삼원", 3, true], ["자일색", 1, true], ["녹일색", 1, true], ["소사희", 1, true], ["청노두", 1, true], ["구련보등", 1, false], ["대사희", 0.5, true], ["스깡쯔", 0.5, true]] }
      ];
      var THEMES = LEVELS.flatMap((l) => l.themes);
      var CAN_OPEN = Object.fromEntries(THEMES.map((t) => [t[0], t[2]]));
      var BIG = 0.13;
      var SITUATION2 = /리치|쯔모|일발|도라/;
      var has = (theme, names) => theme === "없음" ? names.every((n) => SITUATION2.test(n)) : names.some((n) => /풍$|^역패|^국사|^스안커/.test(theme) ? n.startsWith(theme) : n.replace("순정", "") === theme);
      var tri = (t) => [t, t, t];
      var mix = (a) => {
        for (let i = a.length - 1; i > 0; i--) {
          const j = R(i + 1);
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      };
      function shape(theme, q) {
        const main = pick(SUIT), wind = [q.bakaze, q.jikaze];
        const num = (s = pick(SUIT)) => 1 + R(9) + s, honor = () => 1 + R(7) + "z", seq = (s = pick(SUIT)) => run(1 + R(7), s);
        const any = () => chance(0.3) ? tri(chance(0.2) ? honor() : num()) : seq();
        const head = () => chance(0.2) ? honor() : num();
        const end = () => (chance(0.5) ? 1 : 9) + pick(SUIT), side = () => run(chance(0.5) ? 1 : 7, pick(SUIT));
        const fill = (sets2, f = any) => {
          while (sets2.length < 4) sets2.push(f());
          return sets2;
        };
        const n = 1 + R(7);
        let sets, pair = head();
        switch (theme) {
          case "치또이쯔": {
            const set = /* @__PURE__ */ new Set(), k = chance(0.25) ? "tan" : "";
            while (set.size < 7) set.add(k ? 2 + R(7) + pick(SUIT) : chance(0.2) ? honor() : num());
            return { sets: [...set].map((t) => [t, t]), chiitoi: true };
          }
          case "탕야오":
            sets = fill([], () => chance(0.35) ? tri(2 + R(7) + pick(SUIT)) : run(2 + R(5), pick(SUIT)));
            pair = 2 + R(7) + pick(SUIT);
            break;
          case "핑후":
            sets = fill([], () => seq());
            pair = num();
            break;
          case "이페코": {
            const r = seq();
            sets = fill([r, [...r]]);
            break;
          }
          case "량페코": {
            const r = seq(), t = seq();
            sets = [r, [...r], t, [...t]];
            break;
          }
          case "역패":
            sets = fill([tri(5 + R(3) + "z")]);
            break;
          case "장풍":
            sets = fill([tri(wind[0] + "z")]);
            break;
          case "자풍":
            sets = fill([tri(wind[1] + "z")]);
            break;
          case "삼색동순":
            sets = fill(SUIT.map((s) => run(n, s)));
            break;
          case "삼색동각":
            sets = fill(SUIT.map((s) => tri(1 + (n + R(2)) % 9 + s)));
            {
              const v = sets[0][0][0];
              for (let i = 0; i < 3; i++) sets[i] = tri(v + SUIT[i]);
            }
            break;
          case "일기통관":
            sets = fill([run(1, main), run(4, main), run(7, main)]);
            break;
          case "찬타":
            sets = fill([side(), side()], () => chance(0.4) ? tri(chance(0.6) ? honor() : end()) : side());
            pair = chance(0.6) ? honor() : end();
            break;
          case "준찬타":
            sets = fill([side(), side()], () => chance(0.25) ? tri(end()) : side());
            pair = end();
            break;
          case "또이또이":
          case "산깡쯔":
          case "산안커":
            sets = fill([tri(head()), tri(head()), tri(head())], () => theme === "산안커" ? seq() : theme === "산깡쯔" ? any() : tri(head()));
            break;
          case "혼일색":
            sets = fill([], () => chance(0.3) ? tri(chance(0.6) ? honor() : num(main)) : seq(main));
            pair = chance(0.6) ? honor() : num(main);
            break;
          case "청일색":
            sets = fill([], () => chance(0.3) ? tri(num(main)) : seq(main));
            pair = num(main);
            break;
          case "소삼원": {
            const d = mix(["5z", "6z", "7z"]);
            sets = fill([tri(d[0]), tri(d[1])]);
            pair = d[2];
            break;
          }
          case "혼노두":
            sets = fill([], () => tri(chance(0.45) ? honor() : end()));
            pair = chance(0.5) ? honor() : end();
            break;
          case "국사무쌍": {
            const t = ["1m", "9m", "1p", "9p", "1s", "9s", "1z", "2z", "3z", "4z", "5z", "6z", "7z"];
            return { sets: [...t.map((x) => [x]), [pick(t)]] };
          }
          case "스안커":
          case "스깡쯔":
            sets = fill([], () => tri(head()));
            break;
          case "대삼원":
            sets = fill([tri("5z"), tri("6z"), tri("7z")]);
            break;
          case "소사희": {
            const w = mix(["1z", "2z", "3z", "4z"]);
            sets = fill(w.slice(1).map(tri));
            pair = w[0];
            break;
          }
          case "대사희":
            sets = ["1z", "2z", "3z", "4z"].map(tri);
            break;
          case "자일색": {
            const z = mix([1, 2, 3, 4, 5, 6, 7].map((x) => x + "z"));
            sets = z.slice(1, 5).map(tri);
            pair = z[0];
            break;
          }
          case "청노두": {
            const e = mix(SUIT.flatMap((x) => ["1" + x, "9" + x]));
            sets = e.slice(1, 5).map(tri);
            pair = e[0];
            break;
          }
          case "녹일색": {
            const g = () => pick(["2s", "3s", "4s", "6s", "8s", "6z"]);
            sets = fill([], () => chance(0.4) ? run(2, "s") : tri(g()));
            pair = g();
            break;
          }
          case "구련보등":
            return { sets: [..."1112345678999"].map((x) => [x + main]).concat([[1 + R(9) + main]]) };
          default:
            sets = fill([]);
        }
        return { sets: [...mix(sets), [pair, pair]] };
      }
      function attempt(theme, yakuman) {
        const q = blank2();
        q.bakaze = chance(0.6) ? 1 : 2;
        q.jikaze = 1 + R(4);
        const { sets } = shape(theme, q);
        const open = CAN_OPEN[theme] && chance(0.5), kans = { 산깡쯔: 3, 스깡쯔: 4 }[theme] || 0;
        const rest = [];
        for (const s of sets) {
          const same = s.length === 3 && s[0] === s[1];
          if (s.length === 3 && (kans && same && q.melds.length < kans || open && q.melds.length < 2 && chance(0.45) || theme !== "핑후" && same && chance(0.06))) {
            if (same && !open && !kans) q.melds.push({ type: "ankan", tiles: [...s, s[0]], from: R(3) });
            else if (same && (kans || chance(0.2))) q.melds.push({ type: chance(0.5) ? "minkan" : "ankan", tiles: [...s, s[0]], from: R(3) });
            else q.melds.push({ type: same ? "pon" : "chi", tiles: s, from: same ? R(3) : 0 });
          } else rest.push(...s);
        }
        q.win = rest.splice(R(rest.length), 1)[0];
        q.hand = rest;
        q.tsumo = chance(0.45);
        q.honba = chance(0.5) ? 1 + R(3) : 0;
        const menzen = q.melds.every((m) => m.type === "ankan");
        if (menzen && !yakuman && chance(0.55)) {
          q.riichi = 1;
          q.ippatsu = chance(0.1);
        }
        for (const s of SUIT) {
          const five = "5" + s, spots = [];
          if (q.win === five) spots.push(() => {
            q.win = "0" + s;
          });
          for (const a of [q.hand, ...q.melds.map((m) => m.tiles)]) a.forEach((t, i) => {
            if (t === five) spots.push(() => {
              a[i] = "0" + s;
            });
          });
          if (chance(spots.length / 4)) pick(spots)();
        }
        const ind = () => chance(0.2) ? 1 + R(7) + "z" : 1 + R(9) + pick(SUIT);
        const shown = 1 + q.melds.filter((m) => m.type === "minkan" || m.type === "ankan").length;
        q.dora = Array.from({ length: shown }, ind);
        if (q.riichi) q.ura = Array.from({ length: shown }, ind);
        return q;
      }
      var age = Object.fromEntries(THEMES.map((t) => [t[0], 1 + R(20)]));
      var last = {};
      function draw(list, weight) {
        const w = list.map(weight);
        let x = Math.random() * w.reduce((p, c) => p + c, 0);
        const k = w.findIndex((v) => (x -= v) < 0);
        return list[k < 0 ? w.findIndex((v) => v > 0) : k];
      }
      function nextTheme() {
        const level = draw(LEVELS, (l) => l.share);
        const [name] = draw(level.themes, ([n, base]) => n === last.theme ? 0 : base * age[n]);
        for (const t of level.themes) age[t[0]]++;
        age[name] = 1;
        return { name, level };
      }
      var levelOf = (n) => LEVELS.findIndex((l) => l.themes.some((t) => t[0] === n));
      function randomQuestion2() {
        const { name: theme, level } = nextTheme(), at = LEVELS.indexOf(level);
        const big2 = level.yakuman || theme === "청일색" || chance(BIG);
        let spare = null;
        for (let i = 0; i < 2e4; i++) {
          const q = attempt(theme, level.yakuman), r = solve2(q);
          if (r.error || !!r.yakuman !== !!level.yakuman) continue;
          const names = r.yaku.map((y) => y[0]);
          if (!has(theme, names)) continue;
          if (!level.yakuman) {
            if (names.some((n) => levelOf(n) > at) || r.rawHan > 12) continue;
            spare ||= q;
            if (i < 4e3 && big2 !== r.rawHan >= 5) continue;
          }
          const score = r.yakuman ? "Y" : r.rawHan >= 5 ? `${r.rawHan}` : `${r.rawHan}/${r.fu}`;
          if (score === last.score && !level.yakuman && i < 2e3) continue;
          Object.assign(last, { theme, score });
          return q;
        }
        if (spare) {
          Object.assign(last, { theme, score: "" });
          return spare;
        }
        throw new Error("문제를 만들지 못했어요: " + theme);
      }
      module.exports = { randomQuestion: randomQuestion2, LEVELS };
    }
  });

  // src/picture.js
  var require_picture = __commonJS({
    "src/picture.js"(exports, module) {
      var el = (tag, props, ...kids) => {
        const e = Object.assign(document.createElement(tag), props);
        e.append(...kids.filter(Boolean));
        return e;
      };
      var PNG = "image/png";
      module.exports = async function picture2({ make, filename, alt, title, downloads: downloads2 }) {
        const canvas = Promise.resolve().then(make);
        const blob = canvas.then((cv) => new Promise((ok, no) => cv.toBlob((b) => b ? ok(b) : no(new Error("blob")), PNG)));
        blob.catch(() => {
        });
        const copy = async () => {
          try {
            await navigator.clipboard.write([new ClipboardItem({ [PNG]: blob })]);
            return true;
          } catch {
            return false;
          }
        };
        const copied = copy();
        const url = (await canvas).toDataURL(PNG), data = await blob;
        const note = el("p", { className: "note copied" });
        note.setAttribute("role", "status");
        const tell = (ok) => {
          note.textContent = ok ? "복사했어요! 채팅방에 붙여넣으세요." : "이 기기에서는 복사가 안 돼요. 저장하거나 그림을 길게 눌러 주세요.";
          note.classList.toggle("no", !ok);
        };
        const button = (text, onclick, className) => el("button", { type: "button", onclick, className: className || "" }, text);
        const file = new File([data], filename, { type: PNG });
        const phone = matchMedia("(pointer: coarse)").matches, ours = document.querySelector("link[rel=canonical]");
        let canShare = false;
        try {
          canShare = !!(phone && ours && navigator.canShare?.({ files: [file] }));
        } catch {
        }
        const share = async () => {
          try {
            await navigator.share({ files: [file], title });
          } catch (e) {
            if (e.name !== "AbortError") note.textContent = "공유하지 못했어요. 복사하거나 저장해 주세요.";
          }
        };
        const save = async () => {
          try {
            const d = downloads2?.();
            if (d) return void await d.save({ filename, data });
            const a = el("a", { href: URL.createObjectURL(data), download: filename });
            document.body.append(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
          } catch {
            note.textContent = "저장하지 못했어요. 그림을 길게 누르거나 오른쪽 클릭해 저장해 주세요.";
          }
        };
        const back = document.activeElement;
        const close = () => {
          dlg.remove();
          removeEventListener("keydown", esc);
          back?.focus?.({ preventScroll: true });
        }, esc = (e) => {
          if (e.key === "Escape") close();
        };
        const first = button("복사", async () => tell(await copy()), canShare ? "" : "gold");
        const dlg = el("div", { className: "dlg" }, el("div", { className: "row" }, canShare && button("공유", share, "gold"), first, button("저장", save), button("닫기", close)), note, el("img", { src: url, alt }));
        dlg.setAttribute("role", "dialog");
        dlg.setAttribute("aria-modal", "true");
        dlg.setAttribute("aria-label", alt);
        dlg.onclick = (e) => {
          if (!e.target.closest("img, button")) close();
        };
        addEventListener("keydown", esc);
        document.body.append(dlg);
        dlg.querySelector("button").focus({ preventScroll: true });
        tell(await copied);
      };
    }
  });

  // src/tiles.json
  var require_tiles = __commonJS({
    "src/tiles.json"(exports, module) {
      module.exports = { front: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGRlZnM+PG1hc2sgaWQ9ImEiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxyZWN0IHdpZHRoPSIzMDAuMDYiIGhlaWdodD0iNDAwLjc4IiB5PSI2NTIuMjgiIHJ5PSI0MCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZjM3Mzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvbWFzaz48bWFzayBpZD0iZCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHJlY3Qgd2lkdGg9IjMwMC4wNiIgaGVpZ2h0PSI0MDAuNzgiIHg9Ii00NTEuOTQiIHk9Ii0xMzI1LjYiIHJ5PSI0MCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZjM3Mzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJzY2FsZSgtMSkiLz48L21hc2s+PGZpbHRlciBpZD0iYyIgc3R5bGU9ImNvbG9yLWludGVycG9sYXRpb24tZmlsdGVyczpzUkdCIj48ZmVHYXVzc2lhbkJsdXIgcmVzdWx0PSJibHVyIiBzdGREZXZpYXRpb249IjIuNTEgMi41MSIvPjwvZmlsdGVyPjwvZGVmcz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIC02NTIuMzYpIj48cmVjdCB3aWR0aD0iMzAwLjA2IiBoZWlnaHQ9IjQwMC43OCIgeT0iNjUyLjI4IiByeT0iNDAiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZjVmMGViO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTQuNzcgNzc1LjA3Yy00Ljg4LTMzLjA4LTEyLjA4LTEwMC44MyAzLjUtMTIzQzE5IDYyNS45MyAyMzMuNSA2MzEuNjIgMjYzLjMgNjUzLjljMTIuOSA4Ljc0LTE5Mi45NiA5LjIxLTIxNi4yMSAzNy44M0MyNC40IDcxOS4xMS42NSA4MTguMi00Ljc3IDc3NS4wNyIgbWFzaz0idXJsKCNhKSIgc3R5bGU9ImZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjE7ZmlsdGVyOnVybCgjYykiLz48cGF0aCBkPSJNMTUxLjc0IDEwMjUuMDJjLTMuMzMtOS4zMi0xMC4yNS02OC40NiA1LjMxLTkwLjYzIDIwLjI4LTI2LjEyIDIxOS40NC0xNi40NiAyMzEuNTYtOS45MyAxMS4wNyA1LjMyLTE3OC42LjA2LTIwNC44NSAzNC44Ny0yMS42IDMwLTI2LjUgODIuMTctMzIuMDIgNjUuNjkiIG1hc2s9InVybCgjZCkiIHN0eWxlPSJmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5Oi4xOTYwNzg0MztmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjE7ZmlsdGVyOnVybCgjYykiIHRyYW5zZm9ybT0ibWF0cml4KC0xIDAgMCAtMSA0NTEuOTQgMTk3Ny44OSkiLz48L2c+PC9zdmc+", back: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSI0MDAiIHJ4PSI0MCIgZmlsbD0iI2M5YTQ1YyIvPjxyZWN0IHg9IjMwIiB5PSIzMCIgd2lkdGg9IjI0MCIgaGVpZ2h0PSIzNDAiIHJ4PSIyMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmRmNmUzIiBzdHJva2Utb3BhY2l0eT0iLjU1IiBzdHJva2Utd2lkdGg9IjkiLz48L3N2Zz4=", "1m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTTUyLjkgNzIyLjMyYy0xNy41MS0uMTEtOS4wNiAxOC45LS45MSAxOS40NyA1Ni40MiAxMi4zMiA5Mi4zNC0xMS42MyAxMzEuNDItOS41MiAyMC42OCAyLjA1IDUzLjgzIDExLjA0IDYxLjUyIDE1LjYzIDEuNjMuOTggMy45Ny43NCA1IC4yIDguMzMtNC40IDcuNy0yNS4xIDQuMzUtMzYuODUtLjkzLTMuNDktOC42Ny03LjcxLTE1LjA2LjE3LTIuMSAyLjEyLTEwLjg1LjY0LTEyLjctLjYyLTguMzgtNS43MS0zMS40NS0xMS4xOS00My41Ni04LjA4LTQ2LjIzIDkuNzYtODIuNzUgMjYuNTUtMTMwLjA3IDE5LjYiIHN0eWxlPSJmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIC02NTIuMzYpIi8+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48L3N2Zz4=", "1p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0yMDcuMzkgLTMxMS4zMylzY2FsZSguODkzMzIpIj48Y2lyY2xlIGN4PSI0MDAiIGN5PSI1NzIuMzYiIHI9IjE2MCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiMwMDA7c3Ryb2tlLXdpZHRoOjEwLjAzMjk5OTk5O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjU3Mi4zNiIgcj0iMTQ1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6IzAwMDAzNztzdHJva2Utd2lkdGg6MTAuMDMyOTk5OTk7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLjM1KSI+PHBhdGggaWQ9ImEiIGQ9Ik0zOTIuMzMgNDk2LjQ4Yy04LjI4LTgyLjkzIDI0LjA4LTgyLjk0IDE1LjI4IDAiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguOTU1MzIyMjc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzEgLTY0LjUpIj48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgyMCAyMzAuMDIgNjkxLjU0KSIvPjx1c2UgeGxpbms6aHJlZj0iI2EiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDQwIDMyNS41MyA2NDYuMzUpIi8+PHVzZSB4bGluazpocmVmPSIjYSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoNjAgMzU4LjcgNjMwLjY1KSIvPjx1c2UgeGxpbms6aHJlZj0iI2EiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDgwIDM3Ni4zNSA2MjIuMykiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgxMDAgMzg3Ljg3IDYxNi44NSkiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgxMjAgMzk2LjQyIDYxMi44KSIvPjx1c2UgeGxpbms6aHJlZj0iI2EiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKDE0MCA0MDMuNCA2MDkuNSkiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgxNjAgNDA5LjUyIDYwNi42KSIvPjx1c2UgeGxpbms6aHJlZj0iI2EiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0ibWF0cml4KC0xIDAgMCAtMSA4MzAuNTYgMTIwNy43NykiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgyMDAgNDIxLjA0IDYwMS4xNikiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgyMjAgNDI3LjE3IDU5OC4yNikiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgyNDAgNDM0LjE0IDU5NC45NikiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgyNjAgNDQyLjY5IDU5MC45MSkiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtODAgNDU0LjIxIDU4NS40NikiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNjAgNDcxLjg2IDU3Ny4xMSkiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNDAgNTA1LjAzIDU2MS40MikiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtMjAgNjAwLjU0IDUxNi4yMykiLz48L2c+PC9nPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjU3Mi4zNiIgcj0iODQuNDciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojMDAwMDM3O3N0cm9rZS13aWR0aDoxMC4yMzk5OTk3NztzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSI1NzIuMzYiIHI9IjcyLjMxIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTI7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxnIGlkPSJjIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtLjE4IC4wOSkiPjxwYXRoIGQ9Ik00MDEuMzMgNTU0LjI0Yy0zLjE0LTkuOTQtMjkuNTctMzIuNTYtMS4yMi0zNC4wMSAyOS4zNyAxLjYuODcgMjMuNTMtMS43MiAzNC4xOCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MjMuMTA5NzAzMDY7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik00MDAgNTU1LjJ2LTI1LjY3IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojYjkzYzNjO3N0cm9rZS13aWR0aDo2O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDAwIiBjeT0iNTI3LjgzIiByPSI0LjgyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggaWQ9ImIiIGQ9Im00MDQuNjkgNTU3LjQ5IDYuNTYtMTYuMTEiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNiOTNjM2M7c3Ryb2tlLXdpZHRoOjQ7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48dXNlIHhsaW5rOmhyZWY9IiNiIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09Im1hdHJpeCgtMSAwIDAgMSA3OTkuOTQgMCkiLz48L2c+PGNpcmNsZSBjeD0iNDAwIiBjeT0iNTcyLjM2IiByPSIxNi4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNiOTNjM2M7c3Ryb2tlLXdpZHRoOjYuNjY5NTc4MDg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjU3Mi4zNiIgcj0iOC41NCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjY7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjx1c2UgeGxpbms6aHJlZj0iI2MiIGlkPSJkIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4PSIwIiB5PSIwIiB0cmFuc2Zvcm09InJvdGF0ZSgtNzIgMzk5Ljk3IDU3Mi4zNikiLz48dXNlIHhsaW5rOmhyZWY9IiNkIiBpZD0iZSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgeD0iMCIgeT0iMCIgdHJhbnNmb3JtPSJyb3RhdGUoLTcyIDM5OS45NyA1NzIuMzYpIi8+PHVzZSB4bGluazpocmVmPSIjZSIgaWQ9ImYiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHg9IjAiIHk9IjAiIHRyYW5zZm9ybT0icm90YXRlKC03MiAzOTkuOTcgNTcyLjM2KSIvPjx1c2UgeGxpbms6aHJlZj0iI2YiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKC03MiAzOTkuOTcgNTcyLjM2KSIvPjwvZz48L3N2Zz4=", "1s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiPjxnIHRyYW5zZm9ybT0ibWF0cml4KC40NjY5IDAgMCAuNDk4NzQgLTE3Ljc1IC0yOC4yOCkiPjx1c2UgeGxpbms6aHJlZj0iI2EiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0ibWF0cml4KC45NzUwMiAtLjIxNTgzIC4yMjM4NCAuOTc2MDcgLTE4LjIgNzkuOTkpIi8+PHBhdGggaWQ9ImEiIGQ9Im0yOTMuMDQgNjczLjg1LTYuNDggNTguNTRjLTE4LjQtLjk0LTMxLjMtNy42My00My42NC0xMS41NCA3LjcgMTQuOTQgMjEuNTcgMjQuMzIgMzguNzcgMzMuNTVsLTYuNDIgNDEuMzZjLTI3LjExLTQuNjctMzEuNDctNS40Mi01Mi41Ni04LjQ2IDE4Ljg1IDcuNDMgMjUuNTIgMTEuNCAzOC41IDE3LjctMjIuOCAzLjgxLTI5LjU5IDUuMS02MC43OCAxMi4yIDMyLjE2LTEuMjEgNDMuMzIuNDggNjguNDMtLjQxLTEwLjg1IDcuOTktMjEuNyAxMC4zOC0zMS40NSAyNC42MSAyNS45Ny01LjI3IDQ2LjcxLTE2Ljc1IDYwLjE2LTIzLjIgMTIuNC0xLjcgMjEuMS00LjE1IDM4Ljk0LTcuMTQtNy43My00Ljg4LTIxLjM4LTguMzEtMzUuNi0xMS43bDUuNDQtNDMuNDNjMjUuNy00LjIxIDQzLjU3LTE2LjkgNTYuNDMtMjEuMzgtMTkuOCAzLjYzLTMxLjgyIDEuODUtNTIuNDUtLjNsNi43OC01OS41MnoiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTIwNS42OCA1MjYuNTNjLTI3LjMzLTEzLjA3LTM0LjY2LTIyLjI4LTQzLjMtMzEuNzQtMTcuODctMTkuMS0zNS4wNy0yOS44LTU1Ljg0LTQzLjEzIDE3Ljg0IDE1LjI0IDMzLjQgMjcuNjcgNDguNzUgNTQuMjFsLTQ5LjQ3LTkuMjVjMzYuMTEgMTIuNSA2My41IDI4Ljg2IDgxLjk3IDQ2Ljh6IiBzdHlsZT0iZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik01MzkuOTIgNTg2LjU1YzQxLjYtMTkuNDkgNzcuMjEtNDMuMzMgMTMwLjA3LTU2LjQtNTkuMDUgMjIuMy05MS4yMyA0My4yNS0xMjAuMTggNzMuNTUtMy4xMSA2LjM5LjUgMTIuNzggMS42NiAxOS4xNmwtMjkuMDItNDkuOTdjNi44NSA3LjE4IDEyLjE1IDE1LjkzIDE3LjQ3IDEzLjY2eiIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwMDtzdHJva2Utd2lkdGg6LjkxNzgwMzUzcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik00OTcuMjUgNTIzLjkzYzEyLjEgMTcuODkgNzguMTgtMzguOTggMTEyLjctNjEuMzJsLTY0LjAyIDUyLjI5IDYyLjM2LTM2LjQ2Yy0zNi41NCAyOC41OC03OS41NCA0Ny41Mi05My43NyA3Ny45eiIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwMDtzdHJva2Utd2lkdGg6LjY0MzQzNTM2cHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yNDAuNyAxOTIuMjdjLTUuNjguODYtOS4xOC0uMjEtMTEuNTQtMi4wNGEzNCAzNCAwIDAgMS03LjYzLTcuMzljLTUuMjQtNi42LTkuNi0xMy41MS0xNS42My0xOS44OWE2OSA2OSAwIDAgMC0zLjctMy43NGMtMy4yNyA3LjczLTUuOTkgMTUuODctNi40IDIzLjcxLS40IDcuNyAxLjcyIDE1LjEgNi42NyAxOS44LjE1LS4xOC45LS41NyAxLjg3LTEuMTYgMS41NS0uODQgNC4yLTEuMzYgNy42Ni0yLjA0IDMuMDQtLjUzIDYuOTQtLjg4IDExLjY1LTEuNTRhNTkgNTkgMCAwIDAgNy4xOC0xLjM3YzIuMDgtLjI5IDUuNDMtMS42NiA5Ljg3LTQuMzRtLTM4LjIzIDEwLjQ1cS0xLjgyLTEuNTEtMy45LTIuNTljLTE0LjM2LS42Ny0yOC0zLjA2LTQxLjgzLTUuMjIgNC4wMyA4LjkxIDcuOTIgMTggMTIuMTUgMjYuNzkgMi41MiA1LjE5IDUuMjUgMTAuMiA4LjUzIDE0LjU2YTExOSAxMTkgMCAwIDEgMy43Ni01LjMyYzYuNDItOC41MiAxNC0xNy41NCAyMS4zLTI4LjEzcS0uMDctLjAzLS4wMS0uMW0tMjUuMDUgMzMuNTRhODIgODIgMCAwIDAtOS4zNi0xLjMyYy03LjMzLS42NS0xNS4yMi4wOS0yMi43OCA0LjAzYTUwIDUwIDAgMCAwLTEyLjQyIDkuNmMzLjcgMi43MiA3LjYgNC43NSAxMS41NSA2LjI0IDExLjU1IDQuMiAyMy4wNSA0LjEgMzQuMTMgMy4zNC0xLjk0LTMuOTYtMy41LTcuMzQtNC4wNC0xMC4xNy0uMzYtMS45NS0uNTYtMy41Ny0uMy00LjU4LjA1LTEgLjctMi40OSAxLjYtNC4zOHEuNjYtMS4zIDEuNjItMi43Nm0xLjEyIDIxLjljLTkuNjQgMTQuNC0xNi42NSAyNi4zOC0yMiAzNC43IDE1LjQzLjg2IDI5LjY5IDQuMzMgNDMuMTggMTEuNjktOC40Ni0xNS42Ni0xNi4xMy0zMC44LTIxLjE4LTQ2LjRtMjEuMTggNDYuMzlhNjYgNjYgMCAwIDEtNS40IDcuODcgMTA1IDEwNSAwIDAgMS0yOC45NiAxLjc1YzMuNDggNi41NiA4LjEgMTcuMzcgMTMuNzMgMzEuOThhMjMwIDIzMCAwIDAgMSAyNS44NS0zMi4wMnptLTIwLjYzIDQxLjZhMTA5IDEwOSAwIDAgMS0xNi4zNi0xLjM1IDEyNyAxMjcgMCAwIDAtMzEuMDUtMi44N2MyLjI4IDQuOTEgNC44MyA5LjYyIDcuNjUgMTQuMDQgNS43IDguOTYgMTIuNjQgMTYuODUgMjAuNzMgMjIuMTdhNTMgNTMgMCAwIDEgMy43OC05LjI3YzIuNTctNC45NiA2LjA2LTkuOCAxMC4wOC0xNC42MXEyLjUxLTQuMTIgNS4xNy04LjExbS0xOS4wMyAzMS45OXEtNS42Ni4zOS0xMS4yNyAxLjk1YTQ5LjggNDkuOCAwIDAgMC0yOC43NiAyMS4zOCA1OCA1OCAwIDAgMCA1LjA2IDEuOTRjMTQuOTYgNC43MiAyOS4xNSAxLjk2IDQwLjc1LTMuODktMi44MS0yLjktNS01LjgtNS43Ni04LjUxLTEuMDItMi41NC0xLjE3LTUuOTMtLjczLTkuMzdxLjItMS43LjctMy41bTUuNzggMjEuMzhxLTEuMSAyLjI1LTEuOTkgNC42NWMtNC41IDEyLjU3LTQuOTcgMjcuMTMtMy4zMSA0MS44MyA2LjE2LTMuNiAxMS44NS03LjY4IDE3LjItMTEuOTdhMTg4IDE4OCAwIDAgMCAxOS0xNy42cS01LjA3LTEuNzItOS44OC0zLjhjLTcuOTMtMy41NS0xNC45Ni03LjIzLTE5Ljg1LTExLjkzcS0uNi0uNTgtMS4xNy0xLjE4bTMwLjkgMTYuOWMyLjA5IDE1LjI2IDYuMyAzMC43NCAxMS42MSA0Ni4wOHE1LjQ3LTYuMTQgMTAuNTYtMTIuNDZhOTE1IDkxNSAwIDAgMCAxOC41OS0yNC4zM3EtNi44My0xLjA2LTEzLjY0LTIuMjJjLTkuNDUtMS45NC0xOC41Ni00LjE2LTI3LjEyLTcuMDZtNDAuNzYgOS4zYTc5MCA3OTAgMCAwIDAgMTcuMDMgNDQuMTQgNzM5IDczOSAwIDAgMCAyNi4zLTM4Ljc2IDY5OCA2OTggMCAwIDEtNDMuMzMtNS4zOW00My4zMiA1LjM4YTY1MiA2NTIgMCAwIDAgMjAuMjUgNDIuOTQgNzQwIDc0MCAwIDAgMCAyMy4yLTQwLjYgNTc4IDU3OCAwIDAgMS00My40NS0yLjM0bTQzLjQ1IDIuMzRhODE5IDgxOSAwIDAgMCAyMy4zMiA0MS4zOXE2LjQ0LTEyLjQgMTIuNDgtMjQuOSA0LjEyLTguNTMgOC4xMi0xNy4xLTQuMzQuMTgtOC42Ni4zMS0xNy43LjU4LTM1LjI2LjNtNDMuOTItLjZhMTk1MCAxOTUwIDAgMCAwIDI1LjI4IDQwLjJjNi41NS0xNC4xNyAxMi45Ni0yOC4zNiAxOS40NC00Mi41NS0xNS4wNS44Ni0yOS45NSAxLjc1LTQ0LjcyIDIuMzRtNDQuNzItMi4zNSAxMC44MSAxNi44NSAxNC44NSAyMy4yMXE5LjctMjEuMiAxOS40Mi00Mi4yOWEyMTg0IDIxODQgMCAwIDAtNDUuMDggMi4yM200NS4wOC0yLjIzYTY1MjEgNjUyMSAwIDAgMSAyNS42MSA0MC41NiA0MDU0IDQwNTQgMCAwIDEgMTYuMDYtMzQuMTVxMS43LTMuOTEgMy4yOC03Ljg0bC0zLjY1LjM1cS0yMC43LjI3LTQxLjMgMS4wOG00NC45NS0xLjQzYzguMDQgMTMuMDMgMTcuMSAyNS44IDI3Ljg1IDM3LjggNS42NC0xNS4wMyA5Ljc3LTMwLjE4IDExLjY4LTQ1LjI1LTEyLjMzIDMuOS0yNS42NyA2LjA0LTM5LjUzIDcuNDVtMzkuNTMtNy40NSAxLjY0IDEuNzNjMTAuMTQgMTAuNDIgMjEuNjggMjAuMyAzNS44NCAyNy40Ni43Ni05LjY5LjQ2LTE5LjE2LTEuMzItMjguMWE2NCA2NCAwIDAgMC02LjA3LTE3LjMyIDUzIDUzIDAgMCAxLTQuMyAzLjljLTYuNCA1LjE4LTE1LjEzIDguOC0yNC44IDEyLjAxem0zMC4wOS0xNi4yM2M5LjU3IDQuMzMgMjAuNjMgNi4zNiAzMi40MSA0LjEyIDQuNjgtLjkyIDkuNC0yLjUgMTQuMDQtNC42OGE1OS4zIDU5LjMgMCAwIDAtMjguMTEtMjAuMDggNjUgNjUgMCAwIDAtMTEuNzQtMi43N3EuMzcgMS45LjQ5IDMuNzFjLjMgNC4zNy0uMjIgOC43LTEuNzkgMTIuMDQtLjk3IDIuNi0yLjg3IDUuMTgtNS4zIDcuNjZtNi42LTIzLjQxYzkuMzQtNS42MiAxNy40NS0xNC40IDIzLjk4LTI0LjU5cTMuNC01LjI5IDYuMjYtMTEuMDdjLTEzLjkyLS45Ni0yNy4yNy42NS0zOS43NSAzLjlxLTMuMy44Ni02LjUgMS44OWwxLjcxIDIuMDNhNzggNzggMCAwIDEgMTAuNCAxNi4yNiA1NSA1NSAwIDAgMSAzLjkgMTEuNThtLTE2LjAyLTI5Ljg3YzUuNi0xMi40IDkuMzMtMjYuMTcgMTAuNjUtNDAuODVxLjQ1LTEuODkuODgtMy40NmMtMTIuNDEgOC42NC0yNi4xOSAxMS4wOC0zOS4wNCA3Ljk1cS0uOTQtMS4wMy0yLjAyLTIuM2wtLjk1IDMuMTdjNi4wMSA2Ljk1IDEyLjA3IDE1LjA3IDE4LjIyIDIzLjc3YTg5IDg5IDAgMCAxIDEyLjI2IDExLjcybS0yOS41My0zOC42NmMxMS41My0xMS4zNSAyNS42OC0xNi40NiA0Mi40OS0xNi44NHEtMy4xNS0zLjU3LTcuMjQtOC41Yy02Ljc5LTguODQtMTQuNDMtMTYuODEtMjIuOTMtMjIuODNhODYgODYgMCAwIDEtMy45MiAxMS40Yy0xLjggMTIuMzMtNC44IDI0LjU0LTguNCAzNi43N20xMi4zMi00OC4xN2E4MyA4MyAwIDAgMCAxNy4wMy00LjQzIDY4IDY4IDAgMCAwIDI1LjEyLTE2LjUgNzIgNzIgMCAwIDAtMTAuMzQtNC43MSA1Ni42IDU2LjYgMCAwIDAtMzUuMDMtMS4yOCAyOCAyOCAwIDAgMSAzLjg3IDguNzhjLjkgMy40NC45NyA3LjUyLjUxIDExLjgxYTQ1IDQ1IDAgMCAxLTEuMTYgNi4zM20tMy4yMi0yNi45Mi4wMy0uMDRjOS4wNy0xMS42NCAxMi43Ny0yNy44MSAxMy4yLTQ0LjY3YTExOSAxMTkgMCAwIDAtMTguNDQgOWMtNy42MyA0Ljg3LTE1LjQ4IDguMTgtMjMuOTQgOS41OHE2LjE3IDUuMjggMTEuNzEgMTAuNzljNy41NSA0LjgyIDE0LjA2IDkuNyAxNy40MyAxNS4zMnptLTI5LjE1LTI2LjEzYy0uMDgtMTEuMS4yMi0xOC43IDIuMDUtMjIuMzhhOTUgOTUgMCAwIDEgMTAuNjgtNy4yMWMtNS44Ni0yLjQ0LTE0LjQtOC42Mi0yNS44NC0xNy4xLS44MSAxMC41OS0yLjU2IDIxLjM2LTQuNyAzMi4zMWE0ODcgNDg3IDAgMCAxIDE3LjggMTQuMzhtLTEzLjEtNDYuNjljOC4yNC01LjU0IDE3LjI3LTkuOTYgMjYuOTktMTMuNjlhOTYgOTYgMCAwIDAgMTUuMzUtOC40MmMtMTMuMjEtOS4zNi0yNy45MS0xNS42LTQyLjAzLTE0LjU3bC0xLjMyLjEyLjEyLjMyYzIuMSA0LjcyIDEuOTYgMTEuNTggMS4zIDE5LjI4LjE5IDUuNi4wMiAxMS4yNS0uNDIgMTYuOTZtLTEtMzYuNTZhNDIgNDIgMCAwIDAgMTMuMTMtMTYuNTdjMy4wNS02Ljk0IDQuNC0xNS4xNCAzLjc5LTIzLjc1cS0uMDgtMS4xMi0uMi0yLjIzYy0xNi44MyA1LjM1LTI4LjA4IDE2Ljk3LTM1LjcgMjkuNDMgNS4yNCAxLjE1IDkuODEgMi42MiAxMi43MyA0Ljk3YTE4IDE4IDAgMCAxIDMuNzIgMy41OCAxOCAxOCAwIDAgMSAyLjUyIDQuNTdtLTE4Ljk4LTEzLjEyLS4zMi0xLjYyYy0zLjEzLTE0LjEyLTEwLjctMjcuOS0yMC40LTQwLjU4YTE0MyAxNDMgMCAwIDAtNC4wNyA4LjM1IDE2NiAxNjYgMCAwIDAtMTEuMzcgMzUuNzRxNy4zOS0xLjc0IDE0LjczLTIuNDhjNy40NS0uNjggMTQuNTItLjc1IDIwLjg0LjQ3em0tMzYuMTYgMS44OUExNzIgMTcyIDAgMCAwIDQyOSA5OWExOTAgMTkwIDAgMCAwLTE5LjIxLTE1Ljk2IDE4NiAxODYgMCAwIDAtMi40NCAzNiA1NSA1NSAwIDAgMS0yLjIgMTAuMzFxMy4zLS45MiA2LjY5LTEuOGM3LjI5LTMuODUgMTUuMDQtNyAyMy4wNi05LjVhMTQyIDE0MiAwIDAgMSA5LjQzLTIuNTVtLTM5LjE4IDEzLjg1Yy0xMy43My04LjE0LTIxLjM4LTE0LjMtMjMuNTQtMTYuOTRxLS4yNS0yLjE4LS40MS00LjM1Yy0zLjc1IDMuMzItMTIuMzIgNy4yMi0yMy40MiAxMy4xOCA3LjA2IDQuODYgMTQuMDQgMTAuNiAyMS4xOSAxNi42NWEyNjkgMjY5IDAgMCAxIDI2LjE4LTguNTRtLTQ3LjM3LTguMWMtMi4yMi0xNS4xNC0xLjg2LTMwLjg0LTItNDcuNzhsLS41My4zM2MtMTEuMiA1LjYtMjAuODMgMTMuNjUtMjUuNzYgMjMuNDRhMzcgMzcgMCAwIDAtMy4zNSA5Ljk4cTEuMTMtLjA0IDIuMi4wOWMyLjI5LjE1IDUuMDUgMS4yIDguMDYgMi42OCA3LjM1IDIuNSAxNC40IDYuNDUgMjEuMzggMTEuMjVtLTMxLjY0LTE0LjAzYTM2IDM2IDAgMCAwLTguMTQtMTQuNWMtNi40NS03LjA4LTE1LjY3LTEyLjEyLTI2LTE1LjUyLS4zNCAxMi4xNSAyLjYyIDIzLjQ4IDYuNTYgMzMuNjlxMi4zIDUuOTUgNS4xMiAxMS41N2E3NyA3NyAwIDAgMSAzLjI5LTMuNjdjNS43NC01LjU0IDEwLjg0LTEwLjE0IDE1LjQ0LTEwLjk2IDEuMi0uMzUgMi40OC0uNTYgMy43My0uNjFtLTIyLjQ2IDE1LjI0Yy0xNC42OC0zLjk2LTMwLjc4LTUuMS00Ni45Ny01LjEycTMuMTggNS43OSA2LjU2IDExLjM1YzYgOS41MSAxMS45MyAxOS4xIDE3IDI5LjUyYTI3OCAyNzggMCAwIDAgOC44Ni0xNC40YzQuNjgtNy44NyA5LjM1LTE1LjE4IDE0LjU1LTIxLjM1bS0yMy40MiAzNS43NWExOTIgMTkyIDAgMCAxLTE5LjM4LTEuM2MtOS40OS0xLjE2LTE4Ljg4LTMuMjctMjUuNDgtOC44MWwuMDMuMDZjMy4xNSA1LjY1IDMuNCAxMi42OSAzLjIgMTkuNzgtLjMgOC40Ni0uMzMgMTYuOTIgMS42MiAyNC42MyAyLjEtMS40MiA0LjktMi44IDguMTgtNC40MmE3MCA3MCAwIDAgMCAxMi4xLTcuMTggNzMgNzMgMCAwIDAgMTMuNTMtMTQgMTc2IDE3NiAwIDAgMCA2LjItOC43NiIgc3R5bGU9ImZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNODYuMjMgNzA1LjEzYzI3LjE0LTI5OS43IDQ1Ny40My0yNTAuNjkgNDU4LjE3LTI1My4zNGwtNDkuNDEgNjIuOXM3MC43IDE3NS45NiAxNDcuMiAxODYuNTljNDQuMzYgNi4xNi0xMTcuMTctMTQuMDctMjc2LjE5LTE0LjQ3LTEzMS4yLS4zMy0yNjQuNSAxOC44My0yNzkuNzcgMTguMzJ6IiBzdHlsZT0iZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDAwO3N0cm9rZS13aWR0aDoxLjk5MzM4NjM5O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMjAyLjg2IDU3NS40YTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC44OS0yMi43IDI1LjE4IDE2LjYgMCAwIDEgMzQuNDYgNS43OW00NC4yNC0zNy42OWEyNS4xOCAxNi42IDAgMCAxLTkuMSAyMi42NyAyNS4xOCAxNi42IDAgMCAxLTM0LjQtNS45MyAyNS4xOCAxNi42IDAgMCAxIDguODktMjIuNyAyNS4xOCAxNi42IDAgMCAxIDM0LjQ1IDUuOG0yOC41NiA0MC45M2EyNS4xOCAxNi42IDAgMCAxLTkuMSAyMi42NyAyNS4xOCAxNi42IDAgMCAxLTM0LjQtNS45MyAyNS4xOCAxNi42IDAgMCAxIDguODktMjIuNyAyNS4xOCAxNi42IDAgMCAxIDM0LjQ2IDUuNzltLTM2Ljc3IDM3LjcxYTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC44OC0yMi43IDI1LjE4IDE2LjYgMCAwIDEgMzQuNDYgNS44bS02OS41Ny0uNDNhMjUuMTggMTYuNiAwIDAgMS05LjEgMjIuNjcgMjUuMTggMTYuNiAwIDAgMS0zNC40LTUuOTMgMjUuMTggMTYuNiAwIDAgMSA4Ljg5LTIyLjcgMjUuMTggMTYuNiAwIDAgMSAzNC40NiA1Ljc5bTQyLjk5IDQzLjk4YTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC44OC0yMi43IDI1LjE4IDE2LjYgMCAwIDEgMzQuNDYgNS44bS01OS44NS0xLjU3YTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC45LTIyLjcgMjUuMTggMTYuNiAwIDAgMSAzNC40NSA1Ljc5bTMwMC4yNy02Ny41YTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC44OC0yMi43IDI1LjE4IDE2LjYgMCAwIDEgMzQuNDYgNS43OW0yNC41NyAzNS40YTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC44OS0yMi43IDI1LjE4IDE2LjYgMCAwIDEgMzQuNDUgNS43OW0zMC42OCAzOS42OWEyNS4xOCAxNi42IDAgMCAxLTkuMSAyMi42NyAyNS4xOCAxNi42IDAgMCAxLTM0LjQtNS45MyAyNS4xOCAxNi42IDAgMCAxIDguODktMjIuNyAyNS4xOCAxNi42IDAgMCAxIDM0LjQ2IDUuNzhtOS40OS03Ni4xNWEyNS4xOCAxNi42IDAgMCAxLTkuMSAyMi42NiAyNS4xOCAxNi42IDAgMCAxLTM0LjQtNS45MiAyNS4xOCAxNi42IDAgMCAxIDguOS0yMi43IDI1LjE4IDE2LjYgMCAwIDEgMzQuNDUgNS43OG0yNS40OCAzOC45M2EyNS4xOCAxNi42IDAgMCAxLTkuMDkgMjIuNjcgMjUuMTggMTYuNiAwIDAgMS0zNC40LTUuOTMgMjUuMTggMTYuNiAwIDAgMSA4Ljg4LTIyLjcgMjUuMTggMTYuNiAwIDAgMSAzNC40NiA1Ljc5bTI4LjY2IDM1LjM5YTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC45LTIyLjcgMjUuMTggMTYuNiAwIDAgMSAzNC40NSA1LjhtLTcyLjgtMTE0Ljk0YTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC45LTIyLjcgMjUuMTggMTYuNiAwIDAgMSAzNC40NSA1Ljc5bS02MC4yLTEuNjRhMjUuMTggMTYuNiAwIDAgMS05LjEgMjIuNjcgMjUuMTggMTYuNiAwIDAgMS0zNC40LTUuOTMgMjUuMTggMTYuNiAwIDAgMSA4LjktMjIuNyAyNS4xOCAxNi42IDAgMCAxIDM0LjQ1IDUuNzltMzYuOTktMzkuOTRhMjUuMTggMTYuNiAwIDAgMS05LjEgMjIuNjcgMjUuMTggMTYuNiAwIDAgMS0zNC40LTUuOTMgMjUuMTggMTYuNiAwIDAgMSA4Ljg5LTIyLjcgMjUuMTggMTYuNiAwIDAgMSAzNC40NSA1Ljc5bS0zMi44MS0zOS45MWEyNS4xOCAxNi42IDAgMCAxLTkuMSAyMi42NyAyNS4xOCAxNi42IDAgMCAxLTM0LjQtNS45MyAyNS4xOCAxNi42IDAgMCAxIDguODktMjIuNyAyNS4xOCAxNi42IDAgMCAxIDM0LjQ1IDUuOG02My42OCAyLjI4YTI1LjE4IDE2LjYgMCAwIDEtOS4xIDIyLjY2IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkyIDI1LjE4IDE2LjYgMCAwIDEgOC45LTIyLjcgMjUuMTggMTYuNiAwIDAgMSAzNC40NSA1Ljc4IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MjtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMjcyLjg5IDQ3NS4yYy0yMy4yOS0xLjQ2LTUyLjU1LTUuMDQtNjYuMzgtOC4xNC0yMy44LTUuMzMtMzkuNS0xMy4xMy00OS42NS0yNC42NC03LjY4LTguNzItMTAuNC0xNi4xNS0xMC40My0yOC40NC0uMDQtMjAuODcgMTEuODctNDYuNTggMzIuNjEtNzAuMzhhNTAgNTAgMCAwIDAgNi42Mi0xMC4xOCAzMzAgMzMwIDAgMCAxIDcuMTUtMTQuMzFsNC43LTguOTItMTIuNDItMTQuMmMtMTMuMi0xNS4xLTE4LjE1LTIxLjYyLTI0LjMzLTMyLjA0YTI2OSAyNjkgMCAwIDAtNi41OC0xMC41NGMtMy4zNC00Ljk1LTIuNDQtOS41LTIuNDItMTQuMDcuMDUtOS4zIDcuNi0yMC4yNSAyNC42LTMzLjU4IDcuNjItNS45OSA4LjktOS4yNiAzMS40Ni0xMC4zIDkuNjMtLjQ0IDE4LjgtMS4yMiAyMC4zOS0xLjczIDcuMi0yLjMyIDE2LjY0LTkuNDcgMjIuNC0xNi45OCAzLjQyLTQuNDQgNS40Mi04LjAzIDEzLjYtMjQuMyAxMi4yNS0yNC40MiAyNC40MS00My40NiAzNC42LTU0LjE1IDEzLjQtMTQuMSAyMi45Mi0xNy42MyAzNC4xMy0xMi42NiAxMi40OCA1LjUyIDIzLjI3IDEzLjUgMzYuOTggMjcuMzJsNi45NCA3IDYuNC0yLjQ1QTI2MiAyNjIgMCAwIDEgMzk5IDExMi4zYTMwNyAzMDcgMCAwIDAgMTkuODItNi44MmMzNC41NS0xMy40MyA3MC4zLTEyLjQyIDg1LjI3IDIuNCAzLjY2IDMuNjMgNi41NiA5Ljc4IDcuMjUgMTUuMzguODYgNi45NC0uODcgMzUuNC0yLjgyIDQ2LjYzLTMuMSAxNy43NS0zLjUyIDE1LjQyIDMuOSAyMS4zN2EyOTEgMjkxIDAgMCAxIDE1LjQxIDEzLjc4IDI5MCAyOTAgMCAwIDAgMTMuNDYgMTIuMjRjNi4xNiA0Ljk3IDEyLjQxIDEyLjcyIDE1LjA0IDE4LjY1IDQuNiAxMC4zNCA0Ljc3IDE5LjU5LjYzIDMzLjVhMjc5IDI3OSAwIDAgMC00LjQ1IDE3LjY0IDMxNSAzMTUgMCAwIDEtNSAxOS41MmwtMy4wMSAxMC4xOSA1LjM0IDYuNDRjMi45NCAzLjU0IDcuMjggOS4wNCA5LjYzIDEyLjIzYTY5IDY5IDAgMCAwIDkuMTkgOS45YzE4Ljg2IDE1Ljc5IDMwLjE0IDM3Ljc0IDI3LjY4IDUzLjg4LTEuMiA3Ljg2LTQgMTMuNTktMTAuMzYgMjEuMTUtMTMuMyAxNS44LTM3Ljc3IDI5LjgtNzAuNTkgNDAuMzYtNy4yOSAyLjM0LTguMzUgMi40Ni0yOC44MyAzLjE2LTMwLjY1IDEuMDYtMzguNSAxLjYxLTk2LjkzIDYuODJhMzM3MCAzMzcwIDAgMCAxLTQzLjk2IDMuNjdjLTE3LjI3IDEuMi01OS4wOSAxLjY3LTcyLjguODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoyO3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yNTIuMjggMzc1LjM3Yy0xOS4zNSAyLjU5LTU0LjM0LTE2Ljc1LTU3LjE3LTE1LjU3LTEuMzUuNTcgNDMuNjYgMjEuNiAzOS45MyAyMi41MS0xNy41MyA0LjI0LTM2LjczIDUuMDItNTQuNjkgNy4wNmw2NyA0LTY4IDE2YzIzLjE3LS42OCA1MS4zNS03LjQyIDY5Ljc1LTIuNzUtMi42LTkuNS4yLTIyLjY4IDMuMTgtMzEuMjV6IiBzdHlsZT0iZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo0Ljk0NjM5Nzc4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJtMzA5LjY2IDQ0MC43LTEwNi4zMS0zOC4zMiA0OC43NiAzNy4yNC01Ny43Ny05LjQ3IDg0LjM4IDUzLjIyeiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTE0Ny43NSA1NjcuODFhMjQuOSAyNC45IDAgMCAxLTE1LjIyIDIzLjM2IDI0LjkgMjQuOSAwIDAgMS0yNy4zNi01LjM4IDI0LjkgMjQuOSAwIDAgMS01LjI1LTI3LjM5IDI0LjkgMjQuOSAwIDAgMSAyMy40My0xNS4xMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjIwLjMzNTg2MzExO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC01MS43NiAtMjI4LjAzIC0xNDgpc2NhbGUoLjg4NzgpIi8+PHBhdGggZD0iTTY1LjM0IDY1Mi40MWEyNC45IDI0LjkgMCAwIDEtMTUuMjMgMjMuMzYgMjQuOSAyNC45IDAgMCAxLTI3LjM2LTUuMzggMjQuOSAyNC45IDAgMCAxLTUuMjQtMjcuMzggMjQuOSAyNC45IDAgMCAxIDIzLjQzLTE1LjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MjAuMzM1ODYzMTE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLTM3LjkzIC0zMjcuOTQgLTE2MC40NilzY2FsZSguODg3OCkiLz48cGF0aCBkPSJNLTk0LjE3IDY3MS44NmEyNC45IDI0LjkgMCAwIDEtMTUuMjIgMjMuMzUgMjQuOSAyNC45IDAgMCAxLTI3LjM2LTUuMzggMjQuOSAyNC45IDAgMCAxLTUuMjUtMjcuMzggMjQuOSAyNC45IDAgMCAxIDIzLjQzLTE1LjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MjAuMzM1ODYzMTE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLTQ0LjM2IC0yNzQuMTEgLTE1My43NSlzY2FsZSguODg3OCkiLz48cGF0aCBkPSJNLTM3MS40MSA0OTMuMzdhMjQuOSAyNC45IDAgMCAxLTE1LjIzIDIzLjM2IDI0LjkgMjQuOSAwIDAgMS0yNy4zNi01LjM4IDI0LjkgMjQuOSAwIDAgMS01LjI1LTI3LjM5IDI0LjkgMjQuOSAwIDAgMSAyMy40NC0xNS4xMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjIwLjMzNTg2MzExO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC02NiAtMTY2LjY0IC0xNDAuMzUpc2NhbGUoLjg4NzgpIi8+PHBhdGggZD0iTTE5Mi4xNiA3MjAuMDhhMjQuOSAyNC45IDAgMCAxLTE1LjIzIDIzLjM2IDI0LjkgMjQuOSAwIDAgMS0yNy4zNi01LjM4IDI0LjkgMjQuOSAwIDAgMS01LjI0LTI3LjM4IDI0LjkgMjQuOSAwIDAgMSAyMy40My0xNS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjIwLjMzNTg2MzExO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0yNy4zOCAtNDY4LjggLTE3OC4wMilzY2FsZSguODg3OCkiLz48cGF0aCBkPSJNLTQxOC43NCA1NjYuNTRhMjQuOSAyNC45IDAgMCAxLTE1LjIzIDIzLjM1IDI0LjkgMjQuOSAwIDAgMS0yNy4zNi01LjM4IDI0LjkgMjQuOSAwIDAgMS01LjI1LTI3LjM4QTI0LjkgMjQuOSAwIDAgMS00NDMuMTUgNTQyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MjAuMzM1ODYzMTE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLTY2IC0xNjYuNjQgLTE0MC4zNSlzY2FsZSguODg3OCkiLz48cGF0aCBkPSJNMTEyLjg4IDc2MC4xMWEyNC45IDI0LjkgMCAwIDEtMTUuMjMgMjMuMzYgMjQuOSAyNC45IDAgMCAxLTI3LjM2LTUuMzggMjQuOSAyNC45IDAgMCAxLTUuMjUtMjcuMzkgMjQuOSAyNC45IDAgMCAxIDIzLjQzLTE1LjExIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MjAuMzM1ODYzMTE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLTI3LjM4IC00NjguOCAtMTc4LjAyKXNjYWxlKC44ODc4KSIvPjxwYXRoIGQ9Ik0tMTk4Ljg1IDc3OC4yM2EyNC45IDI0LjkgMCAwIDEtMTUuMjMgMjMuMzUgMjQuOSAyNC45IDAgMCAxLTI3LjM2LTUuMzggMjQuOSAyNC45IDAgMCAxLTUuMjUtMjcuMzggMjQuOSAyNC45IDAgMCAxIDIzLjQzLTE1LjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MjAuMzM1ODYzMTE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLTQ0LjM2IC0yNzQuMTEgLTE1My43NSlzY2FsZSguODg3OCkiLz48cGF0aCBkPSJNNDU5LjY2IDY5Mi44YTI0LjkgMjQuOSAwIDAgMS0xNS4yMyAyMy4zNiAyNC45IDI0LjkgMCAwIDEtMjcuMzYtNS4zOCAyNC45IDI0LjkgMCAwIDEtNS4yNS0yNy4zOSAyNC45IDI0LjkgMCAwIDEgMjMuNDMtMTUuMTFtLTMyLjMgOTUuMzdhMjQuOSAyNC45IDAgMCAxLTE1LjIzIDIzLjM2IDI0LjkgMjQuOSAwIDAgMS0yNy4zNi01LjM4IDI0LjkgMjQuOSAwIDAgMS01LjI0LTI3LjM5IDI0LjkgMjQuOSAwIDAgMSAyMy40My0xNS4xMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjIwLjMzNTg2MzExO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC03IC0xOTA4LjI5IC0zNTcuNDgpc2NhbGUoLjg4NzgpIi8+PHBhdGggZD0iTS02MTIuNjQgMjQzLjU0YTI0LjkgMjQuOSAwIDAgMS0xNS4yMyAyMy4zNiAyNC45IDI0LjkgMCAwIDEtMjcuMzYtNS4zOCAyNC45IDI0LjkgMCAwIDEtNS4yNS0yNy4zOCAyNC45IDI0LjkgMCAwIDEgMjMuNDMtMTUuMTJtLTUxLjQ1IDc1LjUzYTI0LjkgMjQuOSAwIDAgMS0xNS4yMyAyMy4zNSAyNC45IDI0LjkgMCAwIDEtMjcuMzYtNS4zOCAyNC45IDI0LjkgMCAwIDEtNS4yNS0yNy4zOCAyNC45IDI0LjkgMCAwIDEgMjMuNDMtMTUuMTIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoyMC4zMzU4NjMxMTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtOTAuMDQgLTEwMyAtMTMyLjQyKXNjYWxlKC44ODc4KSIvPjxwYXRoIGQ9Ik0yOTkuMSA1MDQuMDhhMjUuMTggMTYuNiAwIDAgMS05LjA5IDIyLjY3IDI1LjE4IDE2LjYgMCAwIDEtMzQuNC01LjkzIDI1LjE4IDE2LjYgMCAwIDEgOC44OS0yMi43IDI1LjE4IDE2LjYgMCAwIDEgMzQuNDUgNS44bTM0LjEgMzkuNTVhMjUuMTggMTYuNiAwIDAgMS05LjEgMjIuNjcgMjUuMTggMTYuNiAwIDAgMS0zNC40LTUuOTMgMjUuMTggMTYuNiAwIDAgMSA4Ljg5LTIyLjcgMjUuMTggMTYuNiAwIDAgMSAzNC40NiA1Ljc5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MjtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNNTE2LjYgNjg4LjI0Yy01Mi43MyAyLjM3LTEwMi4xNiAzLjE2LTE1My43LTkuMjktMzAuMTQtMi44Mi04OS4wNiAxNy42Mi0xNTEuMjEgMTguMjQtNDAuNzggMy4xOS00MC45MS0xMy40LTI2LjMyLTM2LjkxQzIwNyA2MjUuOSAyOTkuMTIgNTc4LjEzIDM3MC4yNCA1MzcuODJjLTI1LjktLjcyLTg0LjIxLTE4LjEyLTkwLjk2LTQ1Ljk2LTQuODItMTguODguOC00MS40MiAyMS45LTQ3LjM4IDIyLjA5LTYuMzEgMjcuMTgtOC4xIDYwLjEzIDEuNzUgMTEuMDUuMzcgMjIuOTMgMTMuMTkgMzIuNzggMTkuNDMgMTMuOTUgMTUuOTkgMzAuODEgMjguMzkgMzQuNDkgNTcuMDQtLjUzIDEyLjY4LTEuNDMgMjUuMzUtOS4wOCAzOC4wMy0xNi4xMyAxNi4zNS01My4yNyA0MS4wNi03NC4yMyA0OS45NiAxOS45Ni02LjM2IDU3LjMtMjcuMiA3Ni4wNS0zNi41NCAyOC42NyA0My43NSA2MS44NyA3OS4xMiA5NS4yOCAxMTQuMSIgc3R5bGU9ImZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwMDtzdHJva2Utd2lkdGg6MTIuNDMzNzQ1Mzg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzMyLjE2IDQ2My44Yy0yLjA2IDMuNzgtMy4yIDUuNzctMi42IDEyIDMuNjYgNC4zIDYuMzMgOC41IDE0LjM1IDMuMTcgNS4xNC00LjQzIDMuODgtNy40MiAzLjU1LTExLjQ2LTIuNzEtNi4wOC0yLjM1LTguMTQtNi05LjEtNC40NS0uNzUtNi45NCAzLjU5LTkuMyA1LjQiIHN0eWxlPSJmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE3MC4xMiA0MzIuNzRjLTQ5LjI4LTMuMTctNzYuMDMtMTUuNjktMTI0LjEyLTIyLjQgMzYuNSAxLjE4IDUzLjA5IDQuNjEgOTAuMjIgMS45Ni0zOS43LTEzLjEzLTM3LjcyLTE2LjU3LTc0LjcyLTMxLjczIDQ3LjcgMTUuODEgNTcuNzMgMTMuMDQgMTE1LjI1IDIwLjg3eiIgc3R5bGU9ImZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzU1LjQ0IDE2MS4wNWMtOC45LTYuOTgtOS42LTE1LjM4LTEuMjgtMjUuMzJsLTE3LjcyIDE1LjcgMTEuNDQtMjUuOC0xNy4yNSAyMC4wNSA0LjQzLTI1LjgyLTEwLjA0IDIyLjA3LTUuNjItMjIuMi0zLjEyIDI1LjY0LTkuMy0yNC4yN2M1LjE4IDIyLjU3LTEuMDYgMjkuNDItNy4xNSA0My43OCAxOS41LTguOTYgMzYuNjgtMTMuOCA1NS42LTMuODMiIHN0eWxlPSJmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjMuOTU3NDA5Mzg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNNDc2LjQ4IDE3My45cS0zLjIyLTEwLjU4LTE1LjMyLTE3LjM3bDEyLjc4LTIxLjk0LTIwLjUyIDE2LjMzIDYuMDgtMjUuODQtMTQuMTkgMjMuODMtMy4zNi0yNS40My03LjE3IDI0LjEtMTEuMjctMjAuNDJjLTEgOS4zMSAxLjQgMjAuMjItMTUuODUgMjEuODcgMjAuNiAyLjc1IDU3LjMzIDE1LjU1IDY4LjgyIDI0Ljg3IiBzdHlsZT0iZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo0LjQxNjcyMDg3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQ2OC43IDIyOC41MWM2Ljg4LTEzLjQ0IDUuOTItMjEuNjYgOC4zNy0zMi4xNWw0Ljc1IDI5LjE5IDE3LjI4LTE4LjYyLTYuNDQgMjMuNzEgMjUuNjctMTIuNDctMTUuNDYgMTcuMDUgMzAuMjYgMS42Mi0yMy41NiA1LjU5IDIyLjU2IDEyLjk1Yy0xMS44LTUuNzMtMjMuNzItNi42MS0zNi41NiA3LjQ5IDIuNDYtMjguOTUtMTIuNC0zMC45OS0yNi44Ny0zNC4zNnoiIHN0eWxlPSJmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjQuMzU3NTMzNDU7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im01MzkuNSAyNjguODYtNTUuNSAxOWMxMS44IDYuMDUgMTkuMDMgOS4xMyAyMS41IDIwLjVsMzQtMTAtMzUgMiAzMC0xNC0zMyA0em0tMTIuNDUgODguMTZjMTIuMSA0LjU3IDE3LjE3IDguOTMgMzguNjMgOC44MmwtNTAuNjMgNy4xOHptLTM3LjQzIDQzLjE1YzIwLjM3LjM0IDQyLTYgNjIuMjgtOS4xNy0xNy43NiA5Ljc1LTM3LjIzIDEwLjk0LTU1LjkzIDE1Ljk4IDE1LjEgNC44MiAyOS43MyA5Ljk2IDQ3LjgzIDE1LjI0LTE5LTEuNy0zNy4wMy02LjQ3LTUxLjcgMS4wMiAxMS4xMSA1LjY0IDIxLjYxIDExLjM4IDQxLjQ1IDE1LjU3bC03Mi4xLTIuODhjMTQuMjctMi4zNiAzMS42LTI2LjY4IDI4LjE3LTM1Ljc2eiIgc3R5bGU9ImZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6NC45NDYzOTc3ODtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTI0OC4xNiAyNjcuNDdjLjQ2LTE4LjA1LjkzLTIwLjExIDEwLjY3LTI4Ljc2LTE5LjkxLTMuMzMtMjMuMTQtMTIuNzItMzQuNTQtMjAuOGwxOS43IDI1LjQyLTQ1Ljc2LTEzLjk5IDM2Ljg3IDE5LjA3aC00OS42bDQxLjk2IDYuMzZjLTIuMTggOS41Ny0xNy4wNSA5LjY3LTMyLjQyIDE2LjUzIDE2LjIxLTMuOTMgNDAuMjgtMTAuMDcgNTMuMS0zLjgzeiIgc3R5bGU9ImZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6NC40NDY4NjYwNDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTI2OS41OSAxNzcuNTRjMy43IDE2IDQuOTEgMzAgMTYuNjYgNDMuMDUtNy4yLTMuMTYtOC43MiAxLjU2LTIxLjU2IDMuMzQgNi4yOC0xNS44OCAxLjIzLTMxLjA1IDQuOS00Ni4zOXoiIHN0eWxlPSJmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjQuMjY3MzcxNjU7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yMzUuMjUgMjkzLjYxYy0yOS41NC0xMS43LTMzLjE5LTcuMzgtMzMuMTktNy4zOGwzMC40NiAxMy4wNHoiIHN0eWxlPSJmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjQuNDI3NjkwNTE7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik05OS4yMiA2MjguNDJjLTIwLjA2IDQuNTgtMzYuMDUgMTcuNDgtNDcuMiAyNi4yNiAxMi4xNC0zLjg4IDI2LjY4LTguNTMgMzkuNTEtOS43NiA2LjgyLS4xNyA2LjYtLjIxIDUuOCAzLjcybDE1LjY2LTM4LjhjLTMuNDIgMy41OS04LjM2IDE2LjEtMTMuNzcgMTguNTh6IiBzdHlsZT0iZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDAwO3N0cm9rZS13aWR0aDouNDU3NzI0NjZweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "2m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNNTQuMSA3NTQuOTZjLTE1LjkxLTMuNDYtMTQuOTMgMTQuMDQtLjk0IDE3LjcgNTguNDMgMTguOTYgOTkuMzUtMTYuMzEgMTM5LjgyLTE1LjQ4IDIwLjMxIDEuMTcgMzUuMDUgMTYuOTkgNTMuNzMgMTQuNjIgMzQuOTgtNy4yOCAxNi4xNS0zMC43NS0xLjY1LTMzLjctMTQuMjktMi40Ni0yNy4zMy03LjUyLTUyLjktMy43Ny00OS43IDkuNTYtOTguNzcgMzEuNzItMTM4LjA2IDIwLjYzbTM5LjgtNTUuN2MtNi40NCAxLjQzLTkuNTkgMTUuNzcuMzkgMTcuNiAzNC4zMS0uMDkgNzMuNTQtMTMuMzUgMTEyLjQyLTE4LjY2IDYuNjQtMS4zNyA3Ljc1LTE0LjUgOC4yLTE5LjA0IDEuNDctNy4xMy0zLjQyLTkuMTgtOS4yNS03Ljg5LTM4Ljg1IDkuNzktNzIuOSAyMi4wNS0xMTEuNzYgMjcuOTkiIHN0eWxlPSJmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0LjkyIC02NTIuMzYpIi8+PC9zdmc+", "2p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUxMi4wOCAtMTYyLjcpc2NhbGUoLjc2NTg0KSI+PGNpcmNsZSBjeD0iLTQ3Mi43OCIgY3k9IjM0MS4yNiIgcj0iMTA3LjU3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6IzAwMDtzdHJva2Utd2lkdGg6MTcuMjE3MTExNTk7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTQ3Mi43OCIgY3k9IjM0MS42MyIgcj0iODcuODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDowO3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MCIvPjxwYXRoIGlkPSJhIiBkPSJNLTkzLjMzLTc0LjEzYTE2My45IDE2My45IDAgMCAxLTIyNC42LTEzLjA4IDE2My45IDE2My45IDAgMCAxIDAtMjI0Ljk3IDE2My45IDE2My45IDAgMCAxIDIyNC42LTEzLjA4IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTI1LjcxMDE5NzQ1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KC4xMDQ3NyAwIDAgLjA4NTg4IC01MDYuMzMgMzU5LjEpIi8+PHVzZSB4bGluazpocmVmPSIjYSIgaWQ9ImIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHg9IjAiIHk9IjAiIHRyYW5zZm9ybT0icm90YXRlKC02MCAtNDcyLjg2IDM0Mi4wNykiLz48dXNlIHhsaW5rOmhyZWY9IiNiIiBpZD0iYyIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgeD0iMCIgeT0iMCIgdHJhbnNmb3JtPSJyb3RhdGUoLTYwIC00NzMuODkgMzQyLjcyKSIvPjx1c2UgeGxpbms6aHJlZj0iI2MiIGlkPSJkIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4PSIwIiB5PSIwIiB0cmFuc2Zvcm09InJvdGF0ZSgtNjAgLTQ3My44OSAzNDIuNzIpIi8+PHVzZSB4bGluazpocmVmPSIjZCIgaWQ9ImUiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHg9IjAiIHk9IjAiIHRyYW5zZm9ybT0icm90YXRlKC02MCAtNDczLjg5IDM0Mi43MikiLz48dXNlIHhsaW5rOmhyZWY9IiNlIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNjAgLTQ3My44OSAzNDIuNzIpIi8+PGNpcmNsZSBjeD0iLTQ3Mi45MyIgY3k9IjM0MS41MiIgcj0iMTguMTkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMi4yODU4NDM4NTtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTEyLjA4IDM5Ljgpc2NhbGUoLjc2NTg0KSI+PGNpcmNsZSBjeD0iLTQ3Mi43OCIgY3k9IjM0MS4yNiIgcj0iMTA3LjU3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6IzAwMDtzdHJva2Utd2lkdGg6MTcuMjE3MTExNTk7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTQ3Mi43OCIgY3k9IjM0MS42MyIgcj0iODcuODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDowO3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MCIvPjxwYXRoIGQ9Ik0tOTMuMzMtNzQuMTNhMTYzLjkgMTYzLjkgMCAwIDEtMjI0LjYtMTMuMDggMTYzLjkgMTYzLjkgMCAwIDEgMC0yMjQuOTcgMTYzLjkgMTYzLjkgMCAwIDEgMjI0LjYtMTMuMDgiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMjUuNzEwMTk3NDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjEwNDc3IDAgMCAuMDg1ODggLTUwNi4zMyAzNTkuMSkiLz48dXNlIHhsaW5rOmhyZWY9IiNhIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNjAgLTQ3Mi44NiAzNDIuMDcpIi8+PHVzZSB4bGluazpocmVmPSIjYiIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoLTYwIC00NzMuODkgMzQyLjcyKSIvPjx1c2UgeGxpbms6aHJlZj0iI2MiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHRyYW5zZm9ybT0icm90YXRlKC02MCAtNDczLjg5IDM0Mi43MikiLz48dXNlIHhsaW5rOmhyZWY9IiNkIiB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB0cmFuc2Zvcm09InJvdGF0ZSgtNjAgLTQ3My44OSAzNDIuNzIpIi8+PHVzZSB4bGluazpocmVmPSIjZSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdHJhbnNmb3JtPSJyb3RhdGUoLTYwIC00NzMuODkgMzQyLjcyKSIvPjxjaXJjbGUgY3g9Ii00NzIuOTMiIGN5PSIzNDEuNTIiIHI9IjE4LjE5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuMjg1ODQzODU7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "2s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNi4xMSAtNjI1LjU2KXNjYWxlKC45NTkxNikiPjxlbGxpcHNlIGN4PSIxMzUuMDUiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NC4wMiIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTMzLjg0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA4MTguODJWNjg0LjE0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDo1NS4wMDAwMDM4MTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjUuNjQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTYwLjk5IiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTM4LjMyIiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDY4NS43MnYzNy44NW0wIDUzLjk5djQ2Ljc0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMi41MTA5OTIwNTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNDkuNTgiIGN5PSI2ODMuNTMiIHJ4PSI4Ljk5IiByeT0iOC43IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDAuMjMgNzYxLjgyYzQuMjMtNi40NCAxNS41Ni02LjE3IDE5LjEyIDBtLTE5LjEyLTE4LjI5YzQuMjMtNi40NCAxNS41Ni02LjE2IDE5LjEyIDAiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEwLjQyNTgyNzAzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYuMTEgLTQxNy4xMylzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODUiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjIxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA3NzcuNTZ2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PC9zdmc+", "3m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNNjIuMzIgNzc2Ljk2Yy0xNS42Ni4xNC0xNC43IDE2LjQ1LS45MyAxNy43IDU4Ljg3IDEuNTQgOTcuNzYtMjcuMzQgMTM3LjU5LTIyLjAzIDE5Ljk4IDEuMTggMzkuMDIgMTcuMjggNTcuNCAxNC45MSA5LjQzLTcuOTYgNy41NC0zMC4zNS0xLjI0LTMxLjctNDkuOTYtOS44My0yNy42My0xMi4yMi01Ni45OC02LjA1LTQ4LjkgOS41Ni05Ny4xMyAyNy4xNy0xMzUuODQgMjcuMTdtMjcuMzQtOTIuNzZjLTYuOTEgMS41Ni0xMC4zIDE3LjA3LjQyIDE5LjA1IDM2Ljg0IDYuMTUgNzguOTctMTAuNyAxMjAuNzItMjAuMTggNy4xMy0xLjQ4IDEwLjk0LTEzLjEzIDExLjQyLTE4LjAzIDEuNTgtNy43LTYuMy0xMi41LTEyLjU0LTExLjA5LTQxIDE2LjkxLTc4LjEgMzEuMjUtMTIwLjAyIDMwLjI2bS4xOCA0NC4zN2MtNi4xMSAxLjQyLTkuMTEgMTUuNzEuMzcgMTcuNTQgMzIuNiA1LjY2IDc0LjQyLTkuODcgMTExLjM2LTE4LjYgNi4zLTEuMzUgNy4zNi0xNC40NCA3Ljc5LTE4Ljk2IDEuNC03LjEtMy4yNS05LjE1LTguNzktNy44Ni0zNi4yNyAxNS41OC03My42NCAyOC44LTExMC43MyAyNy44OCIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0uMzEgLTY1Mi4zNikiLz48L3N2Zz4=", "3p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjg2LjE3IC00MjAuOTgpc2NhbGUoMS4wMjI3NCkiPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjU5Ljc2IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNDUuMDciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzOC44MSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0tMTg4LjI1LTQ4NC4wNmEyMS4wNyAyMS4wNyAwIDAgMS0yMC42NyAyMS4wNyAyMS4wNyAyMS4wNyAwIDAgMS0yMS40NS0yMC4yOCAyMS4wNyAyMS4wNyAwIDAgMSAxOS44Ny0yMS44MiAyMS4wNyAyMS4wNyAwIDAgMSAyMi4yIDE5LjQ1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2LjYwMDM4NzU3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuMjAwNzc1MjgsMTMuMjAwNzc1Mjg7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI3Ljg1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMy41OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNjAuNjUgLTI5Ni41NylzY2FsZSgxLjAyMjc0KSI+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNTkuNzYiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI0NS4wNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjM4LjgxIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTS0xODguMjUtNDg0LjA2YTIxLjA3IDIxLjA3IDAgMCAxLTIwLjY3IDIxLjA3IDIxLjA3IDIxLjA3IDAgMCAxLTIxLjQ1LTIwLjI4IDIxLjA3IDIxLjA3IDAgMCAxIDE5Ljg3LTIxLjgyIDIxLjA3IDIxLjA3IDAgMCAxIDIyLjIgMTkuNDUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNjAwMzg3NTc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy4yMDA3NzUyOCwxMy4yMDA3NzUyODtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjcuODUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzLjU5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQzNS4xNCAtMTcyLjA0KXNjYWxlKDEuMDIyNzQpIj48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI1OS43NiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjQ1LjA3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMzguODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTE4OC4yNS00ODQuMDZhMjEuMDcgMjEuMDcgMCAwIDEtMjAuNjcgMjEuMDcgMjEuMDcgMjEuMDcgMCAwIDEtMjEuNDUtMjAuMjggMjEuMDcgMjEuMDcgMCAwIDEgMTkuODctMjEuODIgMjEuMDcgMjEuMDcgMCAwIDEgMjIuMiAxOS40NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni42MDAzODc1NztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjIwMDc3NTI4LDEzLjIwMDc3NTI4O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNy44NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjMuNTkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PC9zdmc+", "3s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNi4xMSAtNjI1LjU2KXNjYWxlKC45NTkxNikiPjxlbGxpcHNlIGN4PSIxMzUuMDUiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NC4wMiIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTMzLjg0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA4MTguODJWNjg0LjE0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDo1NS4wMDAwMDM4MTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjUuNjQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTYwLjk5IiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTM4LjMyIiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDY4NS43MnYzNy44NW0wIDUzLjk5djQ2Ljc0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMi41MTA5OTIwNTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNDkuNTgiIGN5PSI2ODMuNTMiIHJ4PSI4Ljk5IiByeT0iOC43IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDAuMjMgNzYxLjgyYzQuMjMtNi40NCAxNS41Ni02LjE3IDE5LjEyIDBtLTE5LjEyLTE4LjI5YzQuMjMtNi40NCAxNS41Ni02LjE2IDE5LjEyIDAiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEwLjQyNTgyNzAzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC05My4yIC00MTcuMTMpc2NhbGUoLjk1OTE2KSI+PGVsbGlwc2UgY3g9IjEzNS4wNSIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY0LjAyIiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzMuODQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDgxOC44MlY2ODQuMTQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjU1LjAwMDAwMzgxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NS42NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjAuOTkiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzguMzIiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggNjg1LjcydjM3Ljg1bTAgNTMuOTl2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTA5LjYzIC00MTcuMTMpc2NhbGUoLjk1OTE2KSI+PGVsbGlwc2UgY3g9IjEzNS4wNSIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY0LjAyIiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzMuODQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDgxOC44MlY2ODQuMTQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjU1LjAwMDAwMzgxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NS42NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjAuOTkiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzguMzIiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggNjg1LjcydjM3Ljg1bTAgNTMuOTl2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PC9zdmc+", "4m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNMTk2LjIgNjczLjAyYy05LjcuMS0yMC45OSAxLjA0LTM0LjI4IDMuMS0yOS4zOCA1LjQ4LTgwLjA5IDMwLjA0LTk1LjgzIDIyLjU1LTYuNTctMy4zNS0xNC4xLTguMjgtMjAuOTktMTIuMjgtOC43My01LjM3LTE0LjE3LTIuNjktOS43OSA5LjNsNTcuOCA3NS42M2MzLjcgNi4zMiAxMC45IDUuMjIgMTYuMzUgMy43NiAzOC4zLTE1LjA3IDYxLjI2LTEwIDkzLjA2LjM5IDcuMzUgMi4yMiAxMC44My43NiAxNi4yMy0zLjg4IDE4LjA0LTE3LjIgNDMuNTMtNDEuOTQgNDQtNDkuNjEuNTUtMy41NCAzLjI0LTI0LjQ3LTIuOS0yOS4wOC0xNC40My05LjctMjktMjAuMjEtNjMuNjUtMTkuODhtMzEuMzMgMjkuODhjNC4xIDMuOTIgMy4xIDkuMjIuMzUgMTMuOTktNy4yNCAxMy4xNC0xMy41NiAyMy4xNS0yNS45MyAzNC40Ni0yLjE0IDEuNzQtNC4yNiAzLjUzLTYuNjMgMy42Ni0xNC42LTEuOTYtNS44NS0xMi42Ny03Ni45NCAxLjM2LTQuODQuMS03LS45NC04Ljc0LTIuOGwtMjcuMS0zOC4yOWMtMi42NC01LjQ0IDIuNDgtNC41MiA1Ljc2LTQuNTQgMzkuOTQuMSA5Ni4zLTQwLjcyIDEzOS4yMy03Ljg0IiBzdHlsZT0iZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoMS4wOCAwIDAgLjk1OTE1IC0xMS42NCAtNjIyLjcpIi8+PHBhdGggZD0iTTExOS44NiA2OTEuOTRjMi44MSAyMS43MiAzLjU3IDQzLjQ0IDQgNjUuMTZsMTUuMDQtLjVjMTQuNTUtMjMuMTIgOC44LTQ1LjQ4IDUuNDUtNjguNjJ6bTczLjc2LTE3LjA5Yy00LjE0LTE5LTIxLjIxLTkuMDctMjMuMjgtLjZsLTEyLjU3IDgwLjM4IDE1LjcxLjk5YzEwLjI3LTI4LjE3IDIyLjQ2LTY0LjU0IDI3Ljc5LTcxLjQ3eiIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KDEuMDggMCAwIC45NTkxNSAtMTEuNjQgLTYyMi43KSIvPjwvc3ZnPg==", "4p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjg4LjMzIC00MDYuNjcpc2NhbGUoMS4wMjI3NCkiPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjU5Ljc2IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNDUuMDciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzOC44MSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0tMTg4LjI1LTQ4NC4wNmEyMS4wNyAyMS4wNyAwIDAgMS0yMC42NyAyMS4wNyAyMS4wNyAyMS4wNyAwIDAgMS0yMS40NS0yMC4yOCAyMS4wNyAyMS4wNyAwIDAgMSAxOS44Ny0yMS44MiAyMS4wNyAyMS4wNyAwIDAgMSAyMi4yIDE5LjQ1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2LjYwMDM4NzU3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuMjAwNzc1MjgsMTMuMjAwNzc1Mjg7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI3Ljg1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMy41OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MzIuNDQgLTQwNi42NylzY2FsZSgxLjAyMjc0KSI+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNTkuNzYiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI0NS4wNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjM4LjgxIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTS0xODguMjUtNDg0LjA2YTIxLjA3IDIxLjA3IDAgMCAxLTIwLjY3IDIxLjA3IDIxLjA3IDIxLjA3IDAgMCAxLTIxLjQ1LTIwLjI4IDIxLjA3IDIxLjA3IDAgMCAxIDE5Ljg3LTIxLjgyIDIxLjA3IDIxLjA3IDAgMCAxIDIyLjIgMTkuNDUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNjAwMzg3NTc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy4yMDA3NzUyOCwxMy4yMDA3NzUyODtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjcuODUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzLjU5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI4OC4zMyAtMTg2Ljc0KXNjYWxlKDEuMDIyNzQpIj48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI1OS43NiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjQ1LjA3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMzguODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTE4OC4yNS00ODQuMDZhMjEuMDcgMjEuMDcgMCAwIDEtMjAuNjcgMjEuMDcgMjEuMDcgMjEuMDcgMCAwIDEtMjEuNDUtMjAuMjggMjEuMDcgMjEuMDcgMCAwIDEgMTkuODctMjEuODIgMjEuMDcgMjEuMDcgMCAwIDEgMjIuMiAxOS40NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni42MDAzODc1NztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjIwMDc3NTI4LDEzLjIwMDc3NTI4O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNy44NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjMuNTkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDMyLjQ0IC0xODYuNzQpc2NhbGUoMS4wMjI3NCkiPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjU5Ljc2IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNDUuMDciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzOC44MSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0tMTg4LjI1LTQ4NC4wNmEyMS4wNyAyMS4wNyAwIDAgMS0yMC42NyAyMS4wNyAyMS4wNyAyMS4wNyAwIDAgMS0yMS40NS0yMC4yOCAyMS4wNyAyMS4wNyAwIDAgMSAxOS44Ny0yMS44MiAyMS4wNyAyMS4wNyAwIDAgMSAyMi4yIDE5LjQ1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2LjYwMDM4NzU3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuMjAwNzc1MjgsMTMuMjAwNzc1Mjg7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI3Ljg1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMy41OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48L3N2Zz4=", "4s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTcxLjUzIC00MTcuMTMpc2NhbGUoLjk1OTE2KSI+PGVsbGlwc2UgY3g9IjEzNS4wNSIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY0LjAyIiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzMuODQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDgxOC44MlY2ODQuMTQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjU1LjAwMDAwMzgxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NS42NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjAuOTkiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzguMzIiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggNjg1LjcydjM3Ljg1bTAgNTMuOTl2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoODMuNzUgLTQxNy4xMylzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNzEuNTMgLTYyNS41NilzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg4My43NSAtNjI1LjU2KXNjYWxlKC45NTkxNikiPjxlbGxpcHNlIGN4PSIxMzUuMDUiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NC4wMiIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTMzLjg0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA4MTguODJWNjg0LjE0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDo1NS4wMDAwMDM4MTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjUuNjQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTYwLjk5IiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTM4LjMyIiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDY4NS43MnYzNy44NW0wIDUzLjk5djQ2Ljc0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMi41MTA5OTIwNTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNDkuNTgiIGN5PSI2ODMuNTMiIHJ4PSI4Ljk5IiByeT0iOC43IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDAuMjMgNzYxLjgyYzQuMjMtNi40NCAxNS41Ni02LjE3IDE5LjEyIDBtLTE5LjEyLTE4LjI5YzQuMjMtNi40NCAxNS41Ni02LjE2IDE5LjEyIDAiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEwLjQyNTgyNzAzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "5m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNMTIwLjI4IDY3Ny43NWMtNy44NCA0LjY5LTEyLjA3IDUuODktMTUuMjkgMTUuNzctLjUgMS42LS45IDcuODggMS40NiAxMi4xOSAyMC40MiAxNy44Ny01My4zOSA1Ni43LTc5Ljc3IDczLjA1LTE3LjE4IDEwLjA2LTExLjM0IDIxLjM0IDExLjIgMTEuNDYgMjkuMDYtMTIuMDggODAuMjktMjYuMTUgOTAuMzYtNjIuNS4xLTQgMy4wNy01LjY4IDcuMzMtNi42MyA2LjUxLTEuNDIuNzktMjcuODEtMi45NS0zNC42OXMtOS44LTkuOTYtMTIuMzQtOC42NSIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KC44ODI5OSAwIDAgLjk4ODE3IDEzLjIgLTY0OC43MSkiLz48cGF0aCBkPSJNOTkuMzEgNzQzLjcxYzEuMzYgNC42NCA2LjA5IDE2LjU1IDUuMjMgMjEuNTUtMy45OCA5LjEyLTkuNTQgMTIuNi0xMS43NyAyMi4zLS45NSA1LjM1IDE4LjYgMjEuODYgMjQuMjIgMTkuMjUgNy4xNy00LjM1IDEwLjk4LTEzLjM0IDEwLjg2LTE3LjM4LS43Ny0xOS40NC0xMy4xNi0zMy4yLTEzLjYxLTU1LjU3em0yOS4yMS01OC43N2M0Ni43NSAxNS41MSA2Ni44NC0xNi4yOCAxMDkuMS0yNC40OSAxMi4xMi0yLjM1IDI0LjE4IDIuMzMgMzMuNDggNC4xNiAyMC4xMSA0LjUyIDQuMjMgMzEuNzQtMTEuMTIgMjUuNDEtMzYuNTYtMTYuMTMtNjcuOSA4LjE2LTEwMi42IDE1Ljc1LTIuNTcuNDItNC4xNC0yLjctNS43OC00LjgzLTUuMzEtNi44Ny0xMy4zMi0xLjItMTkuODYtMy4zNXoiIHN0eWxlPSJmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguODgyOTkgMCAwIC45ODgxNyAxMy4yIC02NDguNzEpIi8+PHBhdGggZD0ibTE4My41NiA2OTEuOS0zMS43NiA2LjkyYzkuODUgMTAuODItMTMuNDggNTMuNDgtMjUuMiA4MS40NmwyOC41LTMuODVjMi44Ni0yOS4xMSAyMS4xLTU2LjA4IDI4LjQ2LTg0LjUzIiBzdHlsZT0iZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjg4Mjk5IDAgMCAuOTg4MTcgMTMuMiAtNjQ4LjcxKSIvPjxwYXRoIGQ9Ik0xMTQuNDUgNzIxLjhjMTUuOCAzNC45IDY5LjE1LTE0IDEwMy4yMy0xMS4xOHYxOS40MmMtMzQuOTctNS42Ni05My42NSAzNS41NC0xMDcuNjQgNi43MnoiIHN0eWxlPSJmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguODgyOTkgMCAwIC45ODgxNyAxMy4yIC02NDguNzEpIi8+PHBhdGggZD0iTTIxMC41NyA3MDEuMjZjLTIuNzgtLjQ2LTEwLjc0IDcuMjYtMTAuNzIgMTAuMDUuNjggMjQuNDkuMDggNDguNDMtMi4xNSA3Mi45Mi0uODEgMTEuNDcgMjMuOSAyLjM4IDI0LjkyLTMuMDUgMy40NC0yNS42NCAxLjk2LTc0LjQzLS4yNS03NS42NGEzMyAzMyAwIDAgMC0xMS44LTQuMjgiIHN0eWxlPSJmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguODgyOTkgMCAwIC45ODgxNyAxMy4yIC02NDguNzEpIi8+PHBhdGggZD0iTTExMi45NiA3NzguODJjMTA5LjMyLTMxLjEgMTY2LjItOC4yMyAxNjkuNC0yLjI2IDIuMTQgMy4yOCAxLjY4IDEwLjExLS41OCAxMy41My0xOC44NiAyNS4wOC0xMTkuNjMtMzkuMzYtMTY1LjA3IDEwLjcxeiIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KC44ODI5OSAwIDAgLjk4ODE3IDEzLjIgLTY0OC43MSkiLz48L3N2Zz4=", "5p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjg4LjMzIC00MDYuNjcpc2NhbGUoMS4wMjI3NCkiPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjU5Ljc2IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNDUuMDciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzOC44MSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0tMTg4LjI1LTQ4NC4wNmEyMS4wNyAyMS4wNyAwIDAgMS0yMC42NyAyMS4wNyAyMS4wNyAyMS4wNyAwIDAgMS0yMS40NS0yMC4yOCAyMS4wNyAyMS4wNyAwIDAgMSAxOS44Ny0yMS44MiAyMS4wNyAyMS4wNyAwIDAgMSAyMi4yIDE5LjQ1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2LjYwMDM4NzU3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuMjAwNzc1MjgsMTMuMjAwNzc1Mjg7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI3Ljg1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMy41OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg0MzIuNDQgLTQwNi42NylzY2FsZSgxLjAyMjc0KSI+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNTkuNzYiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI0NS4wNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjM4LjgxIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTS0xODguMjUtNDg0LjA2YTIxLjA3IDIxLjA3IDAgMCAxLTIwLjY3IDIxLjA3IDIxLjA3IDIxLjA3IDAgMCAxLTIxLjQ1LTIwLjI4IDIxLjA3IDIxLjA3IDAgMCAxIDE5Ljg3LTIxLjgyIDIxLjA3IDIxLjA3IDAgMCAxIDIyLjIgMTkuNDUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNjAwMzg3NTc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy4yMDA3NzUyOCwxMy4yMDA3NzUyODtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjcuODUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzLjU5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDI4OC4zMyAtMTg2Ljc0KXNjYWxlKDEuMDIyNzQpIj48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI1OS43NiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjQ1LjA3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMzguODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTE4OC4yNS00ODQuMDZhMjEuMDcgMjEuMDcgMCAwIDEtMjAuNjcgMjEuMDcgMjEuMDcgMjEuMDcgMCAwIDEtMjEuNDUtMjAuMjggMjEuMDcgMjEuMDcgMCAwIDEgMTkuODctMjEuODIgMjEuMDcgMjEuMDcgMCAwIDEgMjIuMiAxOS40NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni42MDAzODc1NztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjIwMDc3NTI4LDEzLjIwMDc3NTI4O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNy44NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjMuNTkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDMyLjQ0IC0xODYuNzQpc2NhbGUoMS4wMjI3NCkiPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjU5Ljc2IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNDUuMDciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzOC44MSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0tMTg4LjI1LTQ4NC4wNmEyMS4wNyAyMS4wNyAwIDAgMS0yMC42NyAyMS4wNyAyMS4wNyAyMS4wNyAwIDAgMS0yMS40NS0yMC4yOCAyMS4wNyAyMS4wNyAwIDAgMSAxOS44Ny0yMS44MiAyMS4wNyAyMS4wNyAwIDAgMSAyMi4yIDE5LjQ1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2LjYwMDM4NzU3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuMjAwNzc1MjgsMTMuMjAwNzc1Mjg7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI3Ljg1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMy41OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNjAuNjQgLTI5NS44NSlzY2FsZSgxLjAyMjc0KSI+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNTkuNzYiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI0NS4wNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjM4LjgxIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTS0xODguMjUtNDg0LjA2YTIxLjA3IDIxLjA3IDAgMCAxLTIwLjY3IDIxLjA3IDIxLjA3IDIxLjA3IDAgMCAxLTIxLjQ1LTIwLjI4IDIxLjA3IDIxLjA3IDAgMCAxIDE5Ljg3LTIxLjgyIDIxLjA3IDIxLjA3IDAgMCAxIDIyLjIgMTkuNDUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNjAwMzg3NTc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy4yMDA3NzUyOCwxMy4yMDA3NzUyODtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjcuODUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzLjU5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "5s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTkzLjIgLTQxNy4xMylzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDkuNjMgLTQxNy4xMylzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2LjExIC01MjEuNzIpc2NhbGUoLjk1OTE2KSI+PGVsbGlwc2UgY3g9IjEzNS4wNSIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY0LjAyIiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzMuODQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDgxOC44MlY2ODQuMTQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNiOTNjM2M7c3Ryb2tlLXdpZHRoOjU1LjAwMDAwMzgxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NS42NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjAuOTkiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzguMzIiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggNjg1LjcydjM3Ljg1bTAgNTMuOTl2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTA5LjYzIC02MjUuNTYpc2NhbGUoLjk1OTE2KSI+PGVsbGlwc2UgY3g9IjEzNS4wNSIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY0LjAyIiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzMuODQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDgxOC44MlY2ODQuMTQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjU1LjAwMDAwMzgxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NS42NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjAuOTkiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzguMzIiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggNjg1LjcydjM3Ljg1bTAgNTMuOTl2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTkzLjIgLTYyNS41NilzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48L3N2Zz4=", "6m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNMTM4LjczIDY2MS41MmMtNi42Ni02Ljk1LTkuMTQtNS43Ny0xNC0xLjk1LTMuOSA0LTcuNjIgNi4yMy05LjQxIDE0LjE1LS45NyA0LjM2LS4xNCAxMy4wNCAxLjk1IDIwLjQ4IDEuMjkgMy42NiA2LjAyIDcuMzggMTEgOC43OCAxLjcxLjU0LS42MiA4LjY3LTIuNDMgMTMuMDFsMTguMi0uOThjLTEuNTQtNC45LTUuNDktMTIuODMtNC41NS0xNC4zIDUuMS03Ljk4IDEwLjg0LTE4LjczIDEwLjg2LTIyLjc3LjA3LTMuNjgtNS42Mi0xMC4xNi0xMS42Mi0xNi40MiIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTY1Mi4zNikiLz48cGF0aCBkPSJNNjQuNTUgNzMwLjE5Yy0xMS42LTEuMi0yMy41NC0xNS44NSAzLjAzLTE0LjMgNDIuNSAzLjI0IDc1LjItLjI1IDEzMS42OS0yNS42MiA2LjktMS42OCA1OC4zMiAxMi4zNSA2MC40MyAxNy41NiAyLjY1IDcuOTEtMS4wMyAzMC4zMy0xMi42NyAyOS41LTE2LjQ3LTUuMjEtNTMuNDItMjQuNDYtNjYuMzctMjAuOTktNDkuNDYgMTIuMTYtNjYuNjQgMTcuMTItMTE2LjExIDEzLjg1IiBzdHlsZT0iZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtNjUyLjM2KSIvPjxwYXRoIGQ9Ik0xMzMuODcgNzMzYy00LjAyLTIuMTMtMjQuNDcgMTMuNTEtMjQuOSAxNi40LS44NCA1LjMyIDQuOCAxMi45MSAyLjMgMTQuMTgtMzUuMTMgMTguMi00Ny4zOCAxOS4yOS02NS40NiAyMi41LTIxLjQzIDQuMTktMTYuMDggMTUuOTEgMCAxNC4xNiA1MC44NC01LjMgMzkuNzItMTEuNzkgOTIuMTctMjEuOTkgNC4wOC0uOSAxMS44Ny0xOC4wNSAxMS44Ny0yNC43OSAwLTUuNzMtMTAuMjgtMTcuNDMtMTUuOTgtMjAuNDVtMjYuNjMgOS4yNGMtMi4wMi0uMTItMi41Ni42Ni0yLjA3IDEuODEgMTAuOSAyNS45IDU4LjggNjEuNDYgNjEuMzIgNTYuMTIgNy40NC0xNy4xMiA1LjE4LTE5LjU3IDIuMDMtMjQuNjktMTEuODUtMTkuMS00My4yMS0zMS45OS02MS4yNy0zMy4yNCIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTY1Mi4zNikiLz48L3N2Zz4=", "6p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtNjYyLjc0KSI+PGNpcmNsZSBjeD0iMTAwLjQ1IiBjeT0iNzM2LjgyIiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9Ijk4OC41IiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE5OS41IiBjeT0iOTg4LjUiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTk5LjUiIGN5PSI5MDEuMTgiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTAwLjU3IiBjeT0iOTAxLjE4IiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9IjkwMS4xOCIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxMDAuNTciIGN5PSI5MDEuMTgiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTExNS45LTkwMS44NWEyMS41NSAyMS41NSAwIDAgMS0yMS4xNCAyMS41NSAyMS41NSAyMS41NSAwIDAgMS0yMS45NC0yMC43NCAyMS41NSAyMS41NSAwIDAgMSAyMC4zMi0yMi4zMiAyMS41NSAyMS41NSAwIDAgMSAyMi43IDE5LjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNzUwNDQ5MTg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy41MDA4OTg2NywxMy41MDA4OTg2NztzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9IjkwMS4xOCIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9IjkwMS4xOCIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE5OS41IiBjeT0iOTAxLjE4IiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE5OS41IiBjeT0iOTAxLjE4IiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yMTQuODMtOTAyLjUzYTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU0IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjczIDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMTk5LjUiIGN5PSI5MDEuMTgiIHI9IjguMDMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxOTkuNSIgY3k9IjkwMS4xOCIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9Ijk4OC41IiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9Ijk4OC41IiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xMTUuMy05ODkuMTdhMjEuNTUgMjEuNTUgMCAwIDEtMjEuMTQgMjEuNTQgMjEuNTUgMjEuNTUgMCAwIDEtMjEuOTQtMjAuNzMgMjEuNTUgMjEuNTUgMCAwIDEgMjAuMzItMjIuMzMgMjEuNTUgMjEuNTUgMCAwIDEgMjIuNyAxOS45IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2Ljc1MDQ0OTE4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuNTAwODk4NjcsMTMuNTAwODk4Njc7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSIxMDAuNTciIGN5PSI5ODguNSIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9Ijk4OC41IiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTk5LjUiIGN5PSI5ODguNSIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxOTkuNSIgY3k9Ijk4OC41IiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yMTQuMjMtOTg5Ljg1YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU0IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjczIDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMzIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMTk5LjUiIGN5PSI5ODguNSIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE5OS41IiBjeT0iOTg4LjUiIHI9IjMuNjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxOTkuNjMiIGN5PSI3MzYuODIiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTk5LjYzIiBjeT0iNzM2LjgyIiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE5OS42MyIgY3k9IjczNi44MiIgcj0iMzkuNjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMjE2LjEtNzM4LjE4YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE1IDIxLjU1IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjc0IDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMTk5LjYzIiBjeT0iNzM2LjgyIiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTk5LjYzIiBjeT0iNzM2LjgyIiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTAwLjQ1IiBjeT0iNzM2LjgyIiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC40NSIgY3k9IjczNi44MiIgcj0iMzkuNjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTE2LjkyLTczNy41YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU1IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjczIDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMzIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMTAwLjQ1IiBjeT0iNzM2LjgyIiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTAwLjQ1IiBjeT0iNzM2LjgyIiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "6s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNi4xMSAtNjI1LjU2KXNjYWxlKC45NTkxNikiPjxlbGxpcHNlIGN4PSIxMzUuMDUiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NC4wMiIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTMzLjg0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA4MTguODJWNjg0LjE0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDo1NS4wMDAwMDM4MTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjUuNjQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTYwLjk5IiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTM4LjMyIiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDY4NS43MnYzNy44NW0wIDUzLjk5djQ2Ljc0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMi41MTA5OTIwNTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNDkuNTgiIGN5PSI2ODMuNTMiIHJ4PSI4Ljk5IiByeT0iOC43IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDAuMjMgNzYxLjgyYzQuMjMtNi40NCAxNS41Ni02LjE3IDE5LjEyIDBtLTE5LjEyLTE4LjI5YzQuMjMtNi40NCAxNS41Ni02LjE2IDE5LjEyIDAiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEwLjQyNTgyNzAzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC05My4yIC00MTcuMTMpc2NhbGUoLjk1OTE2KSI+PGVsbGlwc2UgY3g9IjEzNS4wNSIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY0LjAyIiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzMuODQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDgxOC44MlY2ODQuMTQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjU1LjAwMDAwMzgxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NS42NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjAuOTkiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzguMzIiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggNjg1LjcydjM3Ljg1bTAgNTMuOTl2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTA5LjYzIC00MTcuMTMpc2NhbGUoLjk1OTE2KSI+PGVsbGlwc2UgY3g9IjEzNS4wNSIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY0LjAyIiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzMuODQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDgxOC44MlY2ODQuMTQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjU1LjAwMDAwMzgxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NS42NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjAuOTkiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzguMzIiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggNjg1LjcydjM3Ljg1bTAgNTMuOTl2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTkzLjIgLTYyNS41NilzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDkuNjMgLTYyNS41NilzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2LjExIC00MTcuMTMpc2NhbGUoLjk1OTE2KSI+PGVsbGlwc2UgY3g9IjEzNS4wNSIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY0LjAyIiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzMuODQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDgxOC44MlY2ODQuMTQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjU1LjAwMDAwMzgxO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NS42NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjAuOTkiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxMzguMzIiIGN5PSI3NDguODMiIHJ4PSIzMi43OSIgcnk9IjI1LjM3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggNjg1LjcydjM3Ljg1bTAgNTMuOTl2NDYuNzQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyLjUxMDk5MjA1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE0OS41OCIgY3k9IjY4My41MyIgcng9IjguOTkiIHJ5PSI4LjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0MC4yMyA3NjEuODJjNC4yMy02LjQ0IDE1LjU2LTYuMTcgMTkuMTIgMG0tMTkuMTItMTguMjljNC4yMy02LjQ0IDE1LjU2LTYuMTYgMTkuMTIgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTAuNDI1ODI3MDM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PC9zdmc+", "7m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNMTIyLjEyIDY1NS43MmMtOS4wNC0xLjQtMTguNDUgMTguNzktMTkgMjMuOTggMS40NyAxMS40NyAxMC41IDE1LjQ0IDExLjk1IDIwLjE4IDYuNSAyNS43NSA4LjQgNjcuMjggMTAuNSA3NS4zMiAyLjIgOC4wMiA1NS45MiAxMy44NSA1OS43MiAxMS43NCAxMS44NS04LjAxIDE3LjI1LTMxLjMzIDYuODYtMjkuMjItMjEuOSAzLjEzLTM5LjU0IDMuNDItNDQuMTcuNjMtMy45Ny0yLjctMTIuODktNDguNDktMTAuODYtNTIuNjYgMi40OS01LjUxIDExLjk1LTEyLjY4IDEwLjgxLTE3LjQ4LTEuMDMtNS4xLTE1LjAxLTMwLjgtMjUuOC0zMi41IiBzdHlsZT0iZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoMS4xMTAzMSAwIDAgMSAtMjAuMDYgLTY1Mi4zNikiLz48cGF0aCBkPSJNNzEuMDYgNzc2LjgzYy0xMi4wNS44Ny0xMC43MS0xNi0uNDQtMTguNzkgMTM4Ljg3LTIwLjQ3IDM4LjMzLTU0LjAzIDE2Ny4yOC03NS45NiA1LjYzLTEuMTEgNC45OCAyNy4wMi0uNyAyNy43LTEzMCAxOC43MS0yMi43IDQwLjc5LTE2Ni4xNCA2Ny4wNSIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KDEuMTEwMzEgMCAwIDEgLTIwLjA2IC02NTIuMzYpIi8+PC9zdmc+", "7p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtMzY2Mi4xNCkiPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9IjM5OTcuOTUiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTk5LjUiIGN5PSIzOTk3Ljk1IiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE5OS41IiBjeT0iMzkxMC42MiIgcj0iNjEuMTIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIyMzIuMTkiIGN5PSIzODI4LjA2IiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDM2MC42OCAzMjgwLjU4KXNjYWxlKDEuMDIyNzQpIj48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI1OS43NiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjQ1LjA3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMzguODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTE4OC4yNS00ODQuMDZhMjEuMDcgMjEuMDcgMCAwIDEtMjAuNjcgMjEuMDcgMjEuMDcgMjEuMDcgMCAwIDEtMjEuNDUtMjAuMjggMjEuMDcgMjEuMDcgMCAwIDEgMTkuODctMjEuODIgMjEuMDcgMjEuMDcgMCAwIDEgMjIuMiAxOS40NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni42MDAzODc1NztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjIwMDc3NTI4LDEzLjIwMDc3NTI4O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNy44NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjMuNTkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGNpcmNsZSBjeD0iMTUwLjAzIiBjeT0iMzc3Ny4xMSIgcj0iNjEuMTIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxMDAuNTciIGN5PSIzOTEwLjYyIiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9IjM5MTAuNjIiIHI9IjQ2LjA5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTAwLjU3IiBjeT0iMzkxMC42MiIgcj0iMzkuNjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNOTUuMTctMzkxMS4yMmEyMS41NSAyMS41NSAwIDAgMS0yMS4xNSAyMS41NCAyMS41NSAyMS41NSAwIDAgMS0yMS45My0yMC43MyAyMS41NSAyMS41NSAwIDAgMSAyMC4zMS0yMi4zMyAyMS41NSAyMS41NSAwIDAgMSAyMi43IDE5LjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNzUwNDQ5MTg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy41MDA4OTg2NywxMy41MDA4OTg2NztzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9IjM5MTAuNjIiIHI9IjguMDMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxMDAuNTciIGN5PSIzOTEwLjYyIiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNjcuNzkiIGN5PSIzNzI2LjExIiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjY3Ljc5IiBjeT0iMzcyNi4xMSIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI2Ny43OSIgY3k9IjM3MjYuMTEiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTYzLjY2LTM3MjYuNDlhMjEuNTUgMjEuNTUgMCAwIDEtMjEuMTQgMjEuNTUgMjEuNTUgMjEuNTUgMCAwIDEtMjEuOTQtMjAuNzRBMjEuNTUgMjEuNTUgMCAwIDEgNDAuOS0zNzQ4YTIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iNjcuNzkiIGN5PSIzNzI2LjExIiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNjcuNzkiIGN5PSIzNzI2LjExIiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTUwLjAzIiBjeT0iMzc3Ny4xMSIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxNTAuMDMiIGN5PSIzNzc3LjExIiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDUuNTQtMzc3OC4wNWEyMS41NSAyMS41NSAwIDAgMS0yMS4xNCAyMS41NCAyMS41NSAyMS41NSAwIDAgMS0yMS45NC0yMC43MyAyMS41NSAyMS41NSAwIDAgMSAyMC4zMi0yMi4zMiAyMS41NSAyMS41NSAwIDAgMSAyMi43IDE5Ljg5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2Ljc1MDQ0OTE4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuNTAwODk4NjcsMTMuNTAwODk4Njc7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSIxNTAuMDMiIGN5PSIzNzc3LjExIiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTUwLjAzIiBjeT0iMzc3Ny4xMSIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIzMi4xOSIgY3k9IjM4MjguMDYiIHI9IjQ2LjA5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjMyLjE5IiBjeT0iMzgyOC4wNiIgcj0iMzkuNjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMjI3LjM2LTM4MjkuNTdhMjEuNTUgMjEuNTUgMCAwIDEtMjEuMTUgMjEuNTQgMjEuNTUgMjEuNTUgMCAwIDEtMjEuOTMtMjAuNzMgMjEuNTUgMjEuNTUgMCAwIDEgMjAuMzEtMjIuMzMgMjEuNTUgMjEuNTUgMCAwIDEgMjIuNyAxOS45IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2Ljc1MDQ0OTE4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuNTAwODk4NjcsMTMuNTAwODk4Njc7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSIyMzIuMTkiIGN5PSIzODI4LjA2IiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjMyLjE5IiBjeT0iMzgyOC4wNiIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE5OS41IiBjeT0iMzkxMC42MiIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxOTkuNSIgY3k9IjM5MTAuNjIiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE5NC4xLTM5MTEuOWEyMS41NSAyMS41NSAwIDAgMS0yMS4xNSAyMS41NCAyMS41NSAyMS41NSAwIDAgMS0yMS45NC0yMC43MyAyMS41NSAyMS41NSAwIDAgMSAyMC4zMi0yMi4zMyAyMS41NSAyMS41NSAwIDAgMSAyMi43IDE5LjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNzUwNDQ5MTg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy41MDA4OTg2NywxMy41MDA4OTg2NztzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9IjE5OS41IiBjeT0iMzkxMC42MiIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE5OS41IiBjeT0iMzkxMC42MiIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9IjM5OTcuOTUiIHI9IjQ2LjA5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTAwLjU3IiBjeT0iMzk5Ny45NSIgcj0iMzkuNjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNOTQuNTYtMzk5OC41NUEyMS41NSAyMS41NSAwIDAgMSA3My40Mi0zOTc3YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjc0IDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMTAwLjU3IiBjeT0iMzk5Ny45NSIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjEwMC41NyIgY3k9IjM5OTcuOTUiIHI9IjMuNjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxOTkuNSIgY3k9IjM5OTcuOTUiIHI9IjQ2LjA5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTk5LjUiIGN5PSIzOTk3Ljk1IiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xOTMuNS0zOTk5LjIzYTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE1IDIxLjU0IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjczIDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMTk5LjUiIGN5PSIzOTk3Ljk1IiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTk5LjUiIGN5PSIzOTk3Ljk1IiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "7s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMS41MDE1IDAgMCAxLjE0OTM4IC00NTAuNjUgLTU5NS4wNykiPjxjaXJjbGUgY3g9IjM5MS40IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOC43IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5MC42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNNDAwLjA4IDYwOS45MnYtNzEuNDQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNiOTNjM2M7c3Ryb2tlLXdpZHRoOjI5LjA3NjQ3NTE0O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA5LjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwNi45IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5My4zNSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5Ljk3IDUzNy4yMXYyMi42Nm0wIDI4LjY4djIxLjQ3IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS40NyA1NzQuMDNoMSIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09Im1hdHJpeCgxLjUwMTUgMCAwIDEuMTQ5MzggLTQ1MC42NSAtMzI4LjEpIj48Y2lyY2xlIGN4PSIzOTEuNCIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDguNyIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTAuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQwMC4wOCA2MDkuOTJ2LTcxLjQ0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDoyOS4wNzY0NzUxNDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOS42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDYuOSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTMuMzUiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS45NyA1MzcuMjF2MjIuNjZtMCAyOC42OHYyMS40NyIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuNDcgNTc0LjAzaDEiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMS41MDE1IDAgMCAxLjE0OTM4IC01NTUuMzIgLTMyOC4xKSI+PGNpcmNsZSBjeD0iMzkxLjQiIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA4LjciIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkwLjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik00MDAuMDggNjA5Ljkydi03MS40NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6MjkuMDc2NDc1MTQ7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDkuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA2LjkiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkzLjM1IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuOTcgNTM3LjIxdjIyLjY2bTAgMjguNjh2MjEuNDciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5LjQ3IDU3NC4wM2gxIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0ibWF0cml4KDEuNTAxNSAwIDAgMS4xNDkzOCAtMzQ2Ljg5IC0zMjguMSkiPjxjaXJjbGUgY3g9IjM5MS40IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOC43IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5MC42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNNDAwLjA4IDYwOS45MnYtNzEuNDQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjI5LjA3NjQ3NTE0O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA5LjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwNi45IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5My4zNSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5Ljk3IDUzNy4yMXYyMi42Nm0wIDI4LjY4djIxLjQ3IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS40NyA1NzQuMDNoMSIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09Im1hdHJpeCgxLjUwMTUgMCAwIDEuMTQ5MzggLTQ1MC42NSAtNDYwLjA1KSI+PGNpcmNsZSBjeD0iMzkxLjQiIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA4LjciIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkwLjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik00MDAuMDggNjA5Ljkydi03MS40NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6MjkuMDc2NDc1MTQ7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDkuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA2LjkiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkzLjM1IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuOTcgNTM3LjIxdjIyLjY2bTAgMjguNjh2MjEuNDciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNDY7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5LjQ3IDU3NC4wM2gxIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTQ2O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0ibWF0cml4KDEuNTAxNSAwIDAgMS4xNDkzOCAtNTU1LjMyIC00NjAuMDUpIj48Y2lyY2xlIGN4PSIzOTEuNCIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDguNyIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTAuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQwMC4wOCA2MDkuOTJ2LTcxLjQ0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDoyOS4wNzY0NzUxNDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOS42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDYuOSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTMuMzUiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS45NyA1MzcuMjF2MjIuNjZtMCAyOC42OHYyMS40NyIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuNDcgNTc0LjAzaDEiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMS41MDE1IDAgMCAxLjE0OTM4IC0zNDYuODkgLTQ2MC4wNSkiPjxjaXJjbGUgY3g9IjM5MS40IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOC43IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5MC42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNNDAwLjA4IDYwOS45MnYtNzEuNDQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjI5LjA3NjQ3NTE0O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA5LjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwNi45IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5My4zNSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5Ljk3IDUzNy4yMXYyMi42Nm0wIDI4LjY4djIxLjQ3IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS40NyA1NzQuMDNoMSIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48L3N2Zz4=", "8m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNMTE0LjA4IDczNC44NWMtNS4yOS0uODUtMTQuODEgMTguNzctMTguNyAyMS4zLTIyLjEgMTQuMTMtMzkuMzUgMTUuMzctNjMuNTggMjEuNjUtMTIuNzIgMy4zNy0xMS4zNiAxNC4yMiAzLjQyIDExLjgyIDI0LjQtNC45MSA5Ni41LTEwLjM0IDEwMi45OS0zNi45NiAyLjA1LTEwLjItMTMuODEtMTUuMTgtMjQuMTMtMTcuOG0xMC41NS00My43M2MxLjc2LTQuODQgMTYuMjEtMTIuOTUgMjYuMjctMTQuNSAxMC4yLTEgMjkuNSA0My43IDM2Ljk2IDUwLjI2IDE0LjMxIDExLjQgOTEuODMgNDYuNDMgODYuNDcgNjMuNTQtMy4yMyA5LjY0LTYxLjY5LTE3LjE2LTkyLjIzLTMxLjgyLTE3LjE0LTEwLjc3LTMwLjYtMjkuMTItMzkuMTEtNTAuNzQtMS41Mi00Ljc4LTIwLjIyLTEyLjE3LTE4LjM2LTE2Ljc0IiBzdHlsZT0iZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjkyNzAyIDAgMCAxLjA1MDQgMTUuMDQgLTY5Mi45OSkiLz48L3N2Zz4=", "8p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtNjUyLjM2KSI+PGNpcmNsZSBjeD0iOTcuNzkiIGN5PSI3MTguMTIiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iOTcuNzkiIGN5PSI4MDguMTIiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iOTcuNzkiIGN5PSI4OTYuNjIiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iOTcuNzkiIGN5PSI5ODYuNjIiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjAyLjIxIiBjeT0iNzE4LjEyIiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIwMi4yMSIgY3k9IjgwOC4xMiIgcj0iNjEuMTIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIyMDIuMjEiIGN5PSI4OTYuNjIiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjAyLjIxIiBjeT0iOTg2LjYyIiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ijk3Ljc5IiBjeT0iNzE4LjEyIiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ijk3Ljc5IiBjeT0iNzE4LjEyIiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xMTQuMzgtNzE4Ljc4YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU1IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjc0IDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iOTcuNzkiIGN5PSI3MTguMTIiIHI9IjguMDMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI5Ny43OSIgY3k9IjcxOC4xMiIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ijk3Ljc5IiBjeT0iODA4LjEyIiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ijk3Ljc5IiBjeT0iODA4LjEyIiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xMTMuNzYtODA4Ljc4YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU1IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjc0QTIxLjU1IDIxLjU1IDAgMCAxIDkxLTgzMC4yOWEyMS41NSAyMS41NSAwIDAgMSAyMi43IDE5LjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNzUwNDQ5MTg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy41MDA4OTg2NywxMy41MDA4OTg2NztzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9Ijk3Ljc5IiBjeT0iODA4LjEyIiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iOTcuNzkiIGN5PSI4MDguMTIiIHI9IjMuNjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI5Ny43OSIgY3k9Ijg5Ni42MiIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI5Ny43OSIgY3k9Ijg5Ni42MiIgcj0iMzkuNjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTEzLjE1LTg5Ny4yN2EyMS41NSAyMS41NSAwIDAgMS0yMS4xNCAyMS41NCAyMS41NSAyMS41NSAwIDAgMS0yMS45NC0yMC43M0EyMS41NSAyMS41NSAwIDAgMSA5MC40LTkxOC44YTIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iOTcuNzkiIGN5PSI4OTYuNjIiIHI9IjguMDMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI5Ny43OSIgY3k9Ijg5Ni42MiIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ijk3Ljc5IiBjeT0iOTg2LjYyIiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ijk3Ljc5IiBjeT0iOTg2LjYyIiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xMTIuNTMtOTg3LjI3YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU0IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjczIDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuODkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNzUwNDQ5MTg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy41MDA4OTg2NywxMy41MDA4OTg2NztzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9Ijk3Ljc5IiBjeT0iOTg2LjYyIiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iOTcuNzkiIGN5PSI5ODYuNjIiIHI9IjMuNjciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIyMDIuMjEiIGN5PSI3MTguMTIiIHI9IjQ2LjA5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjAyLjIxIiBjeT0iNzE4LjEyIiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yMTguODEtNzE5LjVhMjEuNTUgMjEuNTUgMCAwIDEtMjEuMTQgMjEuNTUgMjEuNTUgMjEuNTUgMCAwIDEtMjEuOTQtMjAuNzRBMjEuNTUgMjEuNTUgMCAwIDEgMTk2LjA1LTc0MWEyMS41NSAyMS41NSAwIDAgMSAyMi43IDE5LjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNzUwNDQ5MTg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy41MDA4OTg2NywxMy41MDA4OTg2NztzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9IjIwMi4yMSIgY3k9IjcxOC4xMiIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIwMi4yMSIgY3k9IjcxOC4xMiIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIwMi4yMSIgY3k9IjgwOC4xMiIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIyMDIuMjEiIGN5PSI4MDguMTIiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTIxOC4xOS04MDkuNWEyMS41NSAyMS41NSAwIDAgMS0yMS4xNCAyMS41NSAyMS41NSAyMS41NSAwIDAgMS0yMS45NC0yMC43NEEyMS41NSAyMS41NSAwIDAgMSAxOTUuNDMtODMxYTIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMjAyLjIxIiBjeT0iODA4LjEyIiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjAyLjIxIiBjeT0iODA4LjEyIiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjAyLjIxIiBjeT0iODk2LjYyIiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIwMi4yMSIgY3k9Ijg5Ni42MiIgcj0iMzkuNjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMjE3LjU4LTg5OGEyMS41NSAyMS41NSAwIDAgMS0yMS4xNCAyMS41NSAyMS41NSAyMS41NSAwIDAgMS0yMS45NC0yMC43MyAyMS41NSAyMS41NSAwIDAgMSAyMC4zMi0yMi4zMyAyMS41NSAyMS41NSAwIDAgMSAyMi43IDE5LjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNzUwNDQ5MTg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy41MDA4OTg2NywxMy41MDA4OTg2NztzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9IjIwMi4yMSIgY3k9Ijg5Ni42MiIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIwMi4yMSIgY3k9Ijg5Ni42MiIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIwMi4yMSIgY3k9Ijk4Ni42MiIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIyMDIuMjEiIGN5PSI5ODYuNjIiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTIxNi45Ni05ODhhMjEuNTUgMjEuNTUgMCAwIDEtMjEuMTQgMjEuNTUgMjEuNTUgMjEuNTUgMCAwIDEtMjEuOTQtMjAuNzMgMjEuNTUgMjEuNTUgMCAwIDEgMjAuMzItMjIuMzIgMjEuNTUgMjEuNTUgMCAwIDEgMjIuNyAxOS44OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMjAyLjIxIiBjeT0iOTg2LjYyIiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjAyLjIxIiBjeT0iOTg2LjYyIiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "8s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtNjUyLjM2KSI+PGVsbGlwc2UgY3g9IjIzOS4zNyIgY3k9IjY3OS42MSIgcng9IjIzLjY3IiByeT0iMTguMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjIzOC4yMSIgY3k9IjgyMi44OCIgcng9IjIzLjY3IiByeT0iMTguMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjI0Mi41MSIgY3k9Ijc0NS4yMiIgcng9IjMxLjQ1IiByeT0iMjQuMzMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjI2Ny4xNSIgY3k9IjY3OS42MSIgcng9IjIzLjY3IiByeT0iMTguMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTI1My4zIDgxMi4zNFY2ODMuMTciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjUyLjc1MzYxMjUyO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjI1My4zMSIgY3k9IjY4Mi41OCIgcng9IjguNjIiIHJ5PSI4LjM0IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im03My42IDc0My44NyA2My4xOC0uMDYiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjM0Ljc4NDg1ODc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTIwLjMyIDc4MC41MiA3MC4zIDc2Ny42IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDo0Ni4zNzk4MTAzMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im02Ni4xOCA4MTQuNiAxMDQuNDctODYuMzUiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjQ1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjMzLjY4IiBjeT0iNjc5LjYxIiByeD0iMjMuNjciIHJ5PSIxOC4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iNjEuNDYiIGN5PSI2NzkuNjEiIHJ4PSIyMy42NyIgcnk9IjE4LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIzMi41MSIgY3k9IjgyMi44OCIgcng9IjIzLjY3IiByeT0iMTguMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQ3LjYyIDgxMi4zNFY2ODMuMTciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjUyLjc1MzYxMjUyO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjQ3LjYyIiBjeT0iNjgyLjU4IiByeD0iOC42MiIgcnk9IjguMzQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjYzLjAyIiBjeT0iODIyLjg4IiByeD0iMjMuNjciIHJ5PSIxOC4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iNTguNTYiIGN5PSI3NDUuMjIiIHJ4PSIzMS40NSIgcnk9IjI0LjMzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIzNi44MiIgY3k9Ijc0NS4yMiIgcng9IjMxLjQ1IiByeT0iMjQuMzMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQ3LjYyIDY4NC42OXYzNi4zbTAgNTEuNzh2NDQuODMiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM4LjY0IDc1Ny42N2M0LjA2LTYuMTggMTQuOTMtNS45IDE4LjM0IDBtLTE4LjM0LTE3LjU0YzQuMDYtNi4xOCAxNC45My01LjkgMTguMzQgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJtMjI2LjYzIDc0My44Ny02My4xOC0uMDYiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjM0Ljc4NDg1ODc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMjY4LjcxIiBjeT0iODIyLjg4IiByeD0iMjMuNjciIHJ5PSIxOC4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJtMjM0LjA1IDgxNC42LTEwNC40Ni04Ni4zNSIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMjY0LjI1IiBjeT0iNzQ1LjIyIiByeD0iMzEuNDUiIHJ5PSIyNC4zMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cmVjdCB3aWR0aD0iNTUuMjUiIGhlaWdodD0iNzQuMDQiIHg9IjEyMi4zIiB5PSI3MDguMzYiIHJ4PSIxLjk1IiByeT0iMi43NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjQwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJtMTE1LjUgNzY0LjE0IDYuOTkgNi44NG0xNC4wMS0xNy43IDEzLjM4LTEwLjYzLjA1LTE0LjgyIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMjtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im0xNzkuOSA3ODAuNTIgNTAuMDMtMTIuOTEiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjQ2LjM3OTgxMDMzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTI1My4zIDY4NC42OXYzNi4zbS0yMi43OSA4Ny4yNS0zMi45OC0yNy4wNm01NS43Ny04LjQxdjQ0LjgzIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMjtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yNDQuMzMgNzU3LjY3YzQuMDYtNi4xOCAxNC45My01LjkgMTguMzQgMG0tMTguMzQtMTcuNTRjNC4wNi02LjE4IDE0LjkzLTUuOSAxOC4zNCAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im0xODQuNjUgNzY0LjA3LTYuODMgNi45OG0zOC41OC05LjMzLTEzLjUtMTAuODJtLTM5LjE2IDIuMzgtMTMuMzgtMTAuNjMtLjA1LTE0LjgybS04MC41OSA4MC40MSAzMi45OC0yNy4wNm0tMTguODctMTkuNDYgMTMuNS0xMC44MiIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTI7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMSAwIDAgLTEgMCAxMDUyLjQxKSI+PGVsbGlwc2UgY3g9IjIzOS4zNyIgY3k9IjY3OS42MSIgcng9IjIzLjY3IiByeT0iMTguMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjIzOC4yMSIgY3k9IjgyMi44OCIgcng9IjIzLjY3IiByeT0iMTguMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjI0Mi41MSIgY3k9Ijc0NS4yMiIgcng9IjMxLjQ1IiByeT0iMjQuMzMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjI2Ny4xNSIgY3k9IjY3OS42MSIgcng9IjIzLjY3IiByeT0iMTguMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTI1My4zIDgxMi4zNFY2ODMuMTciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjUyLjc1MzYxMjUyO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjI1My4zMSIgY3k9IjY4Mi41OCIgcng9IjguNjIiIHJ5PSI4LjM0IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im03My42IDc0My44NyA2My4xOC0uMDYiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjM0Ljc4NDg1ODc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTIwLjMyIDc4MC41MiA3MC4zIDc2Ny42IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDo0Ni4zNzk4MTAzMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im02Ni4xOCA4MTQuNiAxMDQuNDctODYuMzUiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjQ1O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjMzLjY4IiBjeT0iNjc5LjYxIiByeD0iMjMuNjciIHJ5PSIxOC4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iNjEuNDYiIGN5PSI2NzkuNjEiIHJ4PSIyMy42NyIgcnk9IjE4LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIzMi41MSIgY3k9IjgyMi44OCIgcng9IjIzLjY3IiByeT0iMTguMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQ3LjYyIDgxMi4zNFY2ODMuMTciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjUyLjc1MzYxMjUyO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjQ3LjYyIiBjeT0iNjgyLjU4IiByeD0iOC42MiIgcnk9IjguMzQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjYzLjAyIiBjeT0iODIyLjg4IiByeD0iMjMuNjciIHJ5PSIxOC4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iNTguNTYiIGN5PSI3NDUuMjIiIHJ4PSIzMS40NSIgcnk9IjI0LjMzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIzNi44MiIgY3k9Ijc0NS4yMiIgcng9IjMxLjQ1IiByeT0iMjQuMzMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQ3LjYyIDY4NC42OXYzNi4zbTAgNTEuNzh2NDQuODMiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEyO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM4LjY0IDc1Ny42N2M0LjA2LTYuMTggMTQuOTMtNS45IDE4LjM0IDBtLTE4LjM0LTE3LjU0YzQuMDYtNi4xOCAxNC45My01LjkgMTguMzQgMCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJtMjI2LjYzIDc0My44Ny02My4xOC0uMDYiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjM0Ljc4NDg1ODc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMjY4LjcxIiBjeT0iODIyLjg4IiByeD0iMjMuNjciIHJ5PSIxOC4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJtMjM0LjA1IDgxNC42LTEwNC40Ni04Ni4zNSIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6NDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMjY0LjI1IiBjeT0iNzQ1LjIyIiByeD0iMzEuNDUiIHJ5PSIyNC4zMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cmVjdCB3aWR0aD0iNTUuMjUiIGhlaWdodD0iNzQuMDQiIHg9IjEyMi4zIiB5PSI3MDguMzYiIHJ4PSIxLjk1IiByeT0iMi43NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjQwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJtMTE1LjUgNzY0LjE0IDYuOTkgNi44NG0xNC4wMS0xNy43IDEzLjM4LTEwLjYzLjA1LTE0LjgyIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMjtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im0xNzkuOSA3ODAuNTIgNTAuMDMtMTIuOTEiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjQ2LjM3OTgxMDMzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTI1My4zIDY4NC42OXYzNi4zbS0yMi43OSA4Ny4yNS0zMi45OC0yNy4wNm01NS43Ny04LjQxdjQ0LjgzIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMjtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yNDQuMzMgNzU3LjY3YzQuMDYtNi4xOCAxNC45My01LjkgMTguMzQgMG0tMTguMzQtMTcuNTRjNC4wNi02LjE4IDE0LjkzLTUuOSAxOC4zNCAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Im0xODQuNjUgNzY0LjA3LTYuODMgNi45OG0zOC41OC05LjMzLTEzLjUtMTAuODJtLTM5LjE2IDIuMzgtMTMuMzgtMTAuNjMtLjA1LTE0LjgybS04MC41OSA4MC40MSAzMi45OC0yNy4wNm0tMTguODctMTkuNDYgMTMuNS0xMC44MiIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTI7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PC9zdmc+", "9m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IC0zLjQ4KSIvPjxwYXRoIGQ9Ik0tODgyLjY0IDE4Ny4xNGMxLjMyLTMuOTMtOC0xMC4xOS0xMy4yMi0zLjQ4LTQuODMgNy40OC02LjI2IDEyLjE2LTEwLjg2IDE3LjQyLTEuOTUgMi40LTIuMjQgNy43My0uMjEgOS4yNyA3LjU3IDYuMiA2LjcyIDQuNzkgMTEuNSAxNC43NGwyMC41My0xLjc2Yy02LjUyLTguNi03LjYtNy44NC0xMC4xMy0xNi40My0xLjE3LTkuMzItLjgxLTEwLjE3IDIuNC0xOS43Nm0yNS43OS0zNy45N2MtMi4wOC0yLjE2LTMuMzEtMi45My02LjIyIDBsLTE1LjM5IDE1LjU0Yy0xLjM1IDEuNS0xLjM3IDMuNzEtLjI2IDQuOTdsOS4xNyA4Ljg0YzQuMzUgNC4yNSA1LjQ2IDcuMzEgMi45IDEyLjMzLTMuNDIgOS42Mi01Ljk5IDE5LjM3LTYuMSAyNC43MWwyMS4xOC0zLjQ5Yy0zLjk2LTkuODEtMy44Ny0xMi4zNSAyLjg3LTIxLjY0IDUuNTYtNi4zMyAxMC45My03Ljc4IDYtMTYuNDJ6bTIyLjQgODAuMzZjLTIuMzggMC01LjExLjM1LTcuOTkuNjgtMjUuOTggNC4yMy00NC42MyAxMy42Ni04Ny43OCAxMi4xNC01Ljg0LjAzLTEwLjggMy4xLTEwLjYgNy41OS40MyA5Ljg5IDcuNzEgNjIuMTcgOC4zMSA2Ni44OC44NiA2LjQyIDkuOCA3IDEwLjk3IDEuMzUuMjItMS4wNC4yMi0zLjk2LjEtOCAuNTUtMS4xNCAxLjQtMi4wMiAyLjMtMi4xOGw1Ni45OS01LjFjLjU4LjAxIDEuMDEuNTUgMS4zMiAxLjMzLS40NCAyMC4xLS42OCAzOS43NS0uMjUgNDYuNjMuMTIgMS41Mi4wNSAzLjEyIDEuNTcgNC40OCAzLjYyIDMuMDQgMjQuMSAxLjM3IDI5LjQtMS45NCAxLjQ3LTEuMDggMi0xLjU5IDIuMi0zLjgzLTIuOTYtMzQtLjY3LTc3LjIyIDEuNi0xMTAuODguNi03LjQ1LTIuOS05LjE1LTguMTQtOS4xNW0tMjYuOTggMTYuNzZjNS42NS0xLjM5IDIuMDIgMTUuODMuMDkgMTUuODhsLTU4LjgzIDQuNjFjLTUuMTMtMS4wMi00Ljg4LTEzLjA2LTEuNDItMTMuMjMgMjYuNjQtLjkgMzUuNzQtMy4xOCA2MC4xNi03LjI2bS0uMTMgMjkuMTZjMS43LS4xNCAyLjAyIDEyLjM4LS4zOCAxMi41OGwtNTcuMzIgNC44Yy00LjEtMS4xNS00LjM1LTExLjk2LS43OC0xMi41eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS04ODEuNTQgMjQ2LjMyLTE5LjI0LjYzLTUuMjkgOTAuNTZjLS43NSAxMC4zIDQuNSAyMC42MiAxMS4yNCAyMC43N2wxOC43NS02LjU1eiIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNLTk0Ny44MiAyOTUuNWMtNC43OS0xNC4zNC0xOC4wNC0xMS41Mi0xNS41Ny45IDEzLjkgNDMuNDQgMTcuOTUgNjcuNDkgMTkuOCA3MC44NSAxMC44IDE4LjIzIDE4LjQgMTMuNDUgMTkuMDgtMi40My4xMS00Ljg1LTE0LjIzLTQzLjUtMjMuMy02OS4zMSIgc3R5bGU9ImZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDEwMzQuMzQgLTMuNDgpIi8+PHBhdGggZD0iTS05OTAuNSAzMjQuNTFjLTguMzYtMS4zLTcuNiA5LjA5LTMuMzIgMTEuMjkgNTkuODUgMjYuNDcgMTIzLjg0LTguODcgMTc3Ljk3LTUuNyAyLjA2LjM4IDUuMyAxLjU3IDguMyAzLjIxIDkuNTUgNS4wNSAzLjczIDE5LjUxLS45OSAyMi40OC0yMS41MyA5Ljg0LTE2LjUuMS00MC42NyAxMS4yNS0yLjI4IDEuNDYtOC4yNiAyLjYtMTAuNDggMS42OC04Ljk0LTIuOTctMTYuMy04LjEtMjIuMTUtMTIuNjZsLTExLjE5IDUuNjVjNi45IDguNiAxNy4xIDEyLjY3IDI1LjU0IDE2LjM3IDYuNzUgMy4yMSAxNC4xMyAyLjg1IDE5LjAzIDMgMjUuMS4zNSA0OC41OS05LjMgNjAuNC0xMC43NSAzLjQ2LS41MyA3LjQ5LTYuNTMgOS4wNS05LjMxIDkuNy0xNS44NyA1LjctMTguNTctMS4wOC0zNS4yLTMuODUtNi4yMi0xNC45OC04LTIwLjgzLTguOC02MC43Mi0yLjU3LTEzOC4yNSAxOC44Mi0xODkuNTggNy41IiBzdHlsZT0iZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCAtMy40OCkiLz48cGF0aCBkPSJNMTQ2LjU1IDY3Ny40NGMuNTQtOS4yOC0zNi44MS0xNy45Ni0zMy4yNS00LjI3IDE3Ljk1IDYyLjAyLTUuNTQgNzkuMzgtNjYuNzYgMTAwLjg0LTQuMTggMS4xNC01LjI3IDkuMzIgMS44NCA3LjExIDY0LjU0LTIwIDEwMy44NC0yNC42IDk4LjE3LTEwMy42OCIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0uMzIgLTY1Mi4zNikiLz48cGF0aCBkPSJNMTIxLjU4IDcxOC42NWMtNS44NS0yLjItMTAuOTgtNS40NS0xNC4zNy0xMC41Ny0uNi0uOS0yLjIzLTguNjggMS45OC05LjE1IDE2LjE3LTEuNzggNy4xOC02LjYgMTAuNjctNy4zMyAyMS42My00LjQ4IDUyLjMyLTE3LjYzIDcxLjY0LTIyLjcyIDEwLjgtMi44NCAxNy44OS0xMS4wNyAyMS4yOC0xMC4wNSAxMi4yNy0uOSAxMy43NiAyNS42NyA1Ljg2IDI3LjYzLTMxLjEgNC41Ni00OC43NiAyLjYzLTc5Ljg2IDExLjQ0eiIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0uMzIgLTY1Mi4zNikiLz48cGF0aCBkPSJNMTY1LjQ0IDY3OS43MmMuNTYtMTAuMjEtOC4zOS02LjkxLTExLjAzIDMuMTkgMy4xNyAyOC44LTE4LjYyIDczLjYyIDUuOSAxMDIuMDIgMTEuMjkgMTMuMDcgNzIuNTEgMTMuMyA4NC40IDQuNzEgMTcuMDEtMTQuNTcgNy44NS0yOC4zLTIuMzctMjcuODgtMTkuMzggMS40NS0xOS40Mi01MC4wNy0yNy41OC00OC45LTguNyAxLjY0LjY0IDQ4Ljg0LTYuMzggNTQuMTQtMTEuMjggOC4zNi0zMC44MS0zLjc1LTM2LjE5LTExLjExLTE0Ljc4LTIwLjI2LTMuNDItNTYuMjUtNi43NS03Ni4xNyIgc3R5bGU9ImZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0uMzIgLTY1Mi4zNikiLz48L3N2Zz4=", "9p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtNjUxLjk5KSI+PGNpcmNsZSBjeD0iMjM3LjQyIiBjeT0iNzE0Ljk5IiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjYyLjc3IiBjeT0iNzE0Ljk5IiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE1MC4xIiBjeT0iNzE0Ljk5IiByPSI2MS4xMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE1MC4xIiBjeT0iNzE0Ljk5IiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE1MC4xIiBjeT0iNzE0Ljk5IiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNjYuNzEtNzE2YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU0IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjc0IDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMTUwLjEiIGN5PSI3MTQuOTkiIHI9IjguMDMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIxNTAuMSIgY3k9IjcxNC45OSIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjYyLjc3IiBjeT0iNzE0Ljk5IiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjYyLjc3IiBjeT0iNzE0Ljk5IiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik03OS4zOS03MTUuNGEyMS41NSAyMS41NSAwIDAgMS0yMS4xNCAyMS41NEEyMS41NSAyMS41NSAwIDAgMSAzNi4zLTcxNC42YTIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMzIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iNjIuNzciIGN5PSI3MTQuOTkiIHI9IjguMDMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI2Mi43NyIgY3k9IjcxNC45OSIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIzNy40MiIgY3k9IjcxNC45OSIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIyMzcuNDIiIGN5PSI3MTQuOTkiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTI1NC4wNC03MTYuNmEyMS41NSAyMS41NSAwIDAgMS0yMS4xNCAyMS41NCAyMS41NSAyMS41NSAwIDAgMS0yMS45NC0yMC43NCAyMS41NSAyMS41NSAwIDAgMSAyMC4zMi0yMi4zMiAyMS41NSAyMS41NSAwIDAgMSAyMi43IDE5LjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNzUwNDQ5MTg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy41MDA4OTg2NywxMy41MDA4OTg2NztzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9IjIzNy40MiIgY3k9IjcxNC45OSIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIzNy40MiIgY3k9IjcxNC45OSIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDAwMzc7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIC0zNzcuOTkpIj48Y2lyY2xlIGN4PSIyMzcuNDIiIGN5PSI3MTQuOTkiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNjIuNzciIGN5PSI3MTQuOTkiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTUwLjEiIGN5PSI3MTQuOTkiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTUwLjEiIGN5PSI3MTQuOTkiIHI9IjQ2LjA5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTUwLjEiIGN5PSI3MTQuOTkiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE2Ni43MS03MTZhMjEuNTUgMjEuNTUgMCAwIDEtMjEuMTQgMjEuNTQgMjEuNTUgMjEuNTUgMCAwIDEtMjEuOTQtMjAuNzQgMjEuNTUgMjEuNTUgMCAwIDEgMjAuMzItMjIuMzIgMjEuNTUgMjEuNTUgMCAwIDEgMjIuNyAxOS45IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2Ljc1MDQ0OTE4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuNTAwODk4NjcsMTMuNTAwODk4Njc7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSIxNTAuMSIgY3k9IjcxNC45OSIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE1MC4xIiBjeT0iNzE0Ljk5IiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNjIuNzciIGN5PSI3MTQuOTkiIHI9IjQ2LjA5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNjIuNzciIGN5PSI3MTQuOTkiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTc5LjM5LTcxNS40YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU0QTIxLjU1IDIxLjU1IDAgMCAxIDM2LjMtNzE0LjZhMjEuNTUgMjEuNTUgMCAwIDEgMjAuMzItMjIuMzMgMjEuNTUgMjEuNTUgMCAwIDEgMjIuNyAxOS45IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2Ljc1MDQ0OTE4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuNTAwODk4NjcsMTMuNTAwODk4Njc7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSI2Mi43NyIgY3k9IjcxNC45OSIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjYyLjc3IiBjeT0iNzE0Ljk5IiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjM3LjQyIiBjeT0iNzE0Ljk5IiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIzNy40MiIgY3k9IjcxNC45OSIgcj0iMzkuNjkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDAwMDM3O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMjU0LjA0LTcxNi42YTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU0IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjc0IDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMjM3LjQyIiBjeT0iNzE0Ljk5IiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjM3LjQyIiBjeT0iNzE0Ljk5IiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDAzNztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAgLTY1MS45OSkiPjxjaXJjbGUgY3g9IjYzLjAzIiBjeT0iODUyLjQiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMjM3LjY4IiBjeT0iODUyLjQiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTUwIiBjeT0iODUyLjQiIHI9IjYxLjEyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTUwIiBjeT0iODUyLjQiIHI9IjQ2LjA5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMTUwIiBjeT0iODUyLjQiIHI9IjM5LjY5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE2NS42Ny04NTMuNDFhMjEuNTUgMjEuNTUgMCAwIDEtMjEuMTQgMjEuNTQgMjEuNTUgMjEuNTUgMCAwIDEtMjEuOTQtMjAuNzMgMjEuNTUgMjEuNTUgMCAwIDEgMjAuMzItMjIuMzMgMjEuNTUgMjEuNTUgMCAwIDEgMjIuNyAxOS45IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2Ljc1MDQ0OTE4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuNTAwODk4NjcsMTMuNTAwODk4Njc7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSIxNTAiIGN5PSI4NTIuNCIgcj0iOC4wMyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjE1MCIgY3k9Ijg1Mi40IiByPSIzLjY3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNjMuMDMiIGN5PSI4NTIuNCIgcj0iNDYuMDkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI2My4wMyIgY3k9Ijg1Mi40IiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik03OC43LTg1Mi44MWEyMS41NSAyMS41NSAwIDAgMS0yMS4xNCAyMS41NEEyMS41NSAyMS41NSAwIDAgMSAzNS42Mi04NTJhMjEuNTUgMjEuNTUgMCAwIDEgMjAuMzItMjIuMzMgMjEuNTUgMjEuNTUgMCAwIDEgMjIuNyAxOS45IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2Ljc1MDQ0OTE4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuNTAwODk4NjcsMTMuNTAwODk4Njc7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSI2My4wMyIgY3k9Ijg1Mi40IiByPSI4LjAzIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNjMuMDMiIGN5PSI4NTIuNCIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIzNy42OCIgY3k9Ijg1Mi40IiByPSI0Ni4wOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjIzNy42OCIgY3k9Ijg1Mi40IiByPSIzOS42OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0yNTMuMzUtODU0LjAyYTIxLjU1IDIxLjU1IDAgMCAxLTIxLjE0IDIxLjU1IDIxLjU1IDIxLjU1IDAgMCAxLTIxLjk0LTIwLjc0IDIxLjU1IDIxLjU1IDAgMCAxIDIwLjMyLTIyLjMyIDIxLjU1IDIxLjU1IDAgMCAxIDIyLjcgMTkuOSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni43NTA0NDkxODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjUwMDg5ODY3LDEzLjUwMDg5ODY3O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iMjM3LjY4IiBjeT0iODUyLjQiIHI9IjguMDMiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIyMzcuNjgiIGN5PSI4NTIuNCIgcj0iMy42NyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48L3N2Zz4=", "9s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMS41MDE1IDAgMCAxLjE0OTM4IC00NTAuNjUgLTU5NS4wNykiPjxjaXJjbGUgY3g9IjM5MS40IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOC43IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5MC42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNNDAwLjA4IDYwOS45MnYtNzEuNDQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNiOTNjM2M7c3Ryb2tlLXdpZHRoOjI5LjA3NjQ3NTE0O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA5LjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwNi45IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5My4zNSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5Ljk3IDUzNy4yMXYyMi42Nm0wIDI4LjY4djIxLjQ3IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS40NyA1NzQuMDNoMSIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09Im1hdHJpeCgxLjUwMTUgMCAwIDEuMTQ5MzggLTU1NS4zMiAtMzI4LjEpIj48Y2lyY2xlIGN4PSIzOTEuNCIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDguNyIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTAuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQwMC4wOCA2MDkuOTJ2LTcxLjQ0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDoyOS4wNzY0NzUxNDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOS42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDYuOSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTMuMzUiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS45NyA1MzcuMjF2MjIuNjZtMCAyOC42OHYyMS40NyIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuNDcgNTc0LjAzaDEiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMS41MDE1IDAgMCAxLjE0OTM4IC0zNDYuODkgLTMyOC4xKSI+PGNpcmNsZSBjeD0iMzkxLjQiIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA4LjciIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkwLjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik00MDAuMDggNjA5Ljkydi03MS40NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6MjkuMDc2NDc1MTQ7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDkuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA2LjkiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkzLjM1IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuOTcgNTM3LjIxdjIyLjY2bTAgMjguNjh2MjEuNDciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5LjQ3IDU3NC4wM2gxIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0ibWF0cml4KDEuNTAxNSAwIDAgMS4xNDkzOCAtNTU1LjMyIC00NjAuMDUpIj48Y2lyY2xlIGN4PSIzOTEuNCIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDguNyIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTAuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQwMC4wOCA2MDkuOTJ2LTcxLjQ0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDoyOS4wNzY0NzUxNDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOS42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDYuOSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTMuMzUiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS45NyA1MzcuMjF2MjIuNjZtMCAyOC42OHYyMS40NyIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuNDcgNTc0LjAzaDEiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJtYXRyaXgoMS41MDE1IDAgMCAxLjE0OTM4IC0zNDYuODkgLTQ2MC4wNSkiPjxjaXJjbGUgY3g9IjM5MS40IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOC43IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5MC42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNNDAwLjA4IDYwOS45MnYtNzEuNDQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiMwMDQ5MDA7c3Ryb2tlLXdpZHRoOjI5LjA3NjQ3NTE0O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA5LjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwNi45IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5My4zNSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5Ljk3IDUzNy4yMXYyMi42Nm0wIDI4LjY4djIxLjQ3IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS40NyA1NzQuMDNoMSIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09Im1hdHJpeCgxLjUwMTUgMCAwIDEuMTQ5MzggLTQ1MC42NSAtNDYwLjA1KSI+PGNpcmNsZSBjeD0iMzkxLjQiIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA4LjciIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkwLjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik00MDAuMDggNjA5Ljkydi03MS40NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2I5M2MzYztzdHJva2Utd2lkdGg6MjkuMDc2NDc1MTQ7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDkuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA2LjkiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojYjkzYzNjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkzLjM1IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuOTcgNTM3LjIxdjIyLjY2bTAgMjguNjh2MjEuNDciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5LjQ3IDU3NC4wM2gxIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0ibWF0cml4KDEuNTAxNSAwIDAgMS4xNDkzOCAtNDUwLjY1IC0zMjguMSkiPjxjaXJjbGUgY3g9IjM5MS40IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOC43IiBjeT0iNTQwLjMxIiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5MC42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNNDAwLjA4IDYwOS45MnYtNzEuNDQiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNiOTNjM2M7c3Ryb2tlLXdpZHRoOjI5LjA3NjQ3NTE0O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA5LjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwNi45IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2I5M2MzYztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjM5My4zNSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5Ljk3IDUzNy4yMXYyMi42Nm0wIDI4LjY4djIxLjQ3IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS40NyA1NzQuMDNoMSIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09Im1hdHJpeCgxLjUwMTUgMCAwIDEuMTQ5MzggLTU1NS4zMiAtNTk1LjA3KSI+PGNpcmNsZSBjeD0iMzkxLjQiIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA4LjciIGN5PSI1NDAuMzEiIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkwLjY3IiBjeT0iNjEyLjE3IiByPSIxMy40IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik00MDAuMDggNjA5Ljkydi03MS40NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6IzAwNDkwMDtzdHJva2Utd2lkdGg6MjkuMDc2NDc1MTQ7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDkuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iNDA2LjkiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iMzkzLjM1IiBjeT0iNTc0LjQiIHI9IjE2LjMyIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuOTcgNTM3LjIxdjIyLjY2bTAgMjguNjh2MjEuNDciIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMzk5LjQ3IDU3NC4wM2gxIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo4LjM3MzMyMTUzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0ibWF0cml4KDEuNTAxNSAwIDAgMS4xNDkzOCAtMzQ2Ljg5IC01OTUuMDcpIj48Y2lyY2xlIGN4PSIzOTEuNCIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDguNyIgY3k9IjU0MC4zMSIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTAuNjciIGN5PSI2MTIuMTciIHI9IjEzLjQiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTQwMC4wOCA2MDkuOTJ2LTcxLjQ0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDA0OTAwO3N0cm9rZS13aWR0aDoyOS4wNzY0NzUxNDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9IjQwOS42NyIgY3k9IjYxMi4xNyIgcj0iMTMuNCIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSI0MDYuOSIgY3k9IjU3NC40IiByPSIxNi4zMiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSIzOTMuMzUiIGN5PSI1NzQuNCIgcj0iMTYuMzIiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTM5OS45NyA1MzcuMjF2MjIuNjZtMCAyOC42OHYyMS40NyIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6OC4zNzMzMjE1MztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0zOTkuNDcgNTc0LjAzaDEiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjguMzczMzIxNTM7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PC9zdmc+", "0m": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtNjUyLjM2KSI+PHBhdGggZD0iTS05NzMuOSAyMzAuMzNjMTAxLjUxIDEwLjc4IDk1LjA5LTE1Ljc2IDE4MC4wNi0xOC41NyAxOC44OS0yLjc1IDE3LjY0LTE3LjQ2LS40NS0xNi4wMi05MC4zNyAyLjI0LTU4Ljc4IDM0Ljk0LTE3Ny43IDE2LjEtMjguOTktNS4xOC0yNC4yNSAxNC41Ni0xLjkxIDE4LjUiIHN0eWxlPSJmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IDY0OC44OSkiLz48cGF0aCBkPSJNLTg4Mi42NCAxODcuMTRjMS4zMi0zLjkzLTgtMTAuMTktMTMuMjItMy40OC00LjgzIDcuNDgtNi4yNiAxMi4xNi0xMC44NiAxNy40Mi0xLjk1IDIuNC0yLjI0IDcuNzMtLjIxIDkuMjcgNy41NyA2LjIgNi43MiA0Ljc5IDExLjUgMTQuNzRsMjAuNTMtMS43NmMtNi41Mi04LjYtNy42LTcuODQtMTAuMTMtMTYuNDMtMS4xNy05LjMyLS44MS0xMC4xNyAyLjQtMTkuNzZtMjUuNzktMzcuOTdjLTIuMDgtMi4xNi0zLjMxLTIuOTMtNi4yMiAwbC0xNS4zOSAxNS41NGMtMS4zNSAxLjUtMS4zNyAzLjcxLS4yNiA0Ljk3bDkuMTcgOC44NGM0LjM1IDQuMjUgNS40NiA3LjMxIDIuOSAxMi4zMy0zLjQyIDkuNjItNS45OSAxOS4zNy02LjEgMjQuNzFsMjEuMTgtMy40OWMtMy45Ni05LjgxLTMuODctMTIuMzUgMi44Ny0yMS42NCA1LjU2LTYuMzMgMTAuOTMtNy43OCA2LTE2LjQyem0yMi40IDgwLjM2Yy0yLjM4IDAtNS4xMS4zNS03Ljk5LjY4LTI1Ljk4IDQuMjMtNDQuNjMgMTMuNjYtODcuNzggMTIuMTQtNS44NC4wMy0xMC44IDMuMS0xMC42IDcuNTkuNDMgOS44OSA3LjcxIDYyLjE3IDguMzEgNjYuODguODYgNi40MiA5LjggNyAxMC45NyAxLjM1LjIyLTEuMDQuMjItMy45Ni4xLTggLjU1LTEuMTQgMS40LTIuMDIgMi4zLTIuMThsNTYuOTktNS4xYy41OC4wMSAxLjAxLjU1IDEuMzIgMS4zMy0uNDQgMjAuMS0uNjggMzkuNzUtLjI1IDQ2LjYzLjEyIDEuNTIuMDUgMy4xMiAxLjU3IDQuNDggMy42MiAzLjA0IDI0LjEgMS4zNyAyOS40LTEuOTQgMS40Ny0xLjA4IDItMS41OSAyLjItMy44My0yLjk2LTM0LS42Ny03Ny4yMiAxLjYtMTEwLjg4LjYtNy40NS0yLjktOS4xNS04LjE0LTkuMTVtLTI2Ljk4IDE2Ljc2YzUuNjUtMS4zOSAyLjAyIDE1LjgzLjA5IDE1Ljg4bC01OC44MyA0LjYxYy01LjEzLTEuMDItNC44OC0xMy4wNi0xLjQyLTEzLjIzIDI2LjY0LS45IDM1Ljc0LTMuMTggNjAuMTYtNy4yNm0tLjEzIDI5LjE2YzEuNy0uMTQgMi4wMiAxMi4zOC0uMzggMTIuNThsLTU3LjMyIDQuOGMtNC4xLTEuMTUtNC4zNS0xMS45Ni0uNzgtMTIuNXoiIHN0eWxlPSJmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IDY0OC44OSkiLz48cGF0aCBkPSJtLTg4MS41NCAyNDYuMzItMTkuMjQuNjMtNS4yOSA5MC41NmMtLjc1IDEwLjMgNC41IDIwLjYyIDExLjI0IDIwLjc3bDE4Ljc1LTYuNTV6IiBzdHlsZT0iZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCA2NDguODkpIi8+PHBhdGggZD0ibS05NDIuNjQgMzU0Ljk0Ljg1IDguMDNjNTQuMjUgMTguMjggNDEuNjQtOC41OCA5Ni45LTE1LjE1bC0uNjQtNC45M2MtNDIuMjQtMi45OS02NC4zNSAxMy4xOC05Ny4xIDEyLjA1IiBzdHlsZT0iZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTAzNC4zNCA2NDguODkpIi8+PHBhdGggZD0iTS05NDcuODIgMjk1LjVjLTQuNzktMTQuMzQtMTguMDQtMTEuNTItMTUuNTcuOSAxMy45IDQzLjQ0IDE3Ljk1IDY3LjQ5IDE5LjggNzAuODUgMTAuOCAxOC4yMyAxOC40IDEzLjQ1IDE5LjA4LTIuNDMuMTEtNC44NS0xNC4yMy00My41LTIzLjMtNjkuMzEiIHN0eWxlPSJmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IDY0OC44OSkiLz48cGF0aCBkPSJNLTk5MC41IDMyNC41MWMtOC4zNi0xLjMtNy42IDkuMDktMy4zMiAxMS4yOSA1OS44NSAyNi40NyAxMjMuODQtOC44NyAxNzcuOTctNS43IDIuMDYuMzggNS4zIDEuNTcgOC4zIDMuMjEgOS41NSA1LjA1IDMuNzMgMTkuNTEtLjk5IDIyLjQ4LTIxLjUzIDkuODQtMTYuNS4xLTQwLjY3IDExLjI1LTIuMjggMS40Ni04LjI2IDIuNi0xMC40OCAxLjY4LTguOTQtMi45Ny0xNi4zLTguMS0yMi4xNS0xMi42NmwtMTEuMTkgNS42NWM2LjkgOC42IDE3LjEgMTIuNjcgMjUuNTQgMTYuMzcgNi43NSAzLjIxIDE0LjEzIDIuODUgMTkuMDMgMyAyNS4xLjM1IDQ4LjU5LTkuMyA2MC40LTEwLjc1IDMuNDYtLjUzIDcuNDktNi41MyA5LjA1LTkuMzEgOS43LTE1Ljg3IDUuNy0xOC41Ny0xLjA4LTM1LjItMy44NS02LjIyLTE0Ljk4LTgtMjAuODMtOC44LTYwLjcyLTIuNTctMTM4LjI1IDE4LjgyLTE4OS41OCA3LjUiIHN0eWxlPSJmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDM0LjM0IDY0OC44OSkiLz48cGF0aCBkPSJNMTIwLjI4IDY3Ny43NWMtNy44NCA0LjY5LTEyLjA3IDUuODktMTUuMjkgMTUuNzctLjUgMS42LS45IDcuODggMS40NiAxMi4xOSAyMC40MiAxNy44Ny01My4zOSA1Ni43LTc5Ljc3IDczLjA1LTE3LjE4IDEwLjA2LTExLjM0IDIxLjM0IDExLjIgMTEuNDYgMjkuMDYtMTIuMDggODAuMjktMjYuMTUgOTAuMzYtNjIuNS4xLTQgMy4wNy01LjY4IDcuMzMtNi42MyA2LjUxLTEuNDIuNzktMjcuODEtMi45NS0zNC42OXMtOS44LTkuOTYtMTIuMzQtOC42NSIgc3R5bGU9ImZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KC44ODI5OSAwIDAgLjk4ODE3IDEzLjIgMy42NSkiLz48cGF0aCBkPSJNOTkuMzEgNzQzLjcxYzEuMzYgNC42NCA2LjA5IDE2LjU1IDUuMjMgMjEuNTUtMy45OCA5LjEyLTkuNTQgMTIuNi0xMS43NyAyMi4zLS45NSA1LjM1IDE4LjYgMjEuODYgMjQuMjIgMTkuMjUgNy4xNy00LjM1IDEwLjk4LTEzLjM0IDEwLjg2LTE3LjM4LS43Ny0xOS40NC0xMy4xNi0zMy4yLTEzLjYxLTU1LjU3em0yOS4yMS01OC43N2M0Ni43NSAxNS41MSA2Ni44NC0xNi4yOCAxMDkuMS0yNC40OSAxMi4xMi0yLjM1IDI0LjE4IDIuMzMgMzMuNDggNC4xNiAyMC4xMSA0LjUyIDQuMjMgMzEuNzQtMTEuMTIgMjUuNDEtMzYuNTYtMTYuMTMtNjcuOSA4LjE2LTEwMi42IDE1Ljc1LTIuNTcuNDItNC4xNC0yLjctNS43OC00LjgzLTUuMzEtNi44Ny0xMy4zMi0xLjItMTkuODYtMy4zNXoiIHN0eWxlPSJmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguODgyOTkgMCAwIC45ODgxNyAxMy4yIDMuNjUpIi8+PHBhdGggZD0ibTE4My41NiA2OTEuOS0zMS43NiA2LjkyYzkuODUgMTAuODItMTMuNDggNTMuNDgtMjUuMiA4MS40NmwyOC41LTMuODVjMi44Ni0yOS4xMSAyMS4xLTU2LjA4IDI4LjQ2LTg0LjUzIiBzdHlsZT0iZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjg4Mjk5IDAgMCAuOTg4MTcgMTMuMiAzLjY1KSIvPjxwYXRoIGQ9Ik0xMTQuNDUgNzIxLjhjMTUuOCAzNC45IDY5LjE1LTE0IDEwMy4yMy0xMS4xOHYxOS40MmMtMzQuOTctNS42Ni05My42NSAzNS41NC0xMDcuNjQgNi43MnoiIHN0eWxlPSJmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguODgyOTkgMCAwIC45ODgxNyAxMy4yIDMuNjUpIi8+PHBhdGggZD0iTTIxMC41NyA3MDEuMjZjLTIuNzgtLjQ2LTEwLjc0IDcuMjYtMTAuNzIgMTAuMDUuNjggMjQuNDkuMDggNDguNDMtMi4xNSA3Mi45Mi0uODEgMTEuNDcgMjMuOSAyLjM4IDI0LjkyLTMuMDUgMy40NC0yNS42NCAxLjk2LTc0LjQzLS4yNS03NS42NGEzMyAzMyAwIDAgMC0xMS44LTQuMjgiIHN0eWxlPSJmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguODgyOTkgMCAwIC45ODgxNyAxMy4yIDMuNjUpIi8+PHBhdGggZD0iTTExMi45NiA3NzguODJjMTA5LjMyLTMxLjEgMTY2LjItOC4yMyAxNjkuNC0yLjI2IDIuMTQgMy4yOCAxLjY4IDEwLjExLS41OCAxMy41My0xOC44NiAyNS4wOC0xMTkuNjMtMzkuMzYtMTY1LjA3IDEwLjcxeiIgc3R5bGU9ImZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KC44ODI5OSAwIDAgLjk4ODE3IDEzLjIgMy42NSkiLz48Y2lyY2xlIGN4PSI1My40MSIgY3k9IjcyMC41MiIgcj0iMTkuNzgiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxMDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PC9zdmc+", "0p": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtNjUyLjM2KSI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjg4LjMzIDI0NS43KXNjYWxlKDEuMDIyNzQpIj48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI1OS43NiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjQ1LjA3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMzguODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTE4OC4yNS00ODQuMDZhMjEuMDcgMjEuMDcgMCAwIDEtMjAuNjcgMjEuMDcgMjEuMDcgMjEuMDcgMCAwIDEtMjEuNDUtMjAuMjggMjEuMDcgMjEuMDcgMCAwIDEgMTkuODctMjEuODIgMjEuMDcgMjEuMDcgMCAwIDEgMjIuMiAxOS40NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni42MDAzODc1NztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjIwMDc3NTI4LDEzLjIwMDc3NTI4O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNy44NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjMuNTkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDMyLjQ0IDI0NS43KXNjYWxlKDEuMDIyNzQpIj48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI1OS43NiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjQ1LjA3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMzguODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTE4OC4yNS00ODQuMDZhMjEuMDcgMjEuMDcgMCAwIDEtMjAuNjcgMjEuMDcgMjEuMDcgMjEuMDcgMCAwIDEtMjEuNDUtMjAuMjggMjEuMDcgMjEuMDcgMCAwIDEgMTkuODctMjEuODIgMjEuMDcgMjEuMDcgMCAwIDEgMjIuMiAxOS40NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni42MDAzODc1NztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjIwMDc3NTI4LDEzLjIwMDc3NTI4O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNy44NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjMuNTkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjg4LjMzIDQ2NS42MylzY2FsZSgxLjAyMjc0KSI+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNTkuNzYiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI0NS4wNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjM4LjgxIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTS0xODguMjUtNDg0LjA2YTIxLjA3IDIxLjA3IDAgMCAxLTIwLjY3IDIxLjA3IDIxLjA3IDIxLjA3IDAgMCAxLTIxLjQ1LTIwLjI4IDIxLjA3IDIxLjA3IDAgMCAxIDE5Ljg3LTIxLjgyIDIxLjA3IDIxLjA3IDAgMCAxIDIyLjIgMTkuNDUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDpub25lO2ZpbGwtb3BhY2l0eTouMjk2NzAzMzI7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjYuNjAwMzg3NTc7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheToxMy4yMDA3NzUyOCwxMy4yMDA3NzUyODtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0icm90YXRlKC0uNClzY2FsZSgxIC0xKSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjcuODUiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzLjU5IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQzMi40NCA0NjUuNjMpc2NhbGUoMS4wMjI3NCkiPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjU5Ljc2IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNDUuMDciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZmZmO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSIzOC44MSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0tMTg4LjI1LTQ4NC4wNmEyMS4wNyAyMS4wNyAwIDAgMS0yMC42NyAyMS4wNyAyMS4wNyAyMS4wNyAwIDAgMS0yMS40NS0yMC4yOCAyMS4wNyAyMS4wNyAwIDAgMSAxOS44Ny0yMS44MiAyMS4wNyAyMS4wNyAwIDAgMSAyMi4yIDE5LjQ1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6bm9uZTtmaWxsLW9wYWNpdHk6LjI5NjcwMzMyO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDo2LjYwMDM4NzU3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6MTMuMjAwNzc1MjgsMTMuMjAwNzc1Mjg7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InJvdGF0ZSgtLjQpc2NhbGUoMSAtMSkiLz48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI3Ljg1IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMy41OSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzNjAuNjQgMzU2LjUxKXNjYWxlKDEuMDIyNzQpIj48Y2lyY2xlIGN4PSItMjA1Ljk4IiBjeT0iNDg1LjQ5IiByPSI1OS43NiIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjQ1LjA3IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6ODtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iMzguODEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNLTE4OC4yNS00ODQuMDZhMjEuMDcgMjEuMDcgMCAwIDEtMjAuNjcgMjEuMDcgMjEuMDcgMjEuMDcgMCAwIDEtMjEuNDUtMjAuMjggMjEuMDcgMjEuMDcgMCAwIDEgMTkuODctMjEuODIgMjEuMDcgMjEuMDcgMCAwIDEgMjIuMiAxOS40NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOm5vbmU7ZmlsbC1vcGFjaXR5Oi4yOTY3MDMzMjtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6Ni42MDAzODc1NztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5OjEzLjIwMDc3NTI4LDEzLjIwMDc3NTI4O3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJyb3RhdGUoLS40KXNjYWxlKDEgLTEpIi8+PGNpcmNsZSBjeD0iLTIwNS45OCIgY3k9IjQ4NS40OSIgcj0iNy44NSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjg7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxjaXJjbGUgY3g9Ii0yMDUuOTgiIGN5PSI0ODUuNDkiIHI9IjMuNTkiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDo4O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48L2c+PGNpcmNsZSBjeD0iNDYuMTYiIGN5PSI4NTIuMzYiIHI9IjE5Ljc4IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "0s": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMCAtNjUyLjM2KSI+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTkzLjIgMjYuOClzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2Q3MWUxZTtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDkuNjMgMjYuOClzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2Q3MWUxZTtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxMDkuNjMgMjM1LjI0KXNjYWxlKC45NTkxNikiPjxlbGxpcHNlIGN4PSIxMzUuMDUiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2NC4wMiIgY3k9IjY4MC40MyIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTMzLjg0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA4MTguODJWNjg0LjE0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZDcxZTFlO3N0cm9rZS13aWR0aDo1NS4wMDAwMDM4MTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjUuNjQiIGN5PSI4MjkuOCIgcng9IjI0LjY4IiByeT0iMTkuMSIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTYwLjk5IiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTM4LjMyIiBjeT0iNzQ4LjgzIiByeD0iMzIuNzkiIHJ5PSIyNS4zNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNkNzFlMWU7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjMwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQ5LjU4IDY4NS43MnYzNy44NW0wIDUzLjk5djQ2Ljc0IiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMi41MTA5OTIwNTtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNDkuNTgiIGN5PSI2ODMuNTMiIHJ4PSI4Ljk5IiByeT0iOC43IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2ZmZjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDAuMjMgNzYxLjgyYzQuMjMtNi40NCAxNS41Ni02LjE3IDE5LjEyIDBtLTE5LjEyLTE4LjI5YzQuMjMtNi40NCAxNS41Ni02LjE2IDE5LjEyIDAiIHN0eWxlPSJmaWxsOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOiNmZmY7c3Ryb2tlLXdpZHRoOjEwLjQyNTgyNzAzO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC05My4yIDIzNS4yNClzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2Q3MWUxZTtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg2LjExIDEzMC42NSlzY2FsZSguOTU5MTYpIj48ZWxsaXBzZSBjeD0iMTM1LjA1IiBjeT0iNjgwLjQzIiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxlbGxpcHNlIGN4PSIxNjQuMDIiIGN5PSI2ODAuNDMiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzMy44NCIgY3k9IjgyOS44IiByeD0iMjQuNjgiIHJ5PSIxOS4xIiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MzA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1kYXNob2Zmc2V0OjA7c3Ryb2tlLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik0xNDkuNTggODE4LjgyVjY4NC4xNCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2Q3MWUxZTtzdHJva2Utd2lkdGg6NTUuMDAwMDAzODE7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTY1LjY0IiBjeT0iODI5LjgiIHJ4PSIyNC42OCIgcnk9IjE5LjEiIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjE2MC45OSIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PGVsbGlwc2UgY3g9IjEzOC4zMiIgY3k9Ijc0OC44MyIgcng9IjMyLjc5IiByeT0iMjUuMzciIHN0eWxlPSJvcGFjaXR5OjE7ZmlsbDojZDcxZTFlO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDozMDtzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PHBhdGggZD0iTTE0OS41OCA2ODUuNzJ2MzcuODVtMCA1My45OXY0Ni43NCIgc3R5bGU9ImZpbGw6bm9uZTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6I2ZmZjtzdHJva2Utd2lkdGg6MTIuNTEwOTkyMDU7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiLz48ZWxsaXBzZSBjeD0iMTQ5LjU4IiBjeT0iNjgzLjUzIiByeD0iOC45OSIgcnk9IjguNyIgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOiNmZmY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjEwO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2UtZGFzaG9mZnNldDowO3N0cm9rZS1vcGFjaXR5OjEiLz48cGF0aCBkPSJNMTQwLjIzIDc2MS44MmM0LjIzLTYuNDQgMTUuNTYtNi4xNyAxOS4xMiAwbS0xOS4xMi0xOC4yOWM0LjIzLTYuNDQgMTUuNTYtNi4xNiAxOS4xMiAwIiBzdHlsZT0iZmlsbDpub25lO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojZmZmO3N0cm9rZS13aWR0aDoxMC40MjU4MjcwMztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLW9wYWNpdHk6MSIvPjwvZz48Y2lyY2xlIGN4PSIxNTAuMzYiIGN5PSI5OTguNTEiIHI9IjE5Ljc4IiBzdHlsZT0ib3BhY2l0eToxO2ZpbGw6I2Q3MWUxZTtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6NDtzdHJva2UtZGFzaGFycmF5Om5vbmU7c3Ryb2tlLWRhc2hvZmZzZXQ6MDtzdHJva2Utb3BhY2l0eToxIi8+PC9nPjwvc3ZnPg==", "1z": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTTIzMy42MyA3NTUuM2MtNTUuNSAxMS40OC0xNjkuMjYgMzUuNS0xNzQuOTkgMzAuNDEtMTUuOTgtMTAuODctMzIuOTUtNC4yNi0yMi44NSAxMC40IDE2LjI0IDI3LjU4IDQxLjA4IDUyLjk1IDUzLjA1IDgyLjg0IDIuMyA0LjM0IDQuNTggNS4wMSA2Ljg3IDQuOTggMzQuOS42IDU5LjYyLTcuMTQgOTIuOTYtMTAgNS4yNS0uNSAxMi4xOCA1LjIgMTYuMDggMy41IDMuNDUtMS44OSA0Ljg5LTguNTcgNS44LTEyLjc2IDYuODUtMjUuNDIgMjguMDUtNDcuNjggMzkuOS03Mi43MiAxLjUtMyA5Ljg0LTMuNTUgOS43Ny02LjQ0LTEuMjEtMTAuODEtMTcuMy0zMC43LTI2LjYtMzAuMjJtLTIzLjE0IDMzLjU3YzEyLjQ2LS4zLS40IDI1LjA1LTUuNSAyNi4xMS01LjY5Ljg0LTYuNi03LjMtMTMuNTYtNy40NS01LjI0LjU1LTQuMDUgMy45NC05LjQ0IDUuNTUtMzIuOTIgNi40Ni01Ny4wNSA4Ljc2LTkxLjQgMTIuMTMtNC4zNC4xMS0xNS4wNy0xNy4yMi05LjAyLTE4LjYzIDQwLjk0LTkuOTQgMTA5Ljc5LTE3LjQ0IDEyOC45Mi0xNy43MW0tMTYuNCA1MC4wM2M0LjAyIDYuODYtMi44NCAxMy44LTcuOCAxNC41Ni0zMC4yIDQuNTItNzguMjYgMTIuMTUtODIgOC4yMy0yLjY4LTIuODQtOC4xLTEwLjk4LTcuMjMtMTYuNTQgMTEuMTQtMy43MSA5Mi4zLTE0LjQyIDk3LjA0LTYuMjUiIHN0eWxlPSJmaWxsOiMxNDI4OTY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguOTAwNyAwIDAgLjk3NTI5IDIyLjQ4IC02MzEuMjgpIi8+PHBhdGggZD0iTTEyMy4xIDY1Ni4xM2MtMTguMzctNy40LTIwLjM3IDUuODMtMTcuOSAxNC4zNCA2LjIxIDIwLjIgMTQuNDMgMjguNjMgMjQuNTQgNDIuNjggMS44IDIuNDEgMy44IDcuMDYgMy41IDkuMjdsLTIuOCAyMDcuNmMuMDIgNi41LTEuMjMgMjcuMDUtNS4zNCAyMy44LTE2LjI2LTEyLjM1LTIxLjE3LTE5LjI4LTQ3LjI0LTUxLjU0LTExLjE0LTE0LjkzLTE5LjktNi45NC02LjM3IDEyLjYgNDIuNDYgNTQuNjIgNDYuMDggNTkuODMgNDYuNyAxMTUuMSAxLjYzIDI5LjE4IDMxLjc3IDI0LjY1IDM0LjU4IDYuMTQgMy40My0xOS45Ny0xLjY1LTUxLjc4LTEuODUtNzMuNzYtLjc3LTg0LjAzLS44Ni0xNTguMzQgMTIuODUtMjM5LjU0IDIuNTktMTIuNjYgMjIuOTktMjMuMDYgMzMuOTctMjYuNyA0Ljg3LTEuNjMgMTAuMjktMTMuOTguOS0xNC40Ni0yNS4xOC0yLjY1LTUyLjI4LTE1LjU1LTc1LjU0LTI1LjUzIiBzdHlsZT0iZmlsbDojMTQyODk2O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjkwMDcgMCAwIC45NzUyOSAyMi40OCAtNjMxLjI4KSIvPjxwYXRoIGQ9Ik05MC4wNiA3NDkuOTZjLTI4LjUtMS4zMS03LjQgMTUuNzgtMSAxNS4zNSAzNS40Ny0zLjIyIDkzLjkzLTExLjY2IDEzMC4xLTE5Ljg5IDIuNS0uMDgtLjItMTcuMTktMTcuMzQtMTguOTItNS4yMS0uMjUtNC4zMiAyLjYtMTAuNDggNC44NC0yNy42MyA2LTc2LjE1IDIwLjIyLTEwMS4yOCAxOC42Mm0xMS4wMiAxMTAuNTFDODEuMDQgODk5LjI4IDYyLjYgOTEzLjEgMS45OCA5MzkuM2MtMjMuNDYgOS4zOS0yMS43OSAyMy42NSA2LjY1IDEzLjkgNzcuMTctMzAgOTMuMzUtNDguNzEgMTA1LjkzLTg1LjA2Wm00Ny44Mi43N2MyNC44MiAyOC45NCA1OC43NSAxMDYuOTUgNzcuNTYgOTUuMzYgMTQuODYtOS41NCAzMy45NS0xMC42NiA0Mi4wNy04LjQ4IDEwLjYyIDIuOCAxMS4xMyA3Ljc2IDE3LjA4IDEwLjk3IDE1LjYzIDYuNTkgMTIuMzYtMi4wMiA2Ljk0LTkuNi0xNC4wNS0yMS42LTgwLjU3LTM0LjY2LTEyMi4zMS05Mi41NnoiIHN0eWxlPSJmaWxsOiMxNDI4OTY7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguOTAwNyAwIDAgLjk3NTI5IDIyLjQ4IC02MzEuMjgpIi8+PC9zdmc+", "2z": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTTE4MC4wMSA2ODkuNDdjLTYuNi0uNDgtMzAuMzggMjUuMjYtMzYuNiAzNC4zMi01LjcgNi45IDQuNzkgMTEuMTMgOC44NiAxNi45OSA1LjEzIDguMDYgMS4yMiA4OS45LTguMzQgMTM1LjEzbDE1LjQ3LTIuM2MxMC4xNS0zNy4wOCAxNy42Ni0xMDUuOTMgMjUuMjYtMTEyLjA5IDcuMjMtNS42NSAyMy42Ny01LjA1IDIxLjY3LTEzLjQxLTQuMTMtMTguNjgtMjAuNDQtNTguNDMtMjYuMzItNTguNjQiIHN0eWxlPSJmaWxsOiMxOTMyOGM7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09Im1hdHJpeCguOTc0IDAgMCAxLjAwNDQxIC01LjI1IC02NjkuOCkiLz48cGF0aCBkPSJNMTIyLjAyIDc5Ni45M2MtMTguOTIuODgtMjguOCAxMC43LTEuMDUgMTQuNSAzMi43IDEuMzQgMTAwLjkxLTUuOTYgMTAwLjk5LTE1LjIxLjUtMTIuMzktOS42OC0zMC4zNi0xNS43My0zMC4yNS00LjguMDYtMTQuNiA2LjA4LTE1LjUgMTMuMzUtLjc3IDguNTItNTAuOTkgMTYuNTktNjguNzEgMTcuNm0zMS42NSA1MS45M2MyNS42My0xMC41NyA0NS45My0yMC40NCA3MC4xNy0zMy43OSA4LjUtNC40IDE2LjQ2IDQuNjUgMTQuNzEgMTAuNS0xLjEzIDMuOC0xNC4wOCAyNi43Ni0yLjcgMjcuNjYtMTAuMjkgOC4wMy0zOC4wNiAzMS44LTU0IDY3LjhsLTI0LjgzLTIuMWMxMC42Ni0yNi42NiA1MS4zNy03MS4xOCA0OC42MS03NC4xLTQuNy01LjA4LTQyLjE1IDEzLjU0LTUwLjMzIDExLjJ6IiBzdHlsZT0iZmlsbDojMTkzMjhjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjk3NCAwIDAgMS4wMDQ0MSAtNS4yNSAtNjY5LjgpIi8+PHBhdGggZD0iTTU4LjI5IDg5My4zN2M0MC4wOC0yMS42MyAxMjguOTItNDEuMTkgMjAwLjU2LTQyLjMgOS4xMi0uNTYgMzAuOTIgNTIuMzcgMzAuNzMgNjEuNTItLjYgMjYuMDMtNDUuNDQgODguNS03My4yNSAxMjYuMTEtNS44IDYuNDMtMTguOSA0Ljg1LTI3LjctLjYxbC00Ny41NC0zMS41N2MtNC44LTQuMDUtMy0xMi41OSA1LjA1LTcuNzQgMTAuNjUgNi41NSAzMi40MSAxNC44NiA0NC40NyAxNi40MyAxMS4wNyAxLjQ3IDQ4LjE0LTg2LjE1IDUwLjM1LTEwMC45MyAxLjMtNi43LTcuNDgtMzkuMjQtMjMuMzMtNDAuMjctMTA3LjI0IDQtMTQzLjE0IDM1LjgtMTU3LjU0IDM3LjI1eiIgc3R5bGU9ImZpbGw6IzE5MzI4YztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KC45NzQgMCAwIDEuMDA0NDEgLTUuMjUgLTY2OS44KSIvPjxwYXRoIGQ9Ik0zNS4xOCA4NTYuMDdjLTguMzMgMi40OC01LjU1IDEyLjkzLTQuMzYgMTkuMjQgOS43NyA0My4yNSA0Ni4zMyAxMjUuMzUgNTMuNjQgMTMwLjI0IDIyLjUgMTIuNDggMzEuMyA0LjE2IDMwLjkxLTUuMjUtMS4xMy05LjEyLTMwLjI4LTg0LjQ0LTQ4LjU3LTEyNC4yLTYuMzItMTIuNy0yMi4wNi0yMi40My0zMS42Mi0yMC4wM20zNC4wMi0yMC4yNGMtMTMuNy02LjQ1LTkuMjgtMTguMTMgOS4yNi0xMS4xIDQyLjExIDE1LjcyIDU4LjI0IDQxLjk4IDcyIDkzLjY5bC0xNS40NyA0LjJjLTEzLjI4LTQ4LjkzLTI5LjA5LTY3LjA3LTY1Ljc5LTg2Ljc5IiBzdHlsZT0iZmlsbDojMTkzMjhjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjk3NCAwIDAgMS4wMDQ0MSAtNS4yNSAtNjY5LjgpIi8+PHBhdGggZD0iTTEyMS4yMiA5NDMuMzNjLTE1LjkgNS45LTEzLjAzLTE4LjAxLTIuMjYtMjEuMDMgNzQuMTMtMjMuMTUgNzcuNi0yMS4xNiA5MC0xNi4yMyAxMS44NSA0Ljc2IDE2LjEgMjEuOTUuMzUgMjEuMS0zMS4xOS0xLjk3LTU1LjU5IDIuNTUtODguMSAxNi4xNm0zLjA1IDE1LjkyYy0xMC4yMyAyLjcxLTcuMDIgMTguMjcgMy4yNyAxNS45NSAyNi43NS01LjY2IDQ1LjU4LTkuMDMgNzMuMDYtMTMgOC4yOC0xLjM3IDguMDItMjIuNTcuNTMtMjUuODgtMTAuMDktMy4wMi0xMS4yMSAzLjYyLTE1LjY1IDYuMTItMTIuMTQgNi4yLTM3LjIyIDEwLjQ1LTYxLjIxIDE2LjgxIiBzdHlsZT0iZmlsbDojMTkzMjhjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjk3NCAwIDAgMS4wMDQ0MSAtNS4yNSAtNjY5LjgpIi8+PHBhdGggZD0iTTE0Ni44IDkyNS40YzIuMjMgMjUuOCA0LjkyIDU0Ljc2IDEuNzUgODAuNTZsMTcuNTIgOS42NGMzLjEzLTI5LjY3IDYuNTItNjMuMiA0LjI1LTkyLjg3eiIgc3R5bGU9ImZpbGw6IzE5MzI4YztmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0ibWF0cml4KC45NzQgMCAwIDEuMDA0NDEgLTUuMjUgLTY2OS44KSIvPjwvc3ZnPg==", "3z": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTTE4LjMgNzU2LjZjLTkuNTggMS4yNS0yMS4wNC0xMS4xMy03LjM0LTE0LjY2IDQzLjY5LTguNDUgMTkxLjc2LTMxLjkxIDIwOC43MS0zOC45NyAxNC44OS00LjQ4IDQ4Ljc4IDE5LjY1IDY5Ljc4IDMwLjgyIDEzLjAzIDcuNjMgNy4xIDE2LjI4LTIuOTQgMjAuMTgtOC4xMyAyLjQ1LTU1Ljk4IDYuODUtODEuNjIgMy43Ni00Ljg5LS41LTMuMDMtMTIuMzEtMTMuOTUtMTQtNTAuMS05LjMxLTEyMS43MiA2LjYtMTcyLjY0IDEyLjg3IiBzdHlsZT0iZmlsbDojMTkzMjhjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjg1MDA5IDAgMCAuOTM1MzkgMTkuNTMgLTU5NS4yNSkiLz48cGF0aCBkPSJNMjAyLjMgNzU1LjE2Yy0xLjI3IDMuNzgtMS45MiA5LjA1LTQuNjIgMTAuMzEtNS4xOCAxLjc4LTEwLjk0LjU2LTEzLjgxIDUtNC4xOSA2Ljc0LTI5LjgxIDI1LjgyLTQ3LjU4IDM5LjktNS4wNCAzLjk5LTEzLjU2IDEuMDUtMTQuMS02LjM5bC0uMDggMjcuNDYgMTIuNjItLjYyYzEwLjk5LTguNTkgNDEuMjgtMzcuMzYgNTQuODMtMzcuNyAxMC43Ny0uODUgMjMuMjQtNC4xNiAyNi4yMS0xMS4zMyAyLjUtNi40MS00LjkxLTEwLjkzLTQuMjMtMTQuNSAxLjA3LTQuMTkgOS45NC04LjQ5IDEyLjkxLTguNTIgNS4wOC0uMDYtMjAuODgtNy42NS0yMi4xNS0zLjYxIiBzdHlsZT0iZmlsbDojMTkzMjhjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjg1MDA5IDAgMCAuOTM1MzkgMTkuNTMgLTU5NS4yNSkiLz48cGF0aCBkPSJNNDQuNTEgODQ1LjY1YzUyLjE0LTEyLjQgMTc1LjItNTAuODUgMTkzLjI0LTQzLjY2IDIyLjM0IDEwLjg4IDYzLjU0IDM2LjQ1IDY0LjExIDQ3LjI1LjIzIDEwLjUuMSAxMS40LTguNzUgMTkuODctMTMuMTcgMTIuOTMtNTUuMzYgNzcuMTktNjEuNSAxMDEuOS0xLjQyIDYuMjgtLjQ1IDE4LjQtNS4xNyAyMy40My02LjYxIDcuMzctODguMDUtMS4xMi0xNDEuMDYtMy4yMi0xNy45Mi0uNi0yNi4yNC0xOC45OS41NC0xOS41NCAzNC4xLS42MiA5Mi4zNy0yLjAzIDk5LjI3LTEwLjUgNi4yNC03Ljk1IDQ5LjI3LTk3LjQ1IDQ5LjM3LTEwNy4wOS4xLTYuMDQtMTAuNzQtMjAuMi0xNy4yLTI0LjMtNy44OC01LjU2LTExOC4zOCAyOC4wNC0xNjcuNTcgMzUuMDN6IiBzdHlsZT0iZmlsbDojMTkzMjhjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjg1MDA5IDAgMCAuOTM1MzkgMTkuNTMgLTU5NS4yNSkiLz48cGF0aCBkPSJNMjIuNzkgODU5YzEzLjkxIDI2LjkgNDMuOTEgNzYuNTggNTUuODkgMTI0LjVsMzIuMDgtMi4xMmMtNy45My0zNi4wNy0yNy4zMS05Ny4zNS00Ni4xMi0xMjcuNDItMzMuODctNTMuNy03MC4xNy00Ni42LTQxLjg1IDUuMDNtOTguMzctNzUuMDdjLTMuMi0xNS41NC0xNS41LTEyLjkxLTEzLjU4IDMuNWwxOC40NiAxOTMuNCAxNC4xNC0uN3ptNjguNSAxLjJoLTEzLjMzbC0yNS4xMiAxOTEuODdoMTIuOTJ6IiBzdHlsZT0iZmlsbDojMTkzMjhjO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJtYXRyaXgoLjg1MDA5IDAgMCAuOTM1MzkgMTkuNTMgLTU5NS4yNSkiLz48L3N2Zz4=", "4z": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTTI5LjkgNzcwLjM4Yy02LjE5IDguMDIgMjEuNDQgMjkuNDQgNDEuNjggMzUuOSA2LjU1IDIuNDMgMjYuODMtMTguNzIgMTguOS0yMy41Ni0yMS43OC0xMS4yOS01Ni4xNy0xOC4yOS02MC41Ny0xMi4zNCIgc3R5bGU9ImZpbGw6IzE0Mjg5NjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLWxpbmVjYXA6cm91bmQ7c3Ryb2tlLWxpbmVqb2luOnJvdW5kO3N0cm9rZS1taXRlcmxpbWl0OjQ7c3Ryb2tlLWRhc2hhcnJheTpub25lO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUuMTUgLTU2MSlzY2FsZSguOTM2NDIpIi8+PHBhdGggZD0iTTY3LjEgNzc0LjJjLTI0Ljk2IDkzLjg3LTE3LjY1IDgzLjktNjAuNjcgMTQxLjY1LTYuOTQgMTcuNTggMTUuODcgMzIuNyAyNy4wMyAyNS45OCAxNS40Ni0xMC4zNSAzMi45LTIyLjI4IDQzLjgtMzUuNjhDOTcuMDEgODgxLjgyIDE4Ny44IDgxNC4xNyAyNDkuMiA3OTUuMmMxMi4zNi0zLjgyIDIzLjktMy4yNyAzNS4xOC01LjcgOC40OC0yLjQyLS4wNC0xNS4wMi00LjctMTkuOC0xNS43LTE2LjU1LTQzLjM2LTI2LjM0LTUyLjQyLTE5LjgxLTMuOTggMS45NiAxLjkzIDI5LjQ4LTIuOSAzMi4wNi00Ni42IDIyLjgxLTEzMi45OCA4MS42OC0xNzIuMjQgMTExLjgyLTEuNDcuNjkgMS4zNC01LjMgMi4zLTcuMjQgOC42My0xNy4yNyAxOC4wMi02NS43MyAyMi43My0xMTUuMDQuNDUtMTEuMDgtOC40LTcuMjMtMTAuMDYgMi43IiBzdHlsZT0iZmlsbDojMTQyODk2O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNS4xNSAtNTYxKXNjYWxlKC45MzY0MikiLz48cGF0aCBkPSJNMTE0LjEgNzExLjZjLTEwLjAyLTEuMDctMTUuNSA4LjgtMTQuMzUgMTguNDYuOTggOC4xOSAxLjI2IDE4LjY3IDkuODQgMjcuNTYgNS42NCA3IDEuNDUgNjAuMSAxLjM0IDEwNSAwIDMuMTYtMi40MiAzLjgyLTIuMzcgNi44NiAwIDcuOSA0LjE0IDI3Ljg1IDkuMjggMjguMDIgNC44LS4yNCAxMS43NC03LjYgMTIuMS0xOC4xNiAyLjctNTAgNy4zLTExNS43NSAxMS4yNi0xMjQuMTUgNC45OS0xMC42IDEzLjU5LTcuNzQgMTQuNDUtMTcuODYgMS4yNy0xNC4xNS0xOS4xMy0yMi42LTQxLjU1LTI1LjczIiBzdHlsZT0iZmlsbDojMTQyODk2O2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNS4xNSAtNTYxKXNjYWxlKC45MzY0MikiLz48cGF0aCBkPSJNMTg1LjMzIDY2MS43M2MtMTEuMDQgMC0zMi40NiAzMC4zNC0zMi41MiAzNi43Mi4xMiA4LjIgMjAuNzQgMTUuNyAyMC4zMiAyNy45LS4zOSA2OS42Ni0xOC42OCAxODEuMTQtNC42OCAxOTkuMzYgMjAuNTQgMjQuNTQgMTE4Ljg1IDEuODcgMTI0Ljk1LTMuMTQgOS42OS03Ljk1IDEzLjktMTUuOTEgMTAuNDktMjMuOTYtMy42Ny04Ljg1LTc2LjcgMTEuMTYtMTA4Ljg2LS43LTEzLjUtNC45Ni0zLjk5LTEwMC42MS0zLjc1LTE1Ni44LjY4LTEyLjc4IDI1Ljc2LTI3LjI3IDI1Ljg4LTMyLjg3LjQtMTAuODgtMTguMzctNDUuMi0zMS44My00Ni41MSIgc3R5bGU9ImZpbGw6IzE0Mjg5NjtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDUuMTUgLTU2MSlzY2FsZSguOTM2NDIpIi8+PC9zdmc+", "5z": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCIvPg==", "6z": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTTQwOS44MSA0NDAuODFjMzQuNjIgMTMuNSA3Mi41NCAxMDcuNDcgMTAwLjk3IDE4MS41MiAxLjM5IDMuMDIgMi4yMyA2LjI4IDUuNyA4LjA3IDI1Ljk4IDE0LjY2IDU2LjEzIDM2LjQ4IDY4LjcgNDYuNzUgMjMuNDQgMTYuNiAzNS42OSA1LjY4IDI5LjMtMTAuMTItNC44Mi0xMi4xNy0yMy41OC00MC4zLTI3Ljc3LTQ5LjI5LTUuMzUtOS45OC0xOS4zLTIxLjQyLTM3LjI5LTM1LTM1Ljg1LTI1Ljg2LTU3LjYzLTgyLjQ4LTEyMi4yOS0xNjIuNi0zLjE1LTMtMTkgMTQuNDQtMTcuMzIgMjAuNjciIHN0eWxlPSJmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTQwLjQzIC0yMDQuMDcpc2NhbGUoLjcxMTQyKSIvPjxwYXRoIGQ9Ik00MjMuNjIgNDMyLjk4Yy03OC4zOSAxMTAuMzQtMTI3Ljk0IDE3My4zNS0yMDMuOTcgMjIwLjUtMjEuMDIgMTQuMy0yNS40MiAyLjM1LTkuMi0xMC42IDkzLjUtNzYuMTMgMTEzLjg1LTE0MC4xMSAxOTIuMDYtMjI0LjY4eiIgc3R5bGU9ImZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xNDAuNDMgLTIwNC4wNylzY2FsZSguNzExNDIpIi8+PHBhdGggZD0iTTQwMS4wOCAzODguMTRjLTMwLjA4IDI3LjI4LTQ4LjEyIDU4Ljk3LTg1LjE0IDc3Ljk4LTE2LjY2IDEwLjQyLTE3LjIgMjIuMTcgNC4wOSAxOS41IDM0Ljc1LTUuNTcgNzMuMjgtMjYuNTUgMTAxLjgxLTQzLjMxIDI0LjA4LTE0Ljk3IDIxLjEtODkuNDctMjAuNzYtNTQuMTdtNzIuMDEtOS41MWMtOC4wMiAyNi44Ny0xNS4xMyA0Ny42OS0zMS4yNSA3NS4zOWwxOC41MyAxNy4wMWMyNS42Ny01MS40IDM0LjQ3LTc2LjI1IDQ3LjMxLTgwLjAzIDQuMjctMi4zMiAxLjYzLTEwLjA1LS41Ny0xNC4wNy00LjYtOC40NS05LjI2LTE4LjMtMTUuMDYtMjQuMzEtMTIuNi0xMi4wNy0xNC43OSAxNC44LTE4Ljk2IDI2bTUyLjc4IDc2LjI5Yy01LjU0LTYtMTEuOC0zLjg5LTE2LjM1IDYuNzctNC4wOCA5Ljk2LTI1LjM0IDM3LjA0LTUxLjQ1IDYyLjIyLTguOSA5LjA4LTEgMTcuOCAxMy4wNSA3LjkyIDIzLjUxLTIyLjIyIDQyLjM4LTM5LjUgNTYuODEtNDIuODQgNi41Ni0xLjMgMTguMDQgMi45MiAxNi43NS02LjAxLTIuMzMtMTAuNzQtOS45Mi0xOS4yNi0xOC44MS0yOC4wNm0tMjM0LjczIDQwLjgzYy0xOC45OC0xOC4yMi0zNC4xNi0xMS41OC0xNC4yIDE1LjY2IDQxLjMyIDU2LjkgNjYuNjcgNjcuNzcgNTYuNjYgODguNjVoMTkuMThjMTAuNTYtMTEuNCA2Ljc4LTQuMDEtLjk2LTM4LjY5LTIuMi05Ljg4LTMxLjEtMjQuODItNjAuNjgtNjUuNjIiIHN0eWxlPSJmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTQwLjQzIC0yMDQuMDcpc2NhbGUoLjcxMTQyKSIvPjxwYXRoIGQ9Im0zMTIuMzIgNTU0LjgyLTI3LjM0IDI2LjE3YzM0LjY5LTIuODQgNTAuMzctLjQ1IDg1LjY3LTIwLjY4IDI0LjgxLTEzLjY4IDkuMzYtMjUuOTgtNC40Ny0yMS4yNS0yOS45OSAxMi42My0yOC4wNCAxMS4yMy01My44NiAxNS43Nm0tMzQuMDIgODAuNmMtNy44MiA0LjY0LTE3LjY3LTMuNDktMTIuMyA4LjggNS4zMiA5LjMgMTYuMTUgOC4yOCAyNi43MSA0LjQgOS4xNC0zLjM4IDcxLjcyLTUxLjc5IDExMi4wOC01Ny41bDIuMTQtMjcuMDNjLTY1LjUgMjIuMTYtMTIwLjkgNjYuMDUtMTI4LjYyIDcxLjMzIiBzdHlsZT0iZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE0MC40MyAtMjA0LjA3KXNjYWxlKC43MTE0MikiLz48cGF0aCBkPSJNNDI2Ljg3IDQ4NS43OGMtMy4yLTMuNzEtMTEuNDItOS4yNS0xNS42NCA0LjA4LS45NiA2LjI3IDEuNTQgMTIuNS42NSAyMi4xMy00LjIxIDU3Ljg4LTE2Ljk4IDc1LjQyLTIxLjE4IDk5LjI3LTEuOTQgMTIuNyAzLjc1IDIxLjU5IDEyLjkyIDMuMzMgNi44NS0yMC41MyAxNC41LTM1LjEgMzcuODgtOTQuODIgMS41NS0xMC41NC00LjIzLTIyLjMtMTQuNjMtMzMuOTlNMzUyLjA5IDYwOC4zbC0xNS4yOSA4LjA4YzkuNTUgMjIuNy0xMy4xNSAxMDMuMjItMzAuMTMgMTAxLjkxLTIwLjQtMi4xMi00MC40LTE3LjA4LTU1LjU2LTI4bC02Ljg3LjYzYzE2Ljg4IDI3LjU5IDM5LjIgNTkuOTUgNjMuNjYgNjQuNCA3LjcgMS4yMyAyMi43NS04LjQ1IDI2Ljc0LTE1LjA1IDI5LjU4LTYwLjc5IDM5LjMzLTkxLjc1IDMzLjEzLTEwOS4wOC0yLjg1LTcuOTUtMTIuNzItMTMuOTQtMTUuNjgtMjIuODgiIHN0eWxlPSJmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTQwLjQzIC0yMDQuMDcpc2NhbGUoLjcxMTQyKSIvPjxwYXRoIGQ9Im0zNDQuNTkgNjU5LjEtMi4xLTE4LjRjLTM3LjA2IDEyLjcxLTY1Ljc4IDMzLjc0LTk0LjY0IDM4LjEyLTExLjQ4IDEuNTMtMjAuMTctMi4zMS0yOC4wNy03LjY0LTUuMzItNC4yNS03Ljg5LS42My02LjgyIDQuOTMgMyAxMS43MyA0LjcyIDExLjQ0IDEyLjEyIDE3LjIgNi45IDQuMjYgMTIuNDcgNC41NiAyMy42MyAzLjggMjguMy0yLjIzIDY0LjQ4LTI3Ljc1IDk1Ljg4LTM4bTU5Ljg0LTY3LjMyLTguNzMgMjYuOTVjMzIuMTctNC4yOSA0OS44Ny02LjA1IDc4LjUyLTE2LjU0IDIyLjI1LTE2LjQ2IDEwLjM4LTIwLjkxLTMuNC0yMi4zNC0zOS4zOSAzLjI5LTI2LjA4IDYuOC02Ni4zOSAxMS45MyIgc3R5bGU9ImZpbGw6IzAwNDkwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6ZXZlbm9kZDtzdHJva2U6bm9uZTtzdHJva2Utd2lkdGg6MXB4O3N0cm9rZS1saW5lY2FwOmJ1dHQ7c3Ryb2tlLWxpbmVqb2luOm1pdGVyO3N0cm9rZS1vcGFjaXR5OjEiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xNDAuNDMgLTIwNC4wNylzY2FsZSguNzExNDIpIi8+PHBhdGggZD0iTTQ0MS4yNSA2MDAuMiA0MjAgNjA2LjE4Yy0uNSA0MS4yNi45NyA0OS4xLTMuMzUgNTkuNzUtMTMuMTIgMjUuMDMtMi40MiAyOS42NC02My44IDc1LjMxLTguNiA2LjIzLS43MiAxOC4zMyA5LjI4IDE2LjQ0IDQyLjQ4LTcuMSA3OS4zNC0zMi41MyA4MS44MS00Mi4wNSA1Ljc5LTI4LjIxLjYtNzAuMjMtMi42OS0xMTUuNDMiIHN0eWxlPSJmaWxsOiMwMDQ5MDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTQwLjQzIC0yMDQuMDcpc2NhbGUoLjcxMTQyKSIvPjxwYXRoIGQ9Im0zNTUuMDUgNjUyLjQtMS4yNCAyNC43Yy01LjAzLTEuNjUgOTkuOTUtNy44NSAxNjMuNTYtMy4yIDguNC0uMzEgMjAuOS4xOCAxOC45Ni03LjI5LTE0LjMtMjEuMTQtMjIuMS0yMy41LTMwLjc1LTI0LjUyLTMgLjI3LTguNiAzLjA1LTEyLjYxIDIuNy0yNS40IDIuMTYtODcuNyA2LjItMTM3LjkyIDcuNk00NjcuNDcgNzA4YzE2LjQ2IDExLjggMjMuMTggMjMuNiAyNy40NCA0Ny42NS40OCAyLjctLjU0IDcuMzYgNy4yOCA4LjcyIDI4LjcxIDUgNTcuNzQtOC43MyA2MC4zLTIyLjEgMS42LTI3LjI4LTUxLjk0LTUwLjktODkuMjgtNDcuNzQtNy43IDEuMjgtOS4xMyAxMS4wMS01Ljc0IDEzLjQ3IiBzdHlsZT0iZmlsbDojMDA0OTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTpub25lO3N0cm9rZS13aWR0aDoxcHg7c3Ryb2tlLWxpbmVjYXA6YnV0dDtzdHJva2UtbGluZWpvaW46bWl0ZXI7c3Ryb2tlLW9wYWNpdHk6MSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTE0MC40MyAtMjA0LjA3KXNjYWxlKC43MTE0MikiLz48L3N2Zz4=", "7z": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMzAwIDQwMCI+PHBhdGggZD0iTTIzMy43MyA4NS40MWMtNjIuMDEgMTYuNjktODYuMjcgMjEuOTEtMTY2LjE1IDQyLjg2LTUuNDMtLjEtMTYuNTQtLjkzLTIxLjY4LTkuNTEtNC43NS01LjkyLTkuNy42OC05LjQzIDYuNzQuMzYgOC4zNC42IDE1LjMgNC40OCAxOS4yIDIxLjY2IDE5Ljk1IDI5LjA4IDQxLjMzIDMyLjIyIDY1Ljc0LS4zMyA1LjIxLTQuNjIgMTAgMy4yIDkuNjUgNy44Ni0uNTggODQuMjYtNi42MyAxNDAuNC0xLjcgNC42NS40OSA1LjQ3LTMuNjcgNS4xNi01LjM4LTIuNjQtMTQuNjIgMjQuMzQtNjEuMzYgMzMuMzctODAuNDggMS44Ny0zLjk0IDExLjgyLTQuNDMgMTMuOTQtNC45NC0uMTQuMDQgMi44Ni0xLjcyIDEuMS0zLjkxLTEwLjczLTEzLjI5LTMyLjg3LTM5LjQ0LTM2LjYtMzguMjdtLTIxLjI3IDM0LjljOS4wOC4wOCAxMy40MiAyLjQ0IDkuODMgOC4zNi0xMS4xMiAyMi4zLTI0LjI1IDY1LjkzLTI4LjIyIDY1LjI2LTYxLjMtLjQyLTg3LjkyIDQuMDYtOTQuMDEgMi4wNS0yLjItLjgyLTUuNDItMjQuOS0xOS4zNC00Mi4xOC0yLjE5LTIuNzItMS4yOC00LjcgMi4yNi01LjU2IDIwLjYzLTQuNjIgOTkuOC0yOC4xNSAxMjkuNDgtMjcuOTIiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS4xMyAtMikiLz48cGF0aCBkPSJNMzY3LjkxIDM5NS4xYy4zOCA0LjE3LS4xOCAxMi40MSA2LjMgMTQuOCA1LjYuNTggMTkuNzQgMTEuNDQgMTYuOTUgMjguNTYuMDkgMTg3LjkzIDMuMzIgMjAwLjE3LjMgMzQ1LjQ2LTUuNjIgNTIuNTggNi43NCA4MC40NyAxMC44MyA4Ni45NiAyLjk0IDYuNiA2LjEzIDUuNTIgNy42IDEuNDQgMTIuOTgtMzUuODIgMTguNjctMTIuNTUgMTQuNy0xMDIuOS0uNTctMTUwLjE0LTIuODgtMzE1LjY1IDE5LjA3LTMyNy44MSA4LjY3LTYuOTYgMjAuMDYtMjguNjkgMTcuMzUtMzMuNzMgMy4xLTQuOTctNTAuNjItNTQuMDQtNTUuMTItNDkuNS03LjM3IDguMDUtMzYuNjUgMjEuOTctMzcuOTggMzYuNzIiIHN0eWxlPSJmaWxsOiNiOTNjM2M7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOmV2ZW5vZGQ7c3Ryb2tlOm5vbmU7c3Ryb2tlLXdpZHRoOjFweDtzdHJva2UtbGluZWNhcDpidXR0O3N0cm9rZS1saW5lam9pbjptaXRlcjtzdHJva2Utb3BhY2l0eToxIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTY4LjcgLTI3MS4yKXNjYWxlKC43NjQxKSIvPjwvc3ZnPg==" };
    }
  });

  // src/shout.js
  var require_shout = __commonJS({
    "src/shout.js"(exports, module) {
      module.exports = "data:font/woff2;base64,d09GMgABAAAAAA+EABAAAAAAHVAAAA8rAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGyAcIAZgAGwITAmcDBEICpIUj2IBNgIkAygLFgAEIAWEMgcgDIEyG/MaIxHCxgEAJR4C8BcHtjHpsaCsU6ODFI66ohqzaCdVtJt7k1IqLpfOfrulafxt/DNCkll4nv437dyZeYJXhYpZQkxJnGgbJdTcv9bN/rsM4LbarD+HFWDRIzaH0PYEs4r/houOiVF1gXxFmbSWk2z2EaHIEp26OlMhH55PW8pFlbACX/nhG22ADBvSURCkoORbX1G7qNVVT2u21JbrIPsCtNJq/eApqgCNrgqT7/+jPmnK+P+/Ztp3//wlVGUUHo9vha4xs38y2/yZKSRZyCRLkyVKUgIQClXPHg80C6xKYMmYOlSVutZX2Artq26I6KqdF77ZpglMD9H9q0XYfREE8NIPD8DM7OhkwMUAJJMsTopmaKNL5DgWqIMqBhRsP4k0MllmA9l6IkwoPy0mDogQfitdL0/uB7NfwnRgqvKpj0JhjA8EIJ/fDWMkx4TYZLtggzGKQfdXjC0Yv2Pi9ozDpn4nXbpzho//jiV/Kbwz52p2Wkh20I+SycJHCAu5buAZ43vZOtRa+SA5WX2VvJF7Q5HaCiAvHfWGrPC/77J7GBsmqIyFZNBoUWMESwsIu7w2vc1msEnlNc2lvL7Ano8tsk+KZrplrAWvgDrqEUSVvINApswdDLVqHQrS7aqVUwt+iJ+Skq+8MvS1OEyY33YEh8Ec5g652el5aIjJk/25YGEOe1dcPLsgMNX3/rA8TF7BTdiOfSgMMSWJUZkgg6k6CulET2ukE04PSPrVV8Isx7MxpjpYlMcvv4MgypQP5cFsy8b9TPaaJq9RaurkjgqsH1E5rGN0qOkUJXMpRk7JJhNqZM4btj02olEwxUgfAHYcnIG7AM5raTGvuVgqPnWejzwyoxrmSEthjF2OUI5RC4rvkRDVR4eGjAXx3AlmfgqYzWMxb6yNUHGYIFeNckM197wQCJUto4LYCsJlOeiuJTw9pWT+/xdz7Yw6kj6H9MnkLzFotFHY3AczDDa6ON05zMDKQY8hU5PlqazmVYD5DPfmUB8qmLsOK+SLO8LF2ZFIoQAPbUokC6RR1pcNvXVOVGN/2zoP2Y92JssR0/CUFRDxJOOSb6QD3I9No7SS2WQDWhDlLGvE5kKcUfgoKIHjFuQSSkXtOmfEuCa4W6M23rYONyoP1fxyHYcHK04EN99E4pWrwXzEcwR38DgOLzINGFc5Eikq+QYvk5RPjVUSqasPb7+FKoNRvIrzR3dQ8ld9Dm+/tj5jl+JfMoCKpeF3ry8aGGo83hwBYffVXcDTGVSpoPxTqBDGI+6LIawdT9eqNH/fMjTEeac2REfcnOJpeZVjGOxEzDhohfh1BBEc9RRC/86CWKgM1d8CPvMyxmUep8HFSzqMrC2K7cKJBe89ChQYM9TUwETmb7B5JTpCqIgDRzhmRBHGFGWKYkwozjQlmImSzEwpZqE0s5bVoTboFFN5+y2oNNDnFXOno0GQFOK/qzaTSvyvzTJYIJR1rYKa/VakR+mILBQ5KPJQFKAoQlGCogxFBYoqFDVoZQvSOi21YxORIkOFzKFZI1Ro+e030wHtTLvr6EJkKhaNaF7Tm/uJUxkGAep5mkh1jdVe1xXdbtUhjsPdqKnVh+jE6SoHkEfSlw6xkJ6n5mtD+XtO4FwE1R4W+xye6VodhKhvm4wgrUx1CAL6V+QYoznTOibkDsSZZIApKovTNWlkCuyKqXtdjKm9nzpL2DI2Qub7SQjx5G3HDKAibB7xoZG6V4cosXOwXVom0pYJdQ3zgDR1i2AyHyIkfN5XJr+5Dbuiq2p2Ja1uRO9VsFFKPlRQJ8nPyUu2KQmUn0wdCFOnaOaO4gizyY10tztmODurKAZPOslrRrFxAjs2crpuksLQVGpVpthBez6PSRhCkiDMpYr0u+kR/GqiY4HHSiKCTkFt18pJywA2Gu+kCcYy78SVppAH7T7BQ2ikVWvgE+WCNoeNyZGzXr+/eAx5XI/XLWaY229Zz5oF9OGhiUyZd/lmbthApUFSPd3DDJ/MlxikjU3thJUBY/Xthl/Mp/Pvwp9wqMfeg1lmGn0A81wyW/jZDZYJeQwmNnRUdAyg8lErod+UcZhXXzjpziqtNLrGI/YM1TbiXnbK3fqPmHqy0Evcy+5vdc1Ynym0UVY6L8PeABl5gai70Gp5DV2DAZdWvPT9Pa5y74la8qi7Lld116gIgI+xOTdgGtJtb6jGKo1MSr5BzH8Hp/Zxm8bcoyeB7IkSJlSaKqCMiVFOhxxWIVKqTBVQxSS2Gh0EMgZiilBNmoBaRaguFwT1ilBDmoBGRYz5fJHFFiCLNSGLNSPLaMmRy1pFTm2pAtqZmHHZkMk6tD1KpAlYqIi5KBUpFitCS9IELFWkdRk6wFwjmsuP+IjIzVcgzVgJvJYhvXoVOiB0tDpBlDUJQmuLmRcz1vF5WM/nWRt2kU4bIYjwTUjjm5FOW4pJiRNbeQq28RRs5ynYwVOwk6dgF0/B7qRU7OGp2MtTsY+nYj9PxQGeioM8tfIQqvO93UYRdl+dUdnIMSbdlZ6RoUQIt+0ePTS+/YHdiScAIskkbhapXpK7Ud8FQKUt2qyl0uT42FZIlwrL1aj2B8K5VlP4NmSr4Bil2R5gLtkifqj6GUk77njiFgjudfwEMP2PIc1T0Bg+PTVd0zUGA6h+fZHjpFkA1Ysk1px5YPscVH+bknJmHKI9Rw8VaB6XR/dAJ8jYAdW7JEsQep5+x+PiIAc07oJqUpH2FKg+CVloZkD1LMlSu/4A2H5+bNrHge2XOV1IaGaTtNtyq+hcdzxzY9CTux9DbcJFCjWGpwwrb4EuN6O0SAzy6oK9kMojpUM5ceKGqRaEyjQzMDirhug0KkvP08PFsApPz3xgqkzE6ZE4dNoxTzMRMKIFfGoB1YHHUwxpJ07kK1ZwPL01rJWxp6BqyabzzgSovoeUjgPbVbZOpJjaf+Vh1szrgbPPEOSE+LveOQOS1OcmofiA0HEHHNDuCc9cvs8a2njocvEifJ/g3tf7TBgEzrLbc3639UX3HrlCL+k6nNcas82lDDRNyrYBuv3PnweX9/boV/TgtfM69Rx8k3xeT6BP57IRA/XS64Jzg655FwcDRg24nScIfdDZFKSZ8bho0OlyNI6hOcA/1sc9OqEKptU97DBzrfHkGErmX4XFfKQIbnI6185lhwTLwxtRZUFsgEf8Fcs69gyKfldf6z5E0YfCgzZGHgePqTbWifFahk+IROwToopCA9OK8FB6ZxHQMIbtj/Ci2ebDUlhR+06uKblWCXbysh5AG8Fu9rit9q6Rcg8PJu/SWKPoePT7giGv+VvdYNfbo/ju9noufUwPZn8Ou/F4VPhPu/ni61eppX5CFJH4FYROjkrDPLn8q8NVCPLC8BC5LNXFT8ys3VjE8QwaDDd7/Og85Q+eDb4/LF8gyGPr/RW4z6F5vy1f8zhW995P1Cubaxq7VeHAJzcPG17B7oXrGSzLUa1JkUkpxyojo5OKKHTOlxwZH5FzutjNGNrM+X3W8euh4vTM9m1bmt2btkZddUtiykVUKQNQTIj1zM/VNzYJYgUHJ/26SKSGyl9siXjWnUJq83hafVOgtftqqWPD4BX62cGvDmVoB1/4S8oW9T3X7LrNzonepn1dfot9ikahSBxKBJpcpzXw0pTpMQgxZdmz7uBtMaTSQOnaV1+eGYF1CUXd2PG+H+kQ/mPy+PhukbALM9XD8sCZeWjYK8M3v+BK3qFIUiWMv+KrcNeRzg5h/2T8WfDXpM1w//h3kTsf+sliftlTyupQ8VxKNMcx8QmqnSTUjpU78hCBwI9vj2L/V8dr/9jQpq9prfIX5Zj2k4UJRQcnCsgRDeWlrR2j3fGD1kiVS/dOP+X2LWPTTb+uupgeV2N810dC0cpDTe/N9uEYnOxBTXLG7MO7Ka/M9w0KkEiVQT6KIFwq+b8GIJJLIRtpSwoRW/agjNqL7YilbSsBaBedwDXGrcZ1zXyPGNdEw9RAP7nEy5PHpQbTVDCby4DsPgieywQtWwpxsC3HjmO5YjyWSeDxilYeHfeJ8osElCQIQKCaQID5QSFAVIhVJsRGhoWoAnwVUgHKZdM8XCn2tjZWXpcGqQ/ZPRAcB7DYgyjZi4XRlomjsR1tx3GUcqpxHDXfFeWoaCg4z0cmxhAOi+ZuFQmlshnmdi8EjzQTx5VCXHHEXYlCXCUJHO1RGIeELcayTLUtxljzsYwVFWZMFaBcmEF1JTs5WPtdh1EyCrJ7IFFEsCSG40aCCMsRLCNWBwbtGB3HCYrtdew4Xjyu1xPHxed3fXH8gYC/Gr8/MJ+APxDtiwcaCcKeWN58De7OgbMzUhJjo8KCcX+FDENgMUckkUjpthxrux+CB4b5+QpNHCOFGByyJbcrEUur7YUEjm3jB1tt7nY0Lzw+JjwlIjk0hOUgl8B/6usLBNS0Z5za7MFRohzZjshuS7RSuiZcUqsm21Vq6NJQcCLGZlLdXciO9lZ5oTz464YDIphR8LvLhzvp96EJ6FYEVMlGKnobFfdlYJxtDxiD5Vq1UXql3BVOAQBEIwnY6mHFsERNBm7Zm/xFkZkUJp9p6vRCABAQWBe6aVKe9dxfLdb6F4CvHm4GAL459edLyakkyyzQfwI2CgABs///b8CcZCTfePYeCIu9vfIcFTrOnIWeiKza82MOZQjkHqII4OV9AsQwKKq4wBEQf9CPQgCHWjRiPMA9sL9Q6AOxUBHktYWaubyx0DBaui20WC0pT2czXO4jg2UsZwMrSRCng9WEEeHVpCiTySjabCVNjJw2FodDaaKU8Tp7GQsrZssxO4g1sd3Bsppc1U1ujKrL5Yg9G8E7XEaCSuXWNzOeIpdLKjJS/auKiDKOZGooIYts0sggiwm89er8o6RZOo6ltFGmVrFm/yZWMgkMr+VWXy7nnBOnHvoc4+oT5XOucC2rEKGxnWAZ5+wwZ5OGQLidJmzkMpcJnrk6NVuppeKEZGk5nkgptgsZpQ6X0R6q42UsZhV1TATDu0tRuxQ5egQ0i40mLzOZ7gse4ZWy2IDI0RpCfgx0tnwAJ/1++ipG7+34YNgk5FHeevpQo15mHXnSH3cjBhQ+J990ImwfcBwNmfcOBfeXphORV2M1tbKRoTGXUhBFalwHRtS9TLjbERPZ35J8UizchwcbdTFTwdFjktxzj8mRe41+8fdbrTaZmQAA";
    }
  });

  // src/ui.js
  var core = require_core();
  var { blank, solve, sortTiles, norm, isMenzen, T, YAKU_DESC, josa } = core;
  var { randomQuestion } = require_random();
  var picture = require_picture();
  var TILES = require_tiles();
  var shoutFont = window.FontFace && new FontFace("Shout", `url(${require_shout()})`);
  if (shoutFont) {
    document.fonts.add(shoutFont);
    shoutFont.load().catch(() => {
    });
  }
  document.head.append(Object.assign(document.createElement("style"), { textContent: Object.keys(TILES).map((k) => `.k-${k}{background-image:url("${TILES[k]}"),url("${TILES[k === "back" ? "back" : "front"]}")}`).join("") }));
  var tileName = (t) => (t[0] === "0" ? "적5" : t[0]) + ({ m: "만", p: "통", s: "삭" }[t[1]] || "") || t;
  var label = (t) => t[1] === "z" ? ["동", "남", "서", "북", "백", "발", "중"][+t[0] - 1] : tileName(t);
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k === "on") el.onclick = v;
      else if (v !== false && v !== void 0) el[k] = v;
    }
    el.append(...kids.flat(Infinity).filter((x) => x !== null && x !== false && x !== void 0));
    return el;
  }
  var tile = (t, on, disabled) => h("button", { type: "button", className: "t k-" + (t || "back"), title: t ? label(t) : "뒷면", ariaLabel: t ? label(t) : "뒷면", disabled, on: on && ((e) => {
    e.stopPropagation();
    on();
  }) });
  var row = (name, ...kids) => h("div", { className: "row" }, h("span", { className: "lbl" }, name), ...kids);
  var btn = (text, on, cls, disabled) => h("button", { type: "button", className: cls || "", on, disabled }, text);
  var KAZE = ["동", "남", "서", "북"];
  var store = {
    get(k) {
      try {
        return JSON.parse(localStorage.getItem(k));
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch {
      }
    }
  };
  function clean(q) {
    const tiles = (a, max) => (Array.isArray(a) ? a : []).filter((t) => typeof t === "string" && T.test(t)).slice(0, max);
    const o = blank();
    o.hand = tiles(q.hand, 13);
    o.win = tiles([q.win], 1)[0] || null;
    o.dora = tiles(q.dora, 5);
    o.ura = tiles(q.ura, 5);
    o.melds = (Array.isArray(q.melds) ? q.melds : []).slice(0, 4).map((m) => ({ type: String(m.type), tiles: tiles(m.tiles, 4), from: [0, 1, 2].includes(m.from) ? m.from : Math.floor(Math.random() * 3) })).filter(core.meldOk);
    for (const k of ["tsumo", "ippatsu", "haitei", "kan", "first"]) o[k] = !!q[k];
    o.bakaze = [1, 2, 3, 4].includes(q.bakaze) ? q.bakaze : 1;
    o.jikaze = [1, 2, 3, 4].includes(q.jikaze) ? q.jikaze : 2;
    o.riichi = [0, 1, 2].includes(q.riichi) ? q.riichi : 0;
    o.honba = Number.isInteger(q.honba) && q.honba >= 0 && q.honba <= 20 ? q.honba : 0;
    o.memo = String(q.memo || "").slice(0, 500);
    return o;
  }
  var saved = store.get("mjq2") || {};
  var S = { tab: "solve", q: null, draft: blank(), target: "hand", manual: false, extra: false, mode: "easy", play: null, table: false, tbl: { oya: false, tsumo: false, hide: false, seen: {} } };
  try {
    const m = localStorage.getItem("mjq-mode");
    if (m === "pro" || m === "god") S.mode = m;
  } catch {
  }
  var freshPlay = () => ({ sel: [], dora: {}, han: null, fu: null, pts: [], checked: false, ban: [], notes: [], step: 1, steps: {}, fuBad: [], fuLine: "", peekYaku: false, peekFu: false });
  var use = (q) => {
    S.q = q;
    S.play = freshPlay();
  };
  var stored = saved.q && clean(saved.q);
  use(stored && !solve(stored).error ? stored : randomQuestion());
  // 화료계산(/calc/)은 같은 입력칸과 해설을 쓰고, 문제 대신 내가 넣은 패만 저장한다
  var CALC = document.body.dataset.page === "calc";
  if (CALC) S.draft = clean(store.get("mjq-calc") || {});
  var persist = () => CALC ? store.set("mjq-calc", S.draft) : store.set("mjq2", { q: S.q });
  var shoutsOf = (q) => [q.tsumo ? "쯔모!" : "론!"];
  var flagsOf = (q) => [`${q.honba}본장 (연장)`, q.riichi === 1 && "리치", q.riichi === 2 && "더블리치", q.ippatsu && "일발", q.haitei && (q.tsumo ? "해저" : "하저"), q.kan && (q.tsumo ? "영상" : "창깡"), q.first && "첫 순 쯔모"].filter(Boolean);
  var HANJA = ["東", "南", "西", "北"];
  var windOf = (n) => `${KAZE[n - 1]}(${HANJA[n - 1]})`;
  var seatOf = (q) => [`${windOf(q.bakaze)}장`, `${windOf(q.jikaze)}가`];
  var sideAt = (m) => m.type === "ankan" ? -1 : m.type === "chi" ? 0 : (m.type === "pon" ? [0, 1, 2] : [0, 1, 3])[m.from || 0];
  var faceOf = (m, i) => m.type === "ankan" && (i === 0 || i === 3) ? null : m.tiles[i];
  function board(q) {
    const flags = flagsOf(q);
    const fix = (a) => h("div", { className: "tiles fix" }, a.map((t) => tile(t)));
    const dora = (name, a) => h("div", null, h("small", null, name), fix(a));
    const el = h(
      "div",
      { className: "felt" },
      h(
        "div",
        { className: "top" },
        seatOf(q).map((s) => h("i", { className: "seat" }, s)),
        flags.map((f) => h("i", { className: f.endsWith("리치") ? "riichi" : f.includes("연장") ? "honba" : "" }, f))
      ),
      h(
        "div",
        { className: "doras" },
        q.dora.length ? dora("도라표시패", q.dora) : h("small", null, "도라 없음"),
        q.riichi && q.ura.length ? dora("뒷도라표시패", q.ura) : null
      ),
      h("div", { className: "shout" }, shoutsOf(q)),
      h("div", { className: "hand" }, fix(sortTiles(q.hand)), h("div", { className: "wintile" }, h("small", null, q.tsumo ? "쯔모패" : "론패"), tile(q.win))),
      q.melds.length ? h("div", { className: "melds" }, q.melds.map((m) => h(
        "div",
        { className: "meld" },
        h("small", null, MELD[m.type]),
        h("div", { className: "called" }, m.tiles.map((_, i) => i === sideAt(m) ? h("span", { className: "side" }, tile(faceOf(m, i))) : tile(faceOf(m, i))))
      ))) : null
    );
    el.style.setProperty("--n", q.hand.length + 1);
    return el;
  }
  var headline = (r) => r.yakuman ? `${r.name}, ${r.ten}점` : `${r.rawHan}판 ${r.fu}부, ${r.ten}점${r.name ? ` (${r.name})` : ""}`;
  var roundNote = (r) => r.fu === 25 ? "" : r.fuSum !== r.fu ? `모두 더하면 ${r.fuSum}부, 10부 단위로 올려 ${r.fu}부` : `모두 더해 ${r.fu}부`;
  function sections(r) {
    const out = [["왜 이 역일까", r.yakuInfo]];
    if (r.fuLines.length) out.push(["왜 이 부수일까", r.fuLines.map(([n, f, w, k]) => [n, `${f}부`, w, k && r.groups.find((g) => k === "win" ? g.win : g.key === k)]).concat(roundNote(r) ? [[roundNote(r), "", ""]] : [])]);
    if (r.honba) out.push(["연장(본장) 점수", [
      ["손패 점수", `${r.base}점`, ""],
      [`${r.honba}본장 (연장)`, `+${r.honbaAdd}점`, r.tsumo ? `1본장마다 세 사람이 100점씩 더 내요. 한 사람당 +${100 * r.honba}점이에요.` : `1본장마다 론당한 사람이 300점을 더 내요.`],
      ["합계", `${r.ten}점`, ""]
    ]]);
    return out;
  }
  var groupTiles = (g, win) => {
    const hit = g.win ? g.tiles.indexOf(win) : -1;
    return h("div", { className: "gt" }, g.tiles.map((t, i) => {
      const el = tile(g.called === "ankan" && (i === 0 || i === 3) ? null : t);
      if (i === hit) el.classList.add("hit");
      return el;
    }));
  };
  function groupMap(r, q) {
    const all = sortTiles([...q.hand, q.win]), names = r.yakuInfo.map((y) => y[0]).filter((n2) => !/도라/.test(n2) && !SITUATION.includes(n2));
    let gs = r.groups, whole = r.whole || [];
    if (!gs.length) {
      const seven = names.includes("치또이쯔");
      gs = seven ? Array.from({ length: 7 }, (_, i) => ({ tiles: all.slice(i * 2, i * 2 + 2), yaku: ["치또이쯔"], quiet: true })) : [{ tiles: all, yaku: names, quiet: true }];
      whole = names;
    }
    let winLeft = true;
    const el = h("div", { className: "gmap" }, gs.map((g) => h(
      "div",
      { className: "gg" },
      h("div", { className: `gb ${g.yaku.length ? "y" : g.fu ? "f" : ""}` }, g.tiles.map((t) => {
        const x = tile(t);
        if (winLeft && (g.wait || g.win || g.quiet) && t === q.win) {
          winLeft = false;
          x.classList.add("hit");
        }
        return x;
      })),
      g.quiet ? null : [h("span", null, g.name), g.wait ? h("span", { className: "w" }, g.wait) : null, g.fu ? h("span", { className: "f" }, `+${g.fu}부`) : null, g.yaku.map((n2) => h("span", { className: "y" }, n2.replace("역패 ", "역패·")))]
    )));
    const n = gs.reduce((a, g) => a + g.tiles.length, 0);
    el.style.setProperty("--n", n);
    el.style.setProperty("--g", gs.length);
    if (n > 15) el.classList.add("many");
    return h(
      "div",
      { className: "gcard" },
      h("h3", null, "어느 패가 역·부수일까", h("span", { className: "keys" }, h("i", { className: "y" }, "역"), h("i", { className: "f" }, "부수"), h("i", { className: "w" }, "화료패"))),
      el,
      whole.length ? h("p", { className: "whole" }, `손패 전체로 되는 역: ${whole.join(", ")}`) : null
    );
  }
  var block = (name, lines, win) => h("div", null, h("h3", null, name), lines.map(([l, v, w, g]) => h("div", { className: "item" }, h("div", { className: "line" }, h("span", null, l), g ? groupTiles(g, win) : null, h("b", null, v)), w ? h("p", { className: "why" }, w) : null)));
  function answerBox(r, q) {
    return [
      groupMap(r, q),
      h("div", { className: "res" }, headline(r)),
      h("div", { className: "sub" }, r.pay),
      sections(r).map(([name, lines]) => block(name, lines, q.win)),
      h("details", null, h("summary", null, "점수 계산식 보기"), h("div", null, r.scoreLines.map((l) => h("div", { className: "line" }, l))))
    ];
  }
  var loadImg = (src) => new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });
  var FAMILY = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  async function makeImage(q, r, withAnswer) {
    try {
      await document.fonts.load(`800 40px "Pretendard Variable"`, JSON.stringify([sections(r), q.memo, "김마작 화료는 했는데 점수를 모름 무슨 역일까 몇 판 부 점 장 가 친 쯔모 론 패 도라 표시 뒷 본 해설"]));
    } catch {
    }
    const cache = {};
    for (const k of ["front", "back", ...[...q.hand, q.win, ...q.dora, ...q.ura, ...q.melds.flatMap((m) => m.tiles)]]) cache[k] ||= await loadImg(TILES[k]);
    const W = 1080, P = 64;
    const cv = document.createElement("canvas"), g = cv.getContext("2d");
    cv.width = W;
    cv.height = 4800;
    const font = (size, weight = 700) => {
      g.font = `${weight} ${size}px ${FAMILY}`;
    };
    const text = (s, x, y2, color, align = "left") => {
      g.fillStyle = color;
      g.textAlign = align;
      g.fillText(s, x, y2);
    };
    const wrap = (s, max) => {
      const out2 = [];
      let line = "";
      for (const word2 of String(s).split(" ")) {
        const next = line ? `${line} ${word2}` : word2;
        if (g.measureText(next).width <= max) {
          line = next;
          continue;
        }
        if (line) out2.push(line);
        line = "";
        for (const c of word2) {
          if (line && g.measureText(line + c).width > max) {
            out2.push(line);
            line = "";
          }
          line += c;
        }
      }
      return out2.concat(line);
    };
    const rect = (x, y2, w, hh, rad, fill, stroke, lw = 2) => {
      g.beginPath();
      g.roundRect ? g.roundRect(x, y2, w, hh, rad) : g.rect(x, y2, w, hh);
      if (fill) {
        g.fillStyle = fill;
        g.fill();
      }
      if (stroke) {
        g.strokeStyle = stroke;
        g.lineWidth = lw;
        g.stroke();
      }
    };
    const AIR = 5;
    const draw = (t, x, y2, w) => {
      y2 += AIR * 4 / 3;
      x += AIR / 2;
      w -= AIR;
      const hh = w * 4 / 3;
      rect(x + 1, y2 + 7, w - 2, hh, w * 0.12, "#d9b25a");
      if (t) {
        g.drawImage(cache.front, x, y2, w, hh);
        g.drawImage(cache[t], x + w * 0.08, y2 + hh * 0.08, w * 0.84, hh * 0.84);
      } else g.drawImage(cache.back, x, y2, w, hh);
    };
    const drawSide = (t, x, y2, w) => {
      y2 += AIR;
      x += AIR * 2 / 3;
      w -= AIR;
      const hh = w * 4 / 3;
      rect(x + 1, y2 + 7, hh - 2, w, w * 0.12, "#d9b25a");
      g.save();
      g.translate(x, y2 + w);
      g.rotate(-Math.PI / 2);
      g.drawImage(cache.front, 0, 0, w, hh);
      g.drawImage(cache[t], w * 0.08, hh * 0.08, w * 0.84, hh * 0.84);
      g.restore();
    };
    {
      const bg = g.createRadialGradient(0, 0, 0, 0, 0, 1300);
      bg.addColorStop(0, "#46a67a");
      bg.addColorStop(0.55, "#2b8159");
      bg.addColorStop(1, "#24734e");
      g.fillStyle = "#24734e";
      g.fillRect(0, 0, W, 4800);
      g.save();
      g.translate(W / 2, 470);
      g.scale(1, 1.32);
      g.fillStyle = bg;
      g.fillRect(-W, -500, W * 2, 2e3);
      g.restore();
    }
    try {
      await document.fonts.load("46px Brush", "김마작x아보카도");
    } catch {
    }
    g.font = `33px Brush, ${FAMILY}`;
    text("🀄 김마작x아보카도 🥑", W / 2, 60, "#fff", "center");
    try {
      await document.fonts.load("60px Title", "화료는 했는데 점수를 모름🥵");
    } catch {
    }
    g.font = `64px Title, ${FAMILY}`;
    g.save();
    g.textAlign = "center";
    g.lineJoin = "round";
    g.strokeStyle = "#237a50";
    g.lineWidth = 12;
    g.strokeText("화료는 했는데 점수를 모름🥵", W / 2, 150);
    g.restore();
    text("화료는 했는데 점수를 모름🥵", W / 2, 150, "#fff", "center");
    const top = 190, X = 52, R = W - X, GAP = 26;
    try {
      await shoutFont.load();
    } catch {
    }
    const ops = [], boxes = [];
    const put = (name, x, y2, w, hh, fn) => {
      boxes.push({ name, x, y: y2, w, h: hh });
      ops.push(fn);
    };
    const putTile = (name, t, x, y2, w) => put(name, x, y2, w, w * 4 / 3 + 7, () => draw(t, x, y2, w));
    const putText = (name, s, size, x, y2, align = "left") => {
      font(size);
      const w = g.measureText(s).width;
      put(name, align === "right" ? x - w : x, y2, w, size, () => {
        font(size);
        text(s, x, y2 + size * 0.86, "#f3e3b5", align);
      });
    };
    let y = top + GAP;
    const BH = 56;
    let bx = X;
    for (const [s, fill, color] of [...seatOf(q).map((s2) => [s2, "#fff", "#164a34"]), ...flagsOf(q).map((f) => f.endsWith("리치") ? [f, "#d62d1e", "#fff"] : f.includes("연장") ? [f, "#ffd23f", "#3a2500"] : [f, "#fdf6e3", "#8c2318"])]) {
      font(31, 800);
      const w = g.measureText(s).width + 40;
      if (bx + w > R) {
        bx = X;
        y += BH + 12;
      }
      const x = bx, yy = y;
      put("badge", x, yy, w, BH, () => {
        rect(x, yy, w, BH, BH / 2, fill);
        font(31, 800);
        text(s, x + 20, yy + 39, color);
      });
      bx += w + 12;
    }
    y += BH + GAP;
    const TW = 68, TH = TW * 4 / 3 + 7;
    const doras = [["도라표시패", q.dora], ["뒷도라표시패", q.riichi ? q.ura : []]].filter((d) => d[1].length);
    if (!doras.length) {
      putText("doraLabel", "도라 없음", 27, X, y);
      y += 27 + GAP;
    } else {
      let dx = X;
      for (const [name, a] of doras) {
        putText("doraLabel", name, 27, dx, y);
        const w = Math.max(g.measureText(name).width, a.length * TW);
        a.forEach((t, i) => putTile("dora", t, dx + i * TW, y + 38, TW));
        dx += w + 36;
      }
      y += 38 + TH + GAP;
    }
    const word = shoutsOf(q)[0], SH = 112;
    g.font = `100px Shout, ${FAMILY}`;
    const sw = g.measureText(word).width, sy = y;
    put("shout", (W - sw) / 2 - 10, sy, sw + 20, SH, () => {
      g.save();
      g.translate(W / 2, sy + SH / 2 + 36);
      g.rotate(-4 * Math.PI / 180);
      g.font = `100px Shout, ${FAMILY}`;
      g.textAlign = "center";
      g.lineJoin = "round";
      g.lineWidth = 18;
      g.strokeStyle = "#fff";
      g.strokeText(word, 0, 0);
      g.fillStyle = "#ff5a0a";
      g.fillText(word, 0, 0);
      g.restore();
    });
    y += SH + 48;
    const hand = sortTiles(q.hand), WG = 22;
    const tw = Math.min(84, Math.floor((R - X - WG) / (hand.length + 1)));
    const hx = (W - (hand.length + 1) * tw - WG) / 2, wx = hx + hand.length * tw + WG;
    hand.forEach((t, i) => putTile("hand", t, hx + i * tw, y, tw));
    putText("winLabel", q.tsumo ? "쯔모패" : "론패", 27, wx + tw, y - 36, "right");
    putTile("win", q.win, wx, y, tw);
    y += tw * 4 / 3 + 7 + GAP;
    if (q.melds.length) {
      const units = (m) => m.tiles.length + (sideAt(m) < 0 ? 0 : 1 / 3), MG = 24;
      const n = q.melds.reduce((a, m) => a + units(m), 0), mw = Math.min(TW, Math.floor((R - X - MG * (q.melds.length - 1)) / n)), mh = mw * 4 / 3;
      let x = R - n * mw - MG * (q.melds.length - 1);
      for (const m of q.melds) {
        putText("meldLabel", MELD[m.type], 27, x, y);
        m.tiles.forEach((_, i) => {
          const t = faceOf(m, i), px = x, py = y + 38;
          if (i === sideAt(m)) {
            put("meld", px, py + mh - mw, mh, mw + 7, () => drawSide(t, px, py + mh - mw, mw));
            x += mh;
          } else {
            putTile("meld", t, px, py, mw);
            x += mw;
          }
        });
        x += MG;
      }
      y += 38 + mh + 7 + GAP;
    }
    rect(28, top, W - 56, y - top, 36, "#1a5c40", "#e9cf92", 5);
    ops.forEach((f) => f());
    window.lastLayout = { boxes, card: { x: 28, y: top, w: W - 56, h: y - top } };
    y += 24;
    if (withAnswer && r.groups.length) {
      const count = r.groups.reduce((a, g2) => a + g2.tiles.length, 0), gap = 18;
      const w = Math.min(56, Math.floor((W - 2 * P - gap * (r.groups.length - 1)) / count));
      const labels = r.groups.map((g2) => [
        [g2.name, "#2b2116"],
        g2.wait && [g2.wait, "#5c5142"],
        g2.fu && [`+${g2.fu}부`, "#a32d2d"],
        ...g2.yaku.map((n) => [n.replace("역패 ", "역패·"), "#0f6e45"])
      ].filter(Boolean));
      const rowsMax = Math.max(...labels.map((l) => l.length));
      font(30, 800);
      const whole = r.whole.length ? wrap(`손패 전체로 되는 역: ${r.whole.join(", ")}`, W - 2 * P) : [];
      const hgt = 150 + w * 4 / 3 + rowsMax * 32 + (whole.length ? 16 + whole.length * 42 : 0);
      rect(28, y, W - 56, hgt, 36, "#fdf8ec");
      font(34, 800);
      text("어느 패가 역·부수일까", P, y + 62, "#8c2318");
      let kx = W - P;
      font(22, 800);
      for (const [label2, color] of [["화료패", "#b96400"], ["부수", "#a32d2d"], ["역", "#0f6e45"]]) {
        text(label2, kx, y + 58, color, "right");
        kx -= g.measureText(label2).width + 8;
        rect(kx - 18, y + 40, 18, 20, 4, null, label2 === "화료패" ? "#e8860c" : color, 4);
        kx -= 36;
      }
      let gx = (W - count * w - gap * (r.groups.length - 1)) / 2;
      let winLeft = true;
      r.groups.forEach((g2, i) => {
        const gw = g2.tiles.length * w;
        const color = g2.yaku.length ? "#0f6e45" : g2.fu ? "#a32d2d" : "#d9bd76";
        rect(gx - 7, y + 88, gw + 14, w * 4 / 3 + 22, 12, g2.yaku.length ? "#e2f1e8" : g2.fu ? "#f9e5e2" : null, color, g2.yaku.length || g2.fu ? 4 : 2);
        g2.tiles.forEach((t, j) => {
          draw(t, gx + j * w, y + 96, w);
          if (winLeft && g2.wait && t === q.win) {
            winLeft = false;
            rect(gx + j * w + 2, y + 98, w - 4, w * 4 / 3 - 4, 7, null, "#e8860c", 5);
          }
        });
        labels[i].forEach(([s, c], k) => {
          font(labels.length > 5 ? 22 : 25, 800);
          text(s, gx + gw / 2, y + 96 + w * 4 / 3 + 48 + k * 32, c, "center");
        });
        gx += gw + gap;
      });
      font(30, 800);
      whole.forEach((s, i) => text(s, P, y + 96 + w * 4 / 3 + 48 + rowsMax * 32 + 26 + i * 42, "#0f6e45"));
      y += hgt + 24;
    }
    if (!withAnswer) {
      font(52, 800);
      text("몇 판 몇 부, 몇 점일까요?", W / 2, y + 76, "#fdf6e3", "center");
      y += 110;
    } else {
      const rows = [];
      for (const [name, lines] of sections(r)) {
        rows.push({ head: name });
        for (const [l, v, why, set] of lines) {
          font(30, 800);
          wrap(l, W - 2 * P - (v ? 130 : 0)).forEach((s, i) => rows.push({ s, v: i ? "" : v, set: i ? null : set }));
          if (why) {
            font(28, 500);
            wrap(why, W - 2 * P).forEach((s) => rows.push({ s, why: true }));
          }
        }
      }
      if (q.memo) {
        rows.push({ head: "출제자 해설" });
        font(30);
        q.memo.split("\n").forEach((p) => wrap(p, W - 2 * P).forEach((s) => rows.push({ s })));
      }
      const RT = 54, rowH = (l) => l.head ? 80 : l.set ? 84 : 48;
      const hgt = 200 + rows.reduce((a, l) => a + rowH(l), 0);
      rect(28, y, W - 56, hgt, 36, "#fdf8ec");
      font(56, 800);
      text(headline(r), P, y + 90, "#164a34");
      font(34);
      text(r.pay, P, y + 146, "#2b2116");
      let ly = y + 164;
      for (const l of rows) {
        if (l.head) {
          ly += 80;
          font(34, 800);
          text(l.head, P, ly - 16, "#8c2318");
          g.fillStyle = "#d9bd76";
          g.fillRect(P, ly - 2, W - 2 * P, 3);
        } else if (l.set) {
          const top2 = ly + 6;
          ly += 84;
          font(30, 800);
          text(l.s, P, top2 + 50, "#2b2116");
          text(l.v, W - P, top2 + 50, "#2b2116", "right");
          const tx = P + g.measureText(l.s).width + 26, hit = l.set.win ? l.set.tiles.indexOf(q.win) : -1;
          l.set.tiles.forEach((t, i) => {
            draw(l.set.called === "ankan" && (i === 0 || i === 3) ? null : t, tx + i * RT, top2, RT);
            if (i === hit) rect(tx + i * RT + 1, top2 + 5, RT - 2, (RT - 5) * 4 / 3 + 5, 8, null, "#e8860c", 5);
          });
        } else {
          ly += 48;
          font(l.why ? 28 : 30, l.why ? 500 : 800);
          text(l.s, P, ly - 8, l.why ? "#5c5142" : "#2b2116");
          if (l.v) {
            font(30, 800);
            text(l.v, W - P, ly - 8, "#2b2116", "right");
          }
        }
      }
      y += hgt;
    }
    const out = document.createElement("canvas");
    out.width = W;
    out.height = y + 28;
    out.getContext("2d").drawImage(cv, 0, 0);
    return out;
  }
  var downloads = null;
  var showImage = (q, withAnswer) => picture({
    make: () => makeImage(q, solve(q), withAnswer),
    downloads: () => downloads,
    filename: `mahjong-${withAnswer ? "answer" : "quiz"}.png`,
    alt: withAnswer ? "해설 그림" : "문제 그림",
    title: "화료는 했는데 점수를 모름"
  });
  var SITUATION = ["리치", "더블리치", "일발", "멘젠쯔모", "해저로월", "하저로어", "영상개화", "창깡", "천화", "지화"];
  var SHAPE = ["탕야오", "핑후", "이페코", "장풍", "자풍", "백", "발", "중", "치또이쯔", "또이또이", "산안커", "삼색동순", "삼색동각", "일기통관", "찬타", "산깡쯔", "소삼원", "혼노두", "혼일색", "준찬타", "량페코", "청일색"];
  var YAKUMAN = ["국사무쌍", "스안커", "대삼원", "소사희", "대사희", "자일색", "녹일색", "청노두", "구련보등", "스깡쯔"];
  var chipOf = (n) => ["도라", "뒷도라", "적도라"].includes(n) ? null : n.startsWith("장풍") ? "장풍" : n.startsWith("자풍") ? "자풍" : n.startsWith("역패 ") ? n.slice(3) : { "국사무쌍 13면": "국사무쌍", "스안커 단기": "스안커", 순정구련보등: "구련보등" }[n] || n;
  var HAN2 = ["더블리치", "치또이쯔", "또이또이", "산안커", "산깡쯔", "삼색동각", "소삼원", "혼노두"];
  var DOWN = { 삼색동순: 2, 일기통관: 2, 찬타: 2, 혼일색: 3, 준찬타: 3, 청일색: 6 };
  var CLOSED_ONLY = ["리치", "더블리치", "일발", "멘젠쯔모", "핑후", "이페코", "치또이쯔", "량페코", "천화", "지화", "국사무쌍", "구련보등", "스안커"];
  function hanOf(n, open) {
    if (open && CLOSED_ONLY.includes(n)) return "울면 불가";
    if (YAKUMAN.includes(n) || n === "천화" || n === "지화") return "역만";
    if (DOWN[n]) return `${DOWN[n] - (open ? 1 : 0)}판`;
    return `${n === "량페코" ? 3 : HAN2.includes(n) ? 2 : 1}판`;
  }
  var HINT = {
    탕야오: "1, 9, 글자패(자패) 없이 2~8로만 만들어야 해요.",
    핑후: "전부 이어진 3장(슌쯔)이고, 머리는 역패가 아니고, 양쪽을 기다려야 해요.",
    이페코: "똑같은 이어진 3장(슌쯔)이 2묶음 있어야 해요.",
    량페코: "똑같은 이어진 3장(슌쯔) 2묶음이 두 번 있어야 해요.",
    장풍: "이번 장의 바람패(장풍)가 3장 있어야 해요.",
    자풍: "내 자리의 바람패(자풍)가 3장 있어야 해요.",
    백: "백 3장(커쯔)이 있어야 해요.",
    발: "발 3장(커쯔)이 있어야 해요.",
    중: "중 3장(커쯔)이 있어야 해요.",
    치또이쯔: "같은 패 2장(또이쯔)이 7쌍 있어야 해요.",
    또이또이: "머리만 빼고 전부 같은 패 3장(커쯔)이어야 해요.",
    산안커: "안 울고 모은 같은 패 3장(안커)이 3묶음 있어야 해요.",
    산깡쯔: "같은 패 4장(깡)이 3묶음 있어야 해요.",
    삼색동순: "만·통·삭에 같은 숫자로 이어진 3장(슌쯔)이 하나씩 있어야 해요.",
    삼색동각: "만·통·삭에 같은 숫자 3장(커쯔)이 하나씩 있어야 해요.",
    일기통관: "한 종류로 123, 456, 789(슌쯔)가 다 있어야 해요.",
    찬타: "모든 묶음과 머리에 1, 9나 글자패(자패)가 들어가야 해요.",
    준찬타: "모든 묶음과 머리에 1이나 9(노두패)가 들어가야 해요. 글자패는 없어야 해요.",
    소삼원: "백·발·중(삼원패) 중 둘은 3장, 하나는 머리 2장이어야 해요.",
    혼노두: "1, 9와 글자패(요구패)로만 만들어야 해요.",
    혼일색: "숫자패 한 종류와 글자패(자패)로만 만들어야 해요.",
    청일색: "숫자패(수패) 한 종류로만 만들어야 해요.",
    국사무쌍: "1, 9, 글자패(요구패) 13종이 다 있고, 그중 하나만 2장이어야 해요.",
    스안커: "안 울고 모은 같은 패 3장(안커)이 4묶음 있어야 해요.",
    대삼원: "백·발·중(삼원패)이 모두 3장씩 있어야 해요.",
    소사희: "동·남·서·북(풍패) 중 셋은 3장, 하나는 머리 2장이어야 해요.",
    대사희: "동·남·서·북(풍패)이 모두 3장씩 있어야 해요.",
    자일색: "글자패(자패)로만 만들어야 해요.",
    녹일색: "초록색 패(2, 3, 4, 6, 8삭과 발)로만 만들어야 해요.",
    청노두: "1과 9(노두패)로만 만들어야 해요.",
    구련보등: "한 종류로 1112345678999를 모으고, 같은 종류 1장이 더 있어야 해요.",
    스깡쯔: "같은 패 4장(깡)이 4묶음 있어야 해요."
  };
  var hintOf = (n) => `${HINT[n]}${CLOSED_ONLY.includes(n) ? " 안 울었을 때만 되는 역이에요." : DOWN[n] ? " 울면 1판 줄어요." : ""}`;
  function fuHint() {
    const table = (head, rows) => h(
      "table",
      null,
      h("thead", null, h("tr", null, head.map((t) => h("th", null, t)))),
      h("tbody", null, rows.map((r) => h("tr", null, r.map((t, i) => h("td", { className: i ? "n" : "" }, t)))))
    );
    const el = h(
      "details",
      { className: "fuhint", open: !!S.fuOpen },
      h("summary", null, "💡 부수 힌트"),
      h("h4", null, "1. 먼저 확인하기"),
      table(["이럴 때", "부수"], [["5판 이상", "안 세도 돼요"], ["치또이쯔", "25부"], ["핑후 + 쯔모", "20부"], ["핑후 + 론", "30부"]]),
      h("h4", null, "2. 커쯔(같은 패 3장)와 깡이 없으면"),
      table(["이럴 때", "부수"], [["안 울고 론", "40부"], ["안 울고 쯔모", "30부"], ["울었음 (치)", "30부"]]),
      h("h4", null, "3. 커쯔나 깡이 있으면 20부에서 더하기"),
      table(["이럴 때", "더하기"], [["안 울고 론", "+10"], ["쯔모", "+2"], ["머리가 백·발·중, 장풍, 자풍", "+2"], ["간짱·변짱·단기 대기", "+2"]]),
      table(["커쯔와 깡", "2~8", "1·9·글자"], [["퐁, 론으로 완성한 커쯔", "+2", "+4"], ["내 손패에서 모은 커쯔 (안커)", "+4", "+8"], ["명깡", "+8", "+16"], ["안깡", "+16", "+32"]]),
      h("p", null, "다 더한 뒤 10 단위로 올려요. 32부면 40부예요. 머리가 장풍이면서 자풍이면 +4예요.")
    );
    el.ontoggle = () => {
      S.fuOpen = el.open;
    };
    return el;
  }
  var NARROW = /간짱|변짱|단기/;
  var pairFu = (t, q) => t[1] !== "z" ? 0 : (+t[0] > 4 ? 2 : 0) + (+t[0] === q.bakaze ? 2 : 0) + (+t[0] === q.jikaze ? 2 : 0);
  var edge = (t) => t[1] === "z" || "19".includes(t[0]);
  var tripFu = (g, open, high) => 2 * (open ? 1 : 2) * (high ? 2 : 1) * (g.tiles.length === 4 ? 4 : 1);
  var say = (...t) => h("p", null, t);
  var big = (...t) => h("p", { className: "sum" }, t);
  function fixedFu(q, r) {
    const has = (n) => r.yakuInfo.some((y) => y[0] === n);
    if (has("치또이쯔")) return [25, "치또이쯔는 언제나 25부예요."];
    if (has("핑후")) return q.tsumo ? [20, "핑후로 쯔모하면 언제나 20부예요."] : [30, "핑후로 론하면 언제나 30부예요."];
    return null;
  }
  var goRow = (name, tried, check, peek, off) => tried ? h("div", { className: "go two" }, btn("다시 확인", check, "cta", off), btn("정답 보기", peek)) : h("div", { className: "go" }, btn(name, check, "cta", off));
  function fuStep(q, r, p) {
    const closed = isMenzen(q), start = q.tsumo ? 22 : closed ? 30 : 20;
    const intro = big(q.tsumo ? "쯔모라서 " : closed ? "안 울고 론이라서 " : "울고 론이라서 ", h("b", null, `${start}부에서 시작!`), h("small", null, q.tsumo ? "기본 20 + 쯔모 2" : closed ? "기본 20 + 안 울고 론 10" : "기본 20"));
    const winG = r.groups.find((g) => g.win), head = r.groups.find((g) => g.pair), trips = r.groups.filter((g) => !g.pair && !g.seq);
    const show = (g) => groupTiles(g, q.win);
    const A = p.steps, right = {};
    const ask = (key, answer, opts) => {
      right[key] = answer;
      return h("div", { className: "row" }, opts.map(([v, name]) => btn(name, () => {
        A[key] = v;
        p.fuBad = p.fuBad.filter((k) => k !== key);
        render();
      }, A[key] !== v ? "" : p.fuBad.includes(key) ? "ban" : "on")));
    };
    const term = (name, why) => h("p", { className: "term" }, h("b", null, name), " ", why);
    const step = (n, name, ...kids) => h("div", { className: "step" }, h("h4", null, `${n} ${name}`), kids);
    const adds = [];
    const s1 = step(
      "①",
      "머리 (같은 패 2장)",
      show(head),
      ask("pair", pairFu(norm(head.tiles[0]), q), [[0, "보통 패 +0"], [2, "백·발·중, 장풍, 자풍 +2"], [4, "장풍이면서 자풍 +4"]]),
      A.pair === void 0 ? null : term(A.pair ? "역패 머리" : "그냥 머리", A.pair === 4 ? "장풍으로 2부, 자풍으로 2부, 합쳐서 4부예요." : A.pair ? "점수가 되는 글자패라서 머리로만 써도 2부가 붙어요." : "숫자패나 내 바람이 아닌 바람패는 0부예요.")
    );
    adds.push(A.pair || 0);
    const s2 = step(
      "②",
      `${q.tsumo ? "쯔모패" : "론패"}가 들어간 묶음`,
      show(winG),
      say("주황 테두리 패를 빼고 남은 모양을 보세요. 몇 종류를 기다렸을까요?"),
      ask("wait", NARROW.test(winG.wait) ? 2 : 0, [[0, "두 종류 +0"], [2, "한 종류만 +2"]]),
      A.wait === void 0 ? say("45처럼 양옆이 다 되거나 같은 패 2장이면 두 종류, 13·12·89나 한 장이면 한 종류예요.") : A.wait ? term("간짱 · 변짱 · 단기", "13처럼 가운데를 기다리면 간짱, 12·89처럼 끝이 막히면 변짱, 한 장만 남으면 단기예요. 기다리기 어려운 모양이라 셋 다 2부예요.") : term("양면 · 샤보", "45처럼 양옆을 기다리면 양면, 같은 패 2장이 두 쌍이면 샤보예요. 기다리기 쉬운 모양이라 0부예요.")
    );
    adds.push(A.wait || 0);
    const s3 = trips.length ? step("③", trips.some((g) => g.tiles.length === 4) ? "같은 패 3장, 4장" : "같은 패 3장", trips.map((g, i) => {
      const kan = g.tiles.length === 4, x = A["o" + i], y = A["h" + i], done = x !== void 0 && y !== void 0, v = done ? tripFu(g, x, y) : 0;
      adds.push(v);
      return h(
        "div",
        { className: "trip" },
        h("div", { className: "tl" }, show(g), h("small", null, g.called ? `${MELD[g.called]}한 패` : g.win && !q.tsumo ? "론패로 완성한 패" : "손패에 있던 패"), done ? h("b", null, `+${v}`) : null),
        ask("o" + i, !g.closedTrip, kan ? [[true, "명깡"], [false, "안깡"]] : [[true, "퐁했거나 론으로 완성"], [false, "내 손패에서 모음"]]),
        ask("h" + i, edge(norm(g.tiles[0])), [[false, "2~8"], [true, "1·9·글자패"]]),
        done ? term(kan ? x ? "명깡" : "안깡" : x ? "밍커" : "안커", `${kan ? x ? "남의 패를 받아 깡한 것" : "내 패 4장으로만 깡한 것" : x ? "남의 패로 완성한 같은 패 3장" : "내 손패에서 모은 같은 패 3장"}이에요. 2~8이면 ${tripFu(g, x, false)}부${y ? `, 1·9·글자패는 2배라서 ${v}부예요.` : "예요. 1·9·글자패였다면 2배예요."}`) : null
      );
    })) : step("③", "같은 패 3장", say("이 문제에는 없어요. 넘어가도 돼요."));
    const keys = Object.keys(right), left = keys.filter((k) => A[k] === void 0).length;
    const sum = adds.reduce((x, y) => x + y, start), plus = adds.filter(Boolean);
    const line = [start, ...plus].join(" + ") + (plus.length ? ` = ${sum}` : ""), fu = !closed && sum === 20 ? 30 : Math.ceil(sum / 10) * 10;
    const pass = () => {
      p.fuLine = `${line} → ${fu}부`;
      p.step = 3;
      render();
      toTop();
    };
    const check = () => {
      p.fuBad = keys.filter((k) => A[k] !== right[k]);
      if (p.fuBad.length) {
        p.triedFu = true;
        render();
      } else pass();
    };
    const peek = () => {
      Object.assign(A, right);
      p.fuBad = [];
      p.peekFu = true;
      p.fuLine = r.fuLines.map((l) => `${l[0]} ${l[1]}`).join(" + ");
      p.step = 3;
      render();
      toTop();
    };
    return h(
      "div",
      { className: "card", id: "step2" },
      h("h2", null, "2. 부수를 세어 보세요"),
      h(
        "div",
        { className: "guide" },
        intro,
        s1,
        s2,
        s3,
        big(line, left ? h("small", null, `아직 ${left}개 남았어요`) : [" → ", h("b", null, `${fu}부`), h("small", null, fu === sum ? "딱 떨어져요" : sum === 20 ? "울고 론인데 더한 게 없으면 30부로 쳐요" : "10 단위로 올려요")])
      ),
      p.fuBad.length ? h("p", { className: "note ban", role: "status" }, "노란 버튼을 다시 보세요.") : null,
      goRow("부수 확인", p.triedFu, check, peek, !!left)
    );
  }
  var toTop = () => scrollTo(0, 0);
  function whyNot(n, q, r) {
    if (r.yakuman && !YAKUMAN.includes(n)) return `${josa(n, "은", "는")} 여기서 세지 않아요. 이 손패는 역만이라 다른 역과 도라는 더하지 않아요.`;
    if (!isMenzen(q) && CLOSED_ONLY.includes(n)) return `${josa(n, "은", "는")} 울어서 안 되는 역이에요. 안 울었을 때만 돼요.`;
    const up = { 이페코: ["량페코"], 찬타: ["준찬타", "혼노두"], 혼일색: ["청일색"] }[n]?.find((x) => r.yaku.some((y) => y[0] === x));
    if (up) return `${up}${josa(up, "이", "가").slice(up.length)} 되면 ${josa(n, "은", "는")} 같이 세지 않아요.`;
    const ko = (t) => label(norm(t)), all = [...q.hand, q.win, ...q.melds.flatMap((m) => m.tiles)];
    if (n === "핑후") {
      const g = r.groups.find((g2) => !g2.pair && !g2.seq), head = r.groups.find((g2) => g2.pair), w = r.groups.find((g2) => g2.win);
      if (g) return `${josa(ko(g.tiles[0]), "이", "가")} ${g.tiles.length}장이라 핑후가 아니에요. 핑후는 이어진 패만 있어야 해요.`;
      if (head && pairFu(norm(head.tiles[0]), q)) return `머리 ${josa(ko(head.tiles[0]), "이", "가")} 역패라서 핑후가 아니에요.`;
      if (w && NARROW.test(w.wait)) return `${w.wait}라서 핑후가 아니에요. 핑후는 양쪽으로 기다려야 해요.`;
    }
    const e = all.find((t) => edge(norm(t)));
    if (n === "탕야오" && e) return `${josa(ko(e), "이", "가")} 있어서 탕야오가 아니에요. 탕야오는 2~8만 있어야 해요.`;
    if (n === "치또이쯔") return "머리(같은 패 2장)가 7개가 아니라서 치또이쯔가 아니에요.";
    if (n === "산안커" || n === "스안커") {
      const own = r.groups.filter((g) => !g.pair && !g.seq && !(g.called && g.called !== "ankan")), won = own.find((g) => g.win && !q.tsumo);
      if (won && own.length >= (n === "산안커" ? 3 : 4)) return `${ko(won.tiles[0])} 3장은 론으로 완성해서 안커가 아니에요. ${josa(n, "은", "는")} 전부 내 손으로 모아야 해요.`;
    }
    return `${n}: ${HINT[n]}`;
  }
  function digitsOnly(input, len, set) {
    const clean2 = () => {
      const v = input.value.normalize("NFKC").replace(/[^0-9]/g, "").replace(/^0+(?=\d)/, "").slice(0, len);
      if (input.value !== v) input.value = v;
      set(v);
    };
    input.oninput = (e) => {
      if (!e.isComposing) clean2();
    };
    input.addEventListener("compositionend", clean2);
    input.onchange = clean2;
    return input;
  }
  function solveView(q, r) {
    const p = S.play, open = !isMenzen(q), easy = S.mode === "easy", god = S.mode === "god";
    const all = [...new Set(r.yakuInfo.map((y) => chipOf(y[0])).filter(Boolean))];
    const given = all.filter((n) => SITUATION.includes(n)), answer = all.filter((n) => !SITUATION.includes(n));
    const doraRows = ["도라", q.riichi && "뒷도라", "적도라"].filter(Boolean).map((n) => [n, r.yakuInfo.filter((y) => y[0] === n).reduce((a, y) => a + (parseInt(y[1]) || 0), 0)]);
    const doraOk = ([n, v]) => !!r.yakuman || (p.dora[n] || 0) === v;
    const mark = (mine, is) => !p.checked ? mine ? "on" : "" : mine ? is ? "ok" : "ng" : is ? "miss" : "";
    const hanPick = (n) => hanOf(n, open && !CLOSED_ONLY.includes(n));
    const hintBox = (list) => !easy || p.step !== 1 || !list.includes(p.hint) ? null : p.ban.includes(p.hint) ? h("p", { className: "note ban", role: "status" }, whyNot(p.hint, q, r)) : h("p", { className: "hint", role: "status" }, h("b", null, p.hint), " ", hintOf(p.hint));
    const chip = (name) => {
      const on = p.sel.includes(name), is = answer.includes(name), warned = easy && !p.checked && p.ban.includes(name), banned = open && CLOSED_ONLY.includes(name);
      const text = warned ? banned ? `${name} 울면 불가` : name : god && !p.checked ? name : p.checked ? is || on && !banned ? `${name} ${hanOf(name, open)}` : name : on ? `${name} ${hanPick(name)}` : name;
      return btn(text, () => {
        if (p.checked) return;
        p.notes = [];
        p.hint = easy && (!on || warned) ? name : null;
        if (!warned) p.sel = on ? p.sel.filter((x) => x !== name) : [...p.sel, name];
        render();
      }, warned ? "ban" : mark(on, is));
    };
    const yakumanFold = h("div", null, h("h3", null, "역만"), h("div", { className: "row" }, YAKUMAN.map(chip)), hintBox(YAKUMAN));
    const doraPick = doraRows.map(([name, v]) => {
      const mine = p.dora[name] || 0;
      return h("div", null, h("h3", null, name), h("div", { className: "row" }, Array.from({ length: 4 * (name === "도라" ? Math.max(1, q.dora.length) : name === "뒷도라" ? Math.max(1, q.ura.length) : 1) + 1 }, (_, i) => btn(god ? `${i}장` : `${i}판`, () => {
        if (p.checked) return;
        p.dora[name] = i;
        p.notes = [];
        render();
      }, r.yakuman ? mine === i && !p.checked ? "on" : "" : mark(mine === i, i === v)))));
    });
    const picked = [...given, ...p.sel];
    const isYakuman = picked.some((n) => hanPick(n) === "역만");
    const total = picked.reduce((a, n) => a + (parseInt(hanPick(n)) || 0), 0) + doraRows.reduce((a, [n]) => a + (p.dora[n] || 0), 0);
    const totalBox = h("div", { className: "total-han" }, `지금까지 ${isYakuman ? "역만" : total + "판"}`);
    const rightHan = r.yakuman ? 13 : Math.min(r.rawHan, 13), rightFu = rightHan < 5 ? r.fu : null;
    const rightPts = r.pay.match(/\d+/g);
    const yakuOk = p.sel.length === answer.length && answer.every((n) => p.sel.includes(n)) && doraRows.every(doraOk);
    const yakuBody = [
      h(
        "details",
        { className: "sit-fold" },
        h("summary", null, "상황역: ", given.length ? given.map((n) => god ? n : `${n} ${hanOf(n, open)}`).join(", ") : "없음"),
        h("div", { className: "row" }, SITUATION.map((n) => given.includes(n) ? h("span", { className: "fixed on" }, god ? n : `${n} ${hanOf(n, open)}`) : h("span", { className: "fixed" }, n)))
      ),
      h("h3", null, "패 모양", h("span", null, "직접 고르기")),
      h("div", { className: "row" }, SHAPE.map(chip)),
      hintBox(SHAPE),
      yakumanFold,
      doraPick,
      god ? null : totalBox
    ];
    const notes = p.notes.map(([kind, t]) => h("p", { className: `note ${kind}`, role: "status" }, t));
    const labels = !q.tsumo ? ["론당한 사람이 내는 점수"] : q.jikaze === 1 ? ["세 사람이 각자 내는 점수"] : ["자가 각각 내는 점수", "친이 내는 점수"];
    const inputs = labels.map((name, i) => {
      const input = h("input", {
        type: "text",
        inputMode: "numeric",
        maxLength: 20,
        autocomplete: "off",
        placeholder: "예: 3900",
        value: p.pts[i] || "",
        readOnly: p.checked,
        className: p.checked && p.pts[i] ? p.pts[i] === rightPts[i] ? "ok" : "ng" : ""
      });
      digitsOnly(input, 6, (v) => {
        p.pts[i] = v;
      });
      return h("label", { className: "pts" }, h("span", null, name), input, p.checked ? h("b", null, `정답 ${rightPts[i]}`) : null);
    });
    const ptsOk = rightPts.every((v, i) => p.pts[i] === v);
    const finish = () => {
      p.checked = true;
      render();
      document.getElementById("result").scrollIntoView();
    };
    const again = h("div", { className: "row" }, btn("다시 풀기", () => {
      S.play = freshPlay();
      render();
      scrollTo(0, 0);
    }), btn("다음 문제", () => {
      use(randomQuestion());
      render();
      scrollTo(0, 0);
    }, "on"));
    const memo = q.memo ? h("p", { className: "memo" }, q.memo) : null;
    if (easy) {
      const hanName = r.yakuman ? "역만" : `${rightHan}판`, fixed = rightFu === null ? null : fixedFu(q, r);
      const toFu = () => {
        p.notes = [];
        p.step = rightFu === null || fixed || !r.groups.length ? 3 : 2;
        render();
        toTop();
      };
      const check = () => {
        const wrong = p.sel.filter((n) => !answer.includes(n)), short = answer.some((n) => !p.sel.includes(n)), dora = doraRows.filter((d) => !doraOk(d));
        p.ban = [.../* @__PURE__ */ new Set([...p.ban, ...wrong])];
        p.sel = p.sel.filter((n) => answer.includes(n));
        if (!wrong.length && !short && !dora.length) return toFu();
        p.tried = true;
        p.hint = null;
        p.notes = [...wrong.map((n) => ["ban", whyNot(n, q, r)]), ...dora.map(([n]) => ["ban", n === "적도라" ? "적도라 수가 달라요. 빨간 5를 세어 보세요." : `${n} 수가 달라요. 표시패의 다음 패가 도라예요.`]), ...short ? [["down", "아직 더 있어요. 다른 역도 찾아보세요."]] : []];
        render();
      };
      const peek = () => {
        p.sel = [...answer];
        for (const [n, v] of doraRows) p.dora[n] = v;
        p.peekYaku = true;
        toFu();
      };
      const step1 = p.step === 1 ? h("div", { className: "card", id: "step1" }, h("h2", null, "1. 해당하는 역을 모두 누르세요"), yakuBody, notes, goRow("역 확인", p.tried, check, peek)) : h("div", { className: "card done", id: "step1" }, h("h2", null, p.peekYaku ? `정답은 ${hanName}이에요` : `맞았어요! ${hanName}이에요 👏`), h("p", null, r.yaku.map(([n, v]) => `${n} ${v}`).join(", ")));
      const step2 = p.step === 2 ? fuStep(q, r, p) : p.step === 3 && rightFu !== null ? h("div", { className: "card done", id: "step2" }, h("h2", null, fixed ? `부수는 ${rightFu}부예요` : p.peekFu ? `정답은 ${rightFu}부예요` : `맞았어요! ${rightFu}부예요 👏`), h("p", null, fixed ? fixed[1] : p.fuLine)) : null;
      const step3 = p.step === 3 ? h(
        "div",
        { className: "card", id: "step3" },
        h("h2", null, rightFu === null ? "2. 점수는 얼마일까요?" : "3. 점수는 얼마일까요?"),
        h("p", { className: "quizline" }, rightFu === null ? hanName : `${hanName} ${rightFu}부`, r.honba ? h("small", null, ` + ${r.honba}본장`) : null),
        rightFu === null ? say(`${r.name || hanName}이라 부수와 상관없이 점수가 정해져 있어요.`) : null,
        inputs,
        p.checked ? null : say("아직 몰라도 괜찮아요. 비워 두고 정답을 봐도 돼요."),
        p.checked ? null : btn("정답 확인", finish, "cta")
      ) : null;
      const clean2 = p.checked && ptsOk && !p.peekYaku && !p.peekFu;
      const result2 = p.checked ? h(
        "div",
        { className: "card", id: "result" },
        p.pts.some(Boolean) ? h("div", { className: "verdict" }, h("span", { className: ptsOk ? "ok" : "ng" }, `점수 ${ptsOk ? "정답" : "오답"}`)) : null,
        clean2 ? h("p", { className: "note down" }, p.tried || p.triedFu ? "다시 도전해서 끝까지 찾았어요! 👏" : "전부 스스로 맞혔어요! 익숙해지면 작사용도 도전해 보세요 🀄") : null,
        answerBox(r, q),
        memo,
        again
      ) : null;
      return [step1, step2, step3, result2];
    }
    const title = (text) => h("h3", null, text, h("span", null, "선택"));
    const choose = (key, list, name, right) => h("div", { className: "row nums" }, list.map((v) => btn(name(v), () => {
      if (p.checked) return;
      p[key] = p[key] === v ? null : v;
      render();
    }, mark(p[key] === v, v === right))));
    const typed = (key, name, max, right, answer2) => {
      const input = h("input", { type: "text", inputMode: "numeric", maxLength: 20, autocomplete: "off", placeholder: "?", value: p[key] || "", readOnly: p.checked, className: p.checked ? right ? "ok" : "ng" : "" });
      digitsOnly(input, 3, (v) => {
        p[key] = Math.min(+v, max) || null;
      });
      return h("label", { className: "pts" }, h("span", null, name), input, p.checked ? h("b", null, `정답 ${answer2}`) : null);
    };
    const hanOk = p.han === rightHan, fuOk = rightFu === null || p.fu === rightFu;
    const hanfu = god ? h(
      "div",
      null,
      h("h3", null, "몇 판 몇 부일까요?", h("span", null, "직접 적기")),
      typed("han", "몇 판", 13, hanOk, r.yakuman ? "13 이상 (역만)" : `${r.rawHan}`),
      typed("fu", "몇 부", 999, fuOk, rightFu === null ? "안 적어도 됨" : `${rightFu}`),
      say("5판 이상이면 부수는 비워 두세요. 역만은 13이라고 적어요.")
    ) : h(
      "div",
      null,
      title("몇 판 몇 부일까요?"),
      h("div", { className: "pick" }, h("b", null, "판"), choose("han", [...Array.from({ length: 12 }, (_, i) => i + 1), 13], (v) => v === 13 ? "역만" : `${v}판`, rightHan)),
      h("div", { className: "pick" }, h("b", null, "부"), choose("fu", [20, 25, 30, 40, 50, 60, 70, 80, 90, 100, 110], (v) => `${v}부`, rightFu)),
      fuHint()
    );
    const verdict = [];
    if (p.checked) {
      verdict.push(["역과 도라", yakuOk]);
      if (god || p.han) verdict.push(["판", hanOk]);
      if (rightFu !== null && (god || p.fu)) verdict.push(["부수", fuOk]);
      if (god || p.pts.some(Boolean)) verdict.push(["점수", ptsOk]);
    }
    const ask = h(
      "div",
      { className: "card" },
      h("h2", null, "해당하는 역을 모두 누르세요"),
      yakuBody,
      hanfu,
      god ? h("h3", null, `점수는 얼마일까요?${q.honba ? " (본장 포함)" : ""}`, h("span", null, "직접 적기")) : title(`점수는 얼마일까요?${q.honba ? " (본장 포함)" : ""}`),
      inputs,
      p.checked ? null : btn("정답 확인", finish, "cta")
    );
    const wrongPicks = p.sel.filter((n) => !answer.includes(n));
    const result = p.checked ? h(
      "div",
      { className: "card", id: "result" },
      h("div", { className: "verdict" }, verdict.map(([n, ok]) => h("span", { className: ok ? "ok" : "ng" }, `${n} ${ok ? "정답" : "오답"}`))),
      ptsOk && verdict.every((v) => v[1]) ? h("p", { className: "note down" }, god ? "전부 정답! 혼천의 경지예요 🀄" : "전부 정답! 이제 혼천용도 도전해 보세요 🀄") : null,
      answerBox(r, q),
      wrongPicks.length ? block("이 손패가 아닌 역", wrongPicks.map((n) => [n, "", open && CLOSED_ONLY.includes(n) ? `울면 ${josa(n, "은", "는")} 될 수 없어요.` : whyNot(n, q, r)])) : null,
      memo,
      again
    ) : null;
    return [ask, result, god ? null : tableView()];
  }
  var up100 = (n) => Math.ceil(n / 100) * 100;
  function cellOf(han, fu, oya, tsumo) {
    if (fu === 20 && (!tsumo || han < 2) || fu === 25 && han < (tsumo ? 3 : 2)) return null;
    return payOf(Math.min(2e3, fu * 2 ** (han + 2)), oya, tsumo);
  }
  var payOf = (base, oya, tsumo) => !tsumo ? `${up100(base * (oya ? 6 : 4))}` : oya ? `${up100(base * 2)} 올` : `${up100(base)}
${up100(base * 2)}`;
  function tableView() {
    const T2 = S.tbl, seg = (key, list) => h("div", { className: "segs", role: "group" }, list.map(([v, name]) => btn(name, () => {
      T2[key] = v;
      T2.seen = {};
      render();
    }, T2[key] === v ? "on" : "")));
    const cell = (id, text) => text === null ? h("td", { className: "none" }, "–") : h("td", null, T2.hide ? btn(T2.seen[id] ? text : "?", () => {
      T2.seen[id] = !T2.seen[id];
      render();
    }, T2.seen[id] ? "seen" : "hid") : text);
    const fus = [20, 25, 30, 40, 50, 60, 70], high = [["만관", "5판", 2e3], ["하네만", "6~7판", 3e3], ["배만", "8~10판", 4e3], ["삼배만", "11~12판", 6e3], ["역만", "13판 이상", 8e3]];
    const el = h(
      "details",
      { className: "card table", open: !!S.table },
      h("summary", null, "📋 점수표 보고 외우기"),
      h("div", { className: "segrow" }, seg("oya", [[false, "자"], [true, "친"]]), seg("tsumo", [[false, "론"], [true, "쯔모"]]), seg("hide", [[false, "보기"], [true, "외우기"]])),
      T2.hide ? say("? 를 누르면 답이 보여요. 먼저 말해 보고 눌러 보세요.") : say(T2.tsumo ? T2.oya ? '"올"은 세 사람이 각각 내는 점수예요.' : "위는 자가 각각, 아래는 친이 내는 점수예요." : "론당한 사람이 혼자 다 내요."),
      h("div", { className: "tw" }, h(
        "table",
        null,
        h("thead", null, h("tr", null, h("th", null, ""), [1, 2, 3, 4].map((n) => h("th", null, `${n}판`)))),
        h("tbody", null, fus.map((f) => h("tr", { className: f === 30 || f === 40 ? "hot" : "" }, h("th", null, `${f}부`), [1, 2, 3, 4].map((n) => cell(`${n}-${f}`, cellOf(n, f, T2.oya, T2.tsumo))))))
      )),
      say("30부와 40부가 제일 많이 나와요. 이 두 줄부터 외우세요."),
      h("h3", null, "5판부터는 부수와 상관없어요"),
      h("div", { className: "tw" }, h("table", null, h("tbody", null, high.map(([n, han, b]) => h("tr", null, h("th", null, n), h("td", { className: "l" }, han), cell(n, payOf(b, T2.oya, T2.tsumo))))))),
      say("본장이 있으면 여기에 더해요. 론은 1본장에 300점, 쯔모는 한 사람당 100점이에요."),
      T2.hide ? btn("다시 가리기", () => {
        T2.seen = {};
        render();
      }) : null
    );
    el.ontoggle = () => {
      S.table = el.open;
    };
    return el;
  }
  var PALETTE = ["m", "p", "s"].map((s) => [1, 2, 3, 4, 5, 0, 6, 7, 8, 9].map((n) => n + s)).concat([[1, 2, 3, 4, 5, 6, 7].map((n) => n + "z")]);
  var MELD = { chi: "치", pon: "퐁", minkan: "명깡", ankan: "안깡" };
  function meldFrom(type, t) {
    if (type === "chi") {
      const n = +norm(t)[0];
      if (t[1] === "z" || n > 7) return null;
      return { type, tiles: [t, n + 1 + t[1], n + 2 + t[1]] };
    }
    return { type, tiles: [t, ...Array(type === "pon" ? 2 : 3).fill(norm(t))] };
  }
  function add(t) {
    const d = S.draft, k = S.target, need = 13 - 3 * d.melds.length;
    if (k === "hand") {
      if (d.hand.length < need) d.hand.push(t);
      if (d.hand.length >= need) S.target = "win";
    } else if (k === "win") {
      d.win = t;
      if (CALC && !d.dora.length && d.hand.length === need) S.target = "dora";
    }
    else if (k === "dora" || k === "ura") {
      if (d[k].length < 5) d[k].push(t);
    } else {
      const m = meldFrom(k, t);
      if (m && d.melds.length < 4) {
        d.melds.push({ ...m, from: Math.floor(Math.random() * 3) });
        d.hand.length = Math.min(d.hand.length, 13 - 3 * d.melds.length);
        S.target = d.hand.length < 13 - 3 * d.melds.length ? "hand" : "win";
      }
    }
    render();
  }
  function editorView() {
    const d = S.draft;
    if (!isMenzen(d)) {
      d.riichi = 0;
      d.first = false;
    }
    if (!d.riichi) {
      d.ippatsu = false;
      d.ura = [];
      if (S.target === "ura") S.target = "hand";
    }
    const set = (k, v) => () => {
      d[k] = v;
      render();
    };
    const zone = (key, name, kids) => {
      const el = h("div", { className: "zone" + (S.target === key ? " sel" : "") }, h("small", null, name), h("div", { className: "tiles fix" }, kids));
      el.onclick = () => {
        S.target = key;
        render();
      };
      return el;
    };
    const zoneTiles = (key) => (key === "hand" ? sortTiles(d.hand) : d[key]).map((t) => tile(t, () => {
      d[key].splice(d[key].indexOf(t), 1);
      S.target = key;
      render();
    }));
    const r = solve(d);
    const chips = (k, list) => list.map(([v, name, off]) => btn(name, set(k, v), d[k] === v ? "on" : "", off));
    const toggle = (k, name, off) => btn(name, set(k, !d[k]), d[k] ? "on" : "", off);
    const fold = (key, title, ...kids) => {
      const el = h("details", { open: S[key] }, h("summary", null, title), h("div", null, ...kids));
      el.ontoggle = () => {
        S[key] = el.open;
      };
      return el;
    };
    const memo = h("textarea", { rows: 2, placeholder: "해설 (선택) — 해설 그림에 함께 들어가요", value: d.memo, maxLength: 500 });
    memo.oninput = () => {
      d.memo = memo.value;
      persist();
    };
    const targetName = S.target === "hand" ? `손패 ${d.hand.length}/${13 - 3 * d.melds.length}` : { win: "화료패", dora: "도라표시패", ura: "뒷도라표시패" }[S.target] || MELD[S.target];
    const calls = [
      row(CALC ? "운 패" : "넣을 곳", ...Object.entries(MELD).map(([k, v]) => btn(v, () => {
        S.target = CALC && S.target === k ? "hand" : k;
        render();
      }, S.target === k ? "on" : "", d.melds.length >= 4))),
      S.target in MELD ? h("div", { className: "sub" }, S.target === "chi" ? "치: 가장 작은 패를 누르세요. 후로 속 5는 눌러서 적5로 바꿔요." : "울 패를 누르세요. 후로 속 5는 눌러서 적5로 바꿔요.") : null
    ];
    const situation = row("상황", toggle("ippatsu", "일발", !d.riichi), toggle("haitei", "해저/하저"), toggle("kan", "영상/창깡"), toggle("first", "천화/지화", !isMenzen(d)));
    const wipe = btn(S.wipe ? "한 번 더 누르면 비워져요" : "비우기", () => {
      if (!S.wipe) {
        S.wipe = true;
        render();
        setTimeout(() => {
          if (S.wipe) {
            S.wipe = false;
            render();
          }
        }, 3e3);
        return;
      }
      S.wipe = false;
      S.draft = blank();
      S.target = "hand";
      render();
      if (CALC) scrollTo(0, 0);
    });
    return h(
      "div",
      { className: "card" },
      h("h2", null, CALC ? "내 패 넣기" : "직접 만들기"),
      h("div", { className: "sub" }, "칸을 고른 뒤 아래 패를 누르면 들어가요. 넣은 패를 누르면 빠져요."),
      h(
        "div",
        CALC ? { className: "zones" } : null,
        zone("hand", `손패 ${d.hand.length}/${13 - 3 * d.melds.length}`, zoneTiles("hand")),
        zone("win", "화료패", d.win ? [tile(d.win, () => {
          d.win = null;
          S.target = "win";
          render();
        })] : []),
        zone("dora", "도라표시패", zoneTiles("dora")),
        d.riichi ? zone("ura", "뒷도라표시패", zoneTiles("ura")) : null,
        d.melds.length ? h("div", { className: "row" }, d.melds.map((m, i) => h(
          "span",
          { className: "meld" },
          m.tiles.map((t, j) => tile(t, () => {
            if (norm(t)[0] === "5") {
              m.tiles[j] = (t[0] === "5" ? "0" : "5") + t[1];
              render();
            }
          })),
          btn("×", () => {
            d.melds.splice(i, 1);
            render();
          })
        ))) : null
      ),
      CALC ? calls : h("div", { className: "now" }, "지금 넣는 곳: ", h("b", null, targetName)),
      h("div", { className: "tray" }, PALETTE.map((line) => h("div", { className: "tiles pal" }, line.map((t) => tile(t, () => add(t), S.target === "chi" && (t[1] === "z" || +norm(t)[0] > 7)))))),
      row("화료", ...chips("tsumo", [[false, "론"], [true, "쯔모"]])),
      row("장풍", ...chips("bakaze", KAZE.map((k, i) => [i + 1, k]))),
      row("자풍", ...chips("jikaze", KAZE.map((k, i) => [i + 1, i ? k : "동(친)"]))),
      row("리치", ...chips("riichi", [[0, "없음"], [1, "리치", !isMenzen(d)], [2, "더블리치", !isMenzen(d)]])),
      row("연장", btn("−", () => {
        d.honba = Math.max(0, d.honba - 1);
        render();
      }, "", !d.honba), h("b", null, `${d.honba}본장 (연장)`), btn("+", () => {
        d.honba = Math.min(20, d.honba + 1);
        render();
      })),
      CALC ? situation : fold(
        "extra",
        "후로 · 특수 상황",
        calls,
        situation
      ),
      CALC ? [h("div", { className: "row" }, wipe), scoreBar(r, targetName)] : [memo,
      r.error ? h("div", { className: "msg" }, r.error) : h("div", { className: "sub" }, `완성됐어요: ${headline(r)}`),
      h(
        "div",
        { className: "row" },
        btn("이 문제로 만들기", () => {
          use(clean(d));
          render();
          scrollTo(0, 0);
        }, "on", !!r.error),
        btn("지금 문제 불러와 고치기", () => {
          S.draft = clean(S.q);
          S.extra = S.q.melds.length > 0;
          S.target = "hand";
          render();
        }),
        wipe
      )]
    );
  }
  var short = (r) => r.yakuman ? r.name : `${r.rawHan}판 ${r.fu}부${r.name ? ` · ${r.name}` : ""}`;
  function scoreBar(r, targetName) {
    const d = S.draft, full = d.win && d.hand.length === 13 - 3 * d.melds.length;
    return h(
      "div",
      { className: "bar2", role: "status" },
      h("div", null, r.error ? full ? h("span", { className: "err" }, r.error) : null : [h("b", null, `${r.ten}점`), " ", short(r)], h("small", null, "지금 넣는 곳: ", targetName)),
      r.error ? null : btn("풀이 보기", () => document.getElementById("result").scrollIntoView({ behavior: "smooth" }))
    );
  }
  function whoPays(q, r) {
    const [a, b] = r.pay.match(/\d+/g);
    if (!q.tsumo) return `론당한 사람이 ${a}점을 내요.`;
    return q.jikaze === 1 ? `세 사람이 각자 ${a}점씩 내요.` : `친이 ${b}점, 나머지 두 사람이 각자 ${a}점을 내요.`;
  }
  function calcView() {
    const q = S.draft, r = solve(q);
    return [editorView(), r.error ? null : h(
      "div",
      { className: "card calc", id: "result" },
      h("div", { className: "res" }, `${r.ten}점`, h("small", null, short(r))),
      h("p", { className: "who" }, whoPays(q, r)),
      answerBox(r, q).filter((x) => !/^(res|sub)$/.test(x.className)),
      h("div", { className: "row" }, btn("해설 그림", () => showImage(q, true), "gold")),
      h("div", { className: "sub" }, "리치에 건 1,000점은 넣지 않은 점수예요. ", h("a", { href: "/about.html#rule" }, "이 사이트가 쓰는 규칙"))
    )];
  }
  function render() {
    if (CALC) {
      document.getElementById("view").replaceChildren(...calcView().filter(Boolean));
      persist();
      return;
    }
    const q = S.q, r = solve(q);
    const tab = (key, name) => btn(name, () => {
      S.tab = key;
      render();
      scrollTo(0, 0);
    }, S.tab === key ? "on" : "");
    const nav = h("nav", null, tab("solve", "문제 풀기"), tab("make", "문제 생성"));
    const picker = h(
      "div",
      { className: "picker" },
      h("div", { className: "segs", role: "group", ariaLabel: "난이도" }, [["easy", "초보용"], ["pro", "작사용"], ["god", "혼천용"]].map(([v, name]) => btn(name, () => {
        if (S.mode === v) return;
        S.mode = v;
        S.play = freshPlay();
        try {
          localStorage.setItem("mjq-mode", v);
        } catch {
        }
        render();
      }, S.mode === v ? "on" : ""))),
      btn("새 문제", () => {
        use(randomQuestion());
        render();
      }, "fresh")
    );
    const save = h("div", { className: "row" }, btn("문제 그림", () => showImage(q, false), "gold"), btn("해설 그림", () => showImage(q, true), "gold"));
    const body = S.tab === "make" ? [board(q), picker, save, editorView()] : [board(q), picker, ...solveView(q, r)];
    document.getElementById("view").replaceChildren(...[nav, ...body].flat().filter(Boolean));
    persist();
  }
  render();
})();

