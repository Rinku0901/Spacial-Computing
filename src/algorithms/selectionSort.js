export function getSelectionSortSteps(inputArray) {
  const arr = [...inputArray];
  const steps = [];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      steps.push({
        type: "compare",
        indices: [minIdx, j],
        array: [...arr],
        comparisons,
        swaps,
        message: `Comparing current minimum at index ${minIdx} (${arr[minIdx]}) with index ${j} (${arr[j]}).`,
      });
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      const left = arr[i];
      const right = arr[minIdx];
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      steps.push({
        type: "swap",
        indices: [i, minIdx],
        array: [...arr],
        comparisons,
        swaps,
        message: `Swapping ${left} (index ${i}) with new minimum ${right} (index ${minIdx}).`,
      });
    }

    steps.push({
      type: "sorted",
      index: i,
      array: [...arr],
      comparisons,
      swaps,
      message: `Index ${i} (${arr[i]}) is locked in its final sorted position.`,
    });
  }

  return steps;
}
