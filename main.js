// DOM ELEMENTS

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const modalOverlay = document.getElementById("modalOverlay");
const confirmDelete = document.getElementById("confirmDelete");
const cancelDelete = document.getElementById("cancelDelete");

// VARIABLES

let tasks = [];
let deleteIndex = null;

// LOAD TASKS

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    tasks = JSON.parse(savedTasks);
  } else {
    tasks = [];
  }
}

// SAVE TASKS

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// RENDER TASKS

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const taskHTML = `
      <div class="task">
        <span class="task-text ${task.completed ? "completed" : ""}">
          ${task.text}
        </span>

        <div class="task-actions">

          <div class="check-btn ${task.completed ? "checked" : ""}" data-index="${index}">
            ${task.completed ? "Uncheck" : "Check"}
          </div>

          <div class="delete-btn" data-index="${index}">
            Delete
          </div>

        </div>
      </div>
    `;

    taskList.insertAdjacentHTML("beforeend", taskHTML);
  });


  document.querySelectorAll(".check-btn").forEach((button) => {
    button.addEventListener("click", function () {
      toggleTask(Number(this.dataset.index));
    });
  });

  document.querySelectorAll(".delete-btn").forEach((button) => {
    button.addEventListener("click", function () {
      openDeleteModal(Number(this.dataset.index));
    });
  });
}

// ADD TASK

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    return;
  }

  tasks.push({
    text: text,
    completed: false,
  });

  taskInput.value = "";

  saveTasks();
  renderTasks();
}

// TOGGLE TASK

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;

  saveTasks();
  renderTasks();
}

// DELETE MODAL

function openDeleteModal(index) {
  deleteIndex = index;

  modalOverlay.classList.remove("hidden");
}

function closeDeleteModal() {
  deleteIndex = null;

  modalOverlay.classList.add("hidden");
}

// DELETE TASK

function deleteTask() {
  if (deleteIndex === null) return;

  tasks.splice(deleteIndex, 1);

  saveTasks();
  renderTasks();

  closeDeleteModal();
}

// EVENT LISTENERS

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

confirmDelete.addEventListener("click", deleteTask);

cancelDelete.addEventListener("click", closeDeleteModal);

modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closeDeleteModal();
  }
});

// INITIALIZE

loadTasks();
renderTasks();