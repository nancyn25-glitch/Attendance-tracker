let getUserName = localStorage.getItem("userName")
let getPassword = localStorage.getItem("password")

let para = document.querySelector("#para")

if(getUserName == null){
    window.location.href = "index.html"
}
else{
    para.innerText = `welcome ${getUserName}`
}

let student_ol = document.querySelector("stu_list")
let student_list =document.querySelectorAll("li")

student_list.forEach(function(li){
    
});