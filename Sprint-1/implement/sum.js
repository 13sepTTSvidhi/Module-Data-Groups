function sum(elements) {
  if (elements.length === 0) {
    return 0;
  }
  let total = 0;
  for (const number of elements) {
    if (typeof number === "number") {
      total = total + number;
    }
  }
  return total;
}

module.exports = sum;
