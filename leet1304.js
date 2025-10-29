var sumZero = function (n) {
  let arr = [];
  if (n === 0 || n >= 1000) {
    // return "invalid";
    console.log("invalid");
    return;
  }
  if (n % 2) {
    arr.push(0);
  }
  for (let r = 1; r <= n / 2; r++) {
    arr.push(r, -r);
  }
  // return arr.sort();
  console.log(arr.sort());
  console.log(arr.length);
};
sumZero(1002);
