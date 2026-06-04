const BASE_URL = "http://localhost:9090";

document.addEventListener("DOMContentLoaded", () => {
    loadNotifications();
});

async function loadNotifications() {

    const customerId =
        localStorage.getItem("customerId");

    if (!customerId) {

        document.getElementById("notificationList").innerHTML = `
        <div class="notification-item">
            Customer Not Logged In
        </div>
        `;

        return;
    }

    try {

        const response =
            await fetch(
                `${BASE_URL}/notifications/customer/${customerId}`
            );

        const notifications =
            await response.json();

        if (!notifications || notifications.length === 0) {

            document.getElementById("notificationList").innerHTML = `
            <div class="notification-item">
                No Notifications Found
            </div>
            `;

            return;
        }

        let html = "";

        notifications.reverse().forEach(notification => {

            html += `
            <div class="notification-item">

                <div class="notification-type">
                    ${notification.type}
                </div>

                <div class="notification-message">
                    ${notification.message}
                </div>

            </div>
            `;
        });

        document.getElementById("notificationList").innerHTML =
            html;

    }
    catch (error) {

        document.getElementById("notificationList").innerHTML = `
        <div class="notification-item">
            Unable To Load Notifications
        </div>
        `;

        console.error(error);
    }
}