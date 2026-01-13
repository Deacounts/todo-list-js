const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;

  const btn = document.createElement("button");
  btn.textContent = "X";
  btn.onclick = () => li.remove();

  li.appendChild(btn);
  taskList.appendChild(li);

  taskInput.value = "";
}

