
let students=JSON.parse(localStorage.getItem("students"))||[];

function addStudent(){
let name=document.getElementById("name").value;
let phone=document.getElementById("phone").value;
let cls=document.getElementById("cls").value;

students.push({name,phone,cls});
localStorage.setItem("students",JSON.stringify(students));
render();
}

function render(){
let t=document.getElementById("tbl");
t.innerHTML="<tr><th>Name</th><th>Class</th><th>Mobile</th><th>Call</th><th>SMS</th></tr>";

students.forEach(s=>{
t.innerHTML+=`
<tr>
<td>${s.name}</td>
<td>${s.cls}</td>
<td>${s.phone}</td>
<td><a href="tel:${s.phone}">Call</a></td>
<td><a href="sms:${s.phone}?body=Please pay school fees - KD Memorial School">SMS</a></td>
</tr>`;
});
}
render();
