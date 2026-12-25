import React from "react";

export default function PathfindingGrid({ rows, cols, start, end, walls, visited, path, onToggleWall }) {
  const spacing = 0.9;
  const offsetX = -((cols - 1) * spacing) / 2;
  const offsetZ = -((rows - 1) * spacing) / 2;

  const getColor = (r, c) => {
    const k = `${r},${c}`;
    if (r === start[0] && c === start[1]) return "#10b981";
    if (r === end[0] && c === end[1]) return "#f43f5e";
    if (walls.has(k)) return "#334155";
    if (path.has(k)) return "#facc15";
    if (visited.has(k)) return "#38bdf8";
    return "#0f172a";
  };

  return (
    <group position={[0, -1.2, 0]}>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const k = `${r},${c}`;
          const isWall = walls.has(k);
          const isPath = path.has(k);
          const height = isWall ? 0.9 : isPath ? 0.35 : 0.16;
          const color = getColor(r, c);

          return (
            <mesh
              key={k}
              position={[offsetX + c * spacing, height / 2, offsetZ + r * spacing]}
              onClick={(e) => {
                e.stopPropagation();
                onToggleWall(r, c);
              }}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.8, height, 0.8]} />
              <meshStandardMaterial
                color={color}
                emissive={isPath || (r === start[0] && c === start[1]) || (r === end[0] && c === end[1]) ? color : "#000000"}
                emissiveIntensity={isPath ? 0.6 : 0.25}
                roughness={0.3}
                metalness={0.4}
              />
            </mesh>
          );
        })
      )}
    </group>
  );
}
