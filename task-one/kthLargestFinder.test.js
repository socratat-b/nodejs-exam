const assert = require('assert');
const { findKthLargest } = require('./kthLargestFinder');

// Test 1: Find largest element
const nums1 = [3, 2, 1, 5, 6, 4];
assert.strictEqual(findKthLargest(nums1, 1), 6);
console.log('Test 1 passed: largest element');

// Test 2: Find 2nd largest
const nums2 = [3, 2, 1, 5, 6, 4];
assert.strictEqual(findKthLargest(nums2, 2), 5);
console.log('Test 2 passed: 2nd largest');

// Test 3: Find smallest element
const nums3 = [3, 2, 1, 5, 6, 4];
assert.strictEqual(findKthLargest(nums3, 6), 1);
console.log('Test 3 passed: smallest element');

// Test 4: Duplicates
const nums4 = [3, 2, 3, 1, 2, 4, 5, 5, 6];
assert.strictEqual(findKthLargest(nums4, 4), 4);
console.log('Test 4 passed: duplicates');

// Test 5: Error handling
try {
  findKthLargest([], 1);
  assert.fail('Should throw error');
} catch (error) {
  assert.strictEqual(error.message, 'Array is empty or undefined');
  console.log('Test 5 passed: error handling');
}

console.log('\nAll tests passed!');
