export function getAStarSteps(rows, cols, start, end, wallsSet) {
  const steps = [];
  const h = (r, c) => Math.abs(r - end[0]) + Math.abs(c - end[1]);
  const gScore = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
  const visited = new Set();
  const key = (r, c) => `${r},${c}`;

  gScore[start[0]][start[1]] = 0;
  const open = [{ r: start[0], c: start[1], f: h(start[0], start[1]) }];
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  let visitedCount = 0;

  while (open.length > 0) {
    open.sort((a, b) => a.f - b.f);
    const { r, c, f } = open.shift();
    const k = key(r, c);
    if (visited.has(k)) continue;
    visited.add(k);
    visitedCount++;
    steps.push({
      type: "visit",
      node: [r, c],
      visitedCount,
      pathLength: 0,
      message: `A* visiting (${r}, ${c}) with f-score ${f} (g=${gScore[r][c]}, h=${h(r, c)}).`,
    });
    if (r === end[0] && c === end[1]) break;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || wallsSet.has(key(nr, nc))) continue;
      const tentativeG = gScore[r][c] + 1;
      if (tentativeG < gScore[nr][nc]) {
        gScore[nr][nc] = tentativeG;
        prev[nr][nc] = [r, c];
        open.push({ r: nr, c: nc, f: tentativeG + h(nr, nc) });
      }
    }
  }

  const path = [];
  let curr = end;
  while (curr && gScore[end[0]][end[1]] !== Infinity) {
    path.unshift(curr);
    if (curr[0] === start[0] && curr[1] === start[1]) break;
    curr = prev[curr[0]][curr[1]];
  }
  path.forEach((p, i) => {
    steps.push({ type: "path", node: p, visitedCount, pathLength: i + 1, message: `A* optimal path step ${i + 1} at (${p[0]}, ${p[1]}).` });
  });
  return steps;
}
