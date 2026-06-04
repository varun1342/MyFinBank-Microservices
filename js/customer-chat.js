const BASE_URL = "http://localhost:9090";

let customerId = null;

document.addEventListener("DOMContentLoaded", () => {

    customerId =
    localStorage.getItem("customerId");

    if(!customerId){

        alert("Customer Not Logged In");

        window.location.href =
        "customer-login.html";

        return;
    }

    loadChatHistory();

    setInterval(() => {

        loadChatHistory();

    },3000);

});

/* LOAD CHAT HISTORY */
async function loadChatHistory() {

    try {

        const response =
        await fetch(
            `${BASE_URL}/chat/history/${customerId}`
        );

        const chats =
        await response.json();

        console.log("Chats => ", chats);

        let html = "";

        if(Array.isArray(chats)) {

            chats.forEach(chat => {

                const cssClass =
                chat.sender === "CUSTOMER"
                ? "customer-message"
                : "admin-message";

                html += `
                <div class="message ${cssClass}">
                    ${chat.message}
                </div>
                `;

            });

        }

        document.getElementById(
            "chatMessages"
        ).innerHTML = html;

        const chatBox =
        document.getElementById(
            "chatMessages"
        );

        chatBox.scrollTop =
        chatBox.scrollHeight;

    }
    catch(error) {

        console.error(
            "CHAT ERROR",
            error
        );

    }

}

/* SEND MESSAGE */

async function sendMessage(){

    const message =
    document.getElementById(
        "messageInput"
    ).value.trim();

    if(message === ""){
        return;
    }

    try{

        await fetch(
            `${BASE_URL}/chat/send`,
            {
                method:"POST",
                headers:{
                    "Content-Type":
                    "application/json"
                },
                body:JSON.stringify({

                    customerId:
                    parseInt(customerId),

                    sender:
                    "CUSTOMER",

                    message:
                    message

                })
            }
        );

        document.getElementById(
            "messageInput"
        ).value = "";

        loadChatHistory();

    }
    catch(error){

        console.error(error);

        alert(
            "Unable To Send Message"
        );

    }

}

/* ENTER KEY SUPPORT */

document.addEventListener(
    "keypress",
    function(event){

        if(event.key === "Enter"){

            sendMessage();

        }

    }
);