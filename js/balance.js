const BASE_URL = "http://localhost:9090";

document.addEventListener("DOMContentLoaded", async () => {

    const email =
        localStorage.getItem("email");

    try {

        const response =
            await fetch(
                `${BASE_URL}/accounts/customer/${email}`
            );

        const account =
            await response.json();

        if(account){

            document.getElementById(
                "accountNumber"
            ).value =
            account.accountNumber;
        }

    }
    catch(error){

        console.log(
            "Unable to Load Account"
        );

    }

});

async function checkBalance() {

const accountNumber =
document.getElementById(
    "accountNumber"
).value;

try {

const response =
await fetch(
`${BASE_URL}/accounts/customer/${localStorage.getItem("email")}`
);

const data =
await response.json();

if(!data || !data.accountNumber){

document.getElementById(
    "result"
).innerHTML =

`
<div class="error-card">
❌ Account Not Found
</div>
`;

return;

}

document.getElementById(
    "result"
).innerHTML =

`
<div class="balance-display">

<div class="balance-icon">
💳
</div>

<div class="balance-title">
AVAILABLE BALANCE
</div>

<div class="balance-value">
₹${data.balance}
</div>

<div class="account-pill">
${data.accountNumber}
•
${data.accountType || "SAVINGS"}
</div>

</div>
`;

}
catch(error){

document.getElementById(
    "result"
).innerHTML =

`
<div class="error-card">
❌ Unable To Fetch Balance
</div>
`;

}

}