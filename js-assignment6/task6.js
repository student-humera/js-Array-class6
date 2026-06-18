/*/Task 6:
Use Array methods to solve this.
let items = ["pen", "pencil", "eraser", "scale", "sharpener"];
a) Remove "eraser" and "scale" from the array.
b) Insert "marker" and "ruler" at the same position.  */

let items = ["pen", "pencil", "eraser", "scale", "sharpener"];

// a) + b) Remove "eraser","scale" and insert "marker","ruler" at same spot
items.splice(2, 2, "marker", "ruler");
// Why: splice(startIndex, deleteCount,...itemsToAdd)
// Start at index 2, delete 2 items, insert "marker","ruler" there
console.log(items); // ["pen", "pencil", "marker", "ruler", "sharpener"]