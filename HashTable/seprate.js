class HashTable {
  constructor(size = 7) {
    this.table = new Array(size).fill(null).map(() => []);
    this.capacity = size;
    this.count = 0;
  }

  //----------------------hash--------------------->>>
  _hash(key) {
    let hash = 0;
    const prime = 31;

    if (typeof key === "number") {
      hash = key % this.capacity;
    } else {
      for (let i = 0; i < key.length; i++) {
        hash = (hash * prime + key.charCodeAt(i)) % this.capacity;
      }
    }
    return hash;
  }

  //----------------------set--------------------->>>
  set(key, value) {
    const index = this._hash(key);
    const bucket = this.table[index];

    for (let pair of bucket) {
      if (pair[0] === key) {
        pair[1] = value;
        return;
      }
    }

    bucket.push([key, value]);
    this.count++;

    if (this.loadFactor() > 0.7) {
      this._resize(this.capacity * 2);
    }
  }

  //----------------------get--------------------->>>
  get(key) {
    const index = this._hash(key);
    const bucket = this.table[index];

    for (let pair of bucket) {
      if (pair[0] === key) {
        return pair[1];
      }
    }
    return undefined;
  }

  //----------------------has--------------------->>>
  has(key) {
    return this.get(key) !== undefined;
  }

  //----------------------remove--------------------->>>
  remove(key) {
    const index = this._hash(key);
    const bucket = this.table[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.count--;
        return true;
      }
    }
    return false;
  }

  //----------------------load factor--------------------->>>
  loadFactor() {
    return this.count / this.capacity;
  }

  //----------------------resize--------------------->>>
  _resize(newCapacity) {
    const oldTable = this.table;
    this.capacity = newCapacity;
    this.table = new Array(newCapacity).fill(null).map(() => []);
    this.count = 0;

    for (let bucket of oldTable) {
      for (let [key, value] of bucket) {
        this.set(key, value);
      }
    }
  }

  //----------------------keys--------------------->>>
  keys() {
    let res = [];
    for (let bucket of this.table) {
      for (let [key] of bucket) {
        res.push(key);
      }
    }
    return res;
  }

  //----------------------values--------------------->>>
  values() {
    let res = [];
    for (let bucket of this.table) {
      for (let [, value] of bucket) {
        res.push(value);
      }
    }
    return res;
  }

  //----------------------entries--------------------->>>
  entries() {
    let res = [];
    for (let bucket of this.table) {
      for (let pair of bucket) {
        res.push(pair);
      }
    }
    return res;
  }

  //----------------------clear--------------------->>>
  clear() {
    this.table = new Array(this.capacity).fill(null).map(() => []);
    this.count = 0;
  }

  //----------------------size--------------------->>>
  size() {
    return this.count;
  }

  //----------------------print--------------------->>>
  print() {
    return this.table;
  }
}



const ht = new HashTable();

//----------------------set--------------------->>>
ht.set("apple", 10);
ht.set("banana", 20);
ht.set("orange", 30);
ht.set(42, "meaning of life");

//----------------------get--------------------->>>
console.log("apple:", ht.get("apple"));     // 10
console.log("banana:", ht.get("banana"));   // 20
console.log("missing:", ht.get("grape"));   // undefined

//----------------------has--------------------->>>
console.log("Has apple:", ht.has("apple")); // true
console.log("Has grape:", ht.has("grape")); // false

//----------------------remove--------------------->>>
ht.remove("apple");
console.log("apple after remove:", ht.get("apple")); // undefined

//----------------------keys / values--------------------->>>
console.log("Keys:", ht.keys());
console.log("Values:", ht.values());

//----------------------entries--------------------->>>
console.log("Entries:", ht.entries());

//----------------------size--------------------->>>
console.log("Size:", ht.size());

//----------------------resize test--------------------->>>
ht.set("a", 1);
ht.set("b", 2);
ht.set("c", 3);
ht.set("d", 4);
ht.set("e", 5);

console.log("After resize size:", ht.size());
console.log("Table:", ht.print());

//----------------------clear--------------------->>>
ht.clear();
console.log("After clear:", ht.print());
console.log("Size:", ht.size());
