class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  //----------------------insert--------------------->>>
  insert(word) {
    word = word.trim().toLowerCase();
    let node = this.root;

    for (let char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }
    node.isEndOfWord = true;
  }

  //----------------------search--------------------->>>
  search(word) {
    word = word.trim().toLowerCase();
    let node = this.root;

    for (let char of word) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return node.isEndOfWord;
  }

  //----------------------starts with--------------------->>>
  startsWith(prefix) {
    prefix = prefix.trim().toLowerCase();
    let node = this.root;

    for (let char of prefix) {
      if (!node.children[char]) return false;
      node = node.children[char];
    }
    return true;
  }

  //----------------------autocomplete--------------------->>>
  autocompletion(prefix) {
    prefix = prefix.trim().toLowerCase();
    let node = this.root;

    for (let char of prefix) {
      if (!node.children[char]) return [];
      node = node.children[char];
    }

    let res = [];
    this._dfs(node, prefix, res);
    return res;
  }

  //----------------------dfs helper--------------------->>>
  _dfs(node, word, res) {
    if (node.isEndOfWord) res.push(word);

    for (let char in node.children) {
      this._dfs(node.children[char], word + char, res);
    }
  }

  //----------------------delete--------------------->>>
  delete(word) {
    word = word.trim().toLowerCase();
    this._deleteHelper(this.root, word, 0);
  }

  _deleteHelper(node, word, index) {
    if (!node) return false;

    if (index === word.length) {
      if (!node.isEndOfWord) return false;
      node.isEndOfWord = false;
      return Object.keys(node.children).length === 0;
    }

    let char = word[index];
    if (!node.children[char]) return false;

    const shouldDeleteChild = this._deleteHelper(
      node.children[char],
      word,
      index + 1
    );

    if (shouldDeleteChild) {
      delete node.children[char];
      return (
        Object.keys(node.children).length === 0 &&
        !node.isEndOfWord
      );
    }

    return false;
  }
  //---------------------simple delete Method--------------->>>
simpleDelete(word) {
    word = word.trim().toLowerCase();
    let node = this.root;

    for (let char of word) {
      if (!node.children[char]) return ;
      node = node.children[char];
    }
    return node.isEndOfWord=false;
  }
  //----------------------get all words--------------------->>>
  getAllWords() {
    let res = [];
    this._dfs(this.root, "", res);
    return res;
  }

  //----------------------count words--------------------->>>
  countWords() {
    return this.getAllWords().length;
  }
}


//----------------------create trie--------------------->>>
const trie = new Trie();

//----------------------insert--------------------->>>
trie.insert("cat");
trie.insert("car");
trie.insert("cart");
trie.insert("care");
trie.insert("dog");

//----------------------search--------------------->>>
console.log(trie.search("cat"));   // true
console.log(trie.search("cow"));   // false

//----------------------startsWith--------------------->>>
console.log(trie.startsWith("ca")); // true
console.log(trie.startsWith("do")); // true
console.log(trie.startsWith("z"));  // false

//----------------------autocomplete--------------------->>>
console.log(trie.autocompletion("ca"));
// ["cat","car","cart","care"]

//----------------------delete--------------------->>>
trie.delete("cat");
console.log(trie.search("cat"));    // false
console.log(trie.search("car"));    // true

trie.delete("cart");
console.log(trie.search("cart"));   // false
console.log(trie.search("car"));    // true

//----------------------all words--------------------->>>
console.log(trie.getAllWords());
// ["car","care","dog"]

//----------------------count--------------------->>>
console.log("Word count:", trie.countWords()); // 3
