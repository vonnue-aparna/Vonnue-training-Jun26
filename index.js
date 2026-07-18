let addBtn = document.getElementById("modal-open-btn");
let heroSection = document.querySelector(".hero-section-container");
let addingTaskBtn = document.getElementById("adding-task-btn");
let modelOpen = document.getElementById("model-open-ctn");
let closeBtn = document.getElementById("close-model");
const form = document.getElementById("form");
addBtn.addEventListener("click", () => {
  modelOpen.classList.toggle("open-model");
});

closeBtn.addEventListener("click", () => {
  modelOpen.classList.remove("open-model");
});

let inputFields = form.querySelectorAll("input");
console.log(inputFields);

addingTaskBtn.addEventListener("click", (event) => {
  event.preventDefault();
  let flag = 0;
  inputFields.forEach((input) => {
    let errorContainer = input.nextElementSibling;
    errorContainer.textContent = "";
    console.log(input.value);
    if (input.value.trim() == "") {
      flag = 1;

      errorContainer.textContent = `Missing ${input.id}`;
      return;
    }
  });
  if (!flag) {
    modelOpen.classList.remove("open-model");
  }
});

let deleteBtn = document.querySelector(".delete-btn");

deleteBtn.addEventListener("click", (event) => {
  deleteBtn.closest(".grid-task").remove();
});

