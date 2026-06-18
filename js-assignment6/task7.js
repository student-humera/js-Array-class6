/*/Task 7:
Use Array methods to solve this.
let scores = [12, 25, 37, 48, 59, 63, 77];
a) Replace only the last three values with 0.
b) Then overwrite the entire array with "N/A".  */

let scores = [12, 25, 37, 48, 59, 63, 77];

// a) Replace last three values with 0
scores.splice(-3, 3, 0, 0, 0);
// Why: -3 = 3rd from end. Delete 3, add three 0s
console.log(scores); // [12, 25, 37, 48, 0, 0, 0]

// b) Overwrite entire array with "N/A"
scores.splice(0, scores.length, "N/A");
// Why: Start at 0, delete all elements, insert "N/A"
console.log(scores); // ["N/A"]
// Alternative: scores = ["N/A"] also works