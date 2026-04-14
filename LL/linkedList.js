class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  //----------------------insert at beginning--------------------->>>
  insertAtBeginning(val) {
    const newNode = new Node(val);
    newNode.next = this.head;
    this.head = newNode;
  }

  //----------------------insert at end--------------------->>>
  insertAtEnd(val) {
    const newNode = new Node(val);

    if (!this.head) {
      this.head = newNode;
      return;
    }

    let current = this.head;
    while (current.next) current = current.next;
    current.next = newNode;
  }

  //----------------------insert at kth--------------------->>>
  insertAtKth(k, val) {
    if (k === 1) return this.insertAtBeginning(val);

    let current = this.head;
    let count = 1;

    while (current && count < k - 1) {
      current = current.next;
      count++;
    }

    if (!current) return;

    const newNode = new Node(val);
    newNode.next = current.next;
    current.next = newNode;
  }

  //----------------------insert at middle--------------------->>>
  insertAtMid(val) {
    if (!this.head) return;

    let slow = this.head;
    let fast = this.head;

    while (fast.next && fast.next.next) {
      slow = slow.next;
      fast = fast.next.next;
    }

    const newNode = new Node(val);
    newNode.next = slow.next;
    slow.next = newNode;
  }

  //----------------------delete at beginning--------------------->>>
  deleteAtBeginning() {
    if (!this.head) return;
    this.head = this.head.next;
  }

  //----------------------delete at end--------------------->>>
  deleteAtEnd() {
    if (!this.head) return;

    if (!this.head.next) {
      this.head = null;
      return;
    }

    let current = this.head;
    while (current.next.next) current = current.next;
    current.next = null;
  }

  //----------------------delete at kth--------------------->>>
  deleteAtkth(k) {
    if (k === 1) return this.deleteAtBeginning();

    let current = this.head;
    let count = 1;

    while (current && current.next && count < k - 1) {
      current = current.next;
      count++;
    }

    if (current && current.next) {
      current.next = current.next.next;
    }
  }

  //----------------------delete at middle--------------------->>>
  deleteAtMid() {
    if (!this.head || !this.head.next) {
      this.head = null;
      return;
    }

    let slow = this.head;
    let fast = this.head;
    let prev = null;

    while (fast && fast.next) {
      prev = slow;
      slow = slow.next;
      fast = fast.next.next;
    }

    prev.next = slow.next;
  }

  //----------------------search by value--------------------->>>
  search(val) {
    let current = this.head;
    while (current) {
      if (current.val === val) return true;
      current = current.next;
    }
    return false;
  }

  //----------------------search by index--------------------->>>
  searchIndexValue(k) {
    let current = this.head;
    let count = 1;

    while (current && count < k) {
      current = current.next;
      count++;
    }

    return current ? current.val : null;
  }

  //----------------------update value--------------------->>>
  updateValue(k, val) {
    let current = this.head;
    let count = 1;

    while (current && count < k) {
      current = current.next;
      count++;
    }

    if (current) current.val = val;
  }

  //----------------------length--------------------->>>
  length() {
    let count = 0;
    let current = this.head;
    while (current) {
      count++;
      current = current.next;
    }
    return count;
  }

  //----------------------get middle--------------------->>>
  getMiddle() {
    if (!this.head) return null;

    let slow = this.head;
    let fast = this.head;

    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow.val;
  }

  //----------------------find nth from end--------------------->>>
  findNthFromEnd(n) {
    let fast = this.head;
    let slow = this.head;

    for (let i = 0; i < n; i++) {
      if (!fast) return null;
      fast = fast.next;
    }

    while (fast) {
      slow = slow.next;
      fast = fast.next;
    }
    return slow ? slow.val : null;
  }

  //----------------------remove by value--------------------->>>
  removeByValue(val) {
    if (!this.head) return;

    if (this.head.val === val) {
      this.head = this.head.next;
      return;
    }

    let current = this.head;
    while (current.next && current.next.val !== val) {
      current = current.next;
    }

    if (current.next) {
      current.next = current.next.next;
    }
  }

  //----------------------reverse--------------------->>>
  reverse() {
    let prev = null;
    let current = this.head;

    while (current) {
      let next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    this.head = prev;
  }

  //----------------------detect cycle--------------------->>>
  isCycle() {
    let slow = this.head;
    let fast = this.head;

    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
      if (slow === fast) return true;
    }
    return false;
  }

  //----------------------is palindrome--------------------->>>
  isPalindrome() {
    let arr = [];
    let current = this.head;

    while (current) {
      arr.push(current.val);
      current = current.next;
    }

    let i = 0, j = arr.length - 1;
    while (i < j) {
      if (arr[i] !== arr[j]) return false;
      i++;
      j--;
    }
    return true;
  }

  //----------------------clear--------------------->>>
  clear() {
    this.head = null;
  }

  //----------------------to array--------------------->>>
  toArray() {
    let arr = [];
    let current = this.head;
    while (current) {
      arr.push(current.val);
      current = current.next;
    }
    return arr;
  }

  //----------------------print--------------------->>>
  print() {
    return this.toArray().join("->");
  }
}





//----------------------create list--------------------->>>
const ll = new LinkedList();

//----------------------insert tests--------------------->>>
ll.insertAtBeginning(10);        // 10
ll.insertAtEnd(20);              // 10->20
ll.insertAtEnd(30);              // 10->20->30
ll.insertAtBeginning(5);         // 5->10->20->30
ll.insertAtKth(3, 15);           // 5->10->15->20->30
ll.insertAtMid(25);              // 5->10->15->25->20->30

console.log("After insertions:");
console.log(ll.print());         // 5->10->15->25->20->30

//----------------------delete tests--------------------->>>
ll.deleteAtBeginning();          // remove 5
ll.deleteAtEnd();                // remove 30
ll.deleteAtkth(2);               // remove 10
ll.deleteAtMid();                // remove middle

console.log("After deletions:");
console.log(ll.print());         // expected valid list

//----------------------search tests--------------------->>>
console.log("Search 15:", ll.search(15)); // true
console.log("Search 99:", ll.search(99)); // false

//----------------------index access--------------------->>>
console.log("Index 1:", ll.searchIndexValue(1));
console.log("Index 3:", ll.searchIndexValue(3));

//----------------------update test--------------------->>>
ll.updateValue(2, 50);
console.log("After update:");
console.log(ll.print());

//----------------------length--------------------->>>
console.log("Length:", ll.length());

//----------------------middle--------------------->>>
console.log("Middle:", ll.getMiddle());

//----------------------nth from end--------------------->>>
console.log("2nd from end:", ll.findNthFromEnd(2));

//----------------------remove by value--------------------->>>
ll.removeByValue(50);
console.log("After removeByValue:");
console.log(ll.print());

//----------------------reverse--------------------->>>
ll.reverse();
console.log("After reverse:");
console.log(ll.print());

//----------------------palindrome test--------------------->>>
const pll = new LinkedList();
pll.insertAtEnd(1);
pll.insertAtEnd(2);
pll.insertAtEnd(2);
pll.insertAtEnd(1);

console.log("Palindrome list:", pll.print());
console.log("Is palindrome:", pll.isPalindrome());

//----------------------cycle test--------------------->>>
const cl = new LinkedList();
cl.insertAtEnd(1);
cl.insertAtEnd(2);
cl.insertAtEnd(3);

// create cycle: last -> head
cl.head.next.next.next = cl.head;

console.log("Has cycle:", cl.isCycle());

//----------------------toArray & clear--------------------->>>
console.log("Array:", ll.toArray());
ll.clear();
console.log("After clear:", ll.print()); // empty

