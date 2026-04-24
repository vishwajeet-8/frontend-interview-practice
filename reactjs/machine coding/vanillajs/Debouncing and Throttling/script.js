let input = document.getElementById("input");

let timeout;
input.addEventListener("input", function (e) {
  if (timeout) clearTimeout(timeout);
  timeout = setTimeout(() => {
    console.log(e.target.value);
  }, 500);
});
