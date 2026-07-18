import { createCard } from "./js/components/taskCards.js";
import { FormValidator } from "./js/utils.js";
const form = document.querySelector("form");
const rules = {
    task: { rule: ["required", "minLength"], minLength: 2, required: true },
    taskPriority: {
        rule: ["required"],
        required: true,
    },

    taskAssignee: {
        rule: ["required", "minLength"],
        minLength: 2,
        required: true,
    },

    taskDueDate: {
        rule: ["required", "validDate"],
        validDate: Date.now(),
        required: true,
    },
};
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const sendForm = {};
    let currDate = new Date();
    console.log("PRINT DATE", currDate);
    currDate = currDate.toLocaleString().split(",")[0];
    rules["taskDueDate"].validDate = currDate;
    console.log(e.currentTarget, e.target);
    e.currentTarget.querySelectorAll(".inputField").forEach((el) => {
        console.log("1");
        let input = el.children[1];
        console.log(input);
        const name = input.name;
        const value = input.value;
        console.log(name, value);
        sendForm[name] = value;
    });
    const newForm = new FormValidator(sendForm, rules);
    const valid = newForm.validateAll();
    if (valid) {
        const newCard = createCard(sendForm);
        document.querySelector(".task-container").appendChild(newCard);
        const target = document.querySelector(".task-total .dashboard-stat");
        const target1 = document.querySelector(".task-pending .dashboard-stat");
        const val1 = Number(target.textContent.trim());
        const val2 = Number(target1.textContent.trim());
        target.textContent = val1 + 1;
        target1.textContent = val2 + 1;
    }
});
const addTask = document.querySelectorAll(".toggleDialog");
addTask.forEach((el) => {
    el.addEventListener("click", () => {
        const isToggle = document
            .querySelector(".createTaskModal")
            .classList.toggle("hideBox");
        if (!isToggle) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "visible";
        }
    });
});
