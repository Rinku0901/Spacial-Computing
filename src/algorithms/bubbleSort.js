export function getBubbleSortSteps(inputArray) {
  const arr = [...inputArray];
  const steps = [];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push({
        type: "compare",
        indices: [j, j + 1],
        array: [...arr],
        comparisons,
        swaps,
        message: `Comparing index ${j} (${arr[j]}) with index ${j + 1} (${arr[j + 1]}).`,
      });

      if (arr[j] > arr[j + 1]) {
        const left = arr[j];
        const right = arr[j + 1];
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;

        steps.push({
          type: "swap",
          indices: [j, j + 1],
          array: [...arr],
          comparisons,
          swaps,
          message: `Swapping ${left} and ${right} because ${left} > ${right}.`,
        });
      }
    }

    steps.push({
      type: "sorted",
      index: n - i - 1,
      array: [...arr],
      comparisons,
      swaps,
      message: `Index ${n - i - 1} (${arr[n - i - 1]}) is locked in its final sorted position.`,
    });
  }

  return steps;
}
