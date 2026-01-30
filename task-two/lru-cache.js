const Node = require('./Node');

/**
 * LRU Cache with optional TTL expiration
 * Uses doubly linked list and hash map for O(1) operations
 */
class LRUCache {
  constructor(capacity) {
    if (!capacity || capacity < 1) {
      throw new Error("Capacity must be positive");
    }
    this.capacity = capacity;
    this.cache = new Map();
    this.head = new Node(null, null, null); // Dummy head
    this.tail = new Node(null, null, null); // Dummy tail
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  /**
   * Adds node to head (most recently used position)
   */
  addToHead(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }

  /**
   * Removes node from doubly linked list
   */
  removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  /**
   * Moves node to head (marks as recently used)
   */
  moveToHead(node) {
    this.removeNode(node);
    this.addToHead(node);
  }

  /**
   * Removes and returns tail node (least recently used)
   */
  removeTail() {
    const node = this.tail.prev;
    this.removeNode(node);
    return node;
  }

  put(key, value, ttl) {
    const expiresAt = ttl ? Date.now() + ttl : null;

    if (this.cache.has(key)) {
      const node = this.cache.get(key);
      node.value = value;
      node.expiresAt = expiresAt;
      this.moveToHead(node);
    } else {
      const newNode = new Node(key, value, expiresAt);
      this.cache.set(key, newNode);
      this.addToHead(newNode);

      if (this.cache.size > this.capacity) {
        const tailNode = this.removeTail();
        this.cache.delete(tailNode.key);
      }
    }
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const node = this.cache.get(key);

    // Check if expired
    if (node.expiresAt && Date.now() > node.expiresAt) {
      this.removeNode(node);
      this.cache.delete(key);
      return -1;
    }

    this.moveToHead(node);
    return node.value;
  }

  size() {
    return this.cache.size;
  }

  clear() {
    this.cache.clear();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
}

module.exports = LRUCache;
