# Task One: Kth Largest Element Finder

Finds the kth largest element in an unsorted array using QuickSelect algorithm.

## Files

- `kthLargestFinder.js` - Main function
- `quickSelect.js` - QuickSelect algorithm
- `partition.js` - Array partitioning logic
- `kthLargestFinder.test.js` - Tests

## Usage

```javascript
const { findKthLargest } = require("./kthLargestFinder");

const nums = [3, 2, 1, 5, 6, 4];
const result = findKthLargest(nums, 2); // Returns 5 (2nd largest)
```

## Run Tests

```bash
node kthLargestFinder.test.js
```

## Complexity

- **Time**: O(n) average, O(n²) worst case
- **Space**: O(log n) average, O(n) worst case
