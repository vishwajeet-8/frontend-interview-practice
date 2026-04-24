const tabs = [
  {
    id: Date.now() * 1,
    name: "TAb 1",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum accusantium impedit quo ullam voluptate nam quae, dicta similique possimus commodi, quibusdam provident, obcaecati aliquid nostrum totam amet itaque aut! Dolorem!",
  },
  {
    id: Date.now() * 2,
    name: "TAb 2",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum accusantium impedit quo ullam voluptate nam quae, dicta similique possimus commodi, quibusdam provident",
  },
  {
    id: Date.now() * 3,
    name: "TAb 3",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum accusantium impedit quo ullam voluptate nam quae.",
  },
];

let items = [tabs[0]];

const root = document.getElementById("root");
const content = document.createElement("p");

function render() {
  tabs.forEach((tab) => {
    const heading = document.createElement("button");
    heading.setAttribute("tab-id", tab.id);
    heading.innerHTML = tab.name;
    root.append(heading);
  });

  items.forEach((item) => {
    content.innerText = item.content;
    root.append(content);
  });
}
render();

root.addEventListener("click", (e) => {
  const btn = e.target.closest("button");

  ((items = tabs.filter(
    (tab) => tab.id === JSON.parse(btn.getAttribute("tab-id")),
  )),
    (root.innerHTML = ""));
  render();
});
