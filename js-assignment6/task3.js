/*//Task 3: 
  Given the following array let arr1 = [10,20,30,40];
Part 1:
Assign arr1 to another variable arr2.
Modify the second element of arr2 to 99.
Print both arr1 and arr2 and explain what happens.*/

let arr1 = [10,20,30,40];

// Part 1:
let arr2 = arr1; // arr2 gets REFERENCE to same array
arr2[1] = 99; // modifying arr2 also changes arr1
console.log(arr1); // [10, 99, 30, 40]
// Why: Arrays are reference types. arr2 = arr1 copies reference, not array
console.log(arr2); // [10, 99, 30, 40]
// Why: Both point to same memory, so both show the change


/*Part 2:
Create a new array arr3 by using the slice method to get a shallow copy of arr1.
Modify the last element of arr3 to 88.
Print arr1, arr2 and arr3 and explain the behavior of each array.*/

let arr3 = arr1.slice(); // slice() creates shallow copy
// Why: slice() with no args returns new array with same elements
arr3[arr3.length - 1] = 88; // modify last element of copy only
console.log(arr1); // [10, 99, 30, 40]
// Why: arr1 unchanged because arr3 is a separate array
console.log(arr2); // [10, 99, 30, 40]
// Why: arr2 still references same array as arr1
console.log(arr3); // [10, 99, 30, 88]
// Why: Only arr3 changed, it's independent from arr1/arr2