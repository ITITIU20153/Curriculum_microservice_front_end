const socket = new WebSocket("ws://localhost:8083/iu/inapp/ws");

const statusList = document.getElementById("statusList");
const statusBadge = document.getElementById("statusBadge");
const logBox = document.getElementById("logBox");

socket.onopen = () => {
    console.log("Connected to Validation WS");
    statusBadge.textContent = "Connected";
    statusBadge.className = "badge idle";
};

socket.onmessage = (event) => {
    try {
        const data = JSON.parse(event.data);
        renderValidationResult(data);
    } catch (err) {
        console.error("Invalid WS message", err);
    }
};

socket.onerror = (err) => {
    console.error("WebSocket error", err);
    statusBadge.textContent = "Error";
    statusBadge.className = "badge error";
};

socket.onclose = () => {
    console.log("WebSocket closed");
    statusBadge.textContent = "Disconnected";
    statusBadge.className = "badge error";
};

function renderValidationResult(data) {
    // clear cũ
    statusList.innerHTML = "";

    // let hasInvalid = false;

    data.Msgs.forEach(msg => {
        const li = document.createElement("li");
        li.textContent = msg.trim();

        // if (msg.startsWith("invalid")) {
        //     li.classList.add("invalid");
        //     hasInvalid = true;
        // } else if (msg.startsWith("valid")) {
        //     li.classList.add("valid");
        // }

        statusList.appendChild(li);
    });

    // update badge
    if (data.Status === "invalid") {
        statusBadge.textContent = "Invalid";
        statusBadge.className = "badge invalid";
    } else {
        statusBadge.textContent = "Valid";
        statusBadge.className = "badge valid";
    }

    // log chi tiết
    logBox.textContent =
        `Curriculum ID: ${data.curr_id}\n` +
        `Version: ${data.version}\n\n` +
        data.Msgs.join("\n");
}
