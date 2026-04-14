class HashTable {
  constructor(size = 7) {
    this.table = new Array(size).fill(null);
    this.capacity = size;
    this.count = 0;
    this.DELETED = "__DELETED__";
  }

  //----------------------hash--------------------->>>
  _hash(key) {
    let hash = 0;
    const prime = 31;

    if (typeof key === "number") {
      return Math.abs(key) % this.capacity;
    }

    for (let i = 0; i < key.length; i++) {
      hash = (hash * prime + key.charCodeAt(i)) % this.capacity;
    }
    return hash;
  }

  //----------------------set--------------------->>>
  set(key, value) {
    if (this.loadFactor() > 0.5) {
      this._resize(this.capacity * 2 + 1); // keep odd
    }

    const base = this._hash(key);
    let firstDeleted = -1;

    for (let i = 0; i < this.capacity; i++) {
      const index = (base + i * i) % this.capacity;

      if (this.table[index] === null) {
        const target = firstDeleted !== -1 ? firstDeleted : index;
        this.table[target] = [key, value];
        this.count++;
        return;
      }

      if (this.table[index] === this.DELETED && firstDeleted === -1) {
        firstDeleted = index;
      }

      if (this.table[index] !== this.DELETED && this.table[index][0] === key) {
        this.table[index][1] = value;
        return;
      }
    }

    throw new Error("Hash table is full");
  }

  //----------------------get--------------------->>>
  get(key) {
    const base = this._hash(key);

    for (let i = 0; i < this.capacity; i++) {
      const index = (base + i * i) % this.capacity;

      if (this.table[index] === null) return undefined;

      if (this.table[index] !== this.DELETED && this.table[index][0] === key) {
        return this.table[index][1];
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
    const base = this._hash(key);

    for (let i = 0; i < this.capacity; i++) {
      const index = (base + i * i) % this.capacity;

      if (this.table[index] === null) return false;

      if (this.table[index] !== this.DELETED && this.table[index][0] === key) {
        this.table[index] = this.DELETED;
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
    this.table = new Array(newCapacity).fill(null);
    this.count = 0;

    for (let slot of oldTable) {
      if (slot && slot !== this.DELETED) {
        this.set(slot[0], slot[1]);
      }
    }
  }

  //----------------------keys--------------------->>>
  keys() {
    return this.table
      .filter(slot => slot && slot !== this.DELETED)
      .map(slot => slot[0]);
  }

  //----------------------values--------------------->>>
  values() {
    return this.table
      .filter(slot => slot && slot !== this.DELETED)
      .map(slot => slot[1]);
  }

  //----------------------clear--------------------->>>
  clear() {
    this.table = new Array(this.capacity).fill(null);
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



const ht = new HashTable(7);

ht.set("apple", 10);
ht.set("banana", 20);
ht.set("grape", 30);

console.log(ht.print());

console.log("banana:", ht.get("banana")); // 20

ht.remove("banana");
console.log(ht.print());

ht.set("banana", 99); // reuse deleted slot
console.log(ht.print());

console.log("banana:", ht.get("banana")); // 99
console.log("keys:", ht.keys());
console.log("values:", ht.values());
