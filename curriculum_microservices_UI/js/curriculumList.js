const tableBody = document.querySelector("#CurriculumTable tbody");
const loadApiURL = "http://localhost:8081/iu/curriculum/get"
const addbtn = document.getElementById("addbtn");
const validbtn = document.getElementById("validbtn");
addbtn.addEventListener("click",function () {
    window.location.href = "CurriculumCreation.html";
});
validbtn.addEventListener("click",function () {
    window.open("validation.html");
});
async function loadCurriculum() {
    try {
        const response = await fetch(loadApiURL);
        const res = await response.json();
        const Curriculum = res.data;

        if (!Array.isArray(Curriculum)) {
            console.error("API KHÔNG trả về mảng!");
            return;
        }

        Curriculum.forEach(curriculum => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${curriculum.id}</td>
                <td>${curriculum.apartment}</td>
                <td>${curriculum.field}</td>
                <td>${curriculum.major}</td>
                <td>${curriculum.version}</td>
                <td>${curriculum.year}</td>
                <td>${curriculum.undergraduate}</td>
                <td>${curriculum.status}</td>
                <td>
                    <button class="deletebtn">Delete</button>
                    <button class="coursesDetail">Courses Detail</button>
                    <button class="viewRoadMap">View RoadMap</button>
                    <button class="downloadRoadMap">Download RoadMap Pdf</button>
                    <button class="validate">Validate</button>
                </td>
            `
            tableBody.appendChild(row)
            // console.log(curriculum);
        });
        
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}
tableBody.addEventListener("click",function(e){
    const row = e.target.closest("tr");   //Tr parent
    const id = row.children[0].textContent; //Tr has many td children
    if (e.target && e.target.classList.contains("deletebtn")) {
        deleteCurriculum(id,row)
        location.reload();
    }
    if (e.target && e.target.classList.contains("coursesDetail")) {
        localStorage.setItem("curriculum_id",id); 
        window.location.href = "curriculum_courses.html";
    }
    if (e.target && e.target.classList.contains("viewRoadMap")) {
        const mapUrl = `http://localhost:8081/iu/curriculum/get/${id}`
        window.open( mapUrl,'_blank', 'noopener');
    }
    if (e.target && e.target.classList.contains("downloadRoadMap")) {
        const pdfUrl = `http://localhost:8081/iu/exportpdf/get/${id}`
        window.open( pdfUrl,'_blank', 'noopener');
    }
    if (e.target && e.target.classList.contains("validate")) {
        const row = e.target.closest("tr");   //Tr parent
        const version= row.children[4].textContent; //Tr has many td children
        // const course_id = row.children[0].textContent;
        validateCurriculumData(version);
    }
});

async function validateCurriculumData(version) {
    try {
        const loadApiURL = `http://localhost:8081/iu/curriculum/post/${version}` 
         const response = await fetch(loadApiURL,{
            method: "POST",
            headers: { "Content-Type": "application/json" }
        });
        const res = await response.json();
        const mess = res.message;
        alert(mess)
    } catch (error) {
        console.error("Fetch Errors:", error);
        alert("Cannot check curriculum version. Please try again.");
        return;
    }
};

async function deleteCurriculum(id,row) {
    try {
        const loadApiURL = `http://localhost:8081/iu/curriculum/delete/${id}`
        const response = await fetch(loadApiURL,{method: "DELETE"});
        row.remove(); //delete row on table
        const res = await response.json();
        alert("API response ",res)
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}
loadCurriculum();