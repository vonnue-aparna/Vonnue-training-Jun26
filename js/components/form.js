export function form() {
  function validateForm(event) {
    if (event) event.preventDefault();

    const taskName = document.getElementById("task-name");
    const assignee = document.getElementById("assignee");
    const priority = document.getElementById("priority");
    const dueDate = document.getElementById("due-date");

    const taskNameErr = document.getElementById("task-name-error");
    const assigneeErr = document.getElementById("assignee-error");
    const dueDateErr = document.getElementById("due-date-error");
    const priorityErr = document.getElementById("priority-error");

    taskNameErr.textContent = "";
    assigneeErr.textContent = "";
    dueDateErr.textContent = "";
    priorityErr.textContent = "";

    let isValid = true;

    if (taskName.value.trim() === "") {
      taskNameErr.textContent = "This field is required";
      isValid = false;
    }
    if (assignee.value.trim() === "") {
      assigneeErr.textContent = "This field is required";
      isValid = false;
    }
    if (priority.value === "") {
      priorityErr.textContent = "This field is required";
      isValid = false;
    }
    if (dueDate.value === "") {
      dueDateErr.textContent = "This field is required";
      isValid = false;
    }

    if (isValid) {
      return true;
    }

    return false;
  }
  const submit = document.getElementById("add-task");
  submit.addEventListener("click", validateForm);
}
