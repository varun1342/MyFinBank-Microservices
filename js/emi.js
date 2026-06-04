document
.getElementById("emiForm")
.addEventListener("submit", function(e){

e.preventDefault();

const principal =
parseFloat(
document.getElementById("loanAmount").value
);

const annualRate =
parseFloat(
document.getElementById("interestRate").value
);

const months =
parseInt(
document.getElementById("tenure").value
);

const monthlyRate =
annualRate / 12 / 100;

const emi =
(
principal *
monthlyRate *
Math.pow(1 + monthlyRate, months)
)
/
(
Math.pow(1 + monthlyRate, months) - 1
);

const totalPayment =
emi * months;

const totalInterest =
totalPayment - principal;

document.getElementById("result").innerHTML =
`
<div class="result-card">

<h3>Loan Summary</h3>

<div class="result-item">
Monthly EMI :
<span>₹${emi}</span>
</div>

<div class="result-item">
Total Interest :
<span>₹${totalInterest}</span>
</div>

<div class="result-item">
Total Payment :
<span>₹${totalPayment}</span>
</div>

</div>
`;

});