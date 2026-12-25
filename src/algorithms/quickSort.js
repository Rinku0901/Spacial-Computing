export function getQuickSortSteps(inputArray) {
  const arr = [...inputArray];
  const steps = [];
  let comparisons = 0;
  let swaps = 0;

  function partition(low, high) {
    const pivotVal = arr[high];
    let i = low;

    for (let j = low; j < high; j++) {
      comparisons++;
      steps.push({
        type: "compare",
        indices: [j, high],
        array: [...arr],
        comparisons,
        swaps,
        message: `Comparing index ${j} (${arr[j]}) against pivot ${pivotVal} (index ${high}).`,
      });

      if (arr[j] < pivotVal) {
        if (i !== j) {
          const left = arr[i];
          const right = arr[j];
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
          steps.push({
            type: "swap",
            indices: [i, j],
            array: [...arr],
            comparisons,
            swaps,
            message: `Swapping ${left} and ${right} so values smaller than pivot stay left.`,
          });
        }
        i++;
      }
    }

    if (i !== high) {
      [arr[i], arr[high]] = [arr[high], arr[i]];
      swaps++;
      steps.push({
        type: "swap",
        indices: [i, high],
        array: [...arr],
        comparisons,
        swaps,
        message: `Placing pivot ${pivotVal} into its final index ${i}.`,
      });
    }

    steps.push({
      type: "sorted",
      index: i,
      array: [...arr],
      comparisons,
      swaps,
      message: `Pivot ${arr[i]} is locked at index ${i}.`,
    });

    return i;
  }

  function quickSort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    } else if (low === high) {
      steps.push({
        type: "sorted",
        index: low,
        array: [...arr],
        comparisons,
        swaps,
        message: `Single element ${arr[low]} at index ${low} is sorted.`,
      });
    }
  }

  quickSort(0, arr.length - 1);
  return steps;
}
