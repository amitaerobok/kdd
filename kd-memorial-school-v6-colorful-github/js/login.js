
function login(){

let u=document.getElementById("user").value.trim();
let p=document.getElementById("pass").value.trim();

if(u==="admin" && p==="1234"){
window.location.href="dashboard.html";
}
else if(u==="staff" && p==="1234"){
window.location.href="fees.html";
}
else{
alert("Wrong username or password");
}

}
