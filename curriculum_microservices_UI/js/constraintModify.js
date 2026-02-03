const submitBtn = document.getElementById("submitBtn");
const backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", function () {
    window.location.href = "constraintList.html";
});

submitBtn.addEventListener("click", updateConstraints);

async function updateConstraints() {
    const payload = {};

    function addIfValid(key, value) {
        if (value !== "" && !isNaN(value)) {
            payload[key] = Number(value);
        }
    }

    addIfValid(
        "max_credits_in_semester",
        document.getElementById("max_credits_in_semester").value
    );
    addIfValid(
        "min_credits_in_semester",
        document.getElementById("min_credits_in_semester").value
    );
    addIfValid(
        "num_of_core",
        document.getElementById("num_of_core").value
    );
    addIfValid(
        "num_of_general",
        document.getElementById("num_of_general").value
    );
    addIfValid(
        "num_of_elective",
        document.getElementById("num_of_elective").value
    );

    // Không có field nào để update
    if (Object.keys(payload).length === 0) {
        alert("Please input at least one field to update");
        return;
    }

    console.log("Update payload:", payload);

    try {
        const version = localStorage.getItem("constraint_version");
        console.log(version);
        const apiURL = `http://localhost:8082/iu/constraints/update/${version}`;

        const response = await fetch(apiURL, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        const res = await response.json();

        if (!response.ok) {
            alert(res.error || "Update failed");
            console.error("Backend error:", res);
            return;
        }

        alert(res.message);
        console.log("Update success:", res);

    } catch (error) {
        alert("Network error");
        console.error("Fetch error:", error);
    }
}
