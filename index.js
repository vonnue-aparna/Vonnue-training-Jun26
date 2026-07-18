import { icons, deleteIcon, priorityIcon } from "./iconSvg.js";
const form = document.querySelector("form");
const mainTaskContainer = document.querySelector(".tasks");

function validateData(data) {
  console.log(data);
  let flag = 0;
  for (let key in data) {
    if (data[key].trim() == "") {
      window.alert(`value for ${key} is missing`);
      flag = 1;
    }
  }
  return flag;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  const flag = validateData(data);
  console.log(flag);
  if (flag == 0) {
    const taskCard = render(data);
    mainTaskContainer.append(taskCard);
  }
  document.querySelector(".overlay").classList.remove("active");
  updateCardCount();
  form.reset();
});

const addTaskHero = document.querySelector("#addTask-hero");
const closeButton = document.querySelector(".close-button");
addTaskHero.addEventListener("click", (e) => {
  document.querySelector(".overlay").classList.add("active");
});
closeButton.addEventListener("click", (e) => {
  document.querySelector(".overlay").classList.remove("active");
});
function render(data) {
  console.log("called");
  const task = document.createElement("div");
  task.className = "task";
  task.setAttribute("status", "pending");

  const taskHeadingContainer = document.createElement("div");
  taskHeadingContainer.className = "task-heading-container";

  const tasknameDiv = document.createElement("div");
  tasknameDiv.textContent = data["task"];
  tasknameDiv.className = "task-name";

  const priorityContainer = document.createElement("div");
  priorityContainer.className = "priority-container";
  const prioritySpan = document.createElement("span");
  prioritySpan.textContent = data["open"];
  const iconSpan = document.createElement("span");
  iconSpan.innerHTML = priorityIcon();
  priorityContainer.append(iconSpan, prioritySpan);

  const taskBodyContainer = document.createElement("div");
  taskBodyContainer.className = "task-body-container";

  const taskLabelContainer1 = document.createElement("div");
  taskLabelContainer1.className = "label-container";
  const assignedLabel1 = document.createElement("div");
  assignedLabel1.className = "label";
  assignedLabel1.textContent = "ASSIGNED";
  const name = document.createElement("div");
  name.className = "assignee-name";
  name.textContent = data["assignee"];
  taskLabelContainer1.append(assignedLabel1, name);

  const taskLabelContainer2 = document.createElement("div");
  taskLabelContainer2.className = "label-container";
  const assignedLabel2 = document.createElement("div");
  assignedLabel2.className = "label";
  assignedLabel2.textContent = "DUE";
  const date = document.createElement("div");
  date.className = "date";
  date.textContent = data["due"];
  taskLabelContainer2.append(assignedLabel2, date);

  const taskLabelContainer3 = document.createElement("div");
  taskLabelContainer3.className = "label-container";
  const assignedLabel3 = document.createElement("div");
  assignedLabel3.className = "label";
  assignedLabel3.textContent = "STATUS";
  const status = document.createElement("div");
  status.className = "status";
  status.textContent = "pending";
  taskLabelContainer3.append(assignedLabel3, status);

  taskBodyContainer.append(
    taskLabelContainer1,
    taskLabelContainer2,
    taskLabelContainer3,
  );

  const statusContainer = document.createElement("div");
  statusContainer.className = "task-status-container";
  const statusButton = document.createElement("button");
  statusButton.className = "complete-button";
  statusButton.setAttribute("data-status", "to-complete");
  statusButton.innerHTML = icons();

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.innerHTML = deleteIcon();

  statusContainer.append(statusButton, deleteButton);

  taskHeadingContainer.append(tasknameDiv, priorityContainer);
  task.append(taskHeadingContainer, taskBodyContainer, statusContainer);
  return task;
}

function updateCardCount() {
  const cards = document.querySelectorAll(".task");
  let pending = 0;
  let completed = 0;
  cards.forEach((card) => {
    if (card.getAttribute("status") == "pending") {
      pending++;
    } else if (card.getAttribute("status") == "completed") {
      completed++;
    }
  });
  document.querySelector(".total").textContent = pending + completed;
  document.querySelector(".pending").textContent = pending;
  document.querySelector(".completed").textContent = completed;
  document.querySelector(".task-number").textContent =
    `${pending + completed} tasks`;
}

const dltButtons = document.querySelectorAll(".delete-button");
dltButtons.forEach((dltBut) => {
  dltBut.addEventListener("click", (e) => {
    const task = dltBut.closest(".task");
    console.log(task);
    task.remove();
    updateCardCount();
  });
});

const completeButtons = document.querySelectorAll(".complete-button");
completeButtons.forEach((completeBut) => {
  completeBut.addEventListener("click", (e) => {
    const but = e.target.closest("button");
    if (but.getAttribute("data-status") == "completed") return;
    but.setAttribute("data-status", "completed");
    const task = but.closest(".task");
    task.classList.add("finished");
    task.setAttribute("status", "completed");
    updateCardCount();
  });
});
