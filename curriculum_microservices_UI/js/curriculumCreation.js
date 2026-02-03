const backbtn = document.getElementById("backBtn");
const submitbtn = document.getElementById("submitBtn");
async function postCurriculumData() {
    const data = {
        apartment: document.getElementById("apartment").value,
        field: document.getElementById("field").value,
        major: document.getElementById("major").value,
        version: document.getElementById("version").value,
        year: Number(document.getElementById("year").value),
        undergraduate: document.getElementById("undergraduate").value
    };
    console.log(JSON.stringify(data));
    if (
        !data.apartment ||
        !data.major ||
        !data.version ||
        !data.year ||
        !data.undergraduate
    ) {
        alert("Missing required fields");
        return;
    }
    try {
        const loadApiURL = `http://localhost:8081/iu/curriculum/get/version?version=${data.version}` 
        const response = await fetch(loadApiURL);
        const res = await response.json();
        const version = res.message;
        if (version == "true") {
            alert("Curriculum Version is already esxit");
            return
        }
    } catch (error) {
        console.error("Fetch Errors:", error);
        alert("Cannot check curriculum version. Please try again.");
        return;
    }
    localStorage.setItem("currInfo", JSON.stringify(data));
    window.location.href= "Curriculum_Courses_creation.html";
};
submitbtn.addEventListener("click",postCurriculumData);

backbtn.addEventListener("click",function() {
    window.location.href= "curriculumList.html";
});