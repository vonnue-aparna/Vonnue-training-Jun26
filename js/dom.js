const totalTasks = document.getElementById("taskCountBlack");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const taskContainer = document.getElementById("taskContainer");
const overlay = document.getElementById("overlay");
const overlayContainer = document.getElementById("overlayContainer");
const taskTableNumberOfTasks = document.getElementById(
  "taskTableNumberOfTasks",
);
const error = document.querySelectorAll("error");

// <div class="taskCard">
//   <div class="taskCardTitleContainer">
//     <div class="taskCardTitle">Title</div>
//     <div class="taskCardPriority">
//       <div class="priorityColordCircle"></div>
//       <div class="priority">Low</div>
//     </div>
//   </div>

//   <div class="taskCardDetails">
//     <div class="taskCardAssigned">
//       <span class="gray">ASSIGNED</span>abcd
//     </div>
//     <div class="taskCardDue">
//       <span class="gray">DUE</span>
//       <span class="gray2"></span>
//     </div>
//     <div class="taskCardStatus">
//       <span class="gray">STATUS</span>
//       <span class="pendingInfo">abcd</span>
//     </div>
//   </div>

//   <div class="taskCardEvents">
//     <button class="taskCardCompletedButton">
//       <img src="./Assets/completedBlack.svg" alt="completed" />
//       Complete
//     </button>
//     <button class="taskCardDeleteButton">
//       <img src="./Assets/delete.svg" alt="delete" />
//     </button>
//   </div>
// </div>;

//DOM Content manipulation

function createTaskCard(priorityContent, AssignedPerson, date, stat) {
  const taskCard = document.createElement("div");
  taskCard.className = "taskCard";
  taskCard.id = "taskCard";
  const taskCardTitleContainer = document.createElement("div");
  taskCardTitleContainer.className = "taskCardTitleContainer";
  const taskCardTitle = document.createElement("div");
  taskCardTitle.className = "taskCardTitle";
  taskCardTitle.innerHTML = "Title";
  taskCardTitleContainer.appendChild(taskCardTitle);
  const taskCardPriority = document.createElement("div");
  taskCardPriority.className = "taskCardPriority";
  const priorityColordCircle = document.createElement("div");
  priorityColordCircle.className = "priorityColordCircle";
  taskCardPriority.appendChild(priorityColordCircle);
  const priority = document.createElement("div");
  priority.className = "priority";
  priority.innerHTML = `${priorityContent}`;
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
  if (text == "") {
    error.forEach((err) => (err.style.display = "block"));
  }
}

//create card entry form fields
function submit() {
  const taskName = document.getElementById("taskName");
  const taskPriority = document.getElementById("taskPriority");
  const taskAssignee = document.getElementById("taskAssignee");
  const Due = document.getElementById("Due");

  checkempty(taskName.textContent);
  checkempty(taskPriority.textContent);
  checkempty(taskAssignee.textContent);
  checkempty(Due.textContent);
  createTaskCard(
    taskName.textContent,
    taskPriority.textContent,
    taskAssignee.textContent,
    Due.textContent,
  );
}

//Event Listeners
window.addEventListener("load", () => {
  createTaskCard("Asd", "gsr", "rger", "Completed");
  dashbordCounts();
});

taskCard.addEventListener("click", (e) => {
  console.log(e.target.closest("button"));
});
