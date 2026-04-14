class Stack {
  constructor() {
    this.q1 = [];
    this.q2 = [];
  }

  //----------------------push--------------------->>>
  
  push(value) {
    this.q1.push(value);
  }

  //----------------------pop--------------------->>>
  pop() {
    if (this.isEmpty()) return null;

    while (this.q1.length > 1) {
      this.q2.push(this.q1.shift());
    }

    const popped = this.q1.shift();

    while (this.q2.length) {
      this.q1.push(this.q2.shift());
    }

    return popped;
  }

  //----------------------peek--------------------->>>
  peek() {
    if (this.isEmpty()) return null;
    return this.q1[this.q1.length - 1];
  }

  //----------------------size--------------------->>>
  size() {
    return this.q1.length;
  }

  //----------------------is empty--------------------->>>
  isEmpty() {
    return this.q1.length === 0;
  }

  //----------------------print--------------------->>>
  print() {
    return this.q1.join(" ");
  }
}


//----------------------create stack--------------------->>>
const stack = new Stack();

//----------------------push--------------------->>>
stack.push(10);
stack.push(20);
stack.push(30);
stack.push(40);
stack.push(50);

console.log("Stack:", stack.print()); // 10 20 30 40 50

//----------------------peek--------------------->>>
console.log("Peek:", stack.peek()); // 50

//----------------------pop--------------------->>>
console.log("Pop:", stack.pop()); // 50
console.log("Pop:", stack.pop()); // 40
console.log("Pop:", stack.pop()); // 30

console.log("Stack now:", stack.print()); // 10 20

//----------------------size & empty--------------------->>>
console.log("Size:", stack.size()); // 2
console.log("Is Empty:", stack.isEmpty()); // false

//----------------------clear pops--------------------->>>
console.log("Pop:", stack.pop()); // 20
console.log("Pop:", stack.pop()); // 10
console.log("Pop empty:", stack.pop()); // null
