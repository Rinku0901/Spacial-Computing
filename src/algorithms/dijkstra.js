export function getDijkstraSteps(rows, cols, start, end, wallsSet) {
  const steps = [];
  const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
  const visited = new Set();
  const key = (r, c) => `${r},${c}`;

  dist[start[0]][start[1]] = 0;
  const queue = [{ r: start[0], c: start[1], d: 0 }];
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  let visitedCount = 0;

  while (queue.length > 0) {
    queue.sort((a, b) => a.d - b.d);
    const { r, c, d } = queue.shift();
    const k = key(r, c);
    if (visited.has(k)) continue;
    visited.add(k);
    visitedCount++;

    steps.push({
      type: "visit",
      node: [r, c],
      visitedCount,
      pathLength: 0,
      message: `Visiting node (${r}, ${c}) with current shortest distance${d}.`,
    });

    if (r === end[0] && c === end[1]) break;

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (wallsSet.has(key(nr, nc))) continue;
      if (d + 1 < dist[nr][nc]) {
        dist[nr][nc] = d + 1;
        prev[nr][nc] = [r, c];
        queue.push({ r: nr, c: nc, d: d + 1 });
      }
    }
  }

  const path = [];
  let curr = end;
  while (curr && dist[end[0]][end[1]] !== Infinity) {
    path.unshift(curr);
    if (curr[0] === start[0] && curr[1] === start[1]) break;
    curr = prev[curr[0]][curr[1]];
  }

  for (let i = 0; i < path.length; i++) {
    steps.push({
      type: "path",
      node: path[i],
      visitedCount,
      pathLength: i + 1,
      message: `Tracing shortest path step ${i + 1} at (${path[i][0]},${path[i][1]}).`,
    });
  }

  if (path.length === 0) {
    steps.push({
      type: "done",
      visitedCount,
      pathLength: 0,
      message: "No path found! The destination is completely blocked by walls.",
    });
  }

  return steps;
}
