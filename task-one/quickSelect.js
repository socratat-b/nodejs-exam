const partition = require('./partition');

/**
 * Performs QuickSelect algorithm to find element at target index.
 * @param {number[]} nums - Array of numbers/integers
 * @param {number} leftIndex - Left pointer index
 * @param {number} rightIndex - Right pointer index
 * @param {number} targetIndex - Target index to find
 * @returns {number} Element at target index
 */
const quickSelect = (nums, leftIndex, rightIndex, targetIndex) => {
  if (leftIndex === rightIndex) {
    return nums[leftIndex];
  }

  const pivotIndex = partition(nums, leftIndex, rightIndex);

  // Return found element in the pivot index
  if (pivotIndex === targetIndex) {
    return nums[pivotIndex];
  }

  // recurse on the left side
  if (targetIndex < pivotIndex) {
    return quickSelect(nums, leftIndex, pivotIndex - 1, targetIndex);
  }
  // recurse on the right side
  return quickSelect(nums, pivotIndex + 1, rightIndex, targetIndex);
};

module.exports = quickSelect;
