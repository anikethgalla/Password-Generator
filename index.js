const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let password1El=document.getElementById("password-1")
let password2El=document.getElementById("password-2")
let password1=" "
let password2=" "
function generatepassword(){
    let str=""
    for(let i=0;i<12;i++){
        str+=characters[Math.floor(Math.random() * characters.length)];
    }
    return str
}

function setpasswords(){
    let password1=generatepassword()
    let password2=generatepassword()    
    password1El.textContent=password1
    password2El.textContent=password2
}




