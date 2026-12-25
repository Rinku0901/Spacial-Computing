# 🚀 AlgoSpace 3D — Spatial Computing Algorithm Visualizer

> **Don't just read algorithms. Step inside them in 3D.**

**AlgoSpace 3D** is an interactive, dark-glassmorphism spatial computing visualizer built with **React**, **Three.js**, and **React Three Fiber**. Watch 12 classic algorithms come alive with customizable side-by-side **Race Mode**, musical **audio sonification**, **time-travel scrubbing**, live **pseudocode highlighting**, **quiz mode**, and **AI voice narration**.

---

## ✨ Why It Stands Out

- **⚔️ Custom Head-to-Head Race Mode** — Pit *any* two sorting algorithms against each other (e.g., **Bubble vs. Quick**, **Insertion vs. Merge**) in side-by-side 3D arenas on the exact same array.
- **⏱️ Time-Travel Playback Scrubber** — Pause mid-swap, step backward/forward, or drag the timeline slider to inspect any exact moment.
- **💻 Live Pseudocode Sync** — The exact line of pseudocode currently executing glows cyan in real time.
- **🎵 Audio Sonification & 🔊 Voice Narration** — Web Audio API maps pillar heights to musical pitches, paired with optional step-by-step speech narration.
- **🧠 Predict-the-Next-Step Quiz Mode** — Auto-pauses before swaps so learners can guess the next move and build a streak.
- **🎮 Interactive Controls** — Enter custom arrays, load presets (*Nearly Sorted*, *Reverse*, *Maze*), click 3D tiles to draw walls, and switch camera angles (*3D Iso*, *Top 2D*, *Front*).

---

## 🧩 12 Algorithms Across 4 Spatial Modes

| Mode | Algorithms Included | Visual Representation |
| :--- | :--- | :--- |
| **Sorting** | Bubble, Selection, Insertion, Merge, Quick Sort | 3D pillars with live values & floor indices |
| **Pathfinding** | Dijkstra's, A* Search, BFS, DFS | Interactive 3D grid with clickable walls |
| **Graph & Routes** | TSP (Nearest Neighbor), Prim's MST | Floating 3D nodes & glowing route edges |
| **Searching** | Binary Search | Sorted 3D array with active highlight checks |

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite
- **3D Engine:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Audio & Voice:** Web Audio API, Web Speech API (`speechSynthesis`)
- **UI:** Custom CSS with dark glassmorphism HUD

---

## 🚀 Run Locally

```bash
git clone [https://github.com/Rinku0901/Spacial-Computing.git](https://github.com/Rinku0901/Spacial-Computing.git)
cd Spacial-Computing
npm install
npm run dev
