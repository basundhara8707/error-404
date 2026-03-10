// SIDEBAR TOGGLE
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

menuToggle.onclick = () =>{
sidebar.classList.toggle("hide");
}


// DARK MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.onclick = () =>{
document.body.classList.toggle("dark");
}


// ANIMATED COUNTERS
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

counter.innerText = "0";

const updateCounter = () =>{

const target = +counter.getAttribute("data-target");
const c = +counter.innerText;

const increment = target / 100;

if(c < target){
counter.innerText = (c + increment).toFixed(1);
setTimeout(updateCounter,20);
}else{
counter.innerText = target;
}

};

updateCounter();

});


// TASK MANAGER

let tasks = [];

function addTask(){

const input = document.getElementById("taskInput");

if(input.value === "") return;

tasks.push({text:input.value,done:false});

input.value="";

renderTasks();

}


function renderTasks(){

const list = document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

const li = document.createElement("li");

li.innerHTML = `
<span style="text-decoration:${task.done?'line-through':'none'}">
${task.text}
</span>

<div>
<button onclick="toggleTask(${index})">✔</button>
<button onclick="deleteTask(${index})">❌</button>
</div>
`;

list.appendChild(li);

});

updateProgress();

}


function toggleTask(index){

tasks[index].done = !tasks[index].done;

renderTasks();

}


function deleteTask(index){

tasks.splice(index,1);

renderTasks();

}


function updateProgress(){

const progress = document.getElementById("taskProgress");

if(tasks.length===0){
progress.style.width="0%";
return;
}

let completed = tasks.filter(t=>t.done).length;

let percent = (completed/tasks.length)*100;

progress.style.width = percent+"%";

}