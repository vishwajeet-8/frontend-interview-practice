let state = {
  count: 0,
};

function render() {
  let app = document.getElementById("root");
  app.innerHTML = `
  <h1>${state.count}</h1>
  <button id="increment">➕</button>
  <button id="reset">Reset</button>
  <button id="decrement">➖</button>
  `;
}

function eventListeners() {
  let app = document.getElementById("root");
  app.addEventListener("click", function (event) {
    if (event.target.id === "increment") {
      state.count++;
      render();
    } else if (event.target.id === "decrement") {
      state.count--;
      render();
    } else if (event.target.id === "reset") {
      state.count = 0;
      render();
    }
  });
}

render();
eventListeners();
