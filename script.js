// function convert(input, cb) {
//   cb(input);
// }
// convert("everythingisinlowercase", function (input) {
//   console.log(input.toUpperCase());
// });

// function converter(arr, cb) {
//   let output = [];
//   for (let ch of arr) {
//     output.push(cb(ch));
//   }
//   return output;
// }

// let val = converter(
//   ["this", "is", "not", "in", "a", "lower", "case"],
//   function (ch) {
//     return ch.toUpperCase();
//   },
// );

// console.log(val);

// async function findRandomIp(url, cb) {
//   setTimeout(() => {
//     cb(url);
//   }, 5000);
// }

// findRandomIp("https://api.ipify.org/?format=json", (res) => console.log(res));

// function doA(callback) {
//   setTimeout(() => {
//     const aResult = "Result from A";
//     console.log("A completed");
//     callback(aResult);
//   }, 500);
// }

// function doB(aResult, callback) {
//   setTimeout(() => {
//     const bResult = aResult + " -> Result from B";
//     console.log("B completed");
//     callback(bResult);
//   }, 500);
// }

// function doC(bResult, callback) {
//   setTimeout(() => {
//     const cResult = bResult + "-> Result from C";
//     console.log("C completed");
//     callback(cResult);
//   }, 500);
// }

// function doD(cResult, callback) {
//   setTimeout(() => {
//     const dResult = cResult + "-> Result from D";
//     console.log("D completed");
//     callback(dResult);
//   }, 500);
// }

// function doE(dResult, callback) {
//   setTimeout(() => {
//     const eResult = dResult + "-> Result from E";
//     console.log("E completed");
//     callback(eResult);
//   }, 500);
// }

// function doF(eResult, callback) {
//   setTimeout(() => {
//     const fResult = eResult + "-> Result from F";
//     console.log("F completed");
//     callback(fResult);
//   }, 500);
// }

// // Nested callbacks ("callback hell")
// doA(function (aResult) {
//   doB(aResult, function (bResult) {
//     doC(bResult, function (cResult) {
//       doD(cResult, function (dResult) {
//         doE(dResult, function (eResult) {
//           doF(eResult, function (fResult) {
//             console.log("All done:", fResult);
//           });
//         });
//       });
//     });
//   });
// });

// const promise = new Promise((resolve, reject) => {
//   reject("Erorr Ocuured");
// });

// promise.catch((err) => console.log(err));

// console.log("start");
// const promise = new Promise((resolve, reject) => resolve(1));
// promise.then((val) => console.log(val));
// console.log("end");

// let firstTask = new Promise(function (resolve, reject) {
//   setTimeout(resolve, 500, "Task One");
// });

// // let secondTask;

// let thirdTask = new Promise(function (resolve, reject) {
//   setTimeout(resolve, 1200, "Task Three");
// });

// let fourthTask = new Promise(function (resolve, reject) {
//   setTimeout(reject, 300, "Task Four");
// });

// let fifthTask = new Promise(function (resolve, reject) {
//   setTimeout(resolve, 1000, "Task Two");
// });

// let combinedPromise = Promise.all([
//   firstTask,
//   // secondTask,
//   thirdTask,
//   // fourthTask,
//   fifthTask,
// ]);

// combinedPromise
//   .then(function (data) {
//     console.log(data);
//     data.forEach(function (value) {
//       console.log("Result:", value);
//     });
//   })
//   .catch(function (error) {
//     console.error("Error:", error);
//   });

// let values = await combinedPromise;
// console.log(values);

// // const promise1 = new Promise((reject) => setTimeout(reject, 100, "One"));
// // const promise2 = new Promise((resolve) => setTimeout(resolve, 200, "Two"));

// // Promise.race([promise1, promise2])
// //   .then((value) => console.log(value))
// //   .catch((error) => console.error(error));



