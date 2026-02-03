const loadApiURL = `http://localhost:8082/iu/constraints/get`;
const tableBody = document.querySelector("#constraintTable tbody");
const addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click",function() {
    window.location.href = "constraintCreation.html";
})
async function loadConstraint() {
    try {
        const response = await fetch(loadApiURL);
        const res = await response.json();
        const constraints = res.data;

        if (!Array.isArray(constraints)) {
            console.error("API KHÔNG trả về mảng!");
            return;
        }
        // console.log(constraints);
        constraints.forEach(constraint => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${constraint.id}</td>
                <td>${constraint.curriculum_version}</td>
                <td>${constraint.max_credits_in_semester}</td>
                <td>${constraint.min_credits_in_semester}</td>
                <td>${constraint.undergraduate}</td>
                <td>${constraint.num_of_core}</td>
                <td>${constraint.num_of_general}</td>
                <td>${constraint.num_of_elective}</td>
                <td>
                    <button class="motifybtn">Modify</button>
                </td>
            `
            tableBody.appendChild(row)
            // console.log(Constraint);
        });
        
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}
tableBody.addEventListener("click",function(e){
    const row = e.target.closest("tr");   //Tr parent
    const version = row.children[1].textContent; //Tr has many td children
    console.log(version);
    if (e.target && e.target.classList.contains("motifybtn")) {
        localStorage.setItem("constraint_version",version); 
        window.open("constraintModify.html");
    }
});
loadConstraint();