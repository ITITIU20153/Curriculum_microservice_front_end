const tableBody = document.querySelector("#CurriculumTable tbody");
async function loadPrereqs() {
    try {
        const curr_id = localStorage.getItem("curr_id");
        const course_id = localStorage.getItem("course_id");
        const response = await fetch(`http://localhost:8081/iu/curriculum/${curr_id}/courses/${course_id}/prereqcourses/get`);

        if (!response.ok) {
            throw new Error("Failed to fetch prereq courses");
        }

        const prereqs = await response.json();
        const data = prereqs.data;
        console.log(prereqs);

        // Clear table trước khi load (tránh bị trùng)
        tableBody.innerHTML = "";

        data.forEach(prereq => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${prereq.curriculum_id}</td>
                <td>${prereq.course_id}</td>
                <td>${prereq.semester}</td>
                <td>${prereq.prereq_code}</td>
                <td>${prereq.prerequisites}</td>
                <td>${prereq.credits}</td>
                <td>${prereq.categories}</td>
                <td>
                    <button class="deletebtn">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading prereq courses:", error);
    }
}

tableBody.addEventListener("click",function(e){
    const row = e.target.closest("tr");   //Tr parent
    const curr_id = row.children[0].textContent; //Tr has many td children
    const course_id = row.children[1].textContent;
    const code = row.children[3].textContent;
    console.log(curr_id);
    console.log(course_id);
    console.log(code);
    if (e.target && e.target.classList.contains("deletebtn")) {
        deletePrerepCourses(curr_id,course_id,code,row);
        location.reload();
    }
});
async function deletePrerepCourses(curr_id,course_id,code,row) {
    try {
        const loadApiURL = `http://localhost:8081/iu/curriculum/${curr_id}/courses/${course_id}/prereqcourses/${code}`
        const response = await fetch(loadApiURL,{method: "DELETE"});
        row.remove(); //delete row on table
        const res = await response.json();
        alert("API response ",res)
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}
loadPrereqs()