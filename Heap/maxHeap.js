class MaxHeap {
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
      if (this.heap[i] > this.heap[p]) {
        [this.heap[i], this.heap[p]] = [this.heap[p], this.heap[i]];
        i = p;
      } else break;
    }
  }

  //----------------------remove max--------------------->>>
  remove() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const max = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.heapifyDown(0);
    return max;
  }

  heapifyDown(i) {
    while (true) {
      let left = this.left(i);
      let right = this.right(i);
      let largest = i;

      if (left < this.heap.length && this.heap[left] > this.heap[largest]) {
        largest = left;
      }
      if (right < this.heap.length && this.heap[right] > this.heap[largest]) {
        largest = right;
      }

      if (largest !== i) {
        [this.heap[i], this.heap[largest]] = [this.heap[largest], this.heap[i]];
        i = largest;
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


const max = new MaxHeap();
max.insert(10);
max.insert(15);
max.insert(20);
max.insert(30);
max.insert(5);

console.log("MaxHeap:", max.heap);      // [30,20,15,10,5]
console.log("Remove max:", max.remove()); // 30
console.log("After remove:", max.heap);