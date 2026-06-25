async function sendNotification() {

    let message = document.getElementById("message").value;

    const response = await fetch("http://localhost:5000/add-notification", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_id: 1,
            message: message
        })
    });

    const data = await response.json();

    alert(data.message);
    window.location.href = "user.html";
}