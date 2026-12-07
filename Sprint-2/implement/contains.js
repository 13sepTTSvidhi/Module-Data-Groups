function contains(object, propertyName) {
  if (Array.isArray(object) || object === null || typeof object !== "object") {
    return false;
  }
  return Object.hasOwn(object, propertyName);
  return Object.keys(object).length > 0;
}

module.exports = contains;
