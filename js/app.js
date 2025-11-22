const celsius = 7;
const fahrenheit = celsius * 1.8 + 32;
console.log(fahrenheit);

const daysInMonth = 30;
const hoursInMonth = daysInMonth * 24;
const minutesInMonth = daysInMonth * 24 * 60;
console.log(daysInMonth);
console.log(hoursInMonth);
console.log(minutesInMonth);

let health = 80;
let energy = 100;
console.log("Здоров'я", health - 40);
console.log("Енергія", energy - 80);

const totalPrice = 265;
const discount = 10;
const discountedPrice = (totalPrice * discount) / 100;
console.log(discountedPrice);

const floatNumber = 12.78;
console.log(Math.floor(floatNumber));

const floatString = "45.67";
const parsedFloat = parseFloat(floatString);
console.log(parsedFloat);

const intString = "123";
const parsedInt = parseFloat(intString);
console.log(parsedInt);

const number = 10;
const sqrtNumber = Math.sqrt(number);
console.log(sqrtNumber);

const integer = 42;
const stringNumber = "256";
const convertedInt = parseInt(stringNumber);
console.log(convertedInt);
const convertedString = toString(convertedInt);
console.log(convertedString);
