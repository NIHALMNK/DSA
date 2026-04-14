class Graph {
  constructor() {
    this.adj = {};
  }

  //----------------------add vertex--------------------->>>
  addVertex(v) {
    if (!this.adj[v]) {
      this.adj[v] = new Set();
    }
  }

  //----------------------add edge--------------------->>>
  addEdge(v1, v2) {
    if (!this.adj[v1]) this.addVertex(v1);
    if (!this.adj[v2]) this.addVertex(v2);

    this.adj[v1].add(v2);
    this.adj[v2].add(v1);
  }

  //----------------------print graph--------------------->>>
  printGraph() {
    for (let v in this.adj) {
      console.log(v, "->", [...this.adj[v]].join(","));
    }
  }

  //----------------------bfs--------------------->>>
  bfs(start) {
    if (!this.adj[start]) return [];

    let queue = [start];
    let visited = new Set([start]);
    let res = [];

    while (queue.length) {
      let v = queue.shift();
      res.push(v);

      for (let n of this.adj[v]) {
        if (!visited.has(n)) {
          visited.add(n);
          queue.push(n);
        }
      }
    }
    return res;
  }

  //----------------------dfs--------------------->>>
  dfs(start) {
    if (!this.adj[start]) return [];

    let stack = [start];
    let visited = new Set([start]);
    let res = [];

    while (stack.length) {
      let v = stack.pop();
      res.push(v);

      for (let n of this.adj[v]) {
        if (!visited.has(n)) {
          visited.add(n);
          stack.push(n);
        }
      }
    }
    return res;
  }

  //----------------------shortest path (unweighted)--------------------->>>
  shortestPath(start, end) {
    if (!this.adj[start] || !this.adj[end]) return [];

    let queue = [start];
    let visited = new Set([start]);
    let parent = {};
    parent[start] = null;

    while (queue.length) {
      let v = queue.shift();

      if (v === end) break;

      for (let n of this.adj[v]) {
        if (!visited.has(n)) {
          visited.add(n);
          parent[n] = v;
          queue.push(n);
        }
      }
    }

    if (!(end in parent)) return [];

    let path = [];
    let curr = end;

    while (curr !== null) {
      path.push(curr);
      curr = parent[curr];
    }

    return path.reverse();
  }
}

//----------------------test--------------------->>>
const g = new Graph();

g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");

g.addEdge("A", "B");
g.addEdge("C", "B");
g.addEdge("C", "D");
g.addEdge("D", "A");

g.printGraph();

console.log(g.bfs("A"));
console.log(g.dfs("A"));
console.log(g.shortestPath("A", "C")); // A -> D -> C
