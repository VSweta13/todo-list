// Load tasks on page start
window.onload = function () {
  loadTasks();
};

function addTask() {
  const title = document.getElementById("titleInput").value.trim();
  const note = document.getElementById("noteInput").value.trim();

  if (title === "") return;

  const task = { title, note };

  saveTask(task); // <-- save to localStorage
  displayTask(task); // <-- show in screen

  document.getElementById("titleInput").value = "";
  document.getElementById("noteInput").value = "";
}

// ------------------------------------
// DISPLAY TASK (your UI code kept same)
// ------------------------------------
function displayTask(task) {
  const list = document.getElementById("taskList");

  const li = document.createElement("li");
  li.classList.add("task-item");

  li.innerHTML = `
    <div class="task-title">${task.title}</div>
    <button class="delete-btn">Delete</button>
    <div class="task-note">${task.note}</div>
  `;

  // Dropdown toggle
  li.querySelector(".task-title").addEventListener("click", () => {
    li.querySelector(".task-note").classList.toggle("show");
  });

  // Delete button
  li.querySelector(".delete-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    deleteTask(task.title);
    li.remove();
  });

  list.appendChild(li);
}

// ------------------------------
// SAVE TO LOCAL STORAGE
// ------------------------------
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ------------------------------
// LOAD TASKS ON REFRESH
// ------------------------------
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => displayTask(task));
}

// ------------------------------
// DELETE TASK (remove from storage)
// ------------------------------
function deleteTask(title) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => t.title !== title);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
