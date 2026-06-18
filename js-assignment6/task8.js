/*Task 8:
Use Array methods to solve this.
let numbers = [11, 22, 35, 42, 59, 60, 73, 88];

a) Create a new array with only the numbers greater than or equal to 50.

b) Write a separate function that checks if a number is even, and use that to get only the even numbers from the original array.*/

let numbers = [11, 22, 35, 42, 59, 60, 73, 88];

// a) Numbers >= 50
let greaterThan50 = numbers.filter(num => num >= 50);
// Why: filter() returns new array with elements that pass the test
console.log(greaterThan50); // [59, 60, 73, 88]

// b) Even numbers using separate function
function isEven(num) {
    return num % 2 === 0;
    // Why: % 2 === 0 means remainder when divided by 2 is 0
}

let evenNumbers = numbers.filter(isEven);
// Why: filter() accepts a callback. Pass function name without ()
console.log(evenNumbers); // [22, 42, 60, 88]