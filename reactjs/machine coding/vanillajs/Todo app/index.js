document.addEventListener("DOMContentLoaded", function () {
  console.log("load");

  let input = document.getElementById("input");
  input.addEventListener("input", (e) => {
    console.log(e.target.value);
  });
});
