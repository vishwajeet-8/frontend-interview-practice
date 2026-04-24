function print() {
  console.log(this.name);
}

let obj = {
  name: "john",
};

Function.prototype.mycall = function (obj) {
  this({ ...obj });
};

print.mycall(obj);
