document
.getElementById("fdForm")
.addEventListener("submit", function(e){

e.preventDefault();

const principal =
parseFloat(
document.getElementById("principal").value
);

const rate =
parseFloat(
document.getElementById("rate").value
);

const years =
parseFloat(
document.getElementById("years").value
);

const maturityAmount =
principal *
Math.pow(
(1 + rate / 100),
years
);

const interestEarned =
maturityAmount - principal;

document.getElementById("result").innerHTML =
`
<div class="fd-success-card">

<div class="success-icon">
💰
</div>

<h2>
Fixed Deposit Calculated Successfully
</h2>

<div class="fd-detail">
<b>Deposit Amount :</b>
₹${principal.toLocaleString()}
</div>

<div class="fd-detail">
<b>Interest Rate :</b>
${rate}%
</div>

<div class="fd-detail">
<b>Investment Period :</b>
${years} Years
</div>

<div class="fd-detail">
<b>Interest Earned :</b>
₹${interestEarned.toFixed(2)}
</div>

<div class="fd-detail">
<b>Maturity Amount :</b>
₹${maturityAmount.toFixed(2)}
</div>

<div class="fd-highlight">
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

});