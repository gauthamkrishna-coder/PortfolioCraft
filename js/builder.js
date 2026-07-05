// =======================================================
// PortfolioCraft Builder
// builder.js
// Part 1 - Initialization & DOM Elements
// =======================================================

// ===============================
// FORM INPUTS
// ===============================

const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const githubInput = document.getElementById("github");
const linkedinInput = document.getElementById("linkedin");
const aboutInput = document.getElementById("about");
const skillsInput = document.getElementById("skills");
const photoInput = document.getElementById("photo");

// ===============================
// BUTTONS
// ===============================

const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const downloadBtn = document.getElementById("downloadResume");

const addEducationBtn =
document.getElementById("addEducation");

const addProjectBtn =
document.getElementById("addProject");

// ===============================
// CONTAINERS
// ===============================

const educationContainer =
document.getElementById("educationContainer");

const projectsContainer =
document.getElementById("projectsContainer");

const portfolio =
document.getElementById("portfolioPreview");

// ===============================
// PREVIEW ELEMENTS
// ===============================

const previewPhoto =
document.getElementById("previewPhoto");

const previewName =
document.getElementById("previewName");

const previewRole =
document.getElementById("previewRole");

const previewEmail =
document.getElementById("previewEmail");

const previewPhone =
document.getElementById("previewPhone");

const previewGithub =
document.getElementById("previewGithub");

const previewLinkedin =
document.getElementById("previewLinkedin");

const previewAbout =
document.getElementById("previewAbout");

const previewSkills =
document.getElementById("previewSkills");

const previewEducation =
document.getElementById("previewEducation");

const previewProjects =
document.getElementById("previewProjects");

// ===============================
// SETTINGS
// ===============================

const settingsFab =
document.getElementById("settingsFab");

const settingsPanel =
document.getElementById("settingsPanel");

const themeButtons =
document.querySelectorAll(".theme-option");

// ===============================
// DEFAULT TEMPLATE
// ===============================

let selectedTemplate =
localStorage.getItem("selectedTemplate") || "modern";

portfolio.className =
"portfolio " + selectedTemplate + "-template";

console.log("PortfolioCraft Builder Loaded");
// =======================================================
// Part 2 - Live Preview
// =======================================================

// ===============================
// BASIC DETAILS
// ===============================

function updateBasicInfo() {

    previewName.textContent =
        nameInput.value.trim() || "Your Name";

    previewRole.textContent =
        roleInput.value.trim() || "Full Stack Developer";

    previewEmail.textContent =
        emailInput.value.trim() || "your@email.com";

    previewPhone.textContent =
        phoneInput.value.trim() || "+91 XXXXX XXXXX";

    previewGithub.textContent =
        githubInput.value.trim() || "github.com/username";

    previewLinkedin.textContent =
        linkedinInput.value.trim() || "linkedin.com/in/username";

    previewAbout.textContent =
        aboutInput.value.trim() ||
        "Write a short professional summary about yourself.";

}

// ===============================
// LIVE EVENT LISTENERS
// ===============================

[
    nameInput,
    roleInput,
    emailInput,
    phoneInput,
    githubInput,
    linkedinInput,
    aboutInput

].forEach(input => {

    input.addEventListener("input", updateBasicInfo);

});

// ===============================
// SKILLS PREVIEW
// ===============================

function updateSkills() {

    previewSkills.innerHTML = "";

    const skills = skillsInput.value
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");

    if (skills.length === 0) {

        previewSkills.innerHTML =

        `<span class="skill">
            No Skills Added
        </span>`;

        return;

    }

    skills.forEach(skill => {

        const span = document.createElement("span");

        span.className = "skill";

        span.textContent = skill;

        previewSkills.appendChild(span);

    });

}

skillsInput.addEventListener("input", updateSkills);

// ===============================
// PROFILE PHOTO
// ===============================

photoInput.addEventListener("change", function () {

    if (!this.files.length) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        previewPhoto.src = e.target.result;

    };

    reader.readAsDataURL(this.files[0]);

});

// ===============================
// INITIAL PREVIEW
// ===============================

updateBasicInfo();

