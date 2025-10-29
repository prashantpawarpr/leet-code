// Integer Sequence
// Given a positive integer, return a string with all of the integers from 1 up to, and including, the given number, in numerical order.
//
// For example, given 5, return "12345".
//
function sequence(n) {
  let str = "";
  for (let i = 1; i <= n; i++) {
    str += i;
  }

  return str;
}

let ans = sequence(4);
console.log(ans);
