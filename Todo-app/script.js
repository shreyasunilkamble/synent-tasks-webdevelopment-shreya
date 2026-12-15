


function addTask() {
    let task = document.getElementById("task").value;

    if (task == "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>

        <div>
            <button class="edit" onclick="editTask(this)">Edit</button>
            <button class="delete" onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("task").value = "";
}

function editTask(button) {
    let span = button.parentElement.parentElement.querySelector("span");

    let newTask = prompt("Edit your task:", span.innerText);

    if (newTask != null && newTask.trim() != "") {
        span.innerText = newTask;
    }
}

function deleteTask(button) {
    button.parentElement.parentElement.remove();
}