updateSkills();
// =======================================================
// Part 3 - Education & Projects
// =======================================================

// ===============================
// EDUCATION PREVIEW
// ===============================

function updateEducation() {

    previewEducation.innerHTML = "";

    const cards = document.querySelectorAll(".education-card");

    cards.forEach(card => {

        const college =
        card.querySelector(".college").value.trim();

        const degree =
        card.querySelector(".degree").value.trim();

        const cgpa =
        card.querySelector(".cgpa").value.trim();

        const year =
        card.querySelector(".year").value.trim();

        if(
            college ||
            degree ||
            cgpa ||
            year
        ){

            previewEducation.innerHTML += `

            <div class="education-preview-card">

                <h5>${college || "College Name"}</h5>

                <p>

                    ${degree || "Degree"}

                    ${cgpa ? " • CGPA : " + cgpa : ""}

                    ${year ? " • " + year : ""}

                </p>

            </div>

            `;

        }

    });

}

// ===============================
// ADD EDUCATION
// ===============================

addEducationBtn.addEventListener("click", function () {

    const div = document.createElement("div");

    div.className = "education-card mt-3";

    div.innerHTML = `

        <input
        type="text"
        class="form-control mb-3 college"
        placeholder="College Name">

        <input
        type="text"
        class="form-control mb-3 degree"
        placeholder="Degree">

        <div class="row">

            <div class="col-6">

                <input
                type="text"
                class="form-control mb-3 cgpa"
                placeholder="CGPA">

            </div>

            <div class="col-6">

                <input
                type="text"
                class="form-control mb-3 year"
                placeholder="Graduation Year">

            </div>

        </div>

    `;

    educationContainer.appendChild(div);

    div.querySelectorAll("input").forEach(input => {

        input.addEventListener("input", updateEducation);

    });

});

// Add listeners for first education card

document.querySelectorAll(".education-card input")
.forEach(input=>{

    input.addEventListener("input",updateEducation);

});

// ===============================
// PROJECT PREVIEW
// ===============================

function updateProjects(){

    previewProjects.innerHTML="";

    const cards =
    document.querySelectorAll(".project-input-card");

    cards.forEach(card=>{

        const title =
        card.querySelector(".project-title").value.trim();

        const description =
        card.querySelector(".project-description").value.trim();

        const tech =
        card.querySelector(".project-tech").value.trim();

        const link =
        card.querySelector(".project-link").value.trim();

        if(title || description){

            previewProjects.innerHTML += `

            <div class="project-card">

                <h5>${title || "Project Title"}</h5>

                <p>${description || ""}</p>

                <small>

                    ${tech}

                </small>

                ${
                    link
                    ?

                    `<br><a href="${link}"
                    target="_blank">

                    View Project

                    </a>`

                    :

                    ""

                }

            </div>

            `;

        }

    });

}

// ===============================
// ADD PROJECT
// ===============================

addProjectBtn.addEventListener("click",function(){

    const div =
    document.createElement("div");

    div.className =
    "project-input-card mt-4";

    div.innerHTML=`

        <input
        type="text"
        class="form-control mb-3 project-title"
        placeholder="Project Title">

        <textarea
        class="form-control mb-3 project-description"
        rows="3"
        placeholder="Project Description"></textarea>

        <input
        type="text"
        class="form-control mb-3 project-tech"
        placeholder="Technologies Used">

        <input
        type="text"
        class="form-control mb-3 project-link"
        placeholder="GitHub / Live Link">

    `;

    projectsContainer.appendChild(div);

    div.querySelectorAll("input, textarea")
    .forEach(el=>{

        el.addEventListener("input",updateProjects);

    });

});

// Add listeners for first project

document.querySelectorAll(
".project-input-card input, .project-input-card textarea"
).forEach(el=>{

    el.addEventListener("input",updateProjects);

});

// Initial render

updateEducation();
updateProjects();
// =======================================================
// Part 4 - Save, Load, Reset & Download PDF
// =======================================================

// ===============================
// SAVE DATA
// ===============================

