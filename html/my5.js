// --- Person Object ---
let person = {
  name: "Madhuraj",
  age: 25,
  city: "Chennai"
};

console.log(person.name);
console.log(person["age"]);
person.age = 26;
console.log(person);

person.country = "India";
delete person.city;

// --- User Object ---
let user = {
  name: "Ravi",
  greet: function () {
    console.log("Hello " + this.name);
  }
};

user.greet();

// --- Student Object (nested marks) ---
let student = {
  name: "Amit",
  marks: {
    math: 80,
    science: 90
  }
};

console.log(student.marks.math);

// --- Renamed second 'person' to 'person2' ---
let person2 = {
  name: "John",
  age: 30
};

for (let key in person2) {
  console.log(key + ": " + person2[key]);
}

// --- Car Object ---
let car = {
  brand: "Toyota",
  model: "Camry",
  year: 2022
};

console.log(car.brand);
car.year = 2023;
console.log(car);

car.color = "Black";

for (let key in car) {
  console.log(key, car[key]);
}

// --- Renamed second 'student' to 'student2' ---
let student2 = {
  name: "Rahul",
  age: 20,
  marks: 85
};

console.log(`Name: ${student2.name}`);
console.log(`Age: ${student2.age}`);
console.log(`Marks: ${student2.marks}`);