/*//Task 4:
//Flatten the nested array
Give a nested array let arr = [1, [2, 3], [4, [5, 6]]], use for loop and array methods to flatten it to [1,2,3,4,5,6].*/

let arr = [1, [2, 3], [4, [5, 6]]];
let flattened = [];

// Method using for loop + isArray
for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
        // Why: Check if current item is an array
        for (let j = 0; j < arr[i].length; j++) {
            if (Array.isArray(arr[i][j])) {
                // Why: Handle second level nesting
                flattened.push(...arr[i][j]); // spread operator
            } else {
                flattened.push(arr[i][j]);
            }
        }
    } else {
        flattened.push(arr[i]);
    }
}
console.log(flattened); // [1, 2, 3, 4, 5, 6]

// Easy way: arr.flat(Infinity)
// Why: flat(Infinity) handles any nesting depth automatically