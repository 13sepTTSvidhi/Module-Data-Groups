// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key; //removed invertedObj.key = value;
  }

  return invertedObj;
}

module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }: { key: 1 }

// b) What is the current return value when invert is called with { a: 1, b: 2 }: { key: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}: { "1": "a", "2": "b" }

// c) What does Object.entries return? Why is it needed in this program?
/* It returns an array containing the object's key-value pairs as individual arrays. It is needed because it allows us to loop through each key and value using a for...of loop and swap them.*/

// d) Explain why the current return value is different from the target output
/* invertedObj.key = value; this is wrong because key is treated as a literal property name. It does not use the actual key from the original object.*/

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
