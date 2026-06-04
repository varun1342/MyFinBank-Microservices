const BASE_URL = "http://localhost:9090";

loadLoans();

async function loadLoans() {

    const container =
    document.getElementById(
        "loansContainer"
    );

    try {

        const response =
        await fetch(
            `${BASE_URL}/admin/loans`
        );

        const loans =
        await response.json();

        if(!loans || loans.length === 0){

            container.innerHTML = `
            <tr>
                <td colspan="9" style="text-align:center;">
                    No Loan Applications Found
                </td>
            </tr>
            `;

            return;
        }

        let html = "";

        loans.forEach(loan => {

            let statusHtml = "";

            if(loan.status === "APPROVED"){

                statusHtml =
                `<span class="status-approved">
                    APPROVED
                </span>`;

            }
            else if(loan.status === "REJECTED"){

                statusHtml =
                `<span class="status-rejected">
                    REJECTED
                </span>`;

            }
            else{

                statusHtml =
                `<span class="status-pending">
                    PENDING
                </span>`;
            }

            let actionHtml = "";

            if(loan.status === "PENDING"){

                actionHtml = `

                <button
                class="approve-btn"
                onclick="approveLoan(${loan.loanId})">
                    Approve
                </button>

                <button
                class="reject-btn"
                onclick="rejectLoan(${loan.loanId})">
                    Reject
                </button>

                `;
            }
            else{

                actionHtml =
                `<span style="color:#9ca3af;">
                    Completed
                </span>`;
            }

            html += `

            <tr>

                <td>${loan.loanId}</td>

                <td>${loan.loanNumber}</td>

                <td>
                    ${loan.customer
                    ? loan.customer.firstName + " " + loan.customer.lastName
                    : "N/A"}
                </td>

                <td>${loan.loanType}</td>

                <td>₹${loan.loanAmount}</td>

                <td>${loan.tenureMonths} Months</td>

                <td>${loan.interestRate}%</td>

                <td>${statusHtml}</td>

                <td>${actionHtml}</td>

            </tr>

            `;
        });

        container.innerHTML = html;

    }
    catch(error){

        console.error(error);

        container.innerHTML = `
        <tr>
            <td colspan="9" style="text-align:center;">
                Unable To Load Loans
            </td>
        </tr>
        `;
    }
}

async function approveLoan(loanId){

    try{

        const response =
        await fetch(
            `${BASE_URL}/admin/loan/approve/${loanId}`,
            {
                method:"PUT"
            }
        );

        alert(await response.text());

        loadLoans();

    }
    catch(error){

        alert("Failed To Approve Loan");
    }
}

async function rejectLoan(loanId){

    try{

        const response =
        await fetch(
            `${BASE_URL}/admin/loan/reject/${loanId}`,
            {
                method:"PUT"
            }
        );

        alert(await response.text());

        loadLoans();

    }
    catch(error){

        alert("Failed To Reject Loan");
    }
}