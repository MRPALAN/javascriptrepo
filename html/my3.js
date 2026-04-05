// Basic greeting (no parameters)
function greet() {
  console.log("Hello, welcome!");
}

greet();

// Greeting with a name parameter
function greetByName(name) {
  console.log("Hello " + name);
}

greetByName("Madhuraj");
greetByName("Ravi");

// Regular function
function add(a, b) {
  return a + b;
}

let result = add(5, 3);
console.log(result); // 8

// Arrow function (renamed to avoid conflict with above)
const addArrow = (a, b) => {
  return a + b;
};

console.log(addArrow(10, 5));

// Shorthand arrow function
const addShort = (a, b) => a + b;

// Age check
function checkAge(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}

console.log(checkAge(20));

// Say hello
function sayHello() {
  console.log("Hello!");
}

sayHello();

// Multiply
function multiply(a, b) {
  return a * b;
}

console.log(multiply(4, 5));

// Even or Odd
function checkEven(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

console.log(checkEven(7));

// Calculator
function calculator(a, b, operator) {
  if (operator === "+") return a + b;
  if (operator === "-") return a - b;
  if (operator === "*") return a * b;
  if (operator === "/") return a / b;
}

console.log(calculator(10, 5, "+"));

greet(); // ✅ calls the no-argument greet at the top