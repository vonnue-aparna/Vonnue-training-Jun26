export function formValidate() {
  const nameField = document.getElementById("name");
  const priorityField = document.getAnimations("priority");
  const assigneeField = document.getElementById("assignee-name");
  const dateField = document.getElementById("date");
  const modalAddTaskBtn = document.getElementById("modal-add-task");

  const today = new Date();
  console.log(today);

  modalAddTaskBtn.addEventListener("click", () => {
    if (nameField === "" || nameField.length <= 1) {
      console.log("This field is required/ not correct");
    }

    if (priorityField === "") {
      console.log("This field is required");
    }

    if (assigneeField === "") {
      console.log("This field is required");
    }

    if (dateField === "") {
      console.log("This field is required");
    }
  });
}
