import React, { useEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Grid, Text } from "@react-three/drei";
import SortingBars from "./SortingBars";
import PathfindingGrid from "./PathfindingGrid";
import GraphScene from "./GraphScene";

function CameraRig({ preset }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    if (preset === "top") {
      camera.position.set(0, 12.5, 0.1);
    } else if (preset === "front") {
      camera.position.set(0, 1.2, 11.5);
    } else {
      camera.position.set(0, 4.5, 10.5);
    }
    camera.lookAt(0, -0.5, 0);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, -0.5, 0);
      controlsRef.current.update();
    }
  }, [preset, camera]);

  return <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.05} />;
}

export default function Scene({
  mode,
  cameraPreset,
  // Sorting / Searching props
  array,
  activeIndices,
  swapIndices,
  sortedIndices,
  // Race mode props
  raceLeftTitle = "Bubble Sort",
  raceRightTitle = "Quick Sort",
  raceRightArray,
  raceRightActive,
  raceRightSwap,
  raceRightSorted,
  // Pathfinding props
  rows,
  cols,
  start,
  end,
  walls,
  visited,
  path,
  onToggleWall,
  // Graph props
  cities,
  edges,
}) {
  return (
    <Canvas shadows camera={{ position: [0, 4.5, 10.5], fov: 48 }}>
      <color attach="background" args={["#020617"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 10, 6]} intensity={1.4} castShadow />
      <pointLight position={[-6, 4, -4]} intensity={0.8} color="#38bdf8" />

      {(mode === "sorting" || mode === "searching") && (
        <SortingBars
          array={array}
          activeIndices={activeIndices}
          swapIndices={swapIndices}
          sortedIndices={sortedIndices}
        />
      )}

      {mode === "race" && (
        <>
          <group position={[-3.5, 0, 0]} scale={[0.72, 0.78, 0.72]}>
            <Text
              position={[0, 4.7, 0]}
              fontSize={0.5}
              color="#38bdf8"
              anchorX="center"
              outlineWidth={0.03}
              outlineColor="#020617"
            >
              {raceLeftTitle}
            </Text>
            <SortingBars
              array={array}
              activeIndices={activeIndices}
              swapIndices={swapIndices}
              sortedIndices={sortedIndices}
            />
          </group>
          <group position={[3.5, 0, 0]} scale={[0.72, 0.78, 0.72]}>
            <Text
              position={[0, 4.7, 0]}
              fontSize={0.5}
              color="#10b981"
              anchorX="center"
              outlineWidth={0.03}
              outlineColor="#020617"
            >
              {raceRightTitle}
            </Text>
            <SortingBars
              array={raceRightArray}
              activeIndices={raceRightActive}
              swapIndices={raceRightSwap}
              sortedIndices={raceRightSorted}
            />
          </group>
        </>
      )}

      {mode === "pathfinding" && (
        <PathfindingGrid
          rows={rows}
          cols={cols}
          start={start}
          end={end}
          walls={walls}
          visited={visited}
          path={path}
          onToggleWall={onToggleWall}
        />
      )}

      {mode === "graph" && <GraphScene cities={cities} edges={edges} />}

      <Grid
        position={[0, -2.01, 0]}
        args={[22, 14]}
        cellColor="#1e293b"
        sectionColor="#334155"
        fadeDistance={22}
      />

      <CameraRig preset={cameraPreset} />
    </Canvas>
  );
}
