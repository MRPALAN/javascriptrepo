// 1. Basic Array Declaration
let fruits = ["Apple", "Banana", "Mango"];

// 2. Storing values in variables
let fruit1 = "Apple";
let fruit2 = "Banana";

// 3. Accessing array elements
console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana

// 4. Modifying an element
fruits[1] = "Orange";
console.log(fruits); // ["Apple", "Orange", "Mango"]

// 5. Adding and removing elements
fruits.push("Grapes");   // add at end
fruits.unshift("Kiwi");  // add at start
fruits.pop();            // remove last
fruits.shift();          // remove first
console.log(fruits);

// 6. Looping through an array
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 7. Sum of marks
let marks = [80, 90, 70, 60];
let total = 0;

for (let i = 0; i < marks.length; i++) {
  total += marks[i];
}
console.log("Total:", total); // 300

// 8. Colors array
let colors = ["Red", "Blue", "Green"];
console.log(colors);

// 9. Numbers - push and pop
let numbers = [1, 2, 3];
numbers.push(4);
numbers.pop();
console.log(numbers); // [1, 2, 3]

// 10. Loop through names
let names = ["Ravi", "Amit", "John"];
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}

// 11. Find largest number
let nums = [10, 25, 5, 40, 15];
let max = nums[0];

for (let i = 1; i < nums.length; i++) {
  if (nums[i] > max) {
    max = nums[i];
  }
}
console.log("Largest:", max); // 40