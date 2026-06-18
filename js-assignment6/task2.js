/*/Task 2: Array Methods
Create an array of numbers: [12, 15, 20, 25, 30].
Use the .push() method to add a number to the array.
Use the .pop() method to remove the last number from the array.
Use .indexOf() to find the position of 20 in the array and print it.*/

let numbers = [12, 15, 20, 25, 30];

numbers.push(35);
// Why: push() adds element to end of array
console.log(numbers); // [12, 15, 20, 25, 30, 35]

numbers.pop();
// Why: pop() removes + returns last element
console.log(numbers); // [12, 15, 20, 25, 30]

console.log(numbers.indexOf(20)); // 2
// Why: indexOf() returns first index where value is found, -1 if not found
// 20 is at index 2