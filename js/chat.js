const CUSTOMER_ID = 1;

loadChatHistory();

function sendMessage() {

    const message =
        document.getElementById("message").value;

    if (message.trim() === "") {
        return;
    }

    fetch(
        "http://localhost:8081/chat/send",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customerId: CUSTOMER_ID,
                sender: "CUSTOMER",
                message: message
            })
        }
    )
    .then(response => response.text())
    .then(data => {

        document.getElementById("message").value = "";

        loadChatHistory();

    })
    .catch(error => console.error(error));
}

function loadChatHistory() {

    fetch(
        `http://localhost:8081/chat/history/${CUSTOMER_ID}`
    )
    .then(response => response.json())
    .then(data => {

        const container =
            document.getElementById("chatHistory");

        container.innerHTML = "";

        data.forEach(chat => {

            container.innerHTML += `
                <div class="message">
                    <b>${chat.sender}</b>
                    <p>${chat.message}</p>
                </div>
            `;
        });

    })
    .catch(error => console.error(error));
}