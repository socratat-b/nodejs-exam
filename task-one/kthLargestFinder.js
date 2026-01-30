const quickSelect = require('./quickSelect');

/**
 * Finds the kth largest element in an unsorted array.
 *
 * Time Complexity: O(n) average case, O(n²) worst case
 * - Average: Each partition eliminates ~half the array
 * - Worst: Poor pivot choices lead to O(n²)
 * Space Complexity: O(log n) average for recursion stack, O(n) worst case
 *
 * @param {number[]} nums - Array of integers/numbers
 * @param {number} k - The kth largest element to find (1-indexed)
 * @returns {number} The kth largest element
 */
const findKthLargest = (nums, k) => {
  if (!nums || nums.length === 0) {
    throw new Error("Array is empty or undefined");
  }

  if (k < 1 || k > nums.length) {
    throw new Error("Invalid k value");
  }

  return quickSelect(nums, 0, nums.length - 1, nums.length - k);
};

// Export to test
module.exports = { findKthLargest };
