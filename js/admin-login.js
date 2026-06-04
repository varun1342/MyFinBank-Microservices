const BASE_URL = "http://localhost:9090";

document
.getElementById("adminLoginForm")
.addEventListener("submit", async (e) => {

e.preventDefault();

const email =
document.getElementById("email").value.trim();

const password =
document.getElementById("password").value.trim();

const message =
document.getElementById("message");

try{

const response =
await fetch(
`${BASE_URL}/admin/login`,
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

if(
data === "Admin Not Found" ||
data === "Invalid Password"
){

message.style.color =
"#ff5252";

message.innerHTML =
"❌ " + data;

return;

}

localStorage.setItem(
"adminToken",
data
);

localStorage.setItem(
"adminEmail",
email
);

message.style.color =
"#00ff99";

message.innerHTML =
"✅ Login Successful";

setTimeout(() => {

window.location.href =
"admin-dashboard.html";

},1000);

}
catch(error){

message.style.color =
"#ff5252";

message.innerHTML =
"❌ Server Connection Failed";

}

});