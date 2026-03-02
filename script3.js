function addTask() {
    let taskInput = document.getElementById("taskInput");
    let dateTime = document.getElementById("dateTime");
    let taskList = document.getElementById("taskList");

    if (taskInput.value === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerHTML = `${taskInput.value} <br><small>${dateTime.value}</small>`;

    taskText.onclick = function () {
        taskText.classList.toggle("completed");
    };

    let actions = document.createElement("div");
    actions.className = "actions";

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = function () {
        let newTask = prompt("Edit task", taskInput.value);
        if (newTask) {
            taskText.innerHTML = `${newTask} <br><small>${dateTime.value}</small>`;
        }
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function () {
        taskList.removeChild(li);
    };

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskText);
    li.appendChild(actions);

    taskList.appendChild(li);

    taskInput.value = "";
    dateTime.value = "";
}