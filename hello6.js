/*let fruits = ["apple", "banana", "mango"];
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);

fruits[1] = "orange";

console.log(fruits);

fruits.push("grapes");

console.log(fruits);*/
let fruits = ["apple", "banana", "mango"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

let numbers = [1, 2, 3, 4, 5];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

let games = ["Minecraft", "Free Fire", "BGMI"];

console.log(games[0]);
console.log(games[2]);
console.log(games[1]);

games[1] = "Call of Duty";
console.log(games[1]);

let colors = ["red", "blue", "green"];

colors.push("yellow");

console.log(colors);
colors[1] = "black";
console.log(colors);
colors.push("white");
console.log(colors);