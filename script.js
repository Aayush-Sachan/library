const addanewbook = document.getElementById('addanewbook')
let dialog = document.querySelector('#dialog');
let cnf = document.querySelector('#confirmBtn');
let inputname = document.querySelector('#name');
let inputauthor = document.querySelector('#author');
const myLibrary=[];
const containerlist= document.getElementsByClassName('container');
let container= containerlist[0];

addanewbook.addEventListener('click',()=>{
    dialog.showModal();
});

cnf.addEventListener('click',(event)=>{
    event.preventDefault();
    let inputdata= new Book(inputname.value,inputauthor.value);
    let uuid= addbooktolibrary(inputname.value,inputauthor.value);
    call(inputdata,uuid);
    dialog.close();
});




function Book(name , author ){
    this.name= name;
    this.author= author;
}

function addbooktolibrary(name , author){
    let newbook = new Book(name,author);
    newbook.uniqueID=   crypto.randomUUID();
    myLibrary.push(newbook);
    return newbook.uniqueID;
}

function call(inputdata,uuid){
    let newdiv= document.createElement('div');
    newdiv.id= uuid;
    newdiv.classList.add("bookcard");
    let btn = document.createElement('button');
    btn.textContent='delete';
    btn.classList.add('delete');
    newdiv.textContent= `name : ${inputdata.name} \n author: ${inputdata.author}`
    btn.addEventListener('click',()=>{
        const card= document.getElementById(uuid);
        card.remove();
    })
    newdiv.appendChild(btn);
    container.appendChild(newdiv);
}


