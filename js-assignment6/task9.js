/*Task 9:
Loop through using a for loop and print each of the values in this nested array
let cube = [[ [1, 2, 3],[4, 5, 6]],[[7, 8, 9],[10, 11, 12]]];*/

let cube = [[ [1, 2, 3],[4, 5, 6]],[[7, 8, 9],[10, 11, 12]]];

for (let i = 0; i < cube.length; i++) {
    // Why: Loop through outer array - 2 elements
    for (let j = 0; j < cube[i].length; j++) {
        // Why: Loop through middle arrays - 2 elements each
        for (let k = 0; k < cube[i][j].length; k++) {
            // Why: Loop through innermost arrays - 3 elements each
            console.log(cube[i][j][k]);
            // Why: Access element at depth 3
        }
    }
}
// Output: 1 2 3 4 5 6 7 8 9 10 11 12 each on new line