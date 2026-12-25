export function getMergeSortSteps(inputArray) {
  const arr = [...inputArray];
  const steps = [];
  let comparisons = 0;
  let swaps = 0;

  function merge(left, mid, right) {
    const L = arr.slice(left, mid + 1);
    const R = arr.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    while (i < L.length && j < R.length) {
      comparisons++;
      steps.push({
        type: "compare",
        indices: [left + i, mid + 1 + j],
        array: [...arr],
        comparisons,
        swaps,
        message: `Comparing left value ${L[i]} with right value ${R[j]}.`,
      });
      if (L[i] <= R[j]) {
        arr[k] = L[i++];
      } else {
        arr[k] = R[j++];
        swaps++;
      }
      steps.push({
        type: "swap",
        indices: [k],
        array: [...arr],
        comparisons,
        swaps,
        message: `Placed ${arr[k]} at index ${k}.`,
      });
      k++;
    }
    while (i < L.length) {
      arr[k] = L[i++];
      steps.push({ type: "swap", indices: [k], array: [...arr], comparisons, swaps, message: `Copied remaining ${arr[k]} to index ${k}.` });
      k++;
    }
    while (j < R.length) {
      arr[k] = R[j++];
      steps.push({ type: "swap", indices: [k], array: [...arr], comparisons, swaps, message: `Copied remaining ${arr[k]} to index ${k}.` });
      k++;
    }
  }

  function sort(l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    sort(l, m);
    sort(m + 1, r);
    merge(l, m, r);
  }

  sort(0, arr.length - 1);
  for (let i = 0; i < arr.length; i++) {
    steps.push({ type: "sorted", index: i, array: [...arr], comparisons, swaps, message: `Merge Sort complete! Index ${i} (${arr[i]}) is sorted.` });
  }
  return steps;
}
