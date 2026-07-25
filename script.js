let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];



function save(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}



function show(){


let list =
document.getElementById("taskList");


list.innerHTML="";



tasks.forEach(
(task,index)=>{


let li =
document.createElement("li");



if(task.done){

li.className="done";

}



li.innerHTML=

`
<span onclick="finish(${index})">

${task.text}

</span>


<button 
class="delete"
onclick="del(${index})">

删除

</button>

`;



list.appendChild(li);


}

);


}




function addTask(){


let input =
document.getElementById("taskInput");


let text=input.value;


if(text=="")
return;



tasks.push({

text:text,

done:false

});


input.value="";


save();

show();


}



function finish(index){


tasks[index].done=
!tasks[index].done;


save();

show();


}




function del(index){


tasks.splice(index,1);


save();

show();


}



show();