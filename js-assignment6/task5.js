/*/Task 5:
Use Array methods to solve this.
let colors = ["red", "blue", "green", "yellow", "purple", "black"];
a) Extract the middle three colors into a new array.

b) Does your operation change the original array? Why or why not?  */

let colors = ["red", "blue", "green", "yellow", "purple", "black"];

// a) Extract middle three: "green", "yellow", "purple"
let middleColors = colors.slice(2, 5);
// Why: slice(start, end) extracts from index 2 up to but NOT including 5
// Index 2=green, 3=yellow, 4=purple
console.log(middleColors); // ["green", "yellow", "purple"]

// b) Does it change original?
console.log(colors); // ["red", "blue", "green", "yellow", "purple", "black"]
// Why: slice() does NOT mutate original array. It returns a new array
// Original array stays the same