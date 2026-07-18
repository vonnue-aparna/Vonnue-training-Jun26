const totalTasks = document.getElementById("taskCountBlack");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const taskContainer = document.getElementById("taskContainer");
const overlay = document.getElementById("overlay");
const overlayContainer = document.getElementById("overlayContainer");
const taskTableNumberOfTasks = document.getElementById(
  "taskTableNumberOfTasks",
);
const nameError = document.getElementById("nameError");
const priorityError = document.getElementById("priorityError");
const assigneeError = document.getElementById("assigneeError");
const dateError = document.getElementById("dateError");

//DOM Content manipulation

function createTaskCard(title, p, AssignedPerson, date, stat) {
  const taskCard = document.createElement("div");
  taskCard.className = "taskCard";
  taskCard.id = "taskCard";
  const taskCardTitleContainer = document.createElement("div");
  taskCardTitleContainer.className = "taskCardTitleContainer";
  const taskCardTitle = document.createElement("div");
  taskCardTitle.className = "taskCardTitle";
  taskCardTitle.innerHTML = `${title}`;
  taskCardTitleContainer.appendChild(taskCardTitle);
  const taskCardPriority = document.createElement("div");
  taskCardPriority.className = "taskCardPriority";
  const priorityColordCircle = document.createElement("div");
  priorityColordCircle.className = "priorityColordCircle";
  taskCardPriority.appendChild(priorityColordCircle);
  const priority = document.createElement("div");
  priority.className = "priority";
  if (p == "medium") {
    taskCardPriority.style.width = "70px";
    priorityColordCircle.style.background = "#e17100";
    taskCardPriority.style.border = "1px solid #FAE8A2";
    taskCardPriority.style.background = "#FBF7E9";
    priority.style.color = "#CC7D45";
  } else if (p == "high") {
    taskCardPriority.style.width = "52px";
    priority.style.color = "#CE1E4D";
    taskCardPriority.style.background = "#FFF1F2";
    taskCardPriority.style.border = "1px solid #FFD3D9";
    priorityColordCircle.style.background = "red";
  }
  priority.innerHTML = `${p}`;
  taskCardPriority.appendChild(priority);
  taskCardTitleContainer.appendChild(taskCardPriority);
  taskCard.appendChild(taskCardTitleContainer);

  const taskCardDetails = document.createElement("div");
  taskCardDetails.className = "taskCardDetails";
  const taskCardAssigned = document.createElement("div");
  taskCardAssigned.className = "taskCardAssigned";
  taskCardAssigned.innerHTML = `<span class="gray">ASSIGNED</span>${AssignedPerson}`;
  taskCardDetails.appendChild(taskCardAssigned);
  const taskCardDue = document.createElement("div");
  taskCardDue.className = "taskCardDue";
  taskCardDue.innerHTML = `<span class="gray">DUE</span><span class="gray2">${date}</span>`;
  taskCardDetails.appendChild(taskCardDue);
  const taskCardStatus = document.createElement("div");
  taskCardStatus.classList = "taskCardStatus";
  taskCardStatus.innerHTML = `<span class="gray">STATUS</span><span class="pendingInfo">${stat}</span>`;
  taskCardDetails.appendChild(taskCardStatus);
  taskCard.appendChild(taskCardDetails);

  const taskCardEvents = document.createElement("div");
  taskCardEvents.classList = "taskCardEvents";
  const taskCardCompletedButton = document.createElement("button");
  taskCardCompletedButton.className = "taskCardCompletedButton";
  taskCardCompletedButton.innerHTML = `<img src="./Assets/completedBlack.svg" alt="completed" />Complete`;
  taskCardEvents.appendChild(taskCardCompletedButton);
  const taskCardDeleteButton = document.createElement("button");
  taskCardDeleteButton.className = "taskCardDeleteButton";
  taskCardDeleteButton.innerHTML = `<img src="./Assets/delete.svg" alt="delete"/>`;
  taskCardEvents.appendChild(taskCardDeleteButton);
  taskCard.appendChild(taskCardEvents);
  taskContainer.appendChild(taskCard);

  dashbordCounts();
}

//onclick functions

function addTask() {
  overlay.style.display = "block";
  overlayContainer.style.visibility = "visible";
}

function closeContainer() {
  overlay.style.display = "none";
  overlayContainer.style.visibility = "hidden";
}

function dashbordCounts() {
  function countCompleted() {
    const nodeArr = [...taskContainer.childNodes];
    return nodeArr.filter((node) => {
      return (
        node.childNodes[1].childNodes[2].childNodes[1].textContent ==
        "Completed"
      );
    }).length;
  }
  let completedCount = countCompleted();
  let size = taskContainer.childNodes.length;
  let pending = size - completedCount;
  totalTasks.innerHTML = size;
  completedTasks.innerHTML = completedCount;
  pendingTasks.innerHTML = pending;
  taskTableNumberOfTasks.innerHTML = `${size} Tasks`;
}

function checkempty(text) {
  if (text.value == "") {
    switch (text.id) {
      case "taskName": {
        nameError.classList.add("errorShow");
        throw new Error("Field empty");
      }
      case "taskAssignee": {
        assigneeError.classList.add("errorShow");
        throw new Error("Field empty");
      }
    }
  }
}

function checkDate(item) {
  if (item.value < new Date().toISOString().split("T")[0]) {
    item.classList.add("error");
    throw new Error("cannot enter a past date");
  }
}

//create card entry form fields
function submit() {
  const taskName = document.getElementById("taskName");
  const taskPriority = document.getElementById("taskPriority");
  const taskAssignee = document.getElementById("taskAssignee");
  const Due = document.getElementById("Due");

  try {
    checkempty(taskName);
    checkempty(taskAssignee);
    checkDate(Due);
    createTaskCard(
      taskName.value,
      taskPriority.value,
      taskAssignee.value,
      Due.value,
      "Pending",
    );
  } catch (error) {
    console.error(error);
  }
}

//Event Listeners
window.addEventListener("load", () => {
  createTaskCard("Asd", "gsr", "rger", "Completed", "Pending");
  dashbordCounts();
});

taskContainer.addEventListener("click", (e) => {
  if (e.target.closest("button").className == "taskCardDeleteButton") {
    taskContainer.removeChild(e.target.parentNode.parentNode);
    dashbordCounts();
  } else if (
    e.target.closest("button").className == "taskCardCompletedButton"
  ) {
    e.target.parentNode.parentNode.classList.add("completed");
    e.target.classList.add("completedButton");
    e.target.parentNode.parentNode.childNodes[1].childNodes[2].childNodes[1].textContent =
      "Completed";
    dashbordCounts();
  }
});
