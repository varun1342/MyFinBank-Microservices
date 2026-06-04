const BASE_URL = "http://localhost:9090";

document.addEventListener("DOMContentLoaded", () => {

    const depositForm =
        document.getElementById("depositForm");

    /* AUTO FILL ACCOUNT NUMBER */

    const savedAccountNumber =
        localStorage.getItem("accountNumber");

    if(savedAccountNumber){

        document.getElementById("accountNumber").value =
            savedAccountNumber;

        document.getElementById("accountNumber")
            .setAttribute("readonly", true);
    }

    depositForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const accountNumber =
            document.getElementById("accountNumber").value;

        const amount =
            parseFloat(
                document.getElementById("amount").value
            );

        try {

            const response =
                await fetch(
                    `${BASE_URL}/accounts/deposit`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            accountNumber,
                            amount
                        })
                    }
                );

            const data =
                await response.json();

            if (!data || !data.accountNumber) {

                document.getElementById("result").innerHTML =
                `
                <div class="error-card">
                    ❌ Account Not Found
                </div>
                `;

                return;
            }

            /* UPDATE LOCAL BALANCE */

            localStorage.setItem(
                "balance",
                data.balance
            );

            document.getElementById("result").innerHTML =
            `
            <div class="receipt-card">

                <div class="success-circle">
                    ✓
                </div>

                <div class="success-title">
                    Deposit Successful
                </div>

                <div class="success-subtitle">
                    Transaction completed successfully
                </div>

                <div class="amount-box">
                    +₹${amount}
                </div>

                <div class="balance-box">
                    <span>AVAILABLE BALANCE</span>
                    <h2>₹${data.balance}</h2>
                </div>

                <div class="account-pill">
    ${data.accountNumber}
    ${data.accountType ? ' • ' + data.accountType : ''}
</div>
            </div>
            `;

            document.getElementById("amount").value = "";

        }
        catch(error){

            document.getElementById("result").innerHTML =
            `
            <div class="error-card">
                ❌ Unable to Process Deposit
            </div>
            `;

            console.error(error);
        }

    });

});