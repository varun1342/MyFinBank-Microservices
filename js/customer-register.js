const BASE_URL = "http://localhost:9090";

document
.getElementById("registerForm")
.addEventListener("submit", async (e) => {

e.preventDefault();

const firstName =
document.getElementById("firstName").value.trim();

const lastName =
document.getElementById("lastName").value.trim();

const email =
document.getElementById("email").value.trim();

const mobileNumber =
document.getElementById("mobileNumber").value.trim();

const password =
document.getElementById("password").value.trim();

const address =
document.getElementById("address").value.trim();

const message =
document.getElementById("message");

const accountType =
document.getElementById("accountType").value;

try{

const response =
await fetch(
`${BASE_URL}/customers/register`,
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
firstName,
lastName,
email,
mobileNumber,
password,
address,
accountType
})
}
);

const data =
await response.text();

if(response.ok){

message.className =
"success";

message.innerHTML =
"✅ Customer Registered Successfully";

document
.getElementById("registerForm")
.reset();

setTimeout(() => {

window.location.href =
"customer-login.html";

},1500);

}
else{

message.className =
"error";

message.innerHTML =
"❌ " + data;

}

}
catch(error){

message.className =
"error";

message.innerHTML =
"❌ Server Connection Failed";

console.error(error);

}

});