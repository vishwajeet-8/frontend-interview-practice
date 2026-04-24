// TODO
// ➕ Add task -> Done
// ✅ Mark task completed
// ❌ Delete task -> Done
// 💾 Save tasks in localStorage -> Done
// 🔄 Load tasks after refresh -> Done

document.addEventListener("DOMContentLoaded", () => {
  let todos;

  if (localStorage.getItem("todos")) {
    const items = JSON.parse(localStorage.getItem("todos"));
    todos = items;
  } else todos = [];

  const root = document.getElementById("root");

  const inputBar = document.createElement("input");
  inputBar.placeholder = "WRITE YOUR TODO";

  const addBtn = document.createElement("button");
  addBtn.innerText = "ADD";

  const lists = document.createElement("ul");

  root.append(inputBar);
  root.append(addBtn);
  root.append(lists);

  function render() {
    if (todos.length) {
      todos.forEach((todo) => {
        const listItem = document.createElement("li");
        listItem.className = "listItem";
        listItem.setAttribute("todo_id", todo.id);

        const itemContent = document.createElement("p");
        itemContent.className = "content";
        itemContent.textContent = todo.value;

        const itemDelete = document.createElement("span");
        itemDelete.className = "delete";
        itemDelete.textContent = "❎";

        const itemAsDone = document.createElement("span");
        itemAsDone.className = "completed";
        itemAsDone.textContent = todo.isCompleted ? "DONE" : "✅";

        itemContent.append(itemDelete);
        itemContent.append(itemAsDone);
        listItem.append(itemContent);
        lists.append(listItem);
      });
    }
  }
  render();

  addBtn.addEventListener("click", () => {
    let val = inputBar.value.trim();
    if (!val.length) {
      alert("Enter Valid Todo");
      return;
    }
    lists.innerHTML = "";
    let todoItem = {
      id: Date.now(),
      value: val,
      isCompleted: false,
    };
    todos.push(todoItem);
    render();
    localStorage.setItem("todos", JSON.stringify(todos));
    inputBar.value = "";
  });

  lists.addEventListener("click", (e) => {
    if (e.target.textContent === "❎") {
      const deleteItem = e.target.closest(".listItem").getAttribute("todo_id");
      todos = todos.filter((todo) => todo.id !== +deleteItem);
      lists.innerHTML = "";
      render();
      localStorage.setItem("todos", JSON.stringify(todos));
    } else if (e.target.textContent === "✅") {
      const updateedItem = e.target
        .closest(".listItem")
        .getAttribute("todo_id");
      todos = todos.map((todo) => {
        if (todo.id === +updateedItem) {
          todo.isCompleted = true;
        }
        return todo;
      });
      lists.innerHTML = "";
      render();
      localStorage.setItem("todos", JSON.stringify(todos));
    } else return;
  });
});
