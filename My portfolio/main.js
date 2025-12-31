const educationData = [
{
year: "2024",
title: "Undergraduate student",
place: "Gampaha Wickramarachchi University of Indigenous Medicine",
description: "Pursuing a degree in Biomedical Technology. "
},
{
year: "2023-2025",
title: "Diploma in English language and Literature",
place: "Aquinas College of Higher Studies",
description: "Completed the English language and literature Diploma . "
},
{
year: "2020- 2022",
title: "GCE Advanced Level",
place: "Devi Balika vidayalya, Colombo 08",
description: "Did A/L in the Technology stream."
}
];
// Skills Data 
const skillsData = [
{ name: "HTML5", icon: "fab fa-html5" },
{ name: "CSS3", icon: "fab fa-css3-alt" },
{ name: "JavaScript", icon: "fab fa-js" },
{ name: "React", icon: "fab fa-react" },
{ name: "Python", icon: "fab fa-python" },
{ name: "Git", icon: "fab fa-git-alt" },
{ name: "SQL", icon: "fas fa-database" }
];
// Projects Data
const projectData = [
{
title: "Web Development",
description: "Developing creative web pages using html,css,and javascript",
image: "images/WhatsApp Image 2025-12-28 at 10.08.20.jpeg",
link: "https://bmt-quiz-2-bhbt-2022-43.netlify.app"
},

];
// --- 2. LOGIC ---
function loadEducation() {
const container = document.getElementById('education-container');
educationData.forEach(edu => {
const card = document.createElement('div');
card.className = 'education-card';
card.innerHTML = `
<span class="edu-year">${edu.year}</span>
<h3 class="edu-title">${edu.title}</h3>
<div class="edu-place">${edu.place}</div>
<p>${edu.description}</p>
`;
container.appendChild(card);
});
}
function loadSkills() {
const container = document.getElementById('skills-container');
skillsData.forEach(skill => {
const tag = document.createElement('div');
tag.className = 'skill-tag';
tag.innerHTML = `<i class="${skill.icon}"></i> ${skill.name}`;
container.appendChild(tag);
});
}
function loadProjects() {
const container = document.getElementById('project-container');
projectData.forEach(project => {
const card = document.createElement('div');
card.className = 'project-card';
card.innerHTML = `
<img src="${project.image}" alt="${project.title}">
<div class="card-body">
<h3>${project.title}</h3>
<p>${project.description}</p>
<a href="${project.link}" class="card-link">View Project <i class="fas fa-arrow-right"></i></a>
</div>
`;
container.appendChild(card);
});
}
// --- 3. INITIALIZATION & EVENTS ---
document.addEventListener('DOMContentLoaded', () => {
loadEducation();
loadSkills();
loadProjects();
});
// Dark/Light Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeBtn.querySelector('i');
themeBtn.addEventListener('click', () => {
body.classList.toggle('light-mode');
// Switch Icon Logic
if (body.classList.contains('light-mode')) {
icon.classList.remove('fa-sun');
icon.classList.add('fa-moon');
} else {
icon.classList.remove('fa-moon');
icon.classList.add('fa-sun');
}
});
// Contact Form Animation
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
e.preventDefault();
const btn = form.querySelector('button');
const originalText = btn.innerHTML;
// Visual Feedback
btn.innerHTML = "Message Sent! <i class='fas fa-check'></i>";
btn.style.background = "#10b981";
// Reset after 3 seconds
setTimeout(() => {
form.reset();
btn.innerHTML = originalText;
btn.style.background = ""; 
}, 3000);
})