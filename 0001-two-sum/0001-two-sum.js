/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {

  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    // Check if the required pair number was already seen
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    // Store the current number and its index
    seen.set(nums[i], i);
  }

  return []; // Return empty array if no solution exists
 
};