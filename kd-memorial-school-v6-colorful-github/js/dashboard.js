
let students=JSON.parse(localStorage.getItem("students"))||[];
document.getElementById("count").innerText=students.length;
