let textInput=document.getElementById("taskinput");
let btn=document.getElementById("addtask");
let tsklist=document.getElementById("tasklist");
const filterButtons = document.querySelectorAll(".filter-btn");
const taskContainer = document.getElementById("taskContainer");

let currentFilter = "All"; // keep track of what's selected

function updateFilter(filter = currentFilter) {
  const tasks = tsklist.querySelectorAll("li");
  let visibleCount = 0;

  tasks.forEach(li => {
    const isCompleted = li.querySelector("input[type='checkbox']").checked; // <-- source of truth
    const show =
      filter === "All" ? true :
      filter === "Active" ? !isCompleted :
      /* Completed */        isCompleted;

    li.style.display = show ? "flex" : "none";
    if (show) visibleCount++;
  });

  taskContainer.style.display = visibleCount === 0 ? "none" : "flex";
  currentFilter = filter;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("selected"));

    button.classList.add("selected");
  });
});

function loadtasks(){
    const savetask=JSON.parse(localStorage.getItem("tasks")||"[]");
    savetask.forEach((taskObj)=>{
        let li=createNewElement(taskObj.text);
        if(taskObj.completed){
            li.querySelector("span").classList.add("completed");
            li.querySelector("input[type='checkbox']").checked=true;
        }
        tsklist.appendChild(li);
    });
    updateTaskCounter();
}

loadtasks();

function savetasks(){
    const tasks=[];
    document.querySelectorAll("#tasklist li").forEach((task)=>{
        const span=task.querySelector("span");
        const check=task.querySelector("input[type='checkbox']");
        tasks.push({
            text: span.textContent,
            completed: check.checked
        });
    });
    localStorage.setItem("tasks",JSON.stringify(tasks));
    updateFilter();
}

function createNewElement(taskvalue){
    let li=document.createElement("li");

    let check=document.createElement("input");
    check.type="checkbox";

    let span=document.createElement("span");
    span.className="task-text";
    span.textContent=taskvalue;

    let dltbtn=document.createElement("button");
    dltbtn.className="delete-btn";
    dltbtn.textContent="X";
    dltbtn.title="Delete This Task";

    let editbtn=document.createElement("button");
    editbtn.className="edit-btn";
    editbtn.title="Edit This Task";
    editbtn.textContent="EDIT";

    li.appendChild(check);
    li.appendChild(span);
    li.appendChild(dltbtn);
    li.appendChild(editbtn);
    return li;
}

function editTask(e){
    const li=e.target.parentElement;
    const input=li.querySelector("input[type='text']");
    const newtext=input.value.trim();

    const span=document.createElement("span");
    span.textContent=newtext;
    span.className="task-text";

    li.replaceChild(span,input);

    e.target.textContent="EDIT";
    e.target.classList.remove("save-btn");
    e.target.classList.add("edit-btn");

    savetasks();
    updateFilter();
}

function addtask(){
    let taskvalue=textInput.value.trim();
    if(taskvalue===""){
        alert("Please Enter a Task!!!");
    }
    else{
        let li=createNewElement(taskvalue);
        tsklist.appendChild(li);

        textInput.value=""; 
        textInput.focus(); 
    }
    updateTaskCounter();
    savetasks();
    updateFilter();
}

function updateTaskCounter(){
    const tasks=document.querySelectorAll("#tasklist li");
    let count=0;

    tasks.forEach((task)=>{
        const span=task.querySelector("span");
        if(!span.classList.contains("completed")){
            count++;
        }
    })
    document.getElementById("active-counter").textContent=`${count} task${count!==1?"s":""} left`;
}

btn.addEventListener("click",function(){
    addtask();
})

textInput.addEventListener("keydown",function(e){
    if(e.key==="Enter"){
        addtask();
    }
})

tsklist.addEventListener("click",function(e){
    if(e.target.classList.contains("delete-btn")){
        tsklist.removeChild(e.target.parentElement);
        updateTaskCounter();
        savetasks();
        updateFilter();
    }
    else if(e.target.type === "checkbox"){
        const li = e.target.parentElement;
        const span = li.querySelector("span");

        if(e.target.checked){
            span.classList.add("completed");
        }else {
            span.classList.remove("completed");
        }

        updateTaskCounter();
        savetasks();
        updateFilter();
    }

    else if(e.target.classList.contains("edit-btn")){
        const li=e.target.parentElement;
        const span=li.querySelector("span");
        const currenttext=span.textContent;

        const input=document.createElement("input");
        input.type="text";
        input.value=currenttext;

        li.replaceChild(input,span);

        e.target.textContent="Save";
        e.target.classList.remove("edit-btn");
        e.target.classList.add("save-btn");
        input.focus();
    }
    else if(e.target.classList.contains("save-btn")){
        editTask(e);
    }
})

tsklist.addEventListener("keydown",function(e){
    if(e.key==="Enter" && e.target.tagName==="INPUT"){
        e.target.parentElement.querySelector(".save-btn").click();
    }
})

document.querySelector(".rmv-cmp-btn").addEventListener("click",function(){
    document.querySelectorAll("#tasklist .completed").forEach(span => {
    span.parentElement.remove();
    });     
    savetasks();
    updateFilter();
})

document.querySelector(".rmvall-btn").addEventListener("click",function(){
    const tasks=document.querySelectorAll("#tasklist li");
    tasks.forEach((task)=>task.remove());
    updateTaskCounter();
    savetasks();
    updateFilter();
})

document.getElementById("allBtn").addEventListener("click", () => updateFilter("All"));
document.getElementById("activeBtn").addEventListener("click", () => updateFilter("Active"));
document.getElementById("completedBtn").addEventListener("click", () => updateFilter("Completed"));
