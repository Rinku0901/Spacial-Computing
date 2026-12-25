export function getBinarySearchSteps(sortedArray, target) {
  const steps = [];
  let low = 0, high = sortedArray.length - 1;
  let comparisons = 0;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comparisons++;
    steps.push({
      type: "check",
      low, mid, high,
      comparisons,
      message: `Checking middle index ${mid} (value ${sortedArray[mid]}) against target ${target}.`,
    });
    if (sortedArray[mid] === target) {
      steps.push({
        type: "found",
        low, mid, high,
        comparisons,
        message: `Found target ${target} at index ${mid}!`,
      });
      return steps;
    } else if (sortedArray[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  steps.push({
    type: "not_found",
    low, mid: -1, high,
    comparisons,
    message: `Target ${target} is not present in the array.`,
  });
  return steps;
}
