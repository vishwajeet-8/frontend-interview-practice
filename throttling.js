const searchBox = document.getElementById("search");
const contentBox = document.getElementById("content");

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

function handleChange(e) {
  contentBox.innerText = e.target.value;
}

const handleInput = debounce(handleChange, 500);

searchBox.addEventListener("input", handleInput);

// const searchBox = document.getElementById("search");
// const contentBox = document.getElementById("content");

// function debounce(fn, delay) {
//   let timer;

//   return function (...args) {
//     clearTimeout(timer);

//     timer = setTimeout(() => {
//       fn.apply(this, args);
//     }, delay);
//   };
// }

// function handleChange(e) {
//   contentBox.innerText = e.target.value;
// }

// const handleInput = debounce(handleChange, 500);

// searchBox.addEventListener("input", handleInput);