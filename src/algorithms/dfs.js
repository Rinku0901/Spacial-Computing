export function getDFSSteps(rows, cols, start, end, wallsSet) {
  const steps = [];
  const stack = [start];
  const visited = new Set();
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  let visitedCount = 0;

  while (stack.length > 0) {
    const [r, c] = stack.pop();
    const k = `${r},${c}`;
    if (visited.has(k)) continue;
    visited.add(k);
    visitedCount++;
    steps.push({
      type: "visit",
      node: [r, c],
      visitedCount,
      pathLength: 0,
      message: `DFS diving deep into (${r}, ${c}).`,
    });
    if (r === end[0] && c === end[1]) break;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      const nk = `${nr},${nc}`;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || wallsSet.has(nk) || visited.has(nk)) continue;
      if (!prev[nr][nc]) prev[nr][nc] = [r, c];
      stack.push([nr, nc]);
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
    steps.push({ type: "path", node: p, visitedCount, pathLength: i + 1, message: `DFS path step ${i + 1} at (${p[0]}, ${p[1]}).` });
  });
  return steps;
}
