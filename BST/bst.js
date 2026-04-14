class Node {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

class Bst {
  constructor() {
    this.root = null;
  }

  //----------------------insert--------------------->>>
  insert(val) {
    const newNode = new Node(val);

    if (!this.root) {
      this.root = newNode;
      return;
    }

    let current = this.root;

    while (true) {
      if (val < current.val) {
        if (!current.left) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  //----------------------search--------------------->>>
  search(val) {
    let current = this.root;
    while (current) {
      if (current.val === val) return true;
      current = val < current.val ? current.left : current.right;
    }
    return false;
  }

  //----------------------min--------------------->>>
  min(node = this.root) {
    if (!node) return null;
    while (node.left) node = node.left;
    return node;
  }

  //----------------------max--------------------->>>
  max(node = this.root) {
    if (!node) return null;
    while (node.right) node = node.right;
    return node;
  }

  //----------------------inorder--------------------->>>
  inorder(node = this.root) {
    if (!node) return;
    this.inorder(node.left);
    console.log(node.val);
    this.inorder(node.right);
  }

  //----------------------preorder--------------------->>>
  preorder(node = this.root) {
    if (!node) return;
    console.log(node.val);
    this.preorder(node.left);
    this.preorder(node.right);
  }

  //----------------------postorder--------------------->>>
  postorder(node = this.root) {
    if (!node) return;
    this.postorder(node.left);
    this.postorder(node.right);
    console.log(node.val);
  }

  //----------------------level order--------------------->>>
  levelOrder() {
    if (!this.root) return;
    let queue = [this.root];

    while (queue.length) {
      let node = queue.shift();
      console.log(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  //----------------------is valid bst--------------------->>>
  isValid(node = this.root, min = -Infinity, max = Infinity) {
    if (!node) return true;

    if (node.val <= min || node.val >= max) return false;

    return (
      this.isValid(node.left, min, node.val) &&
      this.isValid(node.right, node.val, max)
    );
  }

  //----------------------depth--------------------->>>
  depth(node = this.root) {
    if (!node) return 0;
    return 1 + Math.max(this.depth(node.left), this.depth(node.right));
  }

  //----------------------closest value--------------------->>>
  closest(target) {
    let current = this.root;
    let closest = current.val;

    while (current) {
      if (Math.abs(target - current.val) < Math.abs(target - closest)) {
        closest = current.val;
      }

      if (target < current.val) current = current.left;
      else if (target > current.val) current = current.right;
      else break;
    }

    return closest;
  }

  //----------------------is balanced--------------------->>>
  isBalanced(node = this.root) {
    function height(node) {
      if (!node) return 0;

      let left = height(node.left);
      let right = height(node.right);

      if (left === -1 || right === -1 || Math.abs(left - right) > 1) {
        return -1;
      }

      return Math.max(left, right) + 1;
    }

    return height(node) !== -1;
  }

  //----------------------kth largest--------------------->>>
  kthLargest(k) {
    let count = 0;
    let result = null;

    function reverseInorder(node) {
      if (!node || result !== null) return;

      reverseInorder(node.right);
      count++;
      if (count === k) {
        result = node.val;
        return;
      }
      reverseInorder(node.left);
    }

    reverseInorder(this.root);
    return result;
  }

  //----------------------delete--------------------->>>
  delete(val) {
    function remove(node, val) {
      if (!node) return null;

      if (val < node.val) {
        node.left = remove(node.left, val);
        return node;
      }

      if (val > node.val) {
        node.right = remove(node.right, val);
        return node;
      }

      if (!node.left && !node.right) return null;
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      let successor = node.right;
      while (successor.left) successor = successor.left;

      node.val = successor.val;
      node.right = remove(node.right, successor.val);
      return node;
    }

    this.root = remove(this.root, val);
  }
}

//----------------------create bst--------------------->>>
const bst = new Bst();

bst.insert(8);
bst.insert(5);
bst.insert(12);
bst.insert(2);
bst.insert(7);
bst.insert(16);
bst.insert(6);
bst.insert(13);
bst.insert(20);

/*
            8
         /     \
        5       12
      /   \        \
     2     7        16
          /        /  \
         6        13  20
*/

//----------------------search--------------------->>>
console.log("Search 7:", bst.search(7));     // true
console.log("Search 100:", bst.search(100)); // false

//----------------------min & max--------------------->>>
console.log("Min:", bst.min().val); // 2
console.log("Max:", bst.max().val); // 20

//----------------------traversals--------------------->>>
console.log("\nInorder (sorted):");
bst.inorder(); 
// 2 5 6 7 8 12 13 16 20

console.log("\nPreorder:");
bst.preorder();
// 8 5 2 7 6 12 16 13 20

console.log("\nPostorder:");
bst.postorder();
// 2 6 7 5 13 20 16 12 8

console.log("\nLevel Order:");
bst.levelOrder();
// 8 5 12 2 7 16 6 13 20

//----------------------depth--------------------->>>
console.log("\nDepth:", bst.depth()); // 4

//----------------------is valid bst--------------------->>>
console.log("Is valid BST:", bst.isValid()); // true

//----------------------closest value--------------------->>>
console.log("Closest to 14:", bst.closest(14)); // 13 or 16
console.log("Closest to 1:", bst.closest(1));   // 2
console.log("Closest to 21:", bst.closest(21)); // 20

//----------------------is balanced--------------------->>>
console.log("Is balanced:", bst.isBalanced()); // false

//----------------------kth largest--------------------->>>
console.log("1st largest:", bst.kthLargest(1)); // 20
console.log("2nd largest:", bst.kthLargest(2)); // 16
console.log("3rd largest:", bst.kthLargest(3)); // 13
console.log("5th largest:", bst.kthLargest(5)); // 8

//----------------------delete leaf--------------------->>>
bst.delete(6);
console.log("\nAfter deleting leaf (6):");
bst.inorder(); 
// 2 5 7 8 12 13 16 20

//----------------------delete node with one child--------------------->>>
bst.delete(7);
console.log("\nAfter deleting node with one child (7):");
bst.inorder(); 
// 2 5 8 12 13 16 20

//----------------------delete node with two children--------------------->>>
bst.delete(12);
console.log("\nAfter deleting node with two children (12):");
bst.inorder(); 
// 2 5 8 13 16 20

//----------------------final checks--------------------->>>
console.log("Is valid BST after deletes:", bst.isValid()); // true
console.log("Final depth:", bst.depth());
console.log("Final level order:");
bst.levelOrder();
