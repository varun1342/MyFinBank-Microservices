const email = localStorage.getItem("email");

if(!email){
window.location.href="customer-login.html";
}

fetch(`http://localhost:9090/customers/profile/${email}`)
.then(response=>response.json())
.then(customer=>{

document.getElementById("customerNameCard").innerText =
customer.firstName + " " + customer.lastName;

document.getElementById("customerStatusCard").innerText =
customer.status;

document.getElementById("welcomeName").innerText =
customer.firstName;

document.getElementById("avatarText").innerText =
customer.firstName.charAt(0).toUpperCase();

localStorage.setItem(
"customerId",
customer.customerId
);

});

fetch(`http://localhost:9090/accounts/customer/${email}`)
.then(response=>response.json())
.then(account=>{

document.getElementById("accountType").innerText =
account.accountType || "SAVINGS";

document.getElementById("accountNumberCard").innerText =
account.accountNumber;

document.getElementById("welcomeBalance").innerText =
"₹" + account.balance;

localStorage.setItem(
"accountNumber",
account.accountNumber
);

});

function toggleProfile(){

const popup =
document.getElementById("profilePopup");

popup.style.display =
popup.style.display === "block"
? "none"
: "block";

}

function logoutCustomer(){

localStorage.clear();

window.location.href =
"customer-login.html";

}

window.onclick=function(event){

if(
!event.target.matches('.avatar')
){

const popup=
document.getElementById("profilePopup");

if(popup){
popup.style.display="none";
}

}

}