export const ALGO_DOCS = {
  bubble: {
    name: "Bubble Sort",
    idea: "Repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order so the largest values 'bubble' to the end.",
    useCase: "Teaching sorting basics and detecting if a small list is already nearly sorted.",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    pseudocode: `for i from 0 to n - 1:
  for j from 0 to n - i - 2:
    if arr[j] > arr[j + 1]:
      swap(arr[j], arr[j + 1])`,
  },
  selection: {
    name: "Selection Sort",
    idea: "Finds the smallest element in the unsorted region on each pass and swaps it into its correct position at the front.",
    useCase: "When memory writes/swaps are expensive and you want at most n swaps.",
    best: "O(n²)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    pseudocode: `for i from 0 to n - 1:
  minIdx = i
  for j from i + 1 to n - 1:
    if arr[j] < arr[minIdx]:
      minIdx = j
  swap(arr[i], arr[minIdx])`,
  },
  insertion: {
    name: "Insertion Sort",
    idea: "Builds the sorted list one item at a time by sliding each new element leftward past larger elements, just like sorting playing cards.",
    useCase: "Small arrays or nearly sorted data streams (used inside Timsort).",
    best: "O(n)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    pseudocode: `for i from 1 to n - 1:
  j = i
  while j > 0 and arr[j - 1] > arr[j]:
    swap(arr[j - 1], arr[j])
    j = j - 1`,
  },
  merge: {
    name: "Merge Sort",
    idea: "Divide-and-conquer: splits the array in half recursively until single elements remain, then merges sorted halves back together.",
    useCase: "Large datasets requiring guaranteed O(n log n) performance and stability.",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    pseudocode: `function mergeSort(arr):
  if len(arr) <= 1: return arr
  mid = len(arr) / 2
  left = mergeSort(arr[0..mid])
  right = mergeSort(arr[mid..end])
  return merge(left, right)`,
  },
  quick: {
    name: "Quick Sort",
    idea: "Picks a pivot element, partitions smaller elements to its left and larger ones to its right, then recursively sorts both sides.",
    useCase: "General-purpose high-speed in-memory sorting across standard libraries.",
    best: "O(n log n)",
    avg: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n)",
    pseudocode: `function quickSort(arr, low, high):
  if low < high:
    p = partition(arr, low, high)
    quickSort(arr, low, p - 1)
    quickSort(arr, p + 1, high)`,
  },
  dijkstra: {
    name: "Dijkstra's Algorithm",
    idea: "Explores the closest unvisited node first, updating neighbor distances greedily to guarantee the shortest path in non-negative graphs.",
    useCase: "GPS navigation, network routing (OSPF), and logistics.",
    best: "O(E log V)",
    avg: "O(V²)",
    worst: "O(V²)",
    space: "O(V)",
    pseudocode: `dist[start] = 0
while queue not empty:
  u = node with smallest dist
  for each neighbor v of u:
    if dist[u] + weight(u, v) < dist[v]:
      dist[v] = dist[u] + weight(u, v)
      prev[v] = u`,
  },
  astar: {
    name: "A* Search",
    idea: "Like Dijkstra's, but adds a heuristic estimate (distance to goal) so it steers directly toward the destination instead of searching blindly.",
    useCase: "Video game pathfinding, robotics, and map routing.",
    best: "O(E)",
    avg: "O(E log V)",
    worst: "O(V²)",
    space: "O(V)",
    pseudocode: `f(n) = g(n) + h(n)
while open not empty:
  u = node with lowest f-score
  if u == end: return path
  for each neighbor v of u:
    tentativeG = g[u] + cost(u, v)
    if tentativeG < g[v]:
      g[v] = tentativeG
      f[v] = g[v] + heuristic(v, end)`,
  },
  bfs: {
    name: "Breadth-First Search (BFS)",
    idea: "Explores the graph layer by layer using a FIFO queue, guaranteeing the shortest path in unweighted grids.",
    useCase: "Social network friend degrees, web crawlers, and unweighted mazes.",
    best: "O(V + E)",
    avg: "O(V + E)",
    worst: "O(V + E)",
    space: "O(V)",
    pseudocode: `queue.push(start)
visited.add(start)
while queue not empty:
  u = queue.shift()
  if u == end: return path
  for each unvisited neighbor v:
    visited.add(v)
    queue.push(v)`,
  },
  dfs: {
    name: "Depth-First Search (DFS)",
    idea: "Dives as deep as possible down one branch using a stack before backtracking. Does not guarantee the shortest path.",
    useCase: "Maze generation, cycle detection, and topological sorting.",
    best: "O(V + E)",
    avg: "O(V + E)",
    worst: "O(V + E)",
    space: "O(V)",
    pseudocode: `stack.push(start)
while stack not empty:
  u = stack.pop()
  if u visited: continue
  visited.add(u)
  if u == end: return path
  for each neighbor v:
    stack.push(v)`,
  },
  tsp: {
    name: "Travelling Salesman (Nearest Neighbor)",
    idea: "Starts at one city and repeatedly jumps to the closest unvisited city before returning home. Fast heuristic, though not always the global optimum.",
    useCase: "Delivery route planning, circuit board drilling, and supply chains.",
    best: "O(n²)",
    avg: "O(n²)",
    worst: "O(n²)",
    space: "O(n)",
    pseudocode: `current = startCity
while unvisited cities remain:
  next = closest unvisited to current
  visit(next)
  current = next
return to startCity`,
  },
  prim: {
    name: "Prim's MST",
    idea: "Grows a Minimum Spanning Tree one node at a time by always picking the cheapest edge connecting a tree node to an outside node.",
    useCase: "Designing low-cost power grids, fiber-optic networks, and water pipelines.",
    best: "O(E log V)",
    avg: "O(V²)",
    worst: "O(V²)",
    space: "O(V)",
    pseudocode: `inTree = { startNode }
while len(inTree) < totalNodes:
  edge (u, v) = min weight edge with
                u in inTree, v not in inTree
  add edge (u, v) to MST
  inTree.add(v)`,
  },
  binary: {
    name: "Binary Search",
    idea: "Repeatedly cuts a sorted search space in half by comparing the middle element to the target, discarding the half that cannot contain it.",
    useCase: "Fast lookups in sorted databases, dictionaries, and version bisecting.",
    best: "O(1)",
    avg: "O(log n)",
    worst: "O(log n)",
    space: "O(1)",
    pseudocode: `low = 0, high = n - 1
while low <= high:
  mid = floor((low + high) / 2)
  if arr[mid] == target: return mid
  if arr[mid] < target: low = mid + 1
  else: high = mid - 1`,
  },
};
