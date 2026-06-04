const BASE_URL = "http://localhost:9090";

loadCustomers();

async function loadCustomers(){

const container =
document.getElementById("customersContainer");

container.innerHTML =
`
<div class="loading">
Loading Customers...
</div>
`;

try{

const response =
await fetch(`${BASE_URL}/admin/customers`);

const customers =
await response.json();

if(!customers || customers.length === 0){

container.innerHTML =
`
<div class="loading">
No Customers Found
</div>
`;

return;
}
let html = "";

customers.forEach(customer => {

html += `
<tr>

<td>${customer.customerId}</td>

<td>${customer.firstName} ${customer.lastName}</td>

<td>${customer.email}</td>

<td>${customer.mobileNumber}</td>

<td>
${customer.status === "ACTIVE"
? '<span style="color:#00c853;font-weight:700;">ACTIVE</span>'
: '<span style="color:#ff4444;font-weight:700;">INACTIVE</span>'
}
</td>

<td>

${customer.status === "ACTIVE"

? `<button
class="deactivate-btn"
onclick="deactivateCustomer(${customer.customerId})">
Deactivate
</button>`

: `<button
class="activate-btn"
onclick="activateCustomer(${customer.customerId})">
Activate
</button>`

}

</td>

</tr>
`;

});

container.innerHTML = html;

}
catch(error){

console.error(error);

container.innerHTML = `
<tr>
<td colspan="6" class="loading">
Loading Customers...
</td>
</tr>
`;
}
}

async function activateCustomer(customerId){

try{

const response =
await fetch(
`${BASE_URL}/admin/customer/activate/${customerId}`,
{
method:"PUT"
}
);

alert(await response.text());

loadCustomers();

}
catch(error){

alert("Failed To Activate Customer");

}
}

async function deactivateCustomer(customerId){

try{

const response =
await fetch(
`${BASE_URL}/admin/customer/deactivate/${customerId}`,
{
method:"PUT"
}
);

alert(await response.text());

loadCustomers();

}
catch(error){

alert("Failed To Deactivate Customer");

}
}