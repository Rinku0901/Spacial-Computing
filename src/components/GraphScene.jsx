import React from "react";
import { Line, Text } from "@react-three/drei";

export default function GraphScene({ cities, edges }) {
  return (
    <group position={[0, -0.5, 0]}>
      {edges.map(([u, v], idx) => {
        const a = cities[u];
        const b = cities[v];
        if (!a || !b) return null;
        return (
          <Line
            key={idx}
            points={[
              [a.x, a.y, a.z],
              [b.x, b.y, b.z],
            ]}
            color="#38bdf8"
            lineWidth={3}
          />
        );
      })}

      {cities.map((c, idx) => (
        <group key={idx} position={[c.x, c.y, c.z]}>
          <mesh castShadow>
            <sphereGeometry args={[0.36, 24, 24]} />
            <meshStandardMaterial
              color={idx === 0 ? "#10b981" : "#f59e0b"}
              emissive={idx === 0 ? "#10b981" : "#f59e0b"}
              emissiveIntensity={0.5}
              roughness={0.2}
              metalness={0.5}
            />
          </mesh>
          <Text position={[0, 0.6, 0]} fontSize={0.32} color="#f8fafc">
            {`C${idx}`}
          </Text>
        </group>
      ))}
    </group>
  );
}
