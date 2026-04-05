// 1. Basic if statement
let age = 20;
if (age >= 18) {
  console.log("You are an adult"); // Output: You are an adult
}

// 2. if-else (voting eligibility)
let voterAge = 16; // Renamed to avoid re-declaration
if (voterAge >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("Not eligible"); // Output: Not eligible
}

// 3. if-else if-else (grading)
let marks = 75;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 60) {
  console.log("Grade B");  // Output: Grade B
} else if (marks >= 40) {
  console.log("Grade C");
} else {
  console.log("Fail");
}

// 4. Switch statement
let day = 3;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break; // Output: Wednesday
  default: console.log("Invalid day");
}

// 5. Password check
let password = "1234";
if (password === "1234") {
  console.log("Login successful"); // Output: Login successful
} else {
  console.log("Wrong password");
}

// 6. Even or Odd
let num = 7;
if (num % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd"); // Output: Odd
}

// 7. Positive, Negative, or Zero
let checkNum = -5; // Renamed to avoid re-declaration
if (checkNum > 0) {
  console.log("Positive");
} else if (checkNum < 0) {
  console.log("Negative"); // Output: Negative
} else {
  console.log("Zero");
}

// 8. Greater number
let a = 10, b = 20;
if (a > b) {
  console.log("A is bigger");
} else {
  console.log("B is bigger"); // Output: B is bigger
}

// 9. Login with username + password
let username = "admin";
let adminPassword = "1234"; // Renamed to avoid re-declaration
if (username === "admin" && adminPassword === "1234") {
  console.log("Login success"); // Output: Login success
} else {
  console.log("Invalid credentials");
}