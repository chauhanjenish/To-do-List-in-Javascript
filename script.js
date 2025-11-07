function add(){
    let task=document.getElementById("task").value;
    let li=document.createElement('li');
    li.textContent=task;
    
    let list=document.getElementById("list");
    list.appendChild(li);

    li.style.marginTop='10px';
    let delbtn=document.createElement("btn");
    delbtn.textContent="Delete";
    delbtn.className='delbtn';
    delbtn.style.color='white';
    delbtn.style.backgroundColor='red';
    delbtn.style.marginLeft='10px';
   // delbtn.style.padding='0px 10px';
    delbtn.style.borderStyle='solid';
    delbtn.style.borderColor='black';
    delbtn.onclick=function(){
        li.remove();
    }
    li.appendChild(delbtn);
}