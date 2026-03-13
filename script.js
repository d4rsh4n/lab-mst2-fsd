var tasks = [];

function addTask() {

var name = document.getElementById("taskInput").value;
var priority = document.getElementById("priority").value;

if (name == "") {
alert("Enter task");
return;
}

var task = {
id: new Date().getTime(),
name: name,
priority: priority,
completed: false
};

tasks.push(task);

document.getElementById("taskInput").value = "";

displayTasks(tasks);

}

function displayTasks(list) {
var taskList = document.getElementById("taskList");
taskList.innerHTML = "";
for (var i = 0; i < list.length; i++) {
var t = list[i];
var div = document.createElement("div");
if (t.completed == true) {
div.className = "completed";
}
div.innerHTML =
t.name + " (" + t.priority + ") " +
"<button onclick='completeTask(" + t.id + ")'>Complete</button>" +
"<button onclick='deleteTask(" + t.id + ")'>Delete</button>";
taskList.appendChild(div);
}
}

function completeTask(id) {
for (var i = 0; i < tasks.length; i++) {
if (tasks[i].id == id) {
tasks[i].completed = !tasks[i].completed;
}
}

displayTasks(tasks);

}

function deleteTask(id) {

var newTasks = [];

for (var i = 0; i < tasks.length; i++) {

if (tasks[i].id != id) {

newTasks.push(tasks[i]);

}

}

tasks = newTasks;

displayTasks(tasks);

}


function filterTasks(type) {

var result = [];

if (type == "completed") {

for (var i = 0; i < tasks.length; i++) {

if (tasks[i].completed == true) {
result.push(tasks[i]);
}

}

displayTasks(result);

}

else if (type == "pending") {

for (var i = 0; i < tasks.length; i++) {

if (tasks[i].completed == false) {
result.push(tasks[i]);
}

}

displayTasks(result);

}

else {

displayTasks(tasks);

}

}