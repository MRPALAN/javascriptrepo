const username = "mani";
console.log(username);

let age = 23;
console.log(age);

var greeting; //conditionally rendering some data
var greeting = "hello";
console.log(greeting);
//rules and Convention of veriableles 
//letter, number, _,$
var $name = "Ram";
console.log($name);

var firstName = "madhu" //camelcase
console.log(firstName);

var first_name = "suma"; //underscore
console.log(first_name)

var FirstName = "guru" //pascal case

const person = {
    username: "Rakesh",
};
person.name = "deeksha";

console.log(person)

const numbers = [1,2,3,4,5];
numbers.push(6);
console.log(numbers)
/*In JavaScript, all data types fall into two primary categories: Primitive types and Reference (Non-Primitive) types. The core difference lies in how they are stored in memory and how they behave during variable assignment. [1, 2, 3, 4, 5] 
## 1. Primitive Data Types
Primitive types represent simple, single values. They are immutable, meaning the value itself cannot be changed (though the variable can be reassigned a new value). These are typically stored in the Stack memory for fast access. [1, 2, 6, 7, 8] 
There are 7 primitive types in modern JavaScript: [9, 10] 

* String: Textual data like "Hello".
* Number: Numeric values (both integers and decimals) like 42 or 3.14.
* BigInt: Very large integers that exceed the safe limit of the Number type (e.g., 9007199254740991n).
* Boolean: Logical values representing true or false.
* Undefined: A variable that has been declared but not yet assigned a value.
* Null: An intentional absence of any value.
* Symbol: Unique and immutable identifiers often used as object property keys. [2, 11, 12, 13, 14, 15] 

## 2. Reference (Non-Primitive) Data Types
Reference types are complex data structures that can hold multiple values or other objects. They are mutable and stored in the Heap memory, with only a "reference" (pointer) to that memory location stored in the stack. [1, 4, 8, 16] 
Common reference types include: [4, 17] 

* Object: Collections of key-value pairs.
* Array: Ordered lists of values, which are technically a special type of object.
* Function: Reusable blocks of code that are also considered objects in JavaScript.
* Other built-in objects: Including Date, RegExp, Map, and Set. [4, 16, 18, 19, 20] 

## Key Differences at a Glance

| Feature [1, 2, 4, 6, 8, 21, 22] | Primitive Types | Reference Types |
|---|---|---|
| Storage | Stored by value directly in the stack | Stored by reference (pointer) in the heap |
| Mutability | Immutable (cannot be changed) | Mutable (properties can be modified) |
| Copying | Copying a variable creates a new copy of the value | Copying a variable creates a reference to the same object |
| Comparison | Compared by actual value | Compared by memory reference |
*/
const myname= "madhuraj";
console.log(myname);

const myage= 33;
console.log (myage);

const hasSiblings =true;
console.log(hasSiblings);

const abc = null;
console.log(abc);

let a; 
console.log(a);

const sym = Symbol();
console.log(sym);


const hobbies=['movies','writing','driving'];
console.log(typeof hobbies);

const today = new Date;
console.log(today);

const clientPerson ={
    clientName: "manu",
    clientAge: 26,
};

console.log(clientPerson);