// ============================================================
//  Problem 2: Two Sum
//  Function: findTwoSum(nums, target)
//  Returns an array of the two indices whose values add up
//  to the target. Assumes exactly one solution exists and
//  the same element cannot be used twice.
// ============================================================

function findTwoSum(nums, target) {
  // Use a single loop with a hash map to store each value
  // and the index it was seen at — O(n) time complexity.
  var seen = {}; // { value: index }

  for (var i = 0; i < nums.length; i++) {
    var complement = target - nums[i];

    // If the complement was already seen, we have our pair
    if (seen.hasOwnProperty(complement)) {
      return [seen[complement], i];
    }

    // Otherwise, record this value and index for future checks
    seen[nums[i]] = i;
  }

  // No solution found (per problem spec this should not happen)
  return [];
}

// ── Test Cases ────────────────────────────────────────────
console.log("=== Problem 2: Two Sum ===");

var result1 = findTwoSum([2, 7, 11, 15], 9);
console.log("findTwoSum([2, 7, 11, 15], 9)  →", result1);  // [0, 1]

var result2 = findTwoSum([3, 2, 4], 6);
console.log("findTwoSum([3, 2, 4], 6)        →", result2);  // [1, 2]

var result3 = findTwoSum([3, 3], 6);
console.log("findTwoSum([3, 3], 6)           →", result3);  // [0, 1]
