import { Task } from "../common/Task.js";

const addTaskButton = document.getElementById("add-task-button");
const closeNewTaskModalButton = document.getElementById("close-new-task-modal-button")
const addTaskSumbitButton = document.getElementById(
	"add-task-form-submit-button",
);


const addTaskForm = document.getElementById("new-task-form");
const taskCardsContainer = document.getElementById("tasks-cards-container");

// Stats
const totalStat = document.getElementById("total");
const completedStat = document.getElementById("completed");
const pendingStat = document.getElementById("pending");

// New task modal
const newTaskModal = document.getElementById("new-task-modal-container")
let isNewTastModalOpen = true

let tasks = new Array();
let tasksCount = 0

function udpateStats() {
	let total = 0,
		completed = 0,
		pending = 0;
	tasks.forEach((task) => {
        total++
		switch (task.status) {
			case "Completed": {
				completed++;
				break;
			}
			case "Pending": {
				pending++;
				break;
			}
		}
	});

    totalStat.textContent = total
    completedStat.textContent = completed
    pendingStat.textContent = pending
}

addTaskButton.addEventListener("click", (event) => {
    if (!isNewTastModalOpen) {
        newTaskModal.hidden = false
        isNewTastModalOpen = true
    }
});

closeNewTaskModalButton.addEventListener("click", event => {
    if (isNewTastModalOpen) {
        newTaskModal.hidden = true
        isNewTastModalOpen = false
    }
})

addTaskSumbitButton.addEventListener("click", (event) => {
	event.preventDefault();

	let taskName = document.getElementById("task-name");
	let taskPriority = document.getElementById("priority");
	let taskAssignee = document.getElementById("assignee");
	let taskDueDate = document.getElementById("due-date");

	console.log(taskName, taskPriority.value, taskAssignee, taskDueDate.value);

	let newTaskObject = new Task(
		taskName.value,
		taskPriority.value,
		taskAssignee.value,
		taskDueDate.value,
	);

	tasks.push(newTaskObject);

	taskCardsContainer.appendChild(newTaskObject.getRenderedTaskElement(tasksCount));
    tasksCount++

    udpateStats()

    const taskCompleteButtons = Array.from(document.getElementsByClassName("complete-task-button"))

    taskCompleteButtons.forEach(btn => {
        btn.addEventListener("click", event => {
            console.log(Number(event.target.dataset.index), tasks)
            tasks[Number(event.target.dataset.index)].status = "Completed"
            event.target.classList.toggle("completed")
            udpateStats()
        })
    })

});



