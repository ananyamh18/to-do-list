const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let total = 0;
let completed = 0;

function updateSummary() {
    document.getElementById("totalTasks").textContent = "Total: " + total;
    document.getElementById("completedTasks").textContent = "Completed: " + completed;
    document.getElementById("pendingTasks").textContent = "Pending: " + (total - completed);
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    checkbox.addEventListener("change", function() {
        li.classList.toggle("completed", checkbox.checked);
        completed += checkbox.checked ? 1 : -1;
        updateSummary();
    });

    deleteBtn.addEventListener("click", function() {
        if (checkbox.checked) {
            completed--;
        }

        total--;
        li.remove();
        updateSummary();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    total++;
    updateSummary();

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});