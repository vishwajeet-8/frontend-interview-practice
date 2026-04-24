let state = {
  activeIndex: null,
};

let accordion = document.querySelector(".accordion");
open();
accordion.addEventListener("click", function (event) {
  const header = event.target.closest(".header");
  if (!header) return;
  const item = [...document.querySelectorAll(".header")];
  const index = item.indexOf(header);

  if (state.activeIndex === index) state.activeIndex = null;
  else state.activeIndex = index;
  open();
});

function open() {
  const contents = document.querySelectorAll(".content");
  contents.forEach((content, index) => {
    content.style.display = index === state.activeIndex ? "block" : "none";
  });
}
