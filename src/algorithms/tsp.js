function dist3D(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

export function getTSPSteps(cities) {
  const steps = [];
  if (cities.length < 2) return steps;

  const visited = new Set([0]);
  const route = [0];
  let current = 0;
  let totalDistance = 0;

  steps.push({
    type: "start",
    route: [...route],
    activeEdge: null,
    totalDistance: 0,
    message: `Starting TSP tour at City 0 (using Nearest Neighbor heuristic).`,
  });

  while (visited.size < cities.length) {
    let nearest = -1;
    let minDist = Infinity;

    for (let i = 0; i < cities.length; i++) {
      if (visited.has(i)) continue;
      const d = dist3D(cities[current], cities[i]);
      if (d < minDist) {
        minDist = d;
        nearest = i;
      }
    }

    visited.add(nearest);
    route.push(nearest);
    totalDistance += minDist;

    steps.push({
      type: "move",
      route: [...route],
      activeEdge: [current, nearest],
      totalDistance: Number(totalDistance.toFixed(2)),
      message: `Moved from City ${current} to nearest unvisited City ${nearest} (+${minDist.toFixed(2)} units).`,
    });

    current = nearest;
  }

  const returnDist = dist3D(cities[current], cities[0]);
  totalDistance += returnDist;
  route.push(0);

  steps.push({
    type: "done",
    route: [...route],
    activeEdge: [current, 0],
    totalDistance: Number(totalDistance.toFixed(2)),
    message: `Tour complete! Returned to City 0 (+${returnDist.toFixed(2)}). Total distance: ${totalDistance.toFixed(2)}.`,
  });

  return steps;
}
