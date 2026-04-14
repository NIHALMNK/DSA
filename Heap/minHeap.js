class MinHeap {
  constructor() {
    this.heap = [];
  }

  //----------------------index helpers--------------------->>>
  parent(i) { return Math.floor((i - 1) / 2); }
  left(i) { return 2 * i + 1; }
  right(i) { return 2 * i + 2; }

  //----------------------insert--------------------->>>
  insert(val) {
    this.heap.push(val);
    this.heapifyUp(this.heap.length - 1);
  }

  heapifyUp(i) {
    while (i > 0) {
      let p = this.parent(i);
      if (this.heap[i] < this.heap[p]) {
        [this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]];
        i = p;
      } else break;
    }
  }

  //----------------------remove min--------------------->>>
  remove() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);
    return min;
  }

  heapifyDown(i) {
    while (true) {
      let left = this.left(i);
      let right = this.right(i);
      let smallest = i;

      if (left < this.heap.length && this.heap[left] < this.heap[smallest]) {
        smallest = left;
      }
      if (right < this.heap.length && this.heap[right] < this.heap[smallest]) {
        smallest = right;
      }

      if (smallest !== i) {
        [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
        i = smallest;
      } else break;
    }
  }

  //----------------------build heap--------------------->>>
  build(arr) {
    this.heap = arr;
    for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
      this.heapifyDown(i);
    }
    return this.heap;
  }
}



const min = new MinHeap();
min.insert(10);
min.insert(15);
min.insert(20);
min.insert(30);
min.insert(5);

console.log("MinHeap:", min.heap);      // [5,10,20,30,15]
console.log("Remove min:", min.remove()); // 5
console.log("After remove:", min.heap);
