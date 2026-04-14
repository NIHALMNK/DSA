class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}

class Dll {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  //----------------------insert at head--------------------->>>
  insertAtHead(val) {
    const newNode = new Node(val);

    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.size++;
  }

  //----------------------insert at tail--------------------->>>
  insertAtTail(val) {
    if (!this.tail) {
      this.insertAtHead(val);
      return;
    }

    const newNode = new Node(val);
    this.tail.next = newNode;
    newNode.prev = this.tail;
    this.tail = newNode;
    this.size++;
  }

  //----------------------insert at kth--------------------->>>
  insertAtKth(k, val) {
    if (k <= 1) return this.insertAtHead(val);
    if (k > this.size + 1) return;

    if (k === this.size + 1) {
      this.insertAtTail(val);
      return;
    }

    let current = this.head;
    let count = 1;

    while (current && count < k) {
      current = current.next;
      count++;
    }

    const newNode = new Node(val);
    newNode.prev = current.prev;
    newNode.next = current;
    current.prev.next = newNode;
    current.prev = newNode;
    this.size++;
  }

  //----------------------insert at middle--------------------->>>
  insertAtMid(val) {
    if (!this.head) {
      this.insertAtHead(val);
      return;
    }

    let slow = this.head;
    let fast = this.head;

    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }

    const newNode = new Node(val);
    newNode.prev = slow.prev;
    newNode.next = slow;

    if (slow.prev) slow.prev.next = newNode;
    slow.prev = newNode;

    if (slow === this.head) this.head = newNode;
    this.size++;
  }

  //----------------------delete at head--------------------->>>
  deleteAtHead() {
    if (!this.head) return;

    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      this.head = this.head.next;
      this.head.prev = null;
    }
    this.size--;
  }

  //----------------------delete at tail--------------------->>>
  deleteAtTail() {
    if (!this.tail) return;

    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      this.tail = this.tail.prev;
      this.tail.next = null;
    }
    this.size--;
  }

  //----------------------delete at kth--------------------->>>
  deleteAtKth(k) {
    if (k < 1 || k > this.size) return;
    if (k === 1) return this.deleteAtHead();
    if (k === this.size) return this.deleteAtTail();

    let current = this.head;
    let count = 1;

    while (current && count < k) {
      current = current.next;
      count++;
    }

    current.prev.next = current.next;
    current.next.prev = current.prev;
    this.size--;
  }

  //----------------------search--------------------->>>
  search(val) {
    let current = this.head;
    while (current) {
      if (current.val === val) return true;
      current = current.next;
    }
    return false;
  }

  //----------------------update at kth--------------------->>>
  update(k, val) {
    if (k < 1 || k > this.size) return;

    let current = this.head;
    let count = 1;

    while (count < k) {
      current = current.next;
      count++;
    }
    current.val = val;
  }

  //----------------------reverse--------------------->>>
  reverse() {
    let current = this.head;
    let temp = null;

    while (current) {
      temp = current.prev;
      current.prev = current.next;
      current.next = temp;
      current = current.prev;
    }

    temp = this.head;
    this.head = this.tail;
    this.tail = temp;
  }

  //----------------------is palindrome--------------------->>>
  isPalindrome() {
    let left = this.head;
    let right = this.tail;

    while (left && right && left !== right && right.next !== left) {
      if (left.val !== right.val) return false;
      left = left.next;
      right = right.prev;
    }
    return true;
  }

  //----------------------clear--------------------->>>
  clear() {
    this.head = this.tail = null;
    this.size = 0;
  }

  //----------------------print forward--------------------->>>
  printForward() {
    let res = [];
    let current = this.head;
    while (current) {
      res.push(current.val);
      current = current.next;
    }
    return res.join(" <-> ");
  }

  //----------------------print backward--------------------->>>
  printBackward() {
    let res = [];
    let current = this.tail;
    while (current) {
      res.push(current.val);
      current = current.prev;
    }
    return res.join(" <-> ");
  }

  //----------------------length--------------------->>>
  length() {
    return this.size;
  }
}




//----------------------create dll--------------------->>>
const dll = new Dll();

//----------------------insert tests--------------------->>>
dll.insertAtHead(10);      // 10
dll.insertAtTail(20);      // 10 <-> 20
dll.insertAtTail(30);      // 10 <-> 20 <-> 30
dll.insertAtHead(5);       // 5 <-> 10 <-> 20 <-> 30
dll.insertAtKth(3, 15);    // 5 <-> 10 <-> 15 <-> 20 <-> 30
dll.insertAtMid(25);       // insert near middle

console.log("After insertions (forward):");
console.log(dll.printForward());

console.log("After insertions (backward):");
console.log(dll.printBackward());

console.log("Size:", dll.length());

//----------------------delete tests--------------------->>>
dll.deleteAtHead();        // remove 5
dll.deleteAtTail();        // remove last
dll.deleteAtKth(2);        // remove kth

console.log("\nAfter deletions:");
console.log(dll.printForward());
console.log("Size:", dll.length());

//----------------------search tests--------------------->>>
console.log("\nSearch 20:", dll.search(20)); // true
console.log("Search 99:", dll.search(99));   // false

//----------------------update test--------------------->>>
dll.update(2, 50);
console.log("\nAfter update:");
console.log(dll.printForward());

//----------------------reverse test--------------------->>>
dll.reverse();
console.log("\nAfter reverse:");
console.log(dll.printForward());
console.log("Backward check:");
console.log(dll.printBackward());

//----------------------palindrome test--------------------->>>
const pdll = new Dll();
pdll.insertAtTail(1);
pdll.insertAtTail(2);
pdll.insertAtTail(3);
pdll.insertAtTail(2);
pdll.insertAtTail(1);

console.log("\nPalindrome DLL:");
console.log(pdll.printForward());
console.log("Is palindrome:", pdll.isPalindrome());

//----------------------non-palindrome--------------------->>>
pdll.insertAtTail(9);
console.log("Is palindrome after change:", pdll.isPalindrome());

//----------------------clear test--------------------->>>
dll.clear();
console.log("\nAfter clear:");
console.log(dll.printForward());
console.log("Size:", dll.length());
