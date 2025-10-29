function longestCommonPrefix(strs) {
  let idnStr = { ...strs };
  console.log(idnStr);
  let newStr = Math.min(...strs.map((i) => i.length));
  console.log(newStr);
}

let ans = longestCommonPrefix(["flower", "flow", "flight"]);
