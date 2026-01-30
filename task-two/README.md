# Task Two: LRU Cache with TTL

Least Recently Used (LRU) cache with optional Time-To-Live (TTL) expiration.

## Files

- `lru-cache.js` - LRU cache implementation
- `Node.js` - Doubly linked list node
- `lru-cache.test.js` - Test suite

## Usage

```javascript
const LRUCache = require('./lru-cache');

const cache = new LRUCache(3); // Capacity of 3

// With TTL (expires in 5000ms)
cache.put('key1', 'value1', 5000);

// Without TTL (no expiration)
cache.put('key2', 'value2');

const value = cache.get('key1'); // Returns 'value1' or -1 if expired/not found
```

## Run Tests

```bash
node lru-cache.test.js
```

## Features

- LRU eviction when capacity exceeded
- Optional TTL expiration
- O(1) get and put operations
