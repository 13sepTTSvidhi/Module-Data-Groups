// Predict and explain first: It will not log out all values and might say that value property does not exist or not declared.

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem:As we want to log out all values of the property but objects are not directly iterable using a for...of loop.

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (const value of Object.values(author)) {
  // use Object.values() to get all the property values at once
  console.log(value);
}
