const submitBtn = document.getElementById("submitBtn");
const listBtn = document.getElementById("listBtn");

listBtn.addEventListener("click", function () {
    window.open("curriculumList.html", "_blank");
});
async function validateCurriculumData() {
    const version = document.getElementById("version").value;
    console.log(JSON.stringify(version));
    if (
        !version
    ) {
        alert("Missing required fields");
        return;
    }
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

submitBtn.addEventListener("click",validateCurriculumData)