/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
  console.log(strs);
  let minLenght = Math.min(...strs.map((i) => i.length));
  console.log(minLenght);

  let prefix = "";
  //can you explain this code line by line
  for (let i = 0; i < minLenght; i++) {
    let char = strs[0][i];
    let allMatch = strs.every((str) => str[i] === char);
    if (allMatch) {
      prefix += char;
    } else {
      break;
    }
  }

  return prefix;
};

let ans = longestCommonPrefix(["flower", "flow", "flight"]);
console.log(ans);
