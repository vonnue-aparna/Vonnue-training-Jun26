import { createCard } from "./utils.js";
import { monthLookUp } from "./utils.js";
import { updateStatistics } from "./utils.js";

const addTaskButton = document.querySelector("main .addTaskButton");
const overlay = document.querySelector(".overlay");
const mainElement = document.querySelector("main");
const closeButton = document.querySelector(".closeButton");
const tasksContainer = document.querySelector(".tasksContainer");
const submitButton = document.querySelector("#submitButton");
console.log(mainElement);
console.log(addTaskButton);
addTaskButton.addEventListener("click", (event) => {
    overlay.style.display = "flex";
    mainElement.classList.add("close");
});

closeButton.addEventListener("click", (event) => {
    overlay.style.display = "none";
    mainElement.classList.remove("close");
});
// const card = createCard("hello", "low", "hi", "28-aug-2026", "pending");
// tasksContainer.append(card);

const taskInput = document.querySelector("#name");
const priorityInput = document.querySelector("#priorityInput");
const assigneeInput = document.querySelector("#assignee");
const dueDateInput = document.querySelector("#dueDate");
submitButton.addEventListener("click", (event) => {
    event.preventDefault();
    let task = taskInput.value;
    let priority = priorityInput.value;
    let assigne = assigneeInput.value;
    let dueDate = dueDateInput.valueAsDate;
    let flag = 0;
    console.log(task === "");
    console.log(priority === "default");
    console.log(dueDate === "");
    if (task === "") {
        taskInput.nextElementSibling.textContent = "This Field is required";
        taskInput.classList.add("invalid");
        flag = 1;
    } else {
        taskInput.nextElementSibling.textContent = "";
        taskInput.classList.remove("invalid");
    }
    if (priority === "default") {
        priorityInput.nextElementSibling.textContent = "This Field is required";
        priorityInput.classList.add("invalid");
        flag = 1;
    } else {
        priorityInput.nextElementSibling.textContent = "";
        priorityInput.classList.remove("invalid");
    }
    if (assigne === "") {
        assigneeInput.nextElementSibling.textContent = "This Field is required";
        assigneeInput.classList.add("invalid");
        flag = 1;
    } else {
        assigneeInput.nextElementSibling.textContent = "";
        assigneeInput.classList.remove("invalid");
    }
    if (dueDate === null) {
        dueDateInput.nextElementSibling.textContent = "This Field is required";
        dueDateInput.classList.add("invalid");
        flag = 1;
    } else if (dueDate - Date.now() < 0) {
        dueDateInput.nextElementSibling.textContent =
            "Due date cannot be in the past";
        dueDateInput.classList.add("invalid");
        flag = 1;
    } else {
        dueDateInput.nextElementSibling.textContent = "";
        dueDateInput.classList.remove("invalid");
    }
    if (flag === 0) {
        let date = `${dueDate.getDate()}-${monthLookUp[dueDate.getMonth()]}-${dueDate.getFullYear()}`;
        let card = createCard(task, priority, assigne, date, "pending");
        tasksContainer.append(card);
        closeButton.click();
        updateStatistics();
    }
});
