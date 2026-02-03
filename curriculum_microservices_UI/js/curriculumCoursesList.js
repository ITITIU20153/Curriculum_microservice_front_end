const tableBody = document.querySelector("#CurriculumTable tbody");
const addbtn = document.getElementById("addbtn");
let CurriculumCouses = [];
addbtn.addEventListener("click",function () {
    window.location.href = "CurriculumCreation.html";
});
async function loadCoursesCurriculum() {
    try {
        const id = localStorage.getItem("curriculum_id")
        const loadApiURL = `http://localhost:8081/iu/curriculum/${id}/courses/get`
        const response = await fetch(loadApiURL);
        const res = await response.json();
        CurriculumCouses = res.data;
        console.log("curriculum Id ",id)
        // if (!Array.isArray(CurriculumCouses)) {
        //     console.error("API KHÔNG trả về mảng!");
        //     return;
        // }

        CurriculumCouses.forEach(curriculumCouse => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${curriculumCouse.id}</td>
                <td>${curriculumCouse.curriculum_id}</td>
                <td>${curriculumCouse.course_code}</td>
                <td>${curriculumCouse.semester}</td>
                <td>${curriculumCouse.credits}</td>
                <td>${curriculumCouse.categories}</td>
                <td>
                    ${curriculumCouse.prereqs === null 
                        ? "None"
                        : `<button class="prereqbtn">Prerequisite</button>`}
                </td>
                <td>
                    <button class="deletebtn">Delete</button>
                </td>
            `
            tableBody.appendChild(row);
            // console.log(curriculum);
        });
        
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}
tableBody.addEventListener("click",function(e){
    if (e.target && e.target.classList.contains("deletebtn")) {
        const row = e.target.closest("tr");   //Tr parent
        const id = row.children[1].textContent; //Tr has many td children
        const code = row.children[2].textContent;
        deleteCurriculum(id,row,code)
        location.reload();
    }
    if (e.target && e.target.classList.contains("prereqbtn")) {
        const row = e.target.closest("tr");   //Tr parent
        const curr_id = row.children[1].textContent; //Tr has many td children
        const course_id = row.children[0].textContent;
        // const course = CurriculumCouses.find(c => c.id == id);
        // if (course && course.prereqs) {
        //     localStorage.setItem("prereq_list", JSON.stringify(course.prereqs));
        // } else {
        //     localStorage.setItem("prereq_list", JSON.stringify([])); 
        // }
        localStorage.setItem("curr_id", curr_id);
        localStorage.setItem("course_id", course_id);
        window.location.href = "courses_prereqs.html"
    }
});
async function deleteCurriculum(id,row,code) {
    try {
        const loadApiURL = `http://localhost:8081/iu/curriculum/${id}/courses/delete/${code}`
        const response = await fetch(loadApiURL,{method: "DELETE"});
        row.remove(); //delete row on table
        const res = await response.json();
        alert("API response ",res)
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}
loadCoursesCurriculum();
