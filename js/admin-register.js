const BASE_URL = "http://localhost:9090";

document
.getElementById("registerForm")
.addEventListener("submit", async (e) => {

e.preventDefault();

const admin = {

name:
document.getElementById("name").value,

email:
document.getElementById("email").value,

password:
document.getElementById("password").value

};

try{

const response = await fetch(
`${BASE_URL}/admin/register`,
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(admin)
}
);

const data = await response.text();

document.getElementById("result").innerHTML =
`
<div style="color:#00ff88">
✅ ${data}
</div>
`;

document.getElementById("registerForm").reset();

setTimeout(() => {

window.location.href =
"admin-login.html";

},2000);

}
catch(error){

document.getElementById("result").innerHTML =
`
<div style="color:#ff5252">
❌ Registration Failed
</div>
`;

console.error(error);

}

});