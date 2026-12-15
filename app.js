//console.log("Hello from Node.js");
//console.log("Java Script is running outside the browser");
//console.log("We are learning backend development");

const math = require('./math');

const result1 = math.add(10, 20);
const result2 = (math.subtract(10, 20));
const result3 = (math.multiply(10, 20));
const result4 = (math.divide(10, 20));

console.log("Result of addition: ",result1)
console.log("Result of subtraction: ",result2)
console.log("Result of multiplication: ",result3)
console.log("Result of division: ",result4)
