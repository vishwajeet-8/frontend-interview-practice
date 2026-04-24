// let p1 = new Promise(function (resolve, reject) {
//   setTimeout(() => {
//     reject("promise first is rejected");
//   }, 1000);
// });
// let p2 = new Promise(function (resolve, reject) {
//   setTimeout(() => {
//     reject("promise second is rejected");
//   }, 500);
// });
// let p3 = new Promise(function (resolve, reject) {
//   setTimeout(() => {
//     resolve("promise third is resolved");
//   }, 2000);
// });

// const myPromise = {
//   all: function (promises) {
//     return new Promise((resolve, reject) => {
//       let output = [];
//       let counter = 0;

//       promises.forEach((promise, i) => {
//         promise
//           .then((val) => {
//             output[i] = val;
//             counter++;
//             if (counter === promises.length) resolve(output);
//           })
//           .catch((err) => reject(err));
//       });
//     });
//   },

//   allSettled: function (promises) {
//     return new Promise((resolve, reject) => {
//       let output = [];
//       let count = 0;
//       let errCount = 0;

//       promises.forEach((promise, i) => {
//         promise
//           .then((val) => {
//             output[i] = { stauts: "Fulfilled", value: val };
//             count++;
//             count === promises.length && resolve(output);
//           })
//           .catch((err) => {
//             output[i] = { stauts: "rejected", reason: err };
//             count++;
//             // errCount++;
//             count === promises.length && resolve(output);
//           });
//       });
//     });
//   },

//   race: function (promises) {
//     return new Promise((resolve, reject) => {
//       for (let promise of promises) {
//         promise.then(
//           (val) => resolve(val),
//           (err) => reject(err),
//         );
//       }
//     });
//   },

//   any: function (promises) {
//     return new Promise((resolve, reject) => {
//       for (let promise of promises) {
//         promise.then((val) => resolve(val)).catch((err) => {});
//       }
//     });
//   },
// };

// myPromise
//   .all([p1, p2, p3])
//   .then((output) => console.log(output))
//   .catch((err) => console.log(err));

// myPromise
//   .allSettled([p1, p2, p3])
//   .then((output) => console.log(output))
//   .catch((err) => console.log(err));

// myPromise
//   .race([p1, p2, p3])
//   .then((output) => console.log(output))
//   .catch((err) => console.log(err));

// myPromise
//   .any([p1, p2, p3])
//   .then((output) => console.log(output))
//   .catch((err) => console.log(err));

let p1 = new Promise(function (res, rej) {
  setTimeout(() => {
    // res({ name: "vishwajeet", age: 24, profession: "web developer" });
    rej("erorr while fetching");
  }, 3000);
});

let p2 = new Promise(function (res, rej) {
  setTimeout(() => {
    rej("erorr while fetching");
    // res({ name: "om", age: 24, profession: "web developer" });
  }, 2000);
});

let p3 = new Promise(function (res, rej) {
  setTimeout(() => {
    rej("erorr while fetching");
    // res({ name: "lucky", age: 24, profession: "web developer" });
  }, 1000);
});

// Promise.all([p1, p2, p3])
//   .then((val) => console.log(val))
//   .catch((err) => console.log(err));

Function.prototype.all = function (promises) {
  return new Promise(function (res, rej) {
    let ans = [];
    let curr = 0;
    for (let i = 0; i < promises.length; i++) {
      promises[i]
        .then((val) => {
          ans[i] = val;
          curr++;
          if (curr === promises.length) res(ans);
        })
        .catch((err) => rej(err));
    }
  });
};

// Promise.all([p1, p2, p3])
//   .then((val) => console.log(val))
//   .catch((err) => console.log(err));

// Promise.allSettled([p1, p2, p3])
//   .then((val) => console.log(val))
//   .catch((err) => console.log(err));

Function.prototype.allSet = function (promises) {
  return new Promise(function (res, rej) {
    let ans = [];
    let curr = 0;
    for (let i = 0; i < promises.length; i++) {
      promises[i]
        .then((val) => {
          ans[i] = { status: "fulfilled", value: val };
          curr++;
          if (curr === promises.length) res(ans);
        })
        .catch((err) => {
          ans[i] = { status: "fulfilled", reason: err };
          curr++;
          if (curr === promises.length) res(ans);
        });
    }
  });
};

// Promise.allSet([p1, p2, p3])
//   .then((val) => console.log(val))
//   .catch((err) => console.log(err));

// Promise.race([p1, p2, p3])
//   .then((val) => console.log(val))
//   .catch((err) => console.log(err));

Function.prototype.myrace = function (promises) {
  return new Promise(function (res, rej) {
    // let ans = [];
    // let curr = 0;
    for (let i = 0; i < promises.length; i++) {
      promises[i]
        .then((val) => {
          // ans[i] = { status: "fulfilled", value: val };
          // curr++;
          // if (curr === promises.length) res(ans);
          res(val);
        })
        .catch((err) => {
          // ans[i] = { status: "fulfilled", reason: err };
          // curr++;
          // if (curr === promises.length) res(ans);
          rej(err);
        });
    }
  });
};

// Promise.myrace([p1, p2, p3])
//   .then((val) => console.log(val))
//   .catch((err) => console.log(err));

// Promise.any([p1, p2, p3])
//   .then((val) => console.log(val))
//   .catch((err) => console.log(err));

Function.prototype.myany = function (promises) {
  return new Promise(function (res, rej) {
    let errs = [];
    let errCount = 0;
    for (let i = 0; i < promises.length; i++) {
      promises[i]
        .then((val) => {
          // ans[i] = { status: "fulfilled", value: val };
          // curr++;
          // if (curr === promises.length) res(ans);
          res(val);
        })
        .catch((err) => {
          // ans[i] = { status: "fulfilled", reason: err };
          errs[i] = err
          errCount++;
          if (errCount === promises.length) {
            rej(AggregateError(errs));
          }
          // rej(err);
        });
    }
  });
};

Promise.myany([p1, p2, p3])
  .then((val) => console.log(val))
  .catch((err) => console.log(err));
