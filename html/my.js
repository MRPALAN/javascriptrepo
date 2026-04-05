let sum = 5 + 3;
let a = 10;
let b = 5;

console.log(a + b); // 15  (Addition)
console.log(a - b); // 5   (Subtraction)
console.log(a * b); // 50  (Multiplication)
console.log(a / b); // 2   (Division)
console.log(a % b); // 0   (Modulus / remainder)

let x = 10;

x += 5;  // x = x + 5 → 15
x -= 3;  // x = x - 3 → 12
x *= 2;  // x = x * 2 → 24
x /= 4;  // x = x / 4 → 6

console.log(x);

let b2 = "10"; // renamed to avoid duplicate

console.log(a == b2);   // true  (only value check)
console.log(a === b2);  // false (value + type check)

console.log(a != b2);   // false
console.log(a !== b2);  // true

console.log(a > 5);    // true
console.log(a < 5);    // false

let age = 20;

console.log(age > 18 && age < 25); // true (AND)
console.log(age > 18 || age < 10); // true (OR)
console.log(!(age > 18));          // false (NOT)

if (age >= 18) {
  console.log("You can vote");
} else {
  console.log("You cannot vote");
}

let a2 = 15; // renamed to avoid duplicate
let b3 = 4;  // renamed to avoid duplicate

console.log(a2 + b3);
console.log(a2 - b3);
console.log(a2 * b3);
console.log(a2 / b3);
console.log(a2 % b3);

let x2 = 20; // renamed to avoid duplicate
let y = "20";

console.log(x2 == y);  // true  (loose equality)
console.log(x2 === y); // false (strict equality) ✅ use === instead of ==

let age2 = 16; // renamed to avoid duplicate

let num1 = 10;
let num2 = 5;

console.log("Add:", num1 + num2);
console.log("Subtract:", num1 - num2);
console.log("Multiply:", num1 * num2);
console.log("Divide:", num1 / num2);