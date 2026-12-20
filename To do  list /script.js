const btn1=document.getElementById("btn1");
const btn2=document.getElementById("btn2");
const btn3=document.getElementById("btn3");

btn1.addEventListener("click" ,()=>{
    document.body.style.backgroundColor="rgb(25, 56, 69)"
});
btn2.addEventListener("click" ,()=>{
    document.body.style.backgroundColor="rgb(234, 249, 255)";
});
btn3.addEventListener("click" ,()=>{
    document.body.style.backgroundColor="rgb(0, 25, 31)";
});
const inputbox=document.getElementById("input-box");
const AddTask=document.getElementById("add-btn");
const taskList=document.getElementById("task-list")
 
AddTask.addEventListener("click",()=>{
   const tasktext=inputbox.value.trim(); //trim checks whether there is space or not
    if(tasktext==="") return;    //helps to input enter empty task
    const li=document.createElement("li");
    li.textContent=tasktext;
    taskList.appendChild(li);
    const removeBtn=document.createElement("button");
    removeBtn.textContent="remove";
   removeBtn.addEventListener("click",()=>{
    li.remove();
   });
   li.appendChild(removeBtn);
   taskList.appendChild(li);
   inputbox="";
});