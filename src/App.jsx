import React, { useState, useRef, useEffect } from "react";
import Scene from "./components/Scene";
import { getBubbleSortSteps } from "./algorithms/bubbleSort";
import { getSelectionSortSteps } from "./algorithms/selectionSort";
import { getInsertionSortSteps } from "./algorithms/insertionSort";
import { getMergeSortSteps } from "./algorithms/mergeSort";
import { getQuickSortSteps } from "./algorithms/quickSort";
import { getBFSSteps } from "./algorithms/bfs";
import { getDFSSteps } from "./algorithms/dfs";
import { getDijkstraSteps } from "./algorithms/dijkstra";
import { getAStarSteps } from "./algorithms/astar";
import { getTSPSteps } from "./algorithms/tsp";
import { getPrimMSTSteps } from "./algorithms/primMST";
import { getBinarySearchSteps } from "./algorithms/binarySearch";
import { speakText, stopSpeaking } from "./utils/voiceNarrator";
import { playTone } from "./utils/soundEngine";
import { ALGO_DOCS } from "./data/algoDocs";

const INITIAL_ARRAY = [18, 34, 12, 28, 8, 40, 22, 15, 30, 10];
const ROWS = 8;
const COLS = 8;
const START_NODE = [0, 0];
const END_NODE = [7, 7];

const MAZE_PRESET = new Set([
  "1,0", "1,1", "1,2", "1,3", "1,4", "1,5",
  "3,7", "3,6", "3,5", "3,4", "3,3", "3,2",
  "5,0", "5,1", "5,2", "5,3", "5,4", "5,5",
]);

const randomCities = () =>
  Array.from({ length: 7 }, (_, i) => {
    const angle = (i / 7) * Math.PI * 2;
    const radius = 2.6 + Math.random() * 1.6;
    return {
      x: Number((Math.cos(angle) * radius).toFixed(2)),
      y: Number((Math.sin(i * 1.7) * 1.2 + 0.5).toFixed(2)),
      z: Number((Math.sin(angle) * radius).toFixed(2)),
    };
  });

const SORT_ALGOS = {
  bubble: { name: "Bubble Sort", time: "O(n²)", run: getBubbleSortSteps },
  selection: { name: "Selection Sort", time: "O(n²)", run: getSelectionSortSteps },
  insertion: { name: "Insertion Sort", time: "O(n²)", run: getInsertionSortSteps },
  merge: { name: "Merge Sort", time: "O(n log n)", run: getMergeSortSteps },
  quick: { name: "Quick Sort", time: "O(n log n)", run: getQuickSortSteps },
};

const PATH_ALGOS = {
  dijkstra: { name: "Dijkstra's", time: "O(V²)", run: getDijkstraSteps },
  astar: { name: "A* Search", time: "O(E log V)", run: getAStarSteps },
  bfs: { name: "BFS", time: "O(V + E)", run: getBFSSteps },
  dfs: { name: "DFS", time: "O(V + E)", run: getDFSSteps },
};

const GRAPH_ALGOS = {
  tsp: { name: "TSP (Nearest Neighbor)", time: "O(n²)", run: getTSPSteps },
  prim: { name: "Prim's MST", time: "O(V²)", run: getPrimMSTSteps },
};

