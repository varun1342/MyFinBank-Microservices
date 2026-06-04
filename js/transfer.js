const BASE_URL = "http://localhost:9090";

document.addEventListener("DOMContentLoaded", async () => {

    const email =
        localStorage.getItem("email");

    try {

        const accountResponse =
            await fetch(
                `${BASE_URL}/accounts/customer/${email}`
            );

        const accountData =
            await accountResponse.json();

        document.getElementById(
            "fromAccountNumber"
        ).value =
            accountData.accountNumber;

    }
    catch(error){

        console.log(
            "Unable to load account"
        );

    }

});

/* Receiver Account Validation */

document
.getElementById("toAccountNumber")
.addEventListener("blur", async () => {

    const accountNumber =
        document.getElementById(
            "toAccountNumber"
        ).value;

    if(accountNumber === "")
        return;

    try {

        const response =
            await fetch(
                `${BASE_URL}/accounts/admin/accounts`
            );

        const accounts =
            await response.json();

        const receiver =
            accounts.find(
                a => a.accountNumber === accountNumber
            );

        if(receiver){

            document.getElementById(
                "receiverName"
            ).value =
                "Account Found";

        }
        else{

            document.getElementById(
                "receiverName"
            ).value =
                "Account Not Found";

        }

    }
    catch(error){

        document.getElementById(
            "receiverName"
        ).value =
            "";

    }

});

/* Transfer */

document
.getElementById("transferForm")
.addEventListener("submit", async (e) => {

e.preventDefault();

const fromAccountNumber =
document.getElementById(
"fromAccountNumber"
).value;

const toAccountNumber =
document.getElementById(
"toAccountNumber"
).value;

const amount =
parseFloat(
document.getElementById(
"amount"
).value
);

try{

const response =
await fetch(
`${BASE_URL}/accounts/transfer`,
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
fromAccountNumber,
toAccountNumber,
amount
})
}
);

const data =
await response.json();

document.getElementById("result").innerHTML = `

<div class="receipt-card">

    <div class="success-circle">
        ✓
    </div>

    <h2 class="success-title">
        Transfer Successful
    </h2>

    <p class="success-subtitle">
        Funds transferred securely
    </p>

    <div class="amount-box">
        ₹${amount}
    </div>

    <div class="balance-box">

        <span>AVAILABLE BALANCE</span>

        <h2>
            ₹${data.balance}
        </h2>

    </div>

    <div class="account-pill">
        From : ${fromAccountNumber}
    </div>

    <div class="account-pill">
        To : ${toAccountNumber}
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
❌ Transfer Failed
</div>
`;

}

});