function saveData() {

    const education = [];

    document.querySelectorAll(".education-card").forEach(card => {

        education.push({

            college: card.querySelector(".college").value,

            degree: card.querySelector(".degree").value,

            cgpa: card.querySelector(".cgpa").value,

            year: card.querySelector(".year").value

        });

    });

    const projects = [];

    document.querySelectorAll(".project-input-card").forEach(card => {

        projects.push({

            title: card.querySelector(".project-title").value,

            description: card.querySelector(".project-description").value,

            tech: card.querySelector(".project-tech").value,

            link: card.querySelector(".project-link").value

        });

    });

    const data = {

        name: nameInput.value,

        role: roleInput.value,

        email: emailInput.value,

        phone: phoneInput.value,

        github: githubInput.value,

        linkedin: linkedinInput.value,

        about: aboutInput.value,

        skills: skillsInput.value,

        photo: previewPhoto.src,

        education,

        projects

    };

    localStorage.setItem(

        "portfolioData",

        JSON.stringify(data)

    );

    alert("Resume Saved Successfully!");

}

if(saveBtn){

    saveBtn.addEventListener("click", saveData);

}


// ===============================
// LOAD DATA
// ===============================

function loadData(){

    const saved = localStorage.getItem("portfolioData");

    if(!saved) return;

    const data = JSON.parse(saved);

    nameInput.value = data.name || "";

    roleInput.value = data.role || "";

    emailInput.value = data.email || "";

    phoneInput.value = data.phone || "";

    githubInput.value = data.github || "";

    linkedinInput.value = data.linkedin || "";

    aboutInput.value = data.about || "";

    skillsInput.value = data.skills || "";

    if(data.photo){

        previewPhoto.src = data.photo;

    }

    // ---------- Education ----------

    educationContainer.innerHTML = "";

    data.education.forEach(ed=>{

        const div = document.createElement("div");

        div.className="education-card";

        div.innerHTML=`

        <input type="text" class="form-control mb-3 college" value="${ed.college}">

        <input type="text" class="form-control mb-3 degree" value="${ed.degree}">

        <div class="row">

            <div class="col-6">

                <input type="text" class="form-control mb-3 cgpa" value="${ed.cgpa}">

            </div>

            <div class="col-6">

                <input type="text" class="form-control mb-3 year" value="${ed.year}">

            </div>

        </div>

        `;

        educationContainer.appendChild(div);

    });

    // ---------- Projects ----------

    projectsContainer.innerHTML="";

    data.projects.forEach(project=>{

        const div=document.createElement("div");

        div.className="project-input-card";

        div.innerHTML=`

        <input type="text" class="form-control mb-3 project-title" value="${project.title}">

        <textarea class="form-control mb-3 project-description" rows="3">${project.description}</textarea>

        <input type="text" class="form-control mb-3 project-tech" value="${project.tech}">

        <input type="text" class="form-control mb-3 project-link" value="${project.link}">

        `;

        projectsContainer.appendChild(div);

    });

    // Reattach Listeners

    document.querySelectorAll(".education-card input")
    .forEach(input=>{

        input.addEventListener("input",updateEducation);

    });

    document.querySelectorAll(".project-input-card input,.project-input-card textarea")
    .forEach(input=>{

        input.addEventListener("input",updateProjects);

    });

    updateBasicInfo();

    updateSkills();

    updateEducation();

    updateProjects();

}

loadData();

// ===============================
// RESET
// ===============================

if(resetBtn){

resetBtn.addEventListener("click",()=>{

if(confirm("Delete all resume data?")){

localStorage.removeItem("portfolioData");

location.reload();

}

});

}

// ===============================
// DOWNLOAD PDF
// ===============================

if(downloadBtn){

downloadBtn.addEventListener("click", () => {

    const element = document.getElementById("portfolioPreview");

    html2pdf().set({
        margin: 0,
        filename: "Resume.pdf",
        image: {
            type: "jpeg",
            quality: 0.98
        },
        html2canvas: {
            scale: 2,
            useCORS: true,
            scrollY: 0
        },
        jsPDF: {
            unit: "pt",
            format: "a4",
            orientation: "portrait"
        }
    }).from(element).save();

});

}