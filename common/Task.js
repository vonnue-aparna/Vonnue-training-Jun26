export class Task {
	constructor(taskName, priority, assignee, dueDate) {
		this.taskName = taskName;
		this.priority = priority;
		this.assignee = assignee;
		this.dueDate = dueDate;
		this.status = "Pending";
	}

	getRenderedTaskElement(injectId=null) {
		let container = document.createElement("div");
		container.classList.add("task-card");
		container.innerHTML = `
            <div class="task-card-top">
                <span class="task-name-heading">${this.taskName}</span>
                <div class="task-priority">
                    <div class="red-small-circle"></div>
                    ${this.priority}
                </div>
            </div>
            <div class="task-card-detail-container">
                <span class="task-card-detail-heading task-card-assignee-heading"
                    >ASSIGNED</span
                >
                <span class="task-card-detail-value task-card-assignee-value"
                    >${this.assignee}</span
                >

                <span class="task-card-detail-heading task-card-due-heading"
                    >DUE</span
                >
                <span class="task-card-detail-value task-card-due-value"
                    >${this.dueDate}</span
                >

                <span class="task-card-detail-heading task-card-status-heading"
                    >STATUS</span
                >

                <span class="task-card-detail-value task-card-status-value"
                    >${this.status}</span
                >
            </div>
            <!-- <div class="divider-line"></div> -->
            <div class="task-card-bottom">
                <button class="complete-task-button" data-index=${injectId}>Complete</button>
                <div class="delete-task-button">
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M1.5 3H10.5"
                            stroke="#7A7060"
                            stroke-linecap="round"
                        />
                        <path
                            d="M9.49951 3V10C9.49951 10.5 8.99951 11 8.49951 11H3.49951C2.99951 11 2.49951 10.5 2.49951 10V3"
                            stroke="#7A7060"
                            stroke-linecap="round"
                        />
                        <path
                            d="M3.99951 2.99957V1.99957C3.99951 1.49957 4.49951 0.999573 4.99951 0.999573H6.99951C7.49951 0.999573 7.99951 1.49957 7.99951 1.99957V2.99957"
                            stroke="#7A7060"
                            stroke-linecap="round"
                        />
                        <path
                            d="M5.00049 5.49957V8.49957"
                            stroke="#7A7060"
                            stroke-linecap="round"
                        />
                        <path
                            d="M6.99951 5.49957V8.49957"
                            stroke="#7A7060"
                            stroke-linecap="round"
                        />
                    </svg>
                </div>
            </div>
        `;

		return container;
	}
}
