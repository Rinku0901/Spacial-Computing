export function getInsertionSortSteps(inputArray) {
  const arr = [...inputArray];
  const steps = [];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      comparisons++;
      steps.push({
        type: "compare",
        indices: [j - 1, j],
        array: [...arr],
        comparisons,
        swaps,
        message: `Comparing ${arr[j - 1]} (index ${j - 1}) with ${arr[j]} (index ${j}).`,
      });

      if (arr[j - 1] > arr[j]) {
        const left = arr[j - 1];
        const right = arr[j];
        [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
        swaps++;
        steps.push({
          type: "swap",
          indices: [j - 1, j],
          array: [...arr],
          comparisons,
          swaps,
          message: `Moving ${right} left past ${left}.`,
        });
        j--;
      } else {
        break;
      }
    }
  }

  for (let i = 0; i < n; i++) {
    steps.push({
      type: "sorted",
      index: i,
      array: [...arr],
      comparisons,
      swaps,
      message: `Insertion sort complete! Index ${i} (${arr[i]}) is in order.`,
    });
  }

  return steps;
}
