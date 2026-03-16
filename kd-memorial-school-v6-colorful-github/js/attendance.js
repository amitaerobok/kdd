
let data=JSON.parse(localStorage.getItem("att"))||[];

function mark(){
let s=document.getElementById("student").value;
let st=document.getElementById("status").value;

data.push({s,st});
localStorage.setItem("att",JSON.stringify(data));
render();
}

function render(){
let ul=document.getElementById("list");
ul.innerHTML="";
data.forEach(a=>{
ul.innerHTML+=`<li>${a.s} - ${a.st}</li>`;
});
}
render();
