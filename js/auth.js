const BASE_URL = "http://localhost:9090";

document.addEventListener("DOMContentLoaded", () => {

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", async(e)=>{

e.preventDefault();

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

try{

const response =
await fetch(
`${BASE_URL}/customers/login`,
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
email,
password
})
}
);

const data =
await response.text();

if(data.includes("JWT Token")){

localStorage.setItem("token", data);
localStorage.setItem("email", email);

window.location.href =
"customer-dashboard.html";

}
else{

document.getElementById("message")
.innerText = data;

}

}
catch(error){

document.getElementById("message")
.innerText =
"Server Connection Failed";

}

});

}

});