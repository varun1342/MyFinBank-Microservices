const BASE_URL = "http://localhost:9090";

document
.getElementById("loanForm")
.addEventListener("submit", async (e) => {

e.preventDefault();

const email =
localStorage.getItem("email");

const loanAmount =
document.getElementById("loanAmount").value;

const tenureMonths =
document.getElementById("tenureMonths").value;

const loanType =
document.getElementById("loanType").value;

if(!loanType){

document.getElementById("result").innerHTML =
`
<div class="error-card">
Please Select Loan Type
</div>
`;

return;
}

try {

const customerResponse =
await fetch(
`${BASE_URL}/customers/profile/${email}`
);

const customer =
await customerResponse.json();

const customerId =
customer.customerId;

let interestRate = 0;

switch(loanType){

case "HOME":
interestRate = 8.5;
break;

case "PERSONAL":
interestRate = 12;
break;

case "CAR":
interestRate = 9;
break;

case "EDUCATION":
interestRate = 7;
break;

}

const response =
await fetch(
`${BASE_URL}/customers/loan/apply`,
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
customerId,
loanAmount,
interestRate,
tenureMonths,
loanType
})
}
);

const data =
await response.json();

if(data.loanNumber){

document.getElementById("result")
.innerHTML =
`
<div class="loan-success-card">

<div class="success-icon">
✅
</div>

<h2>Loan Application Submitted</h2>

<div class="loan-detail">
<strong>Loan Number :</strong>
${data.loanNumber}
</div>

<div class="loan-detail">
<strong>Loan Amount :</strong>
₹${data.loanAmount}
</div>

<div class="loan-detail">
<strong>Interest Rate :</strong>
${interestRate}%
</div>

<div class="loan-detail">
<strong>Tenure :</strong>
${data.tenureMonths} Months
</div>

<div class="loan-detail">
<strong>Loan Type :</strong>
${loanType}
</div>

<div class="loan-status">
${data.status}
</div>

</div>
`;

document
.getElementById("result")
.scrollIntoView({
behavior:"smooth"
});

}
else{

document.getElementById("result")
.innerHTML =
`
<div class="error-card">
Loan Application Failed
</div>
`;

}

}
catch(error){

document.getElementById("result")
.innerHTML =
`
<div class="error-card">
System Unavailable. Please Try Again Later.
</div>
`;

}

});