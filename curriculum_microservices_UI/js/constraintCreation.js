const submitBtn = document.getElementById("submitBtn");
const backBtn = document.getElementById("backBtn");
backBtn.addEventListener("click", function() {
    window.location.href = "constraintList.html";
})

async function postConstraints() {
    const constraintData = {
        curriculum_version: document.getElementById("version").value,
        max_credits_in_semester: Number(document.getElementById("max_credits_in_semester").value),
        min_credits_in_semester: Number(document.getElementById("min_credits_in_semester").value),
        undergraduate: document.getElementById("undergraduate").value,
        num_of_core: Number(document.getElementById("num_of_core").value),
        num_of_general: Number(document.getElementById("num_of_general").value),
        num_of_elective: Number(document.getElementById("num_of_elective").value)
    };
    console.log(constraintData);
    // Validate
    for (const key in constraintData) {
        if (
            constraintData[key] === "" || 
            constraintData[key] === null || 
            (typeof constraintData[key] === "number" && isNaN(constraintData[key]))
        ) {
            alert(`Missing or invalid value for ${key}`);
            return;
        }
    }

    try {
        const loadApiURL = `http://localhost:8082/iu/constraints/post`;
        const response = await fetch(loadApiURL,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(constraintData)
        });
        const res = await response.json();
        if (!response.ok) {
            alert(`Error: ${res.message || res.error}\nData: ${res.data || ""}`);
            console.log("Backend error response:", res);
            return;
        }
        alert(res.message);
        console.log("API response ", res);
    } catch (error) {
        alert(error);
        console.error("Fetch Errors:", error);
    }
}


submitBtn.addEventListener("click",postConstraints)