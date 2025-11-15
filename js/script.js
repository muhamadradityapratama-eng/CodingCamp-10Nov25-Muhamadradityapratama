let todos = [];

const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const filterDate = document.getElementById("filterDate");
const todoList = document.getElementById("todoList");

// Add Task
document.getElementById("addBtn").addEventListener("click", () => {
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (task === "" || date === "") {
        alert("Please fill task and date!");
        return;
    }

    todos.push({
        task,
        date,
        completed: false
    });

    todoInput.value = "";
    dateInput.value = "";

    render();
});

// Filter by Date
document.getElementById("filterBtn").addEventListener("click", () => {
    render(filterDate.value);
});

// Delete All
document.getElementById("deleteAllBtn").addEventListener("click", () => {
    if (confirm("Delete all tasks?")) {
        todos = [];
        render();
    }
});

// Render Function
function render(filter = "") {
    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (filter !== "") {
        filteredTodos = todos.filter(todo => todo.date === filter);
    }

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `
            <tr><td colspan="4" class="empty">No task found</td></tr>
        `;
        return;
    }

    filteredTodos.forEach((todo, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${todo.task}</td>
            <td>${todo.date}</td>
            <td>${todo.completed ? "Done" : "Pending"}</td>
            <td>
                <button class="delete" onclick="deleteTask(${index})">Delete</button>
            </td>
        `;

        todoList.appendChild(row);
    });
}

// Delete Task
function deleteTask(index) {
    todos.splice(index, 1);
    render();
}