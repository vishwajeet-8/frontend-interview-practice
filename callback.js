// function add(a, b) {
//   return a + b;
// }

// function multiply(a, b) {
//   return a * b;
// }

// function processNumbers(a, b, operation) {
//   console.log(operation(a, b));
// }
// processNumbers(5, 3, add); // 8
// processNumbers(5, 3, multiply); // 15

// function checkNumber(num, onSuccess, onFailure) {
//   num % 2 === 0 ? onSuccess() : onFailure();
// }
// checkNumber(
//   4,
//   () => console.log("Even Number"),
//   () => console.log("Odd Number"),
// );

// function fetchUserData(cb) {
//   let user = {
//     id: 1,
//     name: "vishwa",
//   };
//   setTimeout(() => {
//     cb(user);
//   }, 2000);
// }
// fetchUserData(function (user) {
//   console.log("user recevied", user);
// });

// console.log("start");

// function login(cb) {
//   setTimeout(() => {
//     console.log("user logged in");
//     cb();
//   }, 1000);
// }

// function getProfile(cb) {
//   setTimeout(() => {
//     console.log("user profile loaded");
//     cb();
//   }, 1000);
// }

// function getPosts(cb) {
//   setTimeout(() => {
//     console.log("user posts loaded");
//     cb();
//   }, 1000);
// }

// login(() => {
//   getProfile(() => {
//     getPosts(() => {
//       console.log("done");
//     });
//   });
// });

// console.log("end");

// function createCounter() {
//   let count = 0;
//   return function () {
//     count++;
//     console.log(count);
//   };
// }

// let counter = createCounter();
// counter();
// counter();
// counter();

// function once(fn) {
//   let count = 1;
//   return function () {
//     if (count > 1) console.log("nothing");
//     else {
//       fn();
//       count++;
//     }
//   };
// }

// const greet = once(() => console.log("Hello"));
// greet(); // Hello
// greet(); // nothing

// let arr = [1, 1, 3, 5, 6, 8, 11];

// function sum(nums) {
//   let i = 0;
//   let j = nums.length - 1;
//   while (i < j) {
//     let sum = nums[i] + nums[j];
//     if (sum > 10) j--;
//     else if (sum < 10) i++;
//     else return true;
//   }
//   return false;
// }
// console.log(sum(arr));
// var a = 0;
// function hgh() {
//   var a = 1;
//   console.log(a);
// }

// console.log(a);
// hgh();

// let set = new Set();
// set.add(JSON.stringify([3, 5].sort((a, b) => a - b)));
// console.log(set);
// set.add(JSON.stringify([5, 3].sort((a, b) => a - b)));
// console.log(set);

// function PersonConstructor(name, age) {
//   this.name = name;
//   this.age = age;
//   this.greet = function () {
//     // 😬 Look at this greet function!
//     console.log(`Hello, I'm ${this.name}`);
//   };
// }

// const person1 = new PersonConstructor("Alice", 25);
// const person2 = new PersonConstructor("Bob", 30);

// console.log(person1);

// const arr = new Array(2).fill(1);
// console.log(arr);

// console.log(2 % 10);
// console.log(2 / 10);
// console.log(10 % 2);

function currying(a) {
  return function (b) {
    if (b) {
      let sum = a + b;
      return currying(sum);
    } else return a;
  };
}

// console.log(currying(1)(2)(3)());

console.log(currying(1)(2)(3)(4)(5)());
