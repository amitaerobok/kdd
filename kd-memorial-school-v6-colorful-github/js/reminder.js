
let students=JSON.parse(localStorage.getItem("students"))||[];
let table=document.getElementById("feeTable");

students.forEach(s=>{
table.innerHTML+=`
<tr>
<td>${s.name}</td>
<td>${s.phone}</td>
<td><a href="tel:${s.phone}">Call</a></td>
<td><a href="sms:${s.phone}?body=Please pay school fees - KD Memorial School">Send SMS</a></td>
</tr>`;
});
