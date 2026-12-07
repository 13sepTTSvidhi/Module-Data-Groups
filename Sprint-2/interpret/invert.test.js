const invert = require("./invert");

test("invert an object with one key-value pair", () => {
  const result = invert({ a: 1 });

  expect(result).toEqual({ 1: "a" });
});

test("invert an empty object", () => {
  const result = invert({});

  expect(result).toEqual({});
});

test("invert an object with multiple key-value pairs", () => {
  const result = invert({ X: 10, Y: 20, Z: 30 });

  expect(result).toEqual({ 10: "X", 20: "Y", 30: "Z" });
});
