export function createCard(name, priority, assigned, due, status) {
    const card = document.createElement("div");
    card.classList.add("taskCard");
    const firstRow = document.createElement("div");
    firstRow.classList.add("firstRow");
    const secondRow = document.createElement("div");
    secondRow.classList.add("secondRow");
    const thirdRow = document.createElement("div");
    thirdRow.classList.add("thirdRow");
    const cardTitle = document.createElement("span");
    cardTitle.classList.add("cardTitle");
    cardTitle.textContent = name;
    const priorityElement = document.createElement("span");
    priorityElement.classList.add("priority");
    priorityElement.classList.add(priority);
    priorityElement.innerHTML = `<svg
                                        width="6"
                                        height="6"
                                        viewBox="0 0 6 6"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M0 3C0 1.34315 1.34315 0 3 0C4.65685 0 6 1.34315 6 3C6 4.65685 4.65685 6 3 6C1.34315 6 0 4.65685 0 3Z"
                                            fill="#FF2056"
                                        />
                                    </svg>
                                    <span>${priority}</span>`;
    firstRow.append(cardTitle, priorityElement);
    secondRow.innerHTML = `  <div class="row">
                                    <div class="property">Assigned</div>
                                    <div class="name">${assigned}</div>
                                </div>
                                <div class="row">
                                    <div class="property">DUE</div>
                                    <div class="due">${due}</div>
                                </div>
                                <div class="row">
                                    <div class="property">Status</div>
                                    <div class="status ${status}">${status}</div>
                                </div>
                            </div>`;
    thirdRow.innerHTML = `        <button class="completeButton">
                                    <svg
                                        width="12"
                                        height="12"
                                        viewBox="0 0 12 12"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <g clip-path="url(#clip0_2_936)">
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
                                            <clipPath id="clip0_2_936">
                                                <rect
                                                    width="12"
                                                    height="12"
                                                    fill="white"
                                                />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                    <span>Complete</span>
                                </button>
                                <button class="deleteButton">
                                    <svg
                                        width="28"
                                        height="28"
                                        viewBox="0 0 28 28"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M9.5 11H18.5"
                                            stroke="#7A7060"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                        <path
                                            d="M17.5 11V18C17.5 18.5 17 19 16.5 19H11.5C11 19 10.5 18.5 10.5 18V11"
                                            stroke="#7A7060"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                        <path
                                            d="M12 11V10C12 9.5 12.5 9 13 9H15C15.5 9 16 9.5 16 10V11"
                                            stroke="#7A7060"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                        <path
                                            d="M13 13.5V16.5"
                                            stroke="#7A7060"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                        <path
                                            d="M15 13.5V16.5"
                                            stroke="#7A7060"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                    </svg>
                                </button>`;

    card.append(firstRow, secondRow, thirdRow);

    const deleteButton = thirdRow.querySelector(".deleteButton");
    deleteButton.addEventListener("click", (event) => {
        const tasksContainer = document.querySelector(".tasksContainer");
        const eventCard = event.currentTarget.parentElement.parentElement;
        tasksContainer.removeChild(eventCard);
        updateStatistics();
    });

    const completeButton = thirdRow.querySelector(".completeButton");
    completeButton.addEventListener("click", (event) => {
        const eventCard = event.currentTarget.parentElement.parentElement;
        eventCard.classList.add("completed");
        const statusElement = eventCard.querySelector(".status");
        statusElement.textContent = "completed";
        statusElement.classList.add("completed");
        event.currentTarget.setAttribute("disabled", true);
        event.currentTarget.style.backgroundColor = "#D0FAE5";
        updateStatistics();
    });

    return card;
}

export function updateStatistics() {
    let completedTasks = document.querySelectorAll(".taskCard.completed");
    let totalTasks = document.querySelectorAll(".taskCard");
    let completed = completedTasks.length;
    let total = totalTasks.length;
    let pending = total - completed;
    const totalElement = document.querySelector(".total .number");
    const completedElement = document.querySelector(".completed .number");
    const pendingElement = document.querySelector(".pending .number");
    const noOfTasksElement = document.querySelector(".noOfTasks");
    totalElement.textContent = total;
    completedElement.textContent = completed;
    pendingElement.textContent = pending;
    noOfTasksElement.textContent = `${total} Tasks`;
}

export const monthLookUp = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "June",
    "July",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];
