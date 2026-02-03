const tableBody = document.querySelector("#coursesTable tbody");
const loadApiURL = "http://localhost:8080/iu/courses/get"
const addbtn = document.getElementById("addbtn");
addbtn.addEventListener("click",function () {
    window.location.href = "coursesCreation.html";
});
async function loadCourses() {
    try {
        const response = await fetch(loadApiURL);
        const res = await response.json();
        const courses = res.data;

        if (!Array.isArray(courses)) {
            console.error("API KHÔNG trả về mảng!");
            return;
        }

        courses.forEach(course => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${course.id}</td>
                <td>${course.code}</td>
                <td>${course.field}</td>
                <td>${course.major}</td>
                <td>${course.categories}</td>
                <td>${course.title}</td>
                <td>${course.credits}</td>
                <td>
                    <button class="deletebtn">Delete</button>
                </td>
            `
            tableBody.appendChild(row)
            // console.log(course);
        });
        
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}
tableBody.addEventListener("click",function(e){
    if (e.target && e.target.classList.contains("deletebtn")) {
        const row = e.target.closest("tr");   //Tr parent
        const code = row.children[1].textContent; //Tr has many td children
        deleteCourses(code,row)
        location.reload();
    }
});
async function deleteCourses(code,row) {
    try {
        const loadApiURL = `http://localhost:8080/iu/courses/delete/${code}`
        const response = await fetch(loadApiURL,{method: "DELETE"});
        row.remove(); //delete row on table
        const res = await response.json();
        alert("API response ",res)
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}
loadCourses();