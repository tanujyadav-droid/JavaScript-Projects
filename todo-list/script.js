const Add_task = document.getElementById("addtaskbutton");
let Task_input = document.getElementById("taskinput");
let Task_list = document.getElementById("Task_list");

let tasks = JSON.parse(localStorage.getItem("Tasks")) || [];

tasks.forEach(element => {
  RenderTask(element)
});

// deleteTasks()

Add_task.addEventListener("click", () => {
  if (Task_input.value.trim() === "") {
    return;
  }

  const task = {
    id: Date.now(),
    text: Task_input.value.trim(),
    completed: false
  };
  tasks.push(task);
  SaveToLocalStorage();
  RenderTask(task);
  Task_input.value = ""; 
  // deleteTasks();
});

function SaveToLocalStorage() {
  localStorage.setItem("Tasks", JSON.stringify(tasks));
}

function RenderTask(task) {
  let li = document.createElement("li");
  li.innerHTML = `
  <span>${task.text}</span>
  <button id = "${task.id}">delete</button>
  `;
  Task_list.appendChild(li);
}


// initially used for deleting tasks

// function deleteTasks(){
//   let lis = document.querySelectorAll('li');
//   lis.forEach(element => {
//   element.addEventListener('click', (e) => {
//     if(e.target.tagName === "BUTTON"){
//       let targetId = e.target.id;
//       tasks = tasks.filter((t) => t.id !== Number(targetId));
//       SaveToLocalStorage();
//       element.remove();
//     }
//   })
// });
// }


// better way to delete tasks 

Task_list.addEventListener('click', (e) => {
  if (e.target.tagName === "BUTTON") {

    let targetId = e.target.id;

    tasks = tasks.filter((t) => t.id !== Number(targetId));

    SaveToLocalStorage();

    e.target.parentElement.remove();
  }
});