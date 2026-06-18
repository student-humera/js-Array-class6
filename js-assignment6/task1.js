/*/Task 1: Array access and length
Create an array of 5 of your favorite fruits (as strings).
Access the second and last fruit in the array using index.
Print the length of the array.
Modify the third element of the array and print the updated array.*/

let fruits = ["mango", "apple", "banana", "grapes", "orange"];
// Why: Array with 5 string elements, index starts at 0

console.log(fruits[1]); // "apple"
// Why: Index 1 = second element

console.log(fruits[fruits.length - 1]); // "orange"
// Why: length = 5, so last index = 5-1 = 4

console.log(fruits.length); // 5
// Why:.length gives total count of elements

fruits[2] = "kiwi"; // change third element
// Why: Index 2 = third element. Arrays are mutable
console.log(fruits); // ["mango", "apple", "kiwi", "grapes", "orange"]