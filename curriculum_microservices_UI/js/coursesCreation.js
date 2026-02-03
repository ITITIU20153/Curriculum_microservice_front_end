const addbtn = document.getElementById("addbtn");
const tbody = document.querySelector("#coursesTable tbody");
const submitbtn = document.getElementById("Submitbtn");
const backbtn = document.getElementById("backbtn");


addbtn.addEventListener("click",addRow);
submitbtn.addEventListener("click",PostCourses);
backbtn.addEventListener("click", function() {
    window.location.href = "courses.html";
})
function addRow() {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td><input type="text" class="code" placeholder="Code"></td>
        <td><input type="text" class="field" placeholder="Field"></td>
        <td><input type="text" class="major" placeholder="Major"></td>
        <td><input type="text" class="categories" placeholder="Categories"></td>
        <td><input type="text" class="title" placeholder="Title"></td>
        <td><input type="number" class="credits" placeholder="Credits" min = 0></td>
        <td>
                    <button class="deleterowbtn">Delete Row</button>
        </td>
    `;
    tbody.append(tr);
}

tbody.addEventListener("click",function(e){
    if (e.target && e.target.classList.contains("deleterowbtn")) {
        const row = e.target.closest("tr");   //Tr parent
        row.innerHTML = "";
        row.remove();
    }
});
async function PostCourses() {
    if (tbody.innerHTML === "") {
        alert("Not found courses");
        return;
    }
    
    const rows = tbody.querySelectorAll("tr");
    const courses = [];

    rows.forEach(row => {
        const course = {
            code: row.querySelector(".code").value.trim(),
            field: row.querySelector(".field").value.trim(),
            major: row.querySelector(".major").value.trim(),
            categories: row.querySelector(".categories").value.trim(),
            title: row.querySelector(".title").value.trim(),
            credits: Number(row.querySelector(".credits").value.trim())
        };
        if (Object.values(course).every(v => v === "" || v === 0)) {
            return;
        }
        courses.push(course);
    });

    try {
        const loadApiURL = `http://localhost:8080/iu/courses/post`
        const response = await fetch(loadApiURL,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(courses)
        });
        
        const res = await response.json();
        if (!response.ok) {
            alert(`Error: ${ res.error}`);
            console.log("Backend error response:", res);
            return;
        }
        const mess = res.message;
        alert(mess);
        console.log("API response ",res)
    } catch (error) {
        console.error("Fetch Errors:", error);
    }
}