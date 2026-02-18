const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

let tasks = [];

addTaskBtn.addEventListener("click", function(){
    const taskInputted = taskInput.value.trim()
    if(taskInputted !== ""){
        tasks.push({task_text: taskInputted})
        taskInput.value= '';
        displayTasks()
    }

});

function displayTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<input type="checkbox" id="task-${index}" ${task.completed ? "checked" : ""}>
        <label for="task-${index}">${task.task_text}</label>`;
    //When the checkbox state changes, it triggers the toggleTask() function, which you will create in the next step.
    li.querySelector("input").addEventListener("change", () => toggleTask(index));
    taskList.appendChild(li);
    });
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}


clearCompletedBtn.addEventListener("click", function(){
    tasks = tasks.filter(task => !task.completed);
    displayTasks();
});



// function addTask(){
//     const taskInputted = taskInput.value.trim()
//     if(taskInputted !== ""){
//         tasks.push({task_text: taskInputted})
//         taskInput.value= '';
//         displayTask()
//     } 

// function clearCompleted(){
//     tasks = tasks.filter(task => !task.completed);
//     displayTasks();
// }

// addTaskBtn.addEventListener("click", addTask);
// clearCompletedBtn.addEventListener("click", clearCompleted);