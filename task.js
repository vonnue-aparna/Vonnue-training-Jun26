const addBtn=document.getElementById('add-task');
let flag=0
const overlay=document.getElementById('overlay');
addBtn.addEventListener('click',()=>{
overlay.classList.add('display');
// console.log(overlay);
})
const cbtn=document.querySelector('.clsbtn')
cbtn.addEventListener('click',()=>{
    overlay.classList.remove('display');
})
function validatebox(element){
    if(element.value===''){
        if(element.id==='name')
           nerror.innerText="this field is required";
        else if(element.id==='priority')
           perror.innerText="this field is required";
        else if(element.id==='assignee')
           aerror.innerText="this field is required";
        else if(element.id==='date')
           derror.innerText="this field is required";
    }
    else{
        flag=flag+1;
        items.push(element.value);
    }
}
const items=[];
const tname=document.querySelector('#name');
const priority=document.querySelector('#priority');
const assignee=document.querySelector('#assignee');
const date=document.querySelector('#date');
const data=[tname,priority,assignee,date];
const nerror=document.getElementById('name-error')
const perror=document.getElementById('priority-error')
const aerror=document.getElementById('assignee-error')
const derror=document.getElementById('date-error')
tname.addEventListener('blur',(event)=>{
    validatebox(event.target)});
priority.addEventListener('blur',(event)=>{
    validatebox(event.target)});

assignee.addEventListener('blur',(event)=>{
    validatebox(event.target)});

date.addEventListener('blur',(event)=>{
    validatebox(event.target)});
const sbtn=document.querySelector('.sbtn');
sbtn.addEventListener('click',()=>{
    if(flag===4){
        overlay.classList.remove('display');
        // console.log(items);
        task.innerText=`taskname=${items[0]}
        'assignee:${items[2]}
        due:${[3]}
        `
        tasks.appendChild(task);
    }
    else{
data.forEach(element => {
    validatebox(element);
});
    }
})
 const tasks=document.querySelector('.tasks');
 const task=document.createElement('div');
