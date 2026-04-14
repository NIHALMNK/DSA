class Queue {
  constructor() {
    this.queue = [];
  }

  //----------------------enqueue--------------------->>>
  enqueue(value) {
    this.queue.push(value);
  }

  //----------------------dequeue--------------------->>>
  dequeue() {
    if (this.isEmpty()) return null;
    return this.queue.shift();
  }

  //----------------------front--------------------->>>
  front() {
    if (this.isEmpty()) return null;
    return this.queue[0];
  }

  //----------------------rear--------------------->>>
  rear() {
    if (this.isEmpty()) return null;
    return this.queue[this.queue.length - 1];
  }

  //----------------------is empty--------------------->>>
  isEmpty() {
    return this.queue.length === 0;
  }

  //----------------------size--------------------->>>
  size() {
    return this.queue.length;
  }

  //----------------------clear--------------------->>>
  clear() {
    this.queue = [];
  }

  //----------------------print--------------------->>>
  print() {
    return this.queue.join(" <- ");
  }
}



//----------------------create queue--------------------->>>
const q = new Queue();

//----------------------enqueue--------------------->>>
q.enqueue(10);
q.enqueue(20);
q.enqueue(30);

console.log("Queue:", q.print()); // 10 <- 20 <- 30

//----------------------front & rear--------------------->>>
console.log("Front:", q.front()); // 10
console.log("Rear:", q.rear());   // 30

//----------------------dequeue--------------------->>>
console.log("Dequeue:", q.dequeue()); // 10
console.log("Queue:", q.print());     // 20 <- 30

//----------------------size--------------------->>>
console.log("Size:", q.size()); // 2

//----------------------is empty--------------------->>>
console.log("Is Empty:", q.isEmpty()); // false

//----------------------clear--------------------->>>
q.clear();
console.log("After clear:", q.print()); // empty
console.log("Is Empty:", q.isEmpty());  // true
