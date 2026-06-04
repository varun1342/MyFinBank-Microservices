function registerCustomer() {

    const customer = {

        firstName:
        document.getElementById(
        "firstName").value,

        lastName:
        document.getElementById(
        "lastName").value,

        email:
        document.getElementById(
        "email").value,

        mobileNumber:
        document.getElementById(
        "mobileNumber").value,

        password:
        document.getElementById(
        "password").value,

        address:
        document.getElementById(
        "address").value
    };

    fetch(
    "http://localhost:9090/customers/register",
    {
        method:"POST",

        headers:{
            "Content-Type":
            "application/json"
        },

        body:JSON.stringify(customer)
    })
    .then(response => response.text())
    .then(data => {

        alert(data);

        window.location.href =
        "customer-login.html";

    })
    .catch(error =>
    console.error(error));

}