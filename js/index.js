const addBtn = document.getElementById("add-btn-open-modal");
const addTaskModal = document.getElementById("add-task-dialog");
const addTaskForm = document.getElementById("add-task-form");
const tasks = document.querySelector(".tasks");
const totalTaskCount = document.querySelector(
  "#overview--total .overview-card--count",
);
const pendingTaskCount = document.querySelector(
  "#overview--pending .overview-card--count",
);

/**
 *
 * @param {Event} event
 */
function openAddTaskModal(event) {
  addTaskModal.style.display = "flex";

  const modalCloseBtn = document.querySelector(".add-task-dialog--close-btn");
  modalCloseBtn.addEventListener("click", closeAddTaskModal);
}
addBtn.addEventListener("click", openAddTaskModal);

/**
 *
 * @param {Event} event
 */
function closeAddTaskModal(event) {
  addTaskModal.style.display = "none";
}

addTaskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask();
  closeAddTaskModal();
});

function addTask() {
  const inputs = Array.from(addTaskForm.querySelectorAll(".form--input"));
  const inputValues = inputs.map((input) => input.value.trim());
  let error = false;
  inputValues.forEach((value) => {
    if (value === "") {
      error = true;
      return;
    }
  });
  if (error) return;
  const newTask = createTask(inputValues);

  tasks.appendChild(newTask);
  totalTaskCount.textContent = Number(totalTaskCount.textContent) + 1;
  pendingTaskCount.textContent = Number(pendingTaskCount.textContent) + 1;
}

function createTask(inputValues) {
  let name = inputValues[0];
  let priority = inputValues[1];
  let assignee = inputValues[2];
  let dueDate = inputValues[3];

  const taskLi = document.createElement("li");
  taskLi.classList.add("card-style", "task", "task--status__pending");

  taskLi.innerHTML = `
  <hgroup class="task--header">
                <h3 class="task--title"></h3>
                <p class="task--priority">
                  <span class="task--priority--dot"></span>
                  <span class="task--priority--text"></span>
                </p>
              </hgroup>
              <div class="task--details">
                <div class="task--details--row task--assingee">
                  <div class="task--details--row-header">ASSIGNED</div>
                  <div class="task--details--row-body"></div>
                </div>
                <div class="task--details--row task--due">
                  <div class="task--details--row-header">DUE</div>
                  <div class="task--details--row-body"></div>
                </div>
                <div class="task--details--row task--status">
                  <div class="task--details--row-header">STATUS</div>
                  <div class="task--details--row-body">Pending</div>
                </div>
              </div>
              <div class="task--footer">
                <button class="task--complete-btn" type="button">
                  <span class="task--complete-btn-icon">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clip-path="url(#clip0_2_900)">
                        <path
                          d="M6 11C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6C1 8.76142 3.23858 11 6 11Z"
                          stroke="#1A1A1A"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M4.5 6L5.5 7L7.5 5"
                          stroke="#1A1A1A"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_2_900">
                          <rect width="12" height="12" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                    <span class="task--complete-btn-text">Complete</span>
                  </span>
                </button>
                <button class="task--delete-btn" type="button">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1.5 3H10.5"
                      stroke="#7A7060"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M9.5 3V10C9.5 10.5 9 11 8.5 11H3.5C3 11 2.5 10.5 2.5 10V3"
                      stroke="#7A7060"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M4 3V2C4 1.5 4.5 1 5 1H7C7.5 1 8 1.5 8 2V3"
                      stroke="#7A7060"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M5 5.5V8.5"
                      stroke="#7A7060"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M7 5.5V8.5"
                      stroke="#7A7060"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>`;

  taskLi.querySelector(".task--title").textContent = name;
  taskLi.querySelector(".task--assingee .task--details--row-body").textContent =
    assignee;
  taskLi.querySelector(".task--due .task--details--row-body").textContent =
    dueDate;

  switch (priority) {
    case "Low":
      taskLi.classList.add(".task--priority__low");
      taskLi.querySelector(".task--priority--text").textContent = "Low";
      break;
    case "Medium":
      taskLi.classList.add(".task--priority__medium");
      taskLi.querySelector(".task--priority--text").textContent = "Medium";
      break;
    case "High":
      taskLi.classList.add(".task--priority__high");
      taskLi.querySelector(".task--priority--text").textContent = "High";
      break;

    default:
      break;
  }
  return taskLi;
}

tasks.addEventListener("click", (event) => {
  const isDeleteBtn = event.target.closest(".task--delete-btn");
  if (!isDeleteBtn) return;
  const task = event.target.closest(".task");
  task.remove();
});
