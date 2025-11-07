import convert from "./converter.js"
import random, {isEven} from "./random.js"

console.log(convert.celsiusToFahrenheit(25));
console.log(convert.fahrenheitToCelsius(77));

console.log(random())
console.log(isEven(7))