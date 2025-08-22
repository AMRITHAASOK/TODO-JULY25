function addTask(){
    task = taskInput.value
    console.log(task);
    if(task==""){
        alert("Please fill the form")
    }
    else{
        //add todo list
        let li = document.createElement('li')
        li.innerHTML=`
        <div class="flex justify-evenly mt-6 items-center">
        <img src="https://static.vecteezy.com/system/resources/previews/016/774/516/original/purple-check-mark-icon-on-transparent-background-free-png.png" width="40px">
        ${task}
        <button type="button" onclick="editTask(this)">
        <img src="./images/edit.png" width="40px">
        </button>
        <button type="button" onclick="deleteTask(this)"><img src="https://cdn-icons-png.flaticon.com/512/9649/9649838.png" width="40px"></button>
        </div>
        `
        taskList.appendChild(li)
        taskInput.value=" "
    }
}

function editTask(button){
    console.log(button);
    li=button.parentNode 
    console.log(li);
    console.log(li.childNodes[2]);
    currentText=li.childNodes[2].textContent
    console.log(currentText);
   newText= prompt("Enter task",currentText)
   if(newText){
   li.childNodes[2].textContent=newText
   }
 }
 function deleteTask(button){
    console.log(button);
   console.log( button.closest("li"));
   let li =  button.closest("li")
   li.remove()
   
 } 