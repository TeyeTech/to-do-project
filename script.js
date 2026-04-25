const input = document.getElementById("taskInput")
const button = document.getElementById("addBtn")
const list = document.getElementById("taskList")

button.addEventListener("click", function() {
    const taskText = input.value ;


const li =document.createElement ("li"); 
li.textContent = taskText ;

const deleteBtn = document.createElement ("button");
deleteBtn.textContent = "Delete";

deleteBtn.addEventListener("click", function (){
    li.remove();
})

li.appendChild(deleteBtn);
list.appendChild(li);

input.value ="";





});
