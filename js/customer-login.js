const BASE_URL = "http://localhost:9090";

document
.getElementById("loginForm")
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

if(
data.includes("JWT Token")
){

localStorage.setItem(
"email",
email
);

localStorage.setItem(
"token",
data
);

/* GET ACCOUNT DETAILS */

try{

const accountResponse =
await fetch(
`${BASE_URL}/customers/account/${email}`
);

const account =
await accountResponse.json();

console.log(account);



if(account){

localStorage.setItem(
"accountNumber",
account.accountNumber || ""
);

localStorage.setItem(
"accountType",
account.accountType || ""
);

localStorage.setItem(
"balance",
account.balance || 0
);

localStorage.setItem(
"customerId",
account.customerId || ""
);



}

}catch(err){
console.log(err);
}

message.style.color =
"#00ff99";

message.innerHTML =
"✅ Login Successful";

setTimeout(() => {

window.location.href =
"customer-dashboard.html";

},1000);

}
else{

message.style.color =
"#ff5252";

message.innerHTML =
"❌ Invalid Email or Password";

}

}
catch(error){

message.style.color =
"#ff5252";

message.innerHTML =
"❌ Server Connection Failed";

}

});