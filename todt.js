const allboxes = document.querySelectorAll(".box");
const alltasks = document.querySelectorAll(".task");
alltasks.forEach(task => {
task.addEventListener("dragstart" , ()=>{
    task.classList.add("isdrag")
})
task.addEventListener("dragend" , ()=>{
    task.classList.remove("isdrag")
})
})
allboxes.forEach(box => {
    box.addEventListener("dragover" , (e)=>{
    e.preventDefault();
  
    const currenttask = document.querySelector(".isdrag")
    box.appendChild(currenttask)
})
})
const form = document.querySelector("#todo-form")
const input= document.querySelector("#todo-input")
const todo = document.querySelector("#to-do");


form.addEventListener("submit" , e => {
    e.preventDefault();
    const inputvalu = input.value;
    if(!inputvalu){
        return
    }else{
        const newtask = document.createElement("p");
        newtask.classList.add('task');
        newtask.setAttribute('draggable' , 'true')
        newtask.innerHTML = inputvalu
        newtask.addEventListener("dragstart", () => {
            newtask.classList.add("isdrag");
        });
        newtask.addEventListener("dragend", () => {
            newtask.classList.remove("isdrag");
        });
todo.appendChild(newtask)
    input.value = '' ;
    }
    
})
// const allboxes = document.querySelectorAll(".box");
// const alltasks = document.querySelectorAll(".task");
// const form = document.querySelector("#todo-form");
// const input = document.querySelector("#todo-input");
// const todo = document.querySelector("#to-do");

// // إضافة خاصية السحب للمهام الحالية
// alltasks.forEach(task => {
//     task.addEventListener("dragstart", () => {
//         task.classList.add("isdrag");
//     });
//     task.addEventListener("dragend", () => {
//         task.classList.remove("isdrag");
//     });
// });

// // السماح بنقل المهام بين الصناديق
// allboxes.forEach(box => {
//     box.addEventListener("dragover", (e) => {
//         e.preventDefault();
//         const currenttask = document.querySelector(".isdrag");
//         if (currenttask) {
//             box.appendChild(currenttask);
//         }
//     });
// });

// // إضافة مهمة جديدة عند الضغط على زر الإضافة
// form.addEventListener("submit", (e) => {
//     e.preventDefault();
//     const inputValue = input.value.trim();
    
//     if (!inputValue) return; // التأكد من أن القيمة ليست فارغة

//     // إنشاء مهمة جديدة
//     const newTask = document.createElement("p");
//     newTask.classList.add("task");
//     newTask.setAttribute("draggable", "true");
//     newTask.innerHTML = inputValue;

//     // إضافة خاصية السحب للمهمة الجديدة
//     newTask.addEventListener("dragstart", () => {
//         newTask.classList.add("isdrag");
//     });
//     newTask.addEventListener("dragend", () => {
//         newTask.classList.remove("isdrag");
//     });

    
//     todo.appendChild(newTask);
//     input.value = ''; 
// });

