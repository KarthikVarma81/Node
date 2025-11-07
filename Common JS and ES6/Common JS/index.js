const {add, sub, multiply, divide} = require("./math.js")
const {sayHello} = require("./greet.js")
const {upperCase, lowerCase, capitalize} = require("./stringFormatter.js")

// type: "common js"
console.log(add(10, 20, 30));
console.log(sub(1, 2, 3));
console.log(multiply(2, 2, 2, 2));
console.log(divide(4, 2))

console.log(sayHello("JavaScript"))

console.log(upperCase("hello"))
console.log(lowerCase("hElLO"))
console.log(capitalize("hELlo"))
