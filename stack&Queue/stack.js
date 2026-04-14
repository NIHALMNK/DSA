class Stack {
  constructor() {
    this.stack = [];
  }

  //----------------------push--------------------->>>
  push(value) {
    this.stack.push(value);
  }

  //----------------------pop--------------------->>>
  pop() {
    if (this.isEmpty()) return null;
    return this.stack.pop();
  }

  //----------------------peek--------------------->>>
  peek() {
    if (this.isEmpty()) return null;
    return this.stack[this.stack.length - 1];
  }

  //----------------------is empty--------------------->>>
  isEmpty() {
    return this.stack.length === 0;
  }

  //----------------------size--------------------->>>
  size() {
    return this.stack.length;
  }

  //----------------------print--------------------->>>
  print() {
    return this.isEmpty() ? [] : [...this.stack];
  }
}


const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);
stack.push(40);
stack.push(50);

console.log("Stack:", stack.print()); // [10,20,30,40,50]

console.log("Pop:", stack.pop());    // 50
console.log("Pop:", stack.pop());    // 40

console.log("Stack:", stack.print()); // [10,20,30]

console.log("Peek:", stack.peek());   // 30
console.log("Size:", stack.size());   // 3
console.log("Is Empty:", stack.isEmpty()); // false

stack.pop();
stack.pop();
stack.pop();

console.log("Pop empty:", stack.pop()); // null
console.log("Is Empty:", stack.isEmpty()); // true
