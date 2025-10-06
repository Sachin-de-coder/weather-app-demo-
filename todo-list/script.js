document.addEventListener("DOMContentLoaded",() => {
    const todoinput = document.getElementById("todo-input");
const addtask = document.getElementById("todo-add");
const todolist = document.getElementById("todo-ul");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach((task) => rendertask(task));

addtask.addEventListener("click",()=>{
    let tasktext = todoinput.value.trim();

    if(tasktext === "")return;

    const newtask = {
        id: Date.now(),
        text: tasktext,
        completed: false,
    };
    tasks.push(newtask);
    savetask();
    todoinput.value = ""; //clear input
    console.log(tasks)
    rendertask(task);
});

function rendertask(task){
    let li = document.createElement("li");
    li.setAttribute("data-id",task.id)
    li.innerHTML = `
    <span>${task.text}</span>
    <button>delete</button>
    `;
    todolist.appendChild(li)
    li.querySelector("button").addEventListener("click",()=>{
        todolist.removeChild(li);
        tasks = tasks.filter((t) => t.id !== task.id);
        savetask();
    });
}


function savetask(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}
});

