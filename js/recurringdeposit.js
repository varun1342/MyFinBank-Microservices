function calculateRD() {

const monthlyDeposit =
parseFloat(
document.getElementById("monthlyDeposit").value
);

const interestRate =
parseFloat(
document.getElementById("interestRate").value
);

const tenure =
parseInt(
document.getElementById("tenure").value
);

if(
isNaN(monthlyDeposit) ||
isNaN(interestRate) ||
isNaN(tenure)
){

document.getElementById("result").innerHTML =
`
<div class="error-card">
Please Enter All Values
</div>
`;
return;

}

const r =
interestRate / 100 / 12;

const maturityAmount =
monthlyDeposit *
((Math.pow(1 + r, tenure) - 1) / r) *
(1 + r);

const totalDeposit =
monthlyDeposit * tenure;

const interestEarned =
maturityAmount - totalDeposit;

document.getElementById("result").innerHTML =
`
<div class="rd-success-card">

<div class="success-icon">
📈
</div>

<h2>
Recurring Deposit Calculated Successfully
</h2>

<div class="rd-detail">
<b>Monthly Deposit :</b>
₹${monthlyDeposit.toLocaleString()}
</div>

<div class="rd-detail">
<b>Interest Rate :</b>
${interestRate}%
</div>

<div class="rd-detail">
<b>Tenure :</b>
${tenure} Months
</div>

<div class="rd-detail">
<b>Total Deposit :</b>
₹${totalDeposit.toFixed(2)}
</div>

<div class="rd-detail">
<b>Interest Earned :</b>
₹${interestEarned.toFixed(2)}
</div>

<div class="rd-detail">
<b>Maturity Amount :</b>
₹${maturityAmount.toFixed(2)}
</div>

<div class="rd-highlight">
🎉 Total Maturity Value :
₹${maturityAmount.toFixed(2)}
</div>

</div>
`;

document
.getElementById("result")
.scrollIntoView({
behavior:"smooth"
});

}