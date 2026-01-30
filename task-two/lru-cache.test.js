const assert = require('assert');
const LRUCache = require('./lru-cache');

// Test 1: Basic put and get operations
console.log('Test 1: Basic put and get operations');
const cache1 = new LRUCache(3);
cache1.put('a', 1, 5000);
cache1.put('b', 2, 5000);
cache1.put('c', 3, 5000);
assert.strictEqual(cache1.get('a'), 1);
assert.strictEqual(cache1.get('b'), 2);
assert.strictEqual(cache1.get('c'), 3);
assert.strictEqual(cache1.size(), 3);
console.log('✓ Passed\n');

// Test 2: LRU eviction when capacity exceeded
console.log('Test 2: LRU eviction');
const cache2 = new LRUCache(2);
cache2.put('a', 1, 5000);
cache2.put('b', 2, 5000);
cache2.put('c', 3, 5000); // Should evict 'a'
assert.strictEqual(cache2.get('a'), -1);
assert.strictEqual(cache2.get('b'), 2);
assert.strictEqual(cache2.get('c'), 3);
console.log('✓ Passed\n');

// Test 3: LRU order with access pattern
console.log('Test 3: LRU order with access pattern');
const cache3 = new LRUCache(3);
cache3.put('a', 1, 5000);
cache3.put('b', 2, 5000);
cache3.put('c', 3, 5000);
cache3.get('a'); // Access 'a', moves to head
cache3.put('d', 4, 5000); // Should evict 'b' (least recently used)
assert.strictEqual(cache3.get('a'), 1);
assert.strictEqual(cache3.get('b'), -1); // 'b' evicted
assert.strictEqual(cache3.get('c'), 3);
assert.strictEqual(cache3.get('d'), 4);
console.log('✓ Passed\n');

// Test 4: Capacity validation
console.log('Test 4: Capacity validation');
try {
  new LRUCache(0);
  assert.fail('Should throw error');
} catch (error) {
  assert.strictEqual(error.message, 'Capacity must be positive');
}
console.log('✓ Passed\n');

// Test 5: TTL expiration
console.log('Test 5: TTL expiration');
const cache5 = new LRUCache(3);
cache5.put('short', 1, 100); // Expires in 100ms
cache5.put('long', 2, 5000); // Expires in 5s
assert.strictEqual(cache5.get('short'), 1); // Should exist

setTimeout(() => {
  assert.strictEqual(cache5.get('short'), -1); // Should be expired
  assert.strictEqual(cache5.get('long'), 2); // Should still exist
  console.log('✓ Passed\n');
  console.log('All 5 tests passed!');
}, 150);
