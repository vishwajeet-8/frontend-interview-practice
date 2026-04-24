let button = document.getElementById("button");
let p1 = document.getElementById("p1");
let p2 = document.getElementById("p2");
let count = 0;

function showMsg(count) {
  p2.innerText = `Button triger ${count} times`;
}

// function handleDebounce(delay) {
//   let timer;
//   let count = 0;
//   return function () {
//     clearTimeout(timer);
//     timer = setTimeout(() => {
//       count++;
//       showMsg(count);
//     }, delay);
//   };
// }
// let handleClick = handleDebounce(400);

function handleThrottle(delay) {
  let count = 0;
  let flag = true;
  return function () {
    if (flag) {
      flag = false;
      setTimeout(() => {
        flag = true;
        count++;
        showMsg(count);
      }, delay);
    }
  };
}

let handleClick = handleThrottle(1000);

button.addEventListener("click", () => {
  count++;
  p1.innerText = `Button pressed ${count} times`;

  handleClick();
});
