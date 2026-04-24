// function getSearch(ptag, e) {
//   ptag.innerText = e.target.value;
// }

// function debounce(delay) {
//   let divTag = document.getElementById("box");
//   let ptag = document.createElement("p");
//   divTag.appendChild(ptag);
//   let timer;

//   return function (e) {
//     clearTimeout(timer);
//     timer = setTimeout(function () {
//       getSearch(ptag, e);
//     }, delay);
//   };
// }
// let handleSearch = debounce(300);

// function printName(country) {
//   console.log(this.name + " " + country);
// }

// let obj = {
//   name: "viswa",
//   print: function () {
//     console.log(this);
//   },
// };
// obj.print();

// Function.prototype.mycall = function (context, ...args) {
//   context = { ...context, this: this };
//   context.this(...args);
// };

// printName.mycall(obj, "India");
