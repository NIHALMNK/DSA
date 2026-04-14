const DELETED = Symbol("deleted")

class HashTable {
  constructor(size = 7) {
    this.table = new Array(size)
    this.size = size
    this.count = 0
  }

  _hash(key) {
    let hash = 0
    const prime = 31

    if (typeof key === "number") {
      return Math.abs(key) % this.size
    }

    if (typeof key === "string") {
      for (let i = 0; i < key.length; i++) {
        hash = (hash * prime + key.charCodeAt(i)) % this.size
      }
      return hash
    }

    throw new Error("Invalid key type")
  }

  set(key, value) {
    if (this.count >= this.size) {
      throw new Error("Hash table is full")
    }

    let index = this._hash(key)
    let firstDeleted = -1

    while (this.table[index] !== undefined) {
      if (this.table[index] !== DELETED && this.table[index][0] === key) {
        this.table[index][1] = value
        return
      }

      if (this.table[index] === DELETED && firstDeleted === -1) {
        firstDeleted = index
      }

      index = (index + 1) % this.size
    }

    const insertIndex = firstDeleted !== -1 ? firstDeleted : index
    this.table[insertIndex] = [key, value]
    this.count++
  }

  get(key) {
    let index = this._hash(key)
    let start = index

    while (this.table[index] !== undefined) {
      if (this.table[index] !== DELETED && this.table[index][0] === key) {
        return this.table[index][1]
      }
      index = (index + 1) % this.size
      if (index === start) break
    }

    return undefined
  }

  remove(key) {
    let index = this._hash(key)
    let start = index

    while (this.table[index] !== undefined) {
      if (this.table[index] !== DELETED && this.table[index][0] === key) {
        this.table[index] = DELETED
        this.count--
        return true
      }
      index = (index + 1) % this.size
      if (index === start) break
    }

    return false
  }

  print() {
    return this.table
  }
}
