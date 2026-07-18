const addTaskBtn = document.getElementById("addTaskBtn");
const addTaskOverlay = document.getElementById("addTaskOverlay");
const closeBtn = document.getElementById("closeBtn");

class FormValidator {
  constructor(form, rules) {
    this.form = form;
    this.rules = rules;
  }
  validateField(field) {
    let value = field.value.trim();
    let rules = this.rules[field.name];
    let errorMessage = "";

    if (!rules) return true;

    for (let rule of rules) {
      if (rule.type === "required" && !value) {
        errorMessage = rule.message;
        break;
      }
      if (!value && rule.type !== "required") continue;
    }
    let errorSpan = field.nextElementSibling;
    if (errorMessage) {
      field.classList.add("is-invalid");
      field.classList.remove("is-valid");
      if (errorSpan) {
        errorSpan.textContent = errorMessage;
        errorSpan.style.color = "#DC2626";
      }
      return false;
    } else {
      field.classList.remove("is-invalid");
      field.classList.add("is-valid");
      if (errorSpan) errorSpan.textContent = "";
      return true;
    }
  }
}
const formElement = document.querySelector("form");
const validationRules = {
  taskName: [{ type: "required", message: "Task name is required." }],
  assignee: [
    {
      type: "required",
      message: "This field is required",
    },
  ],
  dueDate: [
    {
      type: "required",
      message: "This field is required",
    },
  ],
};

function showAddTaskOverlay() {
  console.log("clicked");
  if (addTaskOverlay) {
    addTaskOverlay.classList.add("show");
  }
  const validator = new FormValidator(formElement, validationRules);
  formElement.addEventListener(
    "blur",
    (e) => {
      if (e.target.name && validationRules[e.target.name]) {
        validator.validateField(e.target);
      }
    },
    true,
  );
  formElement.addEventListener("submit", (e) => {
    e.preventDefault();
    let isFormValid = true;
    for (let fieldName in validationRules) {
      let field = formElement.querySelector(`[name="${fieldName}"]`);
      if (field && !validator.validateField(field)) {
        isFormValid = false;
      }
    }
  });
}
function hideAddTaskOverlay() {
  if (addTaskOverlay) {
    addTaskOverlay.classList.remove("show");
  }
}
addTaskBtn.addEventListener("click", showAddTaskOverlay);
closeBtn.addEventListener("click", hideAddTaskOverlay);
