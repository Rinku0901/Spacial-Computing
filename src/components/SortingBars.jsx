import React from "react";
import { Text } from "@react-three/drei";

export default function SortingBars({ array, activeIndices, swapIndices, sortedIndices }) {
  const spacing = 0.7;
  const startX = -((array.length - 1) * spacing) / 2;

  const getColor = (index) => {
    if (sortedIndices.includes(index)) return "#10b981"; // Emerald
    if (swapIndices.includes(index)) return "#f43f5e";   // Rose red
    if (activeIndices.includes(index)) return "#f59e0b"; // Amber
    return "#38bdf8";                                    // Cyan
  };

  return (
    <group position={[0, -2, 0]}>
      {/* Floor plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[18, 12]} />
        <meshStandardMaterial color="#0f172a" roughness={0.8} metalness={0.2} />
      </mesh>

      {array.map((value, idx) => {
        const height = value * 0.12 + 0.35;
        const color = getColor(idx);
        const isHighlighted = activeIndices.includes(idx) || swapIndices.includes(idx);
        const xPos = startX + idx * spacing;

        return (
          <group key={idx} position={[xPos, 0, 0]}>
            {/* 3D Pillar */}
            <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.5, height, 0.5]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={isHighlighted ? 0.65 : 0.18}
                roughness={0.25}
                metalness={0.45}
              />
            </mesh>

            {/* Value number floating above the pillar */}
            <Text
              position={[0, height + 0.32, 0]}
              fontSize={0.28}
              color={isHighlighted ? "#ffffff" : "#e2e8f0"}
              anchorX="center"
              anchorY="middle"
              outlineWidth={0.02}
              outlineColor="#020617"
            >
              {value}
            </Text>

            {/* Index label on the floor in front of each pillar */}
            <Text
              position={[0, 0.04, 0.55]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={0.18}
              color="#94a3b8"
              anchorX="center"
              anchorY="middle"
            >
              {idx}
            </Text>
          </group>
        );
      })}
    </group>
  );
}
