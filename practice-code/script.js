document.addEventListener("DOMContentLoaded",() => {
    let input = document.getElementById("todo-input");
let add = document.getElementById("todo-add");
let list =  document.getElementById("todo-tasks");

let tasks =JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach((task) => rendertask(task));

add.addEventListener("click",() => {
    let inputvalue = input.value.trim();

    if(inputvalue === "")return;
    
    const newtask = {
        id:Date.now(),
        text:inputvalue,
        completed:false,
    };

    tasks.push(newtask);
    savetask();
    rendertask(newtask);
    input.value = "";
    console.log(tasks);
});

function rendertask(task){
    let li = document.createElement("li");
    li.setAttribute("data-id",task.id)
    li.innerHTML = `
    <span>${task.text}</span>
    <button>Delete</button>
    `;
    list.appendChild(li);
    li.querySelector("button").addEventListener("click",() => {
        list.removeChild(li);
        tasks = tasks.filter((t) => t.id !== task.id)
        savetask();
    })
}

function savetask(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}
});