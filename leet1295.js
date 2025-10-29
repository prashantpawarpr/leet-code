num = [555, 901, 482, 1771, 12];
let result = 0;
var findNumber = function (num) {
  if (num.length < 1 || num.length > 500) return;
  for (let n of num) {
    if (n.toString().length % 2 === 0) {
      result++;
    }
  }
  console.log(result);
};

findNumber(num);
