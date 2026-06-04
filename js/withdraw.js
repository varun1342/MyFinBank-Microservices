const BASE_URL = "http://localhost:9090";

document.addEventListener("DOMContentLoaded", async () => {

    const email =
        localStorage.getItem("email");

    /* AUTO LOAD ACCOUNT NUMBER */

    try {

        const accountResponse =
            await fetch(
                `${BASE_URL}/accounts/customer/${email}`
            );

        const accountData =
            await accountResponse.json();

        if(accountData){

            document.getElementById(
                "accountNumber"
            ).value =
            accountData.accountNumber;

            document.getElementById(
                "accountNumber"
            ).readOnly = true;
        }

    }
    catch(error){

        console.log(
            "Account Auto Load Failed"
        );
    }

    const withdrawForm =
        document.getElementById(
            "withdrawForm"
        );

    withdrawForm.addEventListener(
        "submit",
        async (e) => {

        e.preventDefault();

        const accountNumber =
            document.getElementById(
                "accountNumber"
            ).value;

        const amount =
            parseFloat(
                document.getElementById(
                    "amount"
                ).value
            );

        try {

            const response =
                await fetch(
                    `${BASE_URL}/accounts/withdraw`,
                    {
                        method:"POST",
                        headers:{
                            "Content-Type":
                            "application/json"
                        },
                        body:JSON.stringify({
                            accountNumber,
                            amount
                        })
                    }
                );

            if(!response.ok){
                throw new Error(
                    "Withdraw Failed"
                );
            }

            const data =
                await response.json();

            document.getElementById(
                "result"
            ).innerHTML =

`
<div class="receipt-card">

    <div class="success-circle">
        ✓
    </div>

    <div class="success-title">
        Withdrawal Successful
    </div>

    <div class="success-subtitle">
        Funds debited successfully
    </div>

    <div class="amount-box">
        -₹${amount}
    </div>

    <div class="balance-box">

        <span>
            AVAILABLE BALANCE
        </span>

        <h2>
            ₹${data.balance}
        </h2>

    </div>

    <div class="account-pill">
        ${data.accountNumber}
        •
        ${data.accountType || "SAVINGS"}
    </div>

</div>
`;

            withdrawForm.reset();

            document.getElementById(
                "accountNumber"
            ).value =
            data.accountNumber;

        }
        catch(error){

            document.getElementById(
                "result"
            ).innerHTML =

`
<div class="error-card">
❌ Insufficient Balance or Account Not Found
</div>
`;

        }

    });

});