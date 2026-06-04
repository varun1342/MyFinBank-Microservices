const BASE_URL = "http://localhost:9090";

let selectedCustomerId = null;

document.addEventListener("DOMContentLoaded", () => {

    loadCustomers();

    setInterval(() => {

        if(selectedCustomerId){
            loadChatHistory(selectedCustomerId);
        }

    }, 3000);

});

/* LOAD CUSTOMERS */

async function loadCustomers(){

    try{

        const response =
        await fetch(`${BASE_URL}/chat/customers-with-messages`);

        const customers =
        await response.json();

        let html = "";

        customers.forEach(customer => {

            html += `
            <div
                class="customer-item"
                onclick="selectCustomer(
                    ${customer.customerId},
                    '${customer.firstName} ${customer.lastName}'
                )">

                <div class="customer-name">
                    ${customer.firstName} ${customer.lastName}
                    <span class="new-msg">🔴 New Message</span>
                </div>

                <div class="customer-email">
                    ${customer.email}
                </div>

            </div>
            `;

        });

        document.getElementById("customerList").innerHTML = html;

    }
    catch(error){

        console.error(error);

        document.getElementById("customerList").innerHTML =
        "Unable To Load Customers";

    }

}

/* SELECT CUSTOMER */

function selectCustomer(customerId, customerName){

    selectedCustomerId = customerId;

    document.getElementById("selectedCustomer").innerText =
    customerName;

    loadChatHistory(customerId);

}

/* LOAD CHAT */

async function loadChatHistory(customerId){

    try{

        const response =
        await fetch(`${BASE_URL}/chat/history/${customerId}`);

        const chats =
        await response.json();

        let html = "";

        chats.forEach(chat => {

            const cssClass =
            chat.sender === "ADMIN"
            ? "admin-message"
            : "customer-message";

            html += `
            <div class="message ${cssClass}">
                ${chat.message}
            </div>
            `;

        });

        document.getElementById("chatMessages").innerHTML = html;

        const chatBox =
        document.getElementById("chatMessages");

        chatBox.scrollTop =
        chatBox.scrollHeight;

    }
    catch(error){

        console.error(error);

    }

}

/* SEND MESSAGE */

async function sendMessage(){

    const message =
    document.getElementById("messageInput").value.trim();

    if(!selectedCustomerId || message === ""){
        return;
    }

    try{

        await fetch(`${BASE_URL}/chat/send`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                customerId:selectedCustomerId,
                sender:"ADMIN",
                message:message
            })
        });

        document.getElementById("messageInput").value = "";

        loadChatHistory(selectedCustomerId);

    }
    catch(error){

        console.error(error);

        alert("Unable To Send Message");

    }

}