function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        list.innerHTML += `
            <li>
                ${task}
                <button onclick="deleteTask(${index})">X</button>
            </li>
        `;
    });
}
function addTask() {
    let text = document.getElementById("taskText").value;
    if (text.trim() === "") return;

    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.push(text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    document.getElementById("taskText").value = "";
    loadTasks();
}
function deleteTask(index) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

loadTasks();
function saveNotes() {
    localStorage.setItem("notes", document.getElementById("notes").value);
}
document.getElementById("notes").value = localStorage.getItem("notes") || "";
let minutes = 25;
let seconds = 0;
let timerInterval;

function updateDisplay() {
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, "0");
}
function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        if (seconds === 0) {
            if (minutes === 0) {
                clearInterval(timerInterval);
                alert("Time's up!");
                return;
            }
            minutes--;
            seconds = 59;
        } else {
            seconds--;
        }
        updateDisplay();
    }, 1000);
}
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    minutes = 25;
    seconds = 0;
    updateDisplay();
}
updateDisplay();