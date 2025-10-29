/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2) {
  let carry = 0;
  sum = [];
  if (l1.length != l2.length) {
    if (l1.length > l2.length) {
      for (let i = l2.length; i < l1.length; i++) {
        l2.push(0);
      }
    }
  }

  for (let i = 0; i < l1.length; i++) {
    let add = l1[i] + l2[i] + carry;
    if (carry !== 0) {
      // add += carry;
      carry = 0;
    }

    if (add <= 9) {
      sum.push(add);
    } else {
      sum.push(add % 10);
      carry = parseInt(add / 10);
    }
  }
  if (carry) sum.push(carry);
  return sum;
};

console.log(addTwoNumbers([2, 4, 3], [5, 6, 4]));
