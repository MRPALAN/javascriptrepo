let val;

// Number to a String
val = String(5 + 5);
console.log(val);              // "10"
console.log(typeof val);       // string

// Boolean to String
val = String(true);
console.log(val);              // "true"
console.log(typeof val);       // string

// Date to String
val = String(new Date());
console.log(val);              // "Wed Apr 01 2026 ..."
console.log(typeof val);       // string

// Array to String
val = String([1, 2, 3, 4, 5, 6]);
console.log(val);              // "1,2,3,4,5,6"
console.log(typeof val);       // string

// toString()
val = (5).toString();
console.log(val);              // "5"
console.log(typeof val);       // string

val = true.toString();
console.log(val);              // "true"
console.log(typeof val);       // string

// String to Number
val = Number("5");
console.log(val);              // 5
console.log(typeof val);       // number

// Boolean to Number
val = Number(true);
console.log(val);              // 1
console.log(typeof val);       // number

val = Number(false);
console.log(val);              // 0
console.log(typeof val);       // number

val = Number(null);
console.log(val);              // 0
console.log(typeof val);       // number

// parseInt()
val = parseInt("5");
console.log(val);              // 5
console.log(typeof val);       // number