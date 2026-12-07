// Predict and explain first: It will not print the expected output because the syntax is wrong for log out houseNumber from the address object as there is double quotation missing and also it is object so can not access with index number 0 like we do with arrays in square brackets.

// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${address["houseNumber"]}`); //You access object properties using their property names, not array indexes.