function getHighlightLine(algo, step) {
  if (!step) return -1;
  if (algo === "bubble") return step.type === "swap" ? 3 : step.type === "compare" ? 2 : -1;
  if (algo === "selection") return step.type === "swap" ? 5 : step.type === "compare" ? 3 : -1;
  if (algo === "insertion") return step.type === "swap" ? 3 : 2;
  if (algo === "merge") return step.type === "swap" ? 4 : 2;
  if (algo === "quick") return step.type === "swap" ? 2 : 1;
  if (algo === "dijkstra") return step.type === "visit" ? 2 : 4;
  if (algo === "astar") return step.type === "visit" ? 2 : 5;
  if (algo === "bfs") return step.type === "visit" ? 3 : 4;
  if (algo === "dfs") return step.type === "visit" ? 2 : 4;
  if (algo === "tsp") return step.type === "move" ? 2 : 4;
  if (algo === "prim") return step.type === "edge" ? 2 : 0;
  if (algo === "binary") return step.type === "found" ? 3 : 2;
  return -1;
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [mode, setMode] = useState("sorting");
  const [selectedAlgo, setSelectedAlgo] = useState("bubble");
  const [cameraPreset, setCameraPreset] = useState("iso");

  // Sorting & Searching state
  const [array, setArray] = useState(INITIAL_ARRAY);
  const [customInput, setCustomInput] = useState(INITIAL_ARRAY.join(", "));
  const [activeIndices, setActiveIndices] = useState([]);
  const [swapIndices, setSwapIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [target, setTarget] = useState(28);

  // Race Mode (User-selectable Left & Right algorithms)
  const [raceLeftAlgo, setRaceLeftAlgo] = useState("bubble");
  const [raceRightAlgo, setRaceRightAlgo] = useState("quick");
  const [raceRightArray, setRaceRightArray] = useState(INITIAL_ARRAY);
  const [raceRightActive, setRaceRightActive] = useState([]);
  const [raceRightSwap, setRaceRightSwap] = useState([]);
  const [raceRightSorted, setRaceRightSorted] = useState([]);

  // Pathfinding state
  const [walls, setWalls] = useState(() => new Set(["1,2", "2,2", "3,2", "4,4", "5,4", "6,4"]));
  const [visited, setVisited] = useState(() => new Set());
  const [path, setPath] = useState(() => new Set());

  // Graph state
  const [cities, setCities] = useState(() => randomCities());
  const [edges, setEdges] = useState([]);

  // Time-travel & playback state
  const [stepsList, setStepsList] = useState([]);
  const [raceRightSteps, setRaceRightSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeLine, setActiveLine] = useState(-1);

  // Audio, Docs, Quiz
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showCode, setShowCode] = useState(true);
  const [quizMode, setQuizMode] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizPrompt, setQuizPrompt] = useState(null);
  const [speedMs, setSpeedMs] = useState(320);

  // HUD
  const [message, setMessage] = useState("Choose a mode and press Run.");
  const [stat1, setStat1] = useState({ label: "Comparisons", value: 0 });
  const [stat2, setStat2] = useState({ label: "Swaps", value: 0 });

  const timerRef = useRef(null);
  const runIdRef = useRef(0);
  const doc = ALGO_DOCS[selectedAlgo];

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      clearTimeout(timerRef.current);
      stopSpeaking();
    };
  }, []);

  const stopTimer = () => {
    runIdRef.current += 1;
    clearTimeout(timerRef.current);
    stopSpeaking();
    setIsRunning(false);
    setIsPaused(false);
    setQuizPrompt(null);
  };

  const applyStepAt = (idx, leftSteps, rightSteps = []) => {
    if (!leftSteps.length && !rightSteps.length) return;
    const clampedIdx = Math.max(0, Math.min(idx, Math.max(leftSteps.length, rightSteps.length) - 1));
    setStepIndex(clampedIdx + 1);

    if (mode === "race") {
      const leftName = SORT_ALGOS[raceLeftAlgo].name.split(" ")[0];
      const rightName = SORT_ALGOS[raceRightAlgo].name.split(" ")[0];
      const ls = leftSteps[Math.min(clampedIdx, leftSteps.length - 1)];
      const rs = rightSteps[Math.min(clampedIdx, rightSteps.length - 1)];

      if (ls) {
        setArray(ls.array);
        setActiveIndices(ls.type === "compare" ? ls.indices : []);
        setSwapIndices(ls.type === "swap" ? ls.indices : []);
        if (ls.type === "sorted") setSortedIndices((p) => (p.includes(ls.index) ? p : [...p, ls.index]));
        setStat1({ label: `${leftName} Step`, value: Math.min(clampedIdx + 1, leftSteps.length) });
        if (soundEnabled && ls.indices?.length) playTone(ls.array[ls.indices[0]], { type: "triangle", enabled: true });
      }
      if (rs) {
        setRaceRightArray(rs.array);
        setRaceRightActive(rs.type === "compare" ? rs.indices : []);
        setRaceRightSwap(rs.type === "swap" ? rs.indices : []);
        if (rs.type === "sorted") setRaceRightSorted((p) => (p.includes(rs.index) ? p : [...p, rs.index]));
        setStat2({ label: `${rightName} Step`, value: Math.min(clampedIdx + 1, rightSteps.length) });
      }
      setMessage(
        `Racing! ${leftName} (${Math.min(clampedIdx + 1, leftSteps.length)}/${leftSteps.length}) vs ${rightName} (${Math.min(
          clampedIdx + 1,
          rightSteps.length
        )}/${rightSteps.length}).`
      );
      return;
    }

    const step = leftSteps[clampedIdx];
    if (!step) return;
    setMessage(step.message);
    setActiveLine(getHighlightLine(selectedAlgo, step));

    if (mode === "sorting") {
      setArray(step.array);
      setStat1({ label: "Comparisons", value: step.comparisons });
      setStat2({ label: "Swaps", value: step.swaps });
      setActiveIndices(step.type === "compare" ? step.indices : []);
      setSwapIndices(step.type === "swap" ? step.indices : []);
      const done = [];
      for (let i = 0; i <= clampedIdx; i++) {
        if (leftSteps[i].type === "sorted") done.push(leftSteps[i].index);
      }
      setSortedIndices(done);
      if (soundEnabled && step.indices?.length) {
        playTone(step.array[step.indices[0]], {
          type: step.type === "swap" ? "sawtooth" : "sine",
          enabled: true,
        });
      }
    } else if (mode === "pathfinding") {
      const vSet = new Set();
      const pSet = new Set();
      for (let i = 0; i <= clampedIdx; i++) {
        const s = leftSteps[i];
        if (s.type === "visit") vSet.add(`${s.node[0]},${s.node[1]}`);
        if (s.type === "path") pSet.add(`${s.node[0]},${s.node[1]}`);
      }
      setVisited(vSet);
      setPath(pSet);
      setStat1({ label: "Visited", value: step.visitedCount });
      setStat2({ label: "Path Len", value: step.pathLength });
      if (soundEnabled) playTone(step.type === "path" ? 38 : 16, { enabled: true });
    } else if (mode === "graph") {
      if (step.route) {
        const routeEdges = [];
        for (let i = 0; i < step.route.length - 1; i++) routeEdges.push([step.route[i], step.route[i + 1]]);
        setEdges(routeEdges);
        setStat1({ label: "Edges", value: routeEdges.length });
      } else if (step.edges) {
        setEdges(step.edges);
        setStat1({ label: "Edges", value: step.edges.length });
      }
      setStat2({ label: "Total Dist", value: step.totalDistance });
      if (soundEnabled) playTone(26 + (step.totalDistance % 20), { enabled: true });
    } else if (mode === "searching") {
      setStat1({ label: "Checks", value: step.comparisons });
      setStat2({ label: "Target", value: target });
      setActiveIndices(step.type === "check" ? [step.mid] : []);
      setSortedIndices(step.type === "found" ? [step.mid] : []);
      if (soundEnabled) playTone(step.type === "found" ? 45 : 22, { enabled: true });
    }
  };

  const runLoop = (startIdx, leftSteps, rightSteps = []) => {
    const total = Math.max(leftSteps.length, rightSteps.length);
    const currentRunId = ++runIdRef.current;
    setIsRunning(true);
    setIsPaused(false);

    const next = async (idx) => {
      if (runIdRef.current !== currentRunId) return;
      if (idx >= total) {
        setIsRunning(false);
        return;
      }

      const step = leftSteps[idx];
      if (quizMode && mode === "sorting" && step?.type === "compare" && idx > 0) {
        applyStepAt(idx, leftSteps, rightSteps);
        setIsPaused(true);
        const [a, b] = step.indices;
        const willSwap = step.array[a] > step.array[b];
        setQuizPrompt({
          question: `Will ${step.array[a]} and ${step.array[b]} swap?`,
          answer: willSwap,
          resumeIdx: idx + 1,
          leftSteps,
          rightSteps,
        });
        return;
      }

      applyStepAt(idx, leftSteps, rightSteps);

      if (voiceEnabled && mode !== "race" && step?.message) {
        await speakText(step.message, { enabled: true });
        if (runIdRef.current !== currentRunId) return;
        timerRef.current = setTimeout(() => next(idx + 1), 120);
      } else {
        timerRef.current = setTimeout(() => next(idx + 1), speedMs);
      }
    };

    next(startIdx);
  };

  const handleRun = () => {
    if (isRunning && !isPaused) return;
    if (isPaused && stepsList.length) {
      runLoop(stepIndex, stepsList, raceRightSteps);
      return;
    }

    stopTimer();
    setSortedIndices([]);
    setRaceRightSorted([]);
    setActiveIndices([]);
    setSwapIndices([]);
    setVisited(new Set());
    setPath(new Set());
    setEdges([]);

    let left = [];
    let right = [];

    if (mode === "sorting") {
      left = SORT_ALGOS[selectedAlgo].run(array);
    } else if (mode === "race") {
      left = SORT_ALGOS[raceLeftAlgo].run(array);
      right = SORT_ALGOS[raceRightAlgo].run(array);
      setRaceRightArray([...array]);
    } else if (mode === "pathfinding") {
      left = PATH_ALGOS[selectedAlgo].run(ROWS, COLS, START_NODE, END_NODE, walls);
    } else if (mode === "graph") {
      left = GRAPH_ALGOS[selectedAlgo].run(cities);
    } else if (mode === "searching") {
      left = getBinarySearchSteps(array, target);
    }

    setStepsList(left);
    setRaceRightSteps(right);
    runLoop(0, left, right);
  };

  const handlePause = () => {
    runIdRef.current += 1;
    clearTimeout(timerRef.current);
    stopSpeaking();
    setIsPaused(true);
    setIsRunning(false);
  };

  const handleAnswerQuiz = (guess) => {
    if (!quizPrompt) return;
    if (guess === quizPrompt.answer) {
      setQuizScore((s) => s + 1);
      setMessage("✅ Correct! Streak +1.");
      playTone(46, { type: "triangle", enabled: soundEnabled });
    } else {
      setMessage("❌ Not quite — watch the next move!");
      playTone(10, { type: "sawtooth", enabled: soundEnabled });
    }
    const { resumeIdx, leftSteps, rightSteps } = quizPrompt;
    setQuizPrompt(null);
    runLoop(resumeIdx, leftSteps, rightSteps);
  };

  const switchMode = (newMode) => {
    stopTimer();
    setMode(newMode);
    setStepsList([]);
    setRaceRightSteps([]);
    setStepIndex(0);
    setActiveLine(-1);
    setActiveIndices([]);
    setSwapIndices([]);
    setSortedIndices([]);
    setVisited(new Set());
    setPath(new Set());
    setEdges([]);

    if (newMode === "sorting") {
      setSelectedAlgo("bubble");
      setArray(INITIAL_ARRAY);
      setStat1({ label: "Comparisons", value: 0 });
      setStat2({ label: "Swaps", value: 0 });
    } else if (newMode === "race") {
      const leftName = SORT_ALGOS[raceLeftAlgo].name.split(" ")[0];
      const rightName = SORT_ALGOS[raceRightAlgo].name.split(" ")[0];
      setArray(INITIAL_ARRAY);
      setRaceRightArray(INITIAL_ARRAY);
      setStat1({ label: `${leftName} Step`, value: 0 });
      setStat2({ label: `${rightName} Step`, value: 0 });
    } else if (newMode === "pathfinding") {
      setSelectedAlgo("dijkstra");
      setStat1({ label: "Visited", value: 0 });
      setStat2({ label: "Path Len", value: 0 });
    } else if (newMode === "graph") {
      setSelectedAlgo("tsp");
      setStat1({ label: "Edges", value: 0 });
      setStat2({ label: "Total Dist", value: 0 });
    } else if (newMode === "searching") {
      const sorted = [...INITIAL_ARRAY].sort((a, b) => a - b);
      const t = sorted[Math.floor(Math.random() * sorted.length)];
      setArray(sorted);
      setSelectedAlgo("binary");
      setTarget(t);
      setStat1({ label: "Checks", value: 0 });
      setStat2({ label: "Target", value: t });
    }
    setMessage(`Switched to ${newMode} mode. Press Run!`);
  };

  const applyPreset = (type) => {
    stopTimer();
    setStepsList([]);
    setStepIndex(0);
    let next = [];
    if (type === "random") next = Array.from({ length: 10 }, () => Math.floor(Math.random() * 35) + 6);
    if (type === "nearly") next = [8, 12, 15, 22, 19, 28, 30, 34, 40, 36];
    if (type === "reverse") next = [42, 38, 34, 30, 26, 22, 18, 14, 10, 6];
    setArray(next);
    setRaceRightArray(next);
    setCustomInput(next.join(", "));
    setMessage(`Loaded ${type} array preset.`);
  };

  const applyCustomArray = () => {
    const parsed = customInput
      .split(",")
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n > 0)
      .slice(0, 12);
    if (parsed.length < 3) return;
    stopTimer();
    setStepsList([]);
    setStepIndex(0);
    setArray(parsed);
    setRaceRightArray(parsed);
    setMessage("Applied custom 3D array!");
  };

  const handleToggleWall = (r, c) => {
    if (isRunning) return;
    if ((r === START_NODE[0] && c === START_NODE[1]) || (r === END_NODE[0] && c === END_NODE[1])) return;
    const k = `${r},${c}`;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const totalSteps = Math.max(stepsList.length, raceRightSteps.length);
  const currentMeta =
    mode === "sorting"
      ? SORT_ALGOS[selectedAlgo]
      : mode === "race"
      ? {
          name: `${SORT_ALGOS[raceLeftAlgo].name.split(" ")[0]} vs ${SORT_ALGOS[raceRightAlgo].name.split(" ")[0]}`,
          time: `${SORT_ALGOS[raceLeftAlgo].time} vs ${SORT_ALGOS[raceRightAlgo].time}`,
        }
      : mode === "pathfinding"
      ? PATH_ALGOS[selectedAlgo]
      : mode === "graph"
      ? GRAPH_ALGOS[selectedAlgo]
      : { name: "Binary Search", time: "O(log n)" };

  return (
    <div className="app-shell">
      <div className="canvas-wrapper">
        <Scene
          mode={mode}
          cameraPreset={cameraPreset}
          array={array}
          activeIndices={activeIndices}
          swapIndices={swapIndices}
          sortedIndices={sortedIndices}
          raceLeftTitle={SORT_ALGOS[raceLeftAlgo].name}
          raceRightTitle={SORT_ALGOS[raceRightAlgo].name}
          raceRightArray={raceRightArray}
          raceRightActive={raceRightActive}
          raceRightSwap={raceRightSwap}
          raceRightSorted={raceRightSorted}
          rows={ROWS}
          cols={COLS}
          start={START_NODE}
          end={END_NODE}
          walls={walls}
          visited={visited}
          path={path}
          onToggleWall={handleToggleWall}
          cities={cities}
          edges={edges}
        />
      </div>

      {!started ? (
        <div className="welcome-overlay">
          <div className="welcome-card">
            <span className="welcome-badge">AlgoSpace 3D Pro</span>
            <h1>Let&apos;s begin with the algorithm</h1>
            <p>
              3D Sorting, Race Mode, Pathfinding, Graphs, Sound Sonification,
              Time-Travel Scrubber, Live Pseudocode Highlighting, and AI Voice Narration.
            </p>
            <button className="primary-btn start-btn" onClick={() => setStarted(true)}>
              Start Visualizing →
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* LEFT CONTROLS PANEL */}
          <div className="hud-panel controls-panel">
            <h1>AlgoSpace <span>3D</span></h1>

            <div className="mode-tabs">
              {["sorting", "race", "pathfinding", "graph", "searching"].map((m) => (
                <button
                  key={m}
                  className={`mode-tab ${mode === m ? "active" : ""}`}
                  onClick={() => switchMode(m)}
                >
                  {m === "sorting" ? "Sort" : m === "race" ? "Race" : m === "pathfinding" ? "Path" : m === "graph" ? "Graph" : "Search"}
                </button>
              ))}
            </div>

            {mode !== "searching" && mode !== "race" && (
              <label className="slider-label" style={{ marginBottom: "10px" }}>
                Algorithm
                <select
                  className="algo-select"
                  value={selectedAlgo}
                  disabled={isRunning}
                  onChange={(e) => setSelectedAlgo(e.target.value)}
                >
                  {Object.entries(mode === "sorting" ? SORT_ALGOS : mode === "pathfinding" ? PATH_ALGOS : GRAPH_ALGOS).map(
                    ([key, meta]) => (
                      <option key={key} value={key}>{meta.name}</option>
                    )
                  )}
                </select>
              </label>
            )}

            {mode === "race" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "10px" }}>
                <label className="slider-label">
                  Left Racer
                  <select
                    className="algo-select"
                    value={raceLeftAlgo}
                    disabled={isRunning}
                    onChange={(e) => {
                      const val = e.target.value;
                      setRaceLeftAlgo(val);
                      setStepsList([]);
                      setRaceRightSteps([]);
                      setStepIndex(0);
                      setStat1({ label: `${SORT_ALGOS[val].name.split(" ")[0]} Step`, value: 0 });
                    }}
                  >
                    {Object.entries(SORT_ALGOS).map(([key, meta]) => (
                      <option key={key} value={key}>{meta.name.replace(" Sort", "")}</option>
                    ))}
                  </select>
                </label>
                <label className="slider-label">
                  Right Racer
                  <select
                    className="algo-select"
                    value={raceRightAlgo}
                    disabled={isRunning}
                    onChange={(e) => {
                      const val = e.target.value;
                      setRaceRightAlgo(val);
                      setStepsList([]);
                      setRaceRightSteps([]);
                      setStepIndex(0);
                      setStat2({ label: `${SORT_ALGOS[val].name.split(" ")[0]} Step`, value: 0 });
                    }}
                  >
                    {Object.entries(SORT_ALGOS).map(([key, meta]) => (
                      <option key={key} value={key}>{meta.name.replace(" Sort", "")}</option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            <div className="btn-row">
              {!isRunning ? (
                <button onClick={handleRun} className="primary-btn">{isPaused ? "▶ Resume" : "▶ Run"}</button>
              ) : (
                <button onClick={handlePause} className="secondary-btn" style={{ flex: 1 }}>⏸ Pause</button>
              )}
              <button
                onClick={() => (mode === "pathfinding" ? setWalls(new Set(MAZE_PRESET)) : applyPreset("random"))}
                className="secondary-btn"
              >
                {mode === "pathfinding" ? "Maze" : "↻ Shuffle"}
              </button>
            </div>

            {(mode === "sorting" || mode === "race") && (
              <div className="preset-block">
                <div className="mini-row">
                  <button className="mini-btn" onClick={() => applyPreset("nearly")}>Nearly Sorted</button>
                  <button className="mini-btn" onClick={() => applyPreset("reverse")}>Reverse</button>
                </div>
                <div className="mini-row">
                  <input
                    className="custom-input"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder="12, 5, 30, 8"
                  />
                  <button className="mini-btn" onClick={applyCustomArray}>Set</button>
                </div>
              </div>
            )}

            <label className="slider-label" style={{ marginTop: "8px" }}>
              Step Delay: {speedMs}ms
              <input type="range" min="40" max="1200" step="20" value={speedMs} onChange={(e) => setSpeedMs(Number(e.target.value))} />
            </label>

            <div className="mini-row" style={{ marginTop: "10px" }}>
              {["iso", "top", "front"].map((p) => (
                <button
                  key={p}
                  className={`mini-btn ${cameraPreset === p ? "active" : ""}`}
                  onClick={() => setCameraPreset(p)}
                >
                  {p === "iso" ? "3D Iso" : p === "top" ? "Top 2D" : "Front"}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT EXPLANATION BOARD */}
          <aside className="hud-panel explanation-board">
            <div className="board-header">
              <span className="board-badge">{currentMeta?.name}</span>
              <div style={{ display: "flex", gap: "4px" }}>
                <button
                  type="button"
                  className={`voice-btn ${soundEnabled ? "active" : ""}`}
                  onClick={() => setSoundEnabled((s) => !s)}
                  title="Toggle Sound Effects"
                >
                  {soundEnabled ? "♪" : "🔇"}
                </button>
                <button
                  type="button"
                  className={`voice-btn ${quizMode ? "active" : ""}`}
                  onClick={() => setQuizMode((q) => !q)}
                  title="Toggle Quiz Mode"
                >
                  Quiz {quizScore > 0 ? `(${quizScore})` : ""}
                </button>
                <button
                  type="button"
                  className={`voice-btn ${voiceEnabled ? "active" : ""}`}
                  onClick={() => {
                    if (voiceEnabled) stopSpeaking();
                    setVoiceEnabled((v) => !v);
                  }}
                >
                  {voiceEnabled ? "🔊" : "🔇"}
                </button>
              </div>
            </div>

            <p className="step-message">{message}</p>

            {quizPrompt && (
              <div className="quiz-box">
                <p>{quizPrompt.question}</p>
                <div className="mini-row">
                  <button className="primary-btn" onClick={() => handleAnswerQuiz(true)}>Yes, Swap</button>
                  <button className="secondary-btn" onClick={() => handleAnswerQuiz(false)}>No Swap</button>
                </div>
              </div>
            )}

            <div className="board-stats">
              <div>
                <span className="stat-label">{stat1.label}</span>
                <span className="stat-value">{stat1.value}</span>
              </div>
              <div>
                <span className="stat-label">{stat2.label}</span>
                <span className="stat-value">{stat2.value}</span>
              </div>
            </div>

            <div className="complexity-box">
              <span>Step: <strong>{stepIndex}/{totalSteps || 0}</strong></span>
              <span>Time: <strong>{currentMeta?.time}</strong></span>
            </div>

            {doc && mode !== "race" && (
              <div className="algo-guide">
                <button type="button" className="guide-toggle" onClick={() => setShowCode((s) => !s)}>
                  {showCode ? "Hide Algorithm Logic ▲" : "Show Algorithm Logic ▼"}
                </button>
                {showCode && (
                  <div className="guide-content">
                    <p className="guide-idea">{doc.idea}</p>
                    <pre className="guide-code">
                      {doc.pseudocode.split("\n").map((line, i) => (
                        <div key={i} className={`code-line ${activeLine === i ? "highlight" : ""}`}>
                          {line}
                        </div>
                      ))}
                    </pre>
                    <div className="guide-meta">
                      <span>Best: <strong>{doc.best}</strong></span>
                      <span>Avg: <strong>{doc.avg}</strong></span>
                      <span>Space: <strong>{doc.space}</strong></span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </aside>

          {/* BOTTOM TIME-TRAVEL SCRUBBER */}
          {totalSteps > 0 && (
            <div className="hud-panel scrubber-bar">
              <button className="mini-btn" onClick={() => { handlePause(); applyStepAt(stepIndex - 2, stepsList, raceRightSteps); }}>⏮</button>
              <button className="mini-btn" onClick={() => (isRunning ? handlePause() : handleRun())}>
                {isRunning ? "⏸" : "▶"}
              </button>
              <button className="mini-btn" onClick={() => { handlePause(); applyStepAt(stepIndex, stepsList, raceRightSteps); }}>⏭</button>
              <input
                type="range"
                min="1"
                max={totalSteps}
                value={Math.max(1, stepIndex)}
                onChange={(e) => {
                  handlePause();
                  applyStepAt(Number(e.target.value) - 1, stepsList, raceRightSteps);
                }}
              />
              <span className="scrubber-label">{stepIndex}/{totalSteps}</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
