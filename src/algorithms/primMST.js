function dist3D(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

export function getPrimMSTSteps(cities) {
  const steps = [];
  if (cities.length < 2) return steps;
  const inTree = new Set([0]);
  const edges = [];
  let totalWeight = 0;

  steps.push({
    type: "start",
    edges: [],
    totalDistance: 0,
    message: "Starting Prim's MST from Node 0.",
  });

  while (inTree.size < cities.length) {
    let bestU = -1, bestV = -1, minDist = Infinity;
    for (const u of inTree) {
      for (let v = 0; v < cities.length; v++) {
        if (inTree.has(v)) continue;
        const d = dist3D(cities[u], cities[v]);
        if (d < minDist) {
          minDist = d;
          bestU = u;
          bestV = v;
        }
      }
    }
    inTree.add(bestV);
    edges.push([bestU, bestV]);
    totalWeight += minDist;
    steps.push({
      type: "edge",
      edges: [...edges],
      totalDistance: Number(totalWeight.toFixed(2)),
      message: `Added minimum edge Node ${bestU} ↔ Node ${bestV} (+${minDist.toFixed(2)}).`,
    });
  }
  return steps;
}
