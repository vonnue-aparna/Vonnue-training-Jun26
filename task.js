function display(){
    const form = document.querySelector(".center");
    form.classList.toggle("visible");
}

const close = document.getElementById("clsoe");
close.addEventListener("click", () => {
    const form = document.querySelector(".center");
    form.classList.toggle("visible");
});

const p = document.querySelector(".pa1")?.textContent;
        console.log(p)


for(var i = 0; i < 6; i++){
    const addToList = document.getElementById("addto-list");
addToList.addEventListener("click", () => {
        const task = document.getElementById("task-name").value;
        
        const level = document.getElementById("difficulty").value;
        const assignee = document.getElementById("Assignee").value;
        const Priority = document.getElementById("Priority").value;
        
        document.querySelector(".pa1").textContent = task;
        document.querySelector(".b1").textContent = level;
        document.querySelector(".s1").textContent = assignee;
        document.querySelector(".d1").textContent = Priority;
        

    });



}


