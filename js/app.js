// import { formValidate } from "./formValidation";

const mainAddTaskBtn = document.getElementById("hero-add-task-btn");
const modalPanel = document.getElementById("modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const mainContainer = document.getElementById("main");
const body = document.getElementById("body");

function showModal() {
  modalPanel.style.display = "block";
  mainContainer.setAttribute("class", "bg-color");
}

function closeModal() {
  modalPanel.style.display = "none";
  mainContainer.removeAttribute("class", "bg-color");
}

mainAddTaskBtn.addEventListener("click", showModal);
modalCloseBtn.addEventListener("click", closeModal);
