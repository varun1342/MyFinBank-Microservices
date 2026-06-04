const BASE_URL = "http://localhost:9090";

loadAccounts();

async function loadAccounts(){

const container =
document.getElementById(
"accountsContainer"
);

container.innerHTML =
`
<div class="loading">
Loading Accounts...
</div>
`;

try{

const response =
await fetch(
`${BASE_URL}/accounts/admin/accounts`
);

const accounts =
await response.json();

if(
!accounts ||
accounts.length === 0
){

container.innerHTML =
`
<div class="loading">
No Accounts Found
</div>
`;

return;

}

let html = "";

accounts.forEach(account => {

html += `

<div class="account-card">

<h3>
${account.accountType} Account
</h3>

<div class="account-detail">
Account Number :
<span>
${account.accountNumber}
</span>
</div>

<div class="account-detail">
Customer ID :
<span>
${account.customerId}
</span>
</div>

<div class="account-detail">
Account Type :
<span>
${account.accountType}
</span>
</div>

<div class="balance-box">
₹${account.balance}
</div>

</div>

`;

});

container.innerHTML =
html;

}
catch(error){

container.innerHTML =
`
<div class="loading">
Unable To Load Accounts
</div>
`;

console.error(error);

}

}