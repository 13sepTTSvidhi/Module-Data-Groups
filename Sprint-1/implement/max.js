function findMax(elements) {
  if (elements.length === 0) {
    return -Infinity;
  }
  if (elements.length === 1) {
    return elements[0];
  }
  let largestNum = -Infinity;
  for (const number of elements) {
    if (number > largestNum) {
      largestNum = number;
    }
  }
  return largestNum;
}

module.exports = findMax;
