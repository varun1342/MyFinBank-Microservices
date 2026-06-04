const API_BASE_URL = "http://localhost:9090";

document.addEventListener("DOMContentLoaded", async () => {

    try{

        const email =
        localStorage.getItem("email");

        const response =
        await fetch(
        `${API_BASE_URL}/accounts/customer/${email}`
        );

        const account =
        await response.json();

        localStorage.setItem(
        "accountNumber",
        account.accountNumber
        );

        document.getElementById(
        "accountInfo"
        ).innerText =
        "Account Number : " +
        account.accountNumber;

        loadTransactions();

    }
    catch(error){

        document.getElementById(
        "result"
        ).innerHTML =
        "<div class='no-data'>Unable To Load Account</div>";
    }

});

async function loadTransactions() {

    const accountNumber =
        localStorage.getItem("accountNumber");

    const result =
        document.getElementById("result");

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/accounts/transactions/${accountNumber}`
            );

        const data =
            await response.json();

        if (!data || data.length === 0) {

            result.innerHTML = `
            <div class="no-data">
                No Transactions Found
            </div>
            `;

            return;
        }

        let html = `
        <div class="transaction-history-container">
        `;

        data.reverse().forEach(transaction => {

           const typeClass =
transaction.transactionType === "DEPOSIT"
? "credit"
: transaction.transactionType === "WITHDRAW"
? "debit"
: "transfer";
            html += `

            <div class="transaction-card">

                <div class="transaction-header">

                    <span class="${typeClass}">
                        ${transaction.transactionType}
                    </span>

                    <span class="amount">
                        ₹${transaction.amount}
                    </span>

                </div>

                <div class="transaction-body">

                    <p>
                        <strong>Transaction ID</strong>
                    </p>

                    <p>
                        ${transaction.transactionNumber}
                    </p>

                    <p>
                        <strong>Date & Time</strong>
                    </p>

                    <p>
                        ${new Date(
                            transaction.transactionDate
                        ).toLocaleString()}
                    </p>

                </div>

            </div>
            `;
        });

        html += `
        </div>
        `;

        result.innerHTML = html;

    }
    catch(error){

        result.innerHTML = `
        <div class="no-data">
            Unable To Load Transactions
        </div>
        `;
    }
}