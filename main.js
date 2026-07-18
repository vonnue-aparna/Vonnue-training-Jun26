const addButton = document.querySelector("#addButton");
const modal = document.querySelector(".task-modal");
const closeButton = document.querySelector("#closeBtn");
const taskTemplate = document.querySelector("#hidden .task");
const taskContainer = document.querySelector(".task-cards");
const taskCount = document.querySelector("#task-count-span");
const form = document.querySelector("form");
addButton.addEventListener("click", openModal);
closeButton.addEventListener("click", closeModal);

function openModal() {
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

const submitBtn = document.querySelector("#submitTask");

submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const taskNameInput = form.querySelector("#name");
    const priorityInput = form.querySelector("#priority");
    const assigneeInput = form.querySelector("#assignee");
    const dueDateInput = form.querySelector("#due-date");

    const inputs = form.querySelectorAll("input ,select");
    let isInvalid = false;
    inputs.forEach((input) => {
        if (!input.value) {
            input.style.border = "1px solid red";
            const errorLog = input.parentElement.querySelector(".error");
            errorLog.textContent = "This field is required";

            isInvalid = true;
        } else {
            input.style.border = "1px solid black";
            const errorLog = input.parentElement.querySelector(".error");
            errorLog.textContent = "";
            if (input.id == "due-date") {
                console.log(input.value);
                const date = input.value.split("-");
                if (date[0] < year || date[1] < month || date[2] < day) {
                    input.style.border = "1px solid red";
                    const errorLog =
                        input.parentElement.querySelector(".error");
                    errorLog.textContent = "Due date cannot be in the past";
                    isInvalid = true;
                }
            }
        }
    });
    if (!isInvalid) {
        const task = taskTemplate.cloneNode(true);
        const title = task.querySelector(".task-title");
        const priority = task.querySelector(".task-priority");
        const assignee = task.querySelector(".assigned-name");
        const dueDate = task.querySelector(".due-date");

        title.textContent = taskNameInput.value;
        priority.textContent = priorityInput.value;
        assignee.textContent = assigneeInput.value;
        dueDate.textContent = dueDateInput.value;
        taskContainer.appendChild(task);

        setStats();
    }
});

const date = new Date();
const year = date.getFullYear();
const day = date.getDate();
const month = date.getMonth();

// console.log(year, month, day);
function setStats() {
    const tasks = taskContainer.querySelectorAll(".task");
    const total = document.querySelector(".stats-container .total");

    let count = tasks.length;
    taskCount.textContent = `${count} Tasks`;
    total.textContent = `${count}`;
}
setStats();

const removeBtn = document.querySelectorAll(".taskOperations .rm-btn");

removeBtn.forEach((button) => {
    button.addEventListener("click", () => {
        console.log("task  removing");
        const task = button.parentElement.parentElement;
        console.log(task);
        task.remove();
    });
});
