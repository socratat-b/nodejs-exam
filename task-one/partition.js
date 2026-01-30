/**
 * Partitions array around a random pivot element.
 * @param {number[]} nums - Array of numbers
 * @param {number} leftIndex - Left pointer index
 * @param {number} rightIndex - Right pointer index
 * @returns {number} Final pivot index after partitioning
 */
const partition = (nums, leftIndex, rightIndex) => {
  const randomIndex =
    Math.floor(Math.random() * (rightIndex - leftIndex + 1)) + leftIndex;

  // swap randomIndex (randomPivot) with rightIndex (end element)
  [nums[randomIndex], nums[rightIndex]] = [nums[rightIndex], nums[randomIndex]];

  const pivot = nums[rightIndex];
  let i = leftIndex;

  // Just move the elements smaller than the pivot
  // Skip larger elements than the pivot
  for (let j = leftIndex; j < rightIndex; j++) {
    if (nums[j] < pivot) {
      [nums[i], nums[j]] = [nums[j], nums[i]];
      i++;
    }
  }

  //  Move the pivot to its final place
  [nums[i], nums[rightIndex]] = [nums[rightIndex], nums[i]];

  return i;
};

module.exports = partition;
