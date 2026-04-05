// 1. length
let text1 = "Hello";
console.log(text1.length); // 5

// 2. toUpperCase & toLowerCase
let text2 = "hello";
console.log(text2.toUpperCase()); // HELLO
console.log(text2.toLowerCase()); // hello

// 3. includes
let text3 = "JavaScript";
console.log(text3.includes("Script")); // true

// 4. indexOf
let text4 = "Hello World";
console.log(text4.indexOf("World")); // 6

// 5. slice
let text5 = "JavaScript";
console.log(text5.slice(0, 4)); // Java

// 6. replace
let text6 = "Hello World";
console.log(text6.replace("World", "JS")); // Hello JS

// 7. trim
let text7 = "   Hello   ";
console.log(text7.trim()); // Hello

// 8. split
let text8 = "apple,banana,mango";
console.log(text8.split(",")); // ["apple", "banana", "mango"]

// 9. charAt
let text9 = "Hello";
console.log(text9.charAt(1)); // e

// 10. concat
let a = "Hello";
let b = "World";
console.log(a.concat(" ", b)); // Hello World

// 11. startsWith & endsWith
let text10 = "JavaScript";
console.log(text10.startsWith("Java")); // true
console.log(text10.endsWith("Script")); // true

// 12. trim + toUpperCase (chaining)
let myName = "  madhuraj  ";
console.log(myName.trim().toUpperCase()); // MADHURAJ