function dedupe(array) {
  if (array.length === 0) return [];

  const noDuplicates = [];
  for (const items of array) {
    if (!noDuplicates.includes(items)) {
      noDuplicates.push(items);
    }
  }
  return noDuplicates;
}

module.exports = dedupe;
