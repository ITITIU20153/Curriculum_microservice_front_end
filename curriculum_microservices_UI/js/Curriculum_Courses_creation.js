const wrapper = document.getElementById("coursesWrapper");
const addBtn = document.getElementById("addCourseBtn");
const currInfo = localStorage.getItem("currInfo");
// console.log(JSON.parse(currInfo));
const currData = JSON.parse(currInfo)
// console.log(currData);
 if (!currData.courses) {
        currData.courses = [];
}
addBtn.addEventListener("click", function() {
    const courseDiv = document.createElement("div");
    courseDiv.className = "course";

    courseDiv.innerHTML = `
        <h3>Course</h3>

        <label>Course Code:</label>
        <input class="course_code">

        <label>Semester:</label>
        <input class="course_semester" type="number">

        <div class="prereq-list"></div>

        <button class="addPrereqBtn">Add Prereq</button>
        <button class="deleteCourseBtn">Delete Course</button>
    `;


    wrapper.appendChild(courseDiv);
});

document.addEventListener("click", function(e) {
    if (e.target.classList.contains("addPrereqBtn")) {
        const prereqDiv = document.createElement("div");
        prereqDiv.className = "prereq";

        prereqDiv.innerHTML = `
            <h4>Prerequisite</h4>

            <label>Prereq Code:</label>
            <input class="prereq_code">

            <label>Semester:</label>
            <input class="prereq_semester" type="number">

            <div class="prerequisites-list"></div>

            <button class="addPrerequisiteCodeBtn">Add prerequisite code</button>
            <button class="deletePrereqBtn">Delete Prereq</button>
        `;

        e.target.previousElementSibling.appendChild(prereqDiv);
    };
});
document.addEventListener("click", function(e) {
    if (e.target.classList.contains("deleteCourseBtn")) {
        e.target.closest(".course").remove();
    }
    if (e.target.classList.contains("deletePrereqBtn")) {
        e.target.closest(".prereq").remove();
    }
});
document.addEventListener("click", function(e) {
    if (e.target.classList.contains("addPrerequisiteCodeBtn")) {
        const input = document.createElement("input");
        input.className = "prerequisites_item";
        input.placeholder = "Input Prerequisite code you want to after code (e.g. 109)";
        e.target.previousElementSibling.appendChild(input);
    }
});

async function postcurriculum() {
    currData.courses = [];
    const allCourses = document.querySelectorAll(".course");
    
    allCourses.forEach(course => {
        const courseObj = {
            course_code: course.querySelector(".course_code").value,
            semester: Number(course.querySelector(".course_semester").value),
            prereqs: []
        };

        const prereqsDOM = course.querySelectorAll(".prereq");
        prereqsDOM.forEach(p => {
            const prereqObj = {
                prereq_code: p.querySelector(".prereq_code").value,
                semester: Number(p.querySelector(".prereq_semester").value)
            };

            // prerequisites (array)
            const prereqCodes = p.querySelectorAll(".prerequisites_item");
            // if (prereqCodes.length > 0) {
            //     prereqObj.prerequisites = [...prereqCodes].map(i => i.value);
            // }
            prereqObj.prerequisites = prereqCodes.length > 0 ? [...prereqCodes].map(i => i.value) : [];
            courseObj.prereqs.push(prereqObj);
        });
        currData.year = Number(currData.year);
        currData.courses.push(courseObj);
    });
    console.log(currData);
    try {
        const loadApiURL = `http://localhost:8081/iu/curriculum/post`
        const response = await fetch(loadApiURL,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(currData)
        });
        const res = await response.json();
        const mess = res.message;
         if (!response.ok) {
            alert(`Error: ${res.message || res.error}\nCourses: ${res.data || ""}`);
            console.log("Backend error response:", res);
            return;
        }
        window.open("constraintList.html");
        alert(mess);
        console.log("API response ",res)
    } catch (error) {
        alert(error);
        console.error("Fetch Errors:", error);
    }
};

document.getElementById("submitBtn").addEventListener("click",postcurriculum) 
