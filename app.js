// Load tasks from LocalStorage
function load() {
    try {
        var savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

        var fixedTasks = savedTasks.map(function(task, index) {
            return {
                id: task.id || (Date.now() + index),
                text: task.text || "",
                done: Boolean(task.done)
            };
        });

        localStorage.setItem("tasks", JSON.stringify(fixedTasks));
        return fixedTasks;

    } catch (error) {
        return [];
    }
}

var tasks = load();
var currentFilter = "all";

var list = document.getElementById("taskList");
var form = document.getElementById("form");
var input = document.getElementById("taskInput");
var countEl = document.getElementById("count");
var clearBtn = document.getElementById("clearBtn");

// Save tasks
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    var shown = tasks.filter(function(task) {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    shown.forEach(function(task) {

        var li = document.createElement("li");
        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";

        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.dataset.action = "toggle";

        var span = document.createElement("span");
        span.textContent = task.text;

        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✕";
        deleteBtn.className = "delete-btn";
        deleteBtn.dataset.action = "delete";

        li.append(checkbox, span, deleteBtn);
        list.appendChild(li);
    });

    var left = tasks.filter(function(task) {
        return !task.done;
    }).length;

    countEl.textContent = left + " left";
}

// Add new task
form.addEventListener("submit", function(e) {
    e.preventDefault();

    var text = input.value.trim();

    if (!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete or delete tasks
list.addEventListener("click", function(e) {

    var action = e.target.dataset.action;

    if (action === "delete") {

        var li = e.target.closest("li");
        var id = Number(li.dataset.id);

        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

        save();
        render();
    }
});

// Checkbox functionality
list.addEventListener("change", function(e) {

    if (e.target.dataset.action !== "toggle") return;

    var li = e.target.closest("li");
    var id = Number(li.dataset.id);

    tasks.forEach(function(task) {
        if (task.id === id) {
            task.done = e.target.checked;
        }
    });

    save();
    render();
});

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(function(btn) {

    btn.addEventListener("click", function() {

        currentFilter = btn.dataset.filter;

        document.querySelectorAll(".filter-btn").forEach(function(b) {
            b.classList.remove("active");
        });

        btn.classList.add("active");

        render();
    });
});

// Clear completed tasks
clearBtn.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    save();
    render();
});

// Display tasks when page opens
render();