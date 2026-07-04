const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addItem");
const list = document.getElementById("itemlists");

console.log(input);
console.log(addBtn);
console.log(list);

addBtn.addEventListener("click", () => {
  const tasks = input.value.trim();
  if (tasks === "") {
    alert("please enter a task");
    return;
  }
  // });

  const newli = document.createElement("li");
  newli.innerHTML = `${tasks} <br>
  <button class =
  "removeBtn">X</button>`;
  list.appendChild(newli);
  input.value = "";
});

list.addEventListener("click", (event) => {
  if (event.target.classList.contains("removeBtn")) {
    const listItem = event.target.parentElement;
    listItem.remove();
    alert("item removed");
  }
});
