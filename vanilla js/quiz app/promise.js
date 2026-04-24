const p = new Promise(function (resolve, reject) {
  resolve("Hello");
});

p.then((val) => console.log(val));
