let lightbtn = document.getElementById("light");
let darkbtn =  document.getElementById("dark");

function light (){
    document.body.style.backgroundColor = "lightblue";
    document.body.style.color ="black";
}

function dark(){
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
}

lightbtn.addEventListener("click", light);
darkbtn.addEventListener("click", dark);

let input1 = document.getElementById("taskInput");
let btn1 = document.getElementById("addTask");
let lists = document.getElementById("tasklists");
btn1.addEventListener("click",addTasks);
function addTasks ()
{
    let tasks = input1.value;
    if (tasks == ""){
        alert("Please enter a task");
        return;
    }
    let li = document.createElement("li");
    let deleteBtn = document.createElement("button");
    let completeBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    completeBtn.textContent ="✓";
    li.textContent = tasks;
    li.appendChild(deleteBtn);
    li.appendChild(completeBtn);
    deleteBtn.addEventListener("click", function() {
    li.remove();
});
    completeBtn.addEventListener("click", function() {
        li.classList.add("completed");
    li.style.textDecoration = "line-through";
});
    lists.appendChild(li);
    input1.value = "";
    alert("Tasks added successfully!!!");

}


let input2 = document.getElementById("searchInput");

input2.addEventListener("input", function(){
    let searchText = input2.value.toLowerCase();
    let allTasks = lists.getElementsByTagName("li");
    for (let i = 0; i < allTasks.length; i++) {
        let taskText = allTasks[i].textContent.toLowerCase();
        if (taskText.includes(searchText)){
            allTasks[i].style.display = "";
        }
        else{
            allTasks[i].style.display = "none";
        }
}
})


allTasks =  document.getElementsByClassName("Alltasks")[0];
allTasks.addEventListener("click",function(){
    input2.value = "";
    let allTaskItems = lists.getElementsByTagName("li");

for (let i = 0; i < allTaskItems.length; i++) {
    allTaskItems[i].style.display = "";
}



})

pendingTasks = document.getElementsByClassName('pending')[0];
pendingTasks.addEventListener("click",function(){
    input2.value = "";
    let alltask = document.getElementsByTagName("li");
    for (let i=0;i<alltask.length;i++){
        if (!alltask[i].classList.contains("completed")){
            alltask[i].style.display = "";

        } else{
            alltask[i].style.display = "none";
        }

    }


})

completedTasks = document.getElementsByClassName('completed')[0];
completedTasks.addEventListener("click",function(){
    input2.value = "";
    let allcompletedtasks =  document.getElementsByTagName("li");
    for (let i=0;i<allcompletedtasks.length;i++){
        if(allcompletedtasks[i].classList.contains("completed")){
            allcompletedtasks[i].style.display = "";

        }else{
            allcompletedtasks[i].style.display = "none";
        }
    }

})

clearall = document.getElementsByClassName("clear")[0];
clearall.addEventListener("click",function(){
    lists.innerHTML = "";

}


)


