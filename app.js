// Извличане на елементи от DOM
const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");
const deadlineInput = document.getElementById("deadlineInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const toggleThemeButton = document.getElementById("toggleTheme");

// Зареждане на задачи от локалното хранилище при стартиране
document.addEventListener("DOMContentLoaded", loadTasks);

// Добавяне на нова задача
addTaskButton.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  const category = categoryInput.value;
  const priority = priorityInput.value;
  const deadline = deadlineInput.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    text: taskText,
    category,
    priority,
    deadline,
    completed: false,
  };

  addTask(task);
  saveTaskToLocalStorage(task);
  taskInput.value = "";
  deadlineInput.value = "";
});

// Функция за добавяне на задача в списъка
function addTask(task) {
  const li = document.createElement("li");

  const taskText = document.createElement("span");
  taskText.textContent = task.text;

  const categoryBadge = document.createElement("span");
  categoryBadge.textContent = task.category;
  categoryBadge.classList.add("category-badge");

  const priorityBadge = document.createElement("span");
  priorityBadge.textContent = task.priority;
  priorityBadge.classList.add(
    task.priority === "High" ? "priority-high" : task.priority === "Medium" ? "priority-medium" : "priority-low"
  );

  const deadline = document.createElement("span");
  deadline.textContent = task.deadline ? `Due: ${task.deadline}` : "No deadline";

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("delete-btn");
  deleteButton.addEventListener("click", () => {
    li.remove();
    removeTaskFromLocalStorage(task.text);
  });

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    task.completed = !task.completed;
    updateTaskInLocalStorage(task);
  });

  li.appendChild(taskText);
  li.appendChild(categoryBadge);
  li.appendChild(priorityBadge);
  li.appendChild(deadline);
  li.appendChild(deleteButton);
  taskList.appendChild(li);
}

// Търсене на задачи
searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();
  const tasks = document.querySelectorAll("#taskList li");
  tasks.forEach((task) => {
    const text = task.querySelector("span").textContent.toLowerCase();
    task.style.display = text.includes(searchText) ? "" : "none";
  });
});

// Тъмна тема
toggleThemeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.querySelector(".container").classList.toggle("dark");
});

// Локално хранилище
function saveTaskToLocalStorage(task) {
  let tasks = getTasksFromLocalStorage();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = getTasksFromLocalStorage();
  tasks.forEach((task) => addTask(task));
}

function removeTaskFromLocalStorage(taskText) {
  let tasks = getTasksFromLocalStorage();
  tasks = tasks.filter((task) => task.text !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskInLocalStorage(updatedTask) {
  let tasks = getTasksFromLocalStorage();
  tasks = tasks.map((task) =>
    task.text === updatedTask.text ? updatedTask : task
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasksFromLocalStorage() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}
