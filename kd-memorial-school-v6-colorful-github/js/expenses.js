
let ex=JSON.parse(localStorage.getItem("exp"))||[];

function addExpense(){
let a=document.getElementById("amount").value;
ex.push(a);
localStorage.setItem("exp",JSON.stringify(ex));
render();
}

function render(){
let ul=document.getElementById("exp");
ul.innerHTML="";
ex.forEach(e=>{
ul.innerHTML+=`<li>₹${e}</li>`;
});
}
render();
