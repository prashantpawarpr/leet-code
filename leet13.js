/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function (s) {
  const I = 1;
  const V = 5;
  const X = 10;
  const L = 50;
  const C = 100;
  const D = 500;
  const M = 1000;
  s.toUpperCase();
  console.assert(s);
  let total = 0;

  for (let i = 0; i < s.length; i++) {
    const current = s[i];
    const next = s[i + 1];

    switch (current) {
      case "I":
        if (next === "V" || next === "X") {
          total -= I;
        } else {
          total += I;
        }
        break;
      case "V":
        total += V;
        break;
      case "X":
        if (next === "L" || next === "C") {
          total -= X;
        } else {
          total += X;
        }
        break;
      case "L":
        total += L;
        break;
      case "C":
        if (next === "D" || next === "M") {
          total -= C;
        } else {
          total += C;
        }
        break;
      case "D":
        total += D;
        break;
      case "M":
        total += M;
        break;
    }
  }

  return total;
};

let ans = romanToInt("VIIXLC"); // 3
console.log(ans);
