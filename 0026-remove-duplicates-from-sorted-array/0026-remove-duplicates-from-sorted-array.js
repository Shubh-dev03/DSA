/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {

  let i = 0;
let j = 1;

while (j < nums.length) {
  if (nums[i] === nums[j]) {
    j++;
  } else {
    i++;
    nums[i] = nums[j];
    j++;
  }
}
let k = i + 1;
return k;
};