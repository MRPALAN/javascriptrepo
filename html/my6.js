// 1. map - double each number
let nums1 = [1, 2, 3];
let result1 = nums1.map(n => n * 2);
console.log(result1); // [2, 4, 6]

// 2. filter - keep numbers greater than 10
let nums2 = [10, 25, 5, 40];
let result2 = nums2.filter(n => n > 10);
console.log(result2); // [25, 40]

// 3. reduce - sum all numbers
let nums3 = [1, 2, 3, 4];
let sum = nums3.reduce((total, n) => total + n, 0);
console.log(sum); // 10

// 4. reduce - total prices
let prices = [100, 200, 300];
let total1 = prices.reduce((sum, price) => sum + price, 0);
console.log("Total:", total1); // Total: 600

// 5. map + filter chained
let nums4 = [1, 2, 3, 4, 5];
let result3 = nums4.map(n => n * 2).filter(n => n % 2 === 0);
console.log(result3); // [2, 4, 6, 8, 10]

// 6. map - double even numbers
let nums5 = [2, 4, 6];
let result4 = nums5.map(n => n * 2);
console.log(result4); // [4, 8, 12]

// 7. filter - keep even numbers
let nums6 = [1, 2, 3, 4, 5, 6];
let even = nums6.filter(n => n % 2 === 0);
console.log(even); // [2, 4, 6]

// 8. reduce - sum
let nums7 = [10, 20, 30];
let total2 = nums7.reduce((sum, n) => sum + n, 0);
console.log(total2); // 60

// 9. filter + map chained on objects
let users = [
  { name: "A", age: 17 },
  { name: "B", age: 22 },
  { name: "C", age: 19 }
];
let result5 = users
  .filter(user => user.age >= 18)
  .map(user => user.name);
console.log(result5); // ["B", "C"]