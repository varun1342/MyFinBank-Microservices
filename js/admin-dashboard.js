const BASE_URL = "http://localhost:9090";

const adminEmail = localStorage.getItem("adminEmail");

if(!adminEmail){
window.location.href = "admin-login.html";
}

/* CUSTOMER COUNT */

fetch(`${BASE_URL}/admin/customers`)
.then(response => response.json())
.then(customers => {

document.getElementById("customerCount").innerText =
customers.length;

})
.catch(error => {

console.error(error);

document.getElementById("customerCount").innerText = "0";

});

/* LOAN COUNT */

fetch(`${BASE_URL}/admin/loans`)
.then(response => response.json())
.then(loans => {

document.getElementById("loanCount").innerText =
loans.length;

})
.catch(error => {

console.error(error);

document.getElementById("loanCount").innerText = "0";

});

/* AVATAR MENU */

function toggleMenu(){

const menu =
document.getElementById("dropdownMenu");

if(menu.style.display === "block"){
menu.style.display = "none";
}
else{
menu.style.display = "block";
}

}

/* CLOSE MENU */

window.onclick = function(event){

if(!event.target.closest(".profile-dropdown")){

const menu =
document.getElementById("dropdownMenu");

if(menu){
menu.style.display = "none";
}

}

};

/* LOGOUT */

function logoutAdmin(){

fetch(`${BASE_URL}/admin/logout`,{
method:"POST"
})
.then(() => {

localStorage.removeItem("adminEmail");

window.location.href =
"admin-login.html";

})
.catch(() => {

localStorage.removeItem("adminEmail");

window.location.href =
"admin-login.html";

});

}
