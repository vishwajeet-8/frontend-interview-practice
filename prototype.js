
let person = {
  name: "viswa",
  age: 24,
};

let developer = {};

// developer.__proto__ = Object.create(person);
// developer.language = "C++";
// console.log(developer);
// console.log(developer.__proto__);
// console.log(developer.name);
// console.log(developer.age);
// console.log(developer.language);

function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.greet = function () {
  console.log("Hi my name is", this.name, "I know", this.language);
};
const person1 = new Person("omm", 18);


// const person1 = {};
// person1.__proto__ = Person.prototype;
// Person.call(person1, "Vish", 25);
// return person1;

console.log(person1);



function Developer(name, age, language) {
  Person.call(this, name, age);
  this.language = language;
}
Developer.prototype = Object.create(Person.prototype);
Developer.prototype.constructor = Developer;


const p1 = new Developer("viswa", 25, "Java");
const p2 = new Developer("satya", 28, "c++");
console.log(p1.constructor);

console.log(p1.name);
console.log(p1.language);
p1.greet();
p2.greet();
// const p1 = {};
// p1.__proto__ = Person.prototype;
// Person.call(p1, "Vish", 25);
// return p1;


let temp = new String("hello");
temp = {};
temp.__proto__ = String.prototype;
String.call(temp, "hello");
return temp.toUpperCase()


