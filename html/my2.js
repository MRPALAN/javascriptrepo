// 1. Basic for loop (1 to 5)
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// 2. Reverse for loop (5 to 1)
for (let i = 5; i >= 1; i--) {
  console.log(i);
}

// 3. While loop (1 to 5)
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}

// 4. Do-while loop (1 to 5)
let j = 1;
do {
  console.log(j);
  j++;
} while (j <= 5);

// 5. Print even numbers (1 to 10)
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 6. Print 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 7. Sum of 1 to 5
let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log(sum); // Output: 15

// 8. Star pattern
for (let i = 1; i <= 5; i++) {
  console.log("*".repeat(i));
}
// Output:
// *
// **
// ***
// ****
// *****