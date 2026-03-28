let btn = document.querySelector("#btn")
let userName = document.querySelector("#username")
let password = document.querySelector("#password")
let show = document.querySelector("#show")

let butn = document.querySelector("#butn")

butn.style.display="none"
btn.addEventListener("click", () => {
  butn.style.display="block"  
    console.log("clicked"); 

    let user = userName.value;
    let pass = password.value;

    if(user === "" || pass === ""){
        show.innerText = "Fill all details";
        return;
    }
    localStorage.setItem("userName",user)
    localStorage.setItem("password",pass)

    show.innerText = "Account created successfully"
    show.style.marginLeft = "15px"

    btn.style.visibility = "hidden";

    userName.value = ""
    password.value = ""
});
butn.style.visibility = "none"
userName = document.querySelector("#username")
password = document.querySelector("#password")
show = document.querySelector("#show")

butn.addEventListener("click" , ()=>{
        let inputName = userName.value;
        let InputPassword = password.value;
        if(inputName == "" || InputPassword == ""){
            show.innerText = "Fill all field"
            return;
        }
        let storedName = localStorage.getItem("userName")
        let storePass = localStorage.getItem("password")
     
        if(inputName == storedName && InputPassword == storePass){
           show.innerText = "loged in succesfully"
           show.style.marginLeft = "20px"
           window.location.href = "portal.html"
        }
        else{
            show.innerText = "Error"
        }
       userName.value = ""
       password.value = ""
       
       
    })


