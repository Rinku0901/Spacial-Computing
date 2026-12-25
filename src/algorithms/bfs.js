export function getBFSSteps(rows, cols, start, end, wallsSet) {
  const steps = [];
  const queue = [start];
  const visited = new Set([`${start[0]},${start[1]}`]);
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  let visitedCount = 0;

  while (queue.length > 0) {
    const [r, c] = queue.shift();
    visitedCount++;
    steps.push({
      type: "visit",
      node: [r, c],
      visitedCount,
      pathLength: 0,
      message: `BFS exploring node (${r}, ${c}) layer by layer.`,
    });
    if (r === end[0] && c === end[1]) break;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      const k = `${nr},${nc}`;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || wallsSet.has(k) || visited.has(k)) continue;
      visited.add(k);
      prev[nr][nc] = [r, c];
      queue.push([nr, nc]);
    }
  }

  const path = [];
  let curr = end;
  while (curr && visited.has(`${end[0]},${end[1]}`)) {
    path.unshift(curr);
    if (curr[0] === start[0] && curr[1] === start[1]) break;
    curr = prev[curr[0]][curr[1]];
  }
  path.forEach((p, i) => {
    steps.push({ type: "path", node: p, visitedCount, pathLength: i + 1, message: `Shortest path step ${i + 1} at (${p[0]}, ${p[1]}).` });
  });
  return steps;
}
