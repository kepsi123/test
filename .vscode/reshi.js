let Email="reshika11@gmail.com"
let password="reshika2002!"
var Enteredemail=document.getElementById("email")
var Enteredpassword=document.getElementById("password")
console.log(Enteredemail);
function submitForm(e) {
  e.preventDefault();


    
    if(Enteredemail.value===Email&& Enteredpassword.value===password){
        alert("suceessful")
    }
    else{
        alert("unsucessful")
    }
